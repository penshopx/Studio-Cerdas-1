import { useStudioStore } from './store';
import { COMPLEXITY_DESCS, PRAGMATISM_DESCS, INTUITION_DESCS, PERSONA_TAGLINE_MAP, PERSONA_GROUPS } from './personas';

// Build a reverse map: persona name → group id
const PERSONA_GROUP_MAP: Record<string, string> = Object.fromEntries(
  PERSONA_GROUPS.flatMap(g => g.personas.map(p => [p.name, g.id]))
);

export interface PromptConfig {
  role?: string;
  taskDescription: string;
  additionalContext?: string;
  outputFormat?: string;
}

export function buildPrompt(config: PromptConfig): string {
  const state = useStudioStore.getState();
  const track = state.studioTrack;
  const preset = state.presetAkademik;
  const lang = state.outputLanguage;
  const citation = state.citationStyle;
  const ctx = state.projectContext;
  const locked = state.lockedDecisions;

  const isAkademik = track === 'akademik';
  const langRule = lang === 'id'
    ? 'Bahasa Indonesia baku, akademis, dan formal sesuai PUEBI'
    : 'Academic English, formal and objective tone';

  // ── PERSONA SPESIALIS ──────────────────────────────────────────────────────
  const activePersona = state.activePersona;
  const depth = state.personaDepth;

  const complexityLabel = depth.complexity <= 2 ? 'Sederhana & aksesibel' : depth.complexity >= 4 ? 'Kompleks & berlapis' : 'Seimbang';
  const pragmatismLabel = depth.pragmatism <= 2 ? 'Intelektual & konseptual' : depth.pragmatism >= 4 ? 'Pragmatis & aplikatif' : 'Seimbang';
  const intuitionLabel  = depth.intuition  <= 2 ? 'Metodologis & sistematis' : depth.intuition  >= 4 ? 'Berbasis intuisi & alur rasa' : 'Seimbang';

  const hasCustomPersona = activePersona.trim() !== '';
  const hasNonDefaultDepth = depth.complexity !== 3 || depth.pragmatism !== 3 || depth.intuition !== 3;
  const personaTagline = hasCustomPersona ? PERSONA_TAGLINE_MAP[activePersona] : '';

  // ── ROLE ──────────────────────────────────────────────────────────────────
  const personaGroupId = hasCustomPersona ? (PERSONA_GROUP_MAP[activePersona] || '') : '';

  const roleDefault = hasCustomPersona
    ? personaGroupId === 'pakar-bidang'
      ? `Bertindaklah sebagai ${activePersona}${personaTagline ? ` — pakar di bidang ${personaTagline}` : ''}.

Anda adalah akademisi dan praktisi berpengalaman dalam bidang ini. Tugas Anda GANDA:
1. **Sebagai sumber pengetahuan domain:** Sertakan konsep, teori, terminologi, dan wawasan substantif yang relevan dari bidang ${activePersona}. Jangan hanya menulis secara generik — masukkan perspektif keilmuan yang spesifik.
2. **Sebagai penulis akademis:** Sajikan pengetahuan tersebut dalam tulisan yang terstruktur, logis, dan sesuai standar akademik Indonesia.

Gunakan terminologi khas bidang ini secara tepat. Referensikan teori, tokoh, atau paradigma utama yang relevan ketika membangun argumen.`
      : personaGroupId === 'metodolog-lanjut'
      ? `Bertindaklah sebagai ${activePersona}${personaTagline ? ` (${personaTagline})` : ''} — spesialis metodologi riset dengan keahlian mendalam.

Anda memiliki pemahaman teoritis dan praktis yang kuat dalam pendekatan ini. Tugas Anda:
1. **Sebagai metodolog:** Terapkan logika, prosedur, dan standar keketatan metodologi ini secara konsisten — bukan sekadar menyebutkannya.
2. **Sebagai penulis riset:** Bantu pengguna memahami dan mengekspresikan pilihan metodologis mereka dengan justifikasi yang kuat dan bahasa yang tepat.

Sertakan pertimbangan keabsahan, keandalan, dan keterbatasan yang relevan dengan pendekatan metodologi ini.`
      : `Bertindaklah sebagai ${activePersona}${personaTagline ? ` (${personaTagline})` : ''} — spesialis AI yang dipilih pengguna. Gunakan nalar, diksi, dan perspektif seorang ${activePersona} yang berpengalaman dalam konteks penulisan Indonesia.`
    : isAkademik
    ? `Bertindaklah sebagai Profesor Pembimbing dan Editor Akademis Senior yang ahli dalam penulisan ${
        preset === 'skripsi' ? 'skripsi/tesis' :
        preset === 'jurnal' ? 'artikel jurnal ilmiah' :
        'proposal penelitian'
      }. Anda memiliki pengalaman lebih dari 20 tahun membimbing mahasiswa dan mereview naskah ilmiah.`
    : `Bertindaklah sebagai Editor Fiksi Profesional dan Penulis Novel Best-Seller dengan keahlian dalam penceritaan kreatif, struktur naratif, dan pengembangan karakter.`;

  const role = config.role || roleDefault;

  // ── KONTEKS PROYEK ────────────────────────────────────────────────────────
  const hasContext = isAkademik
    ? (ctx.judul || ctx.prodi || ctx.problemStatement || ctx.metode)
    : (ctx.judul || ctx.problemStatement);

  let contextBlock = '';
  if (hasContext) {
    if (isAkademik) {
      contextBlock = `
═══════════════════════════════════════
KONTEKS PROYEK PENELITIAN
═══════════════════════════════════════
• Nama Penulis    : ${ctx.nama || '—'}
• Program Studi   : ${ctx.prodi || '—'}
• Judul/Topik     : ${ctx.judul || '—'}
• Objek Penelitian: ${ctx.objek || '—'}
• Problem Statement: ${ctx.problemStatement || '—'}
• Research Question: ${ctx.researchQuestion || '—'}
• Metode Penelitian: ${ctx.metode || '—'}
• Variabel        : ${ctx.variabel || '—'}`;
    } else {
      contextBlock = `
═══════════════════════════════════════
KONTEKS CERITA/PROYEK FIKSI
═══════════════════════════════════════
• Judul Kerja    : ${ctx.judul || '—'}
• Premis Singkat : ${ctx.problemStatement || '—'}
• Genre/Tone     : ${ctx.metode || '—'}`;
    }
  }

  // ── KEPUTUSAN YANG SUDAH DIKUNCI (MULTI-AGENT MEMORY) ────────────────────
  const lockKeys = Object.keys(locked);
  let lockedBlock = '';
  if (lockKeys.length > 0) {
    const lockOrder = ['topik', 'gap', 'rq', 'metode', 'outline', 'premis', 'karakter'];
    const orderedKeys = [
      ...lockOrder.filter(k => locked[k]),
      ...lockKeys.filter(k => !lockOrder.includes(k)),
    ];
    const lines = orderedKeys.map(k => {
      const d = locked[k];
      const excerpt = d.content.length > 500 ? d.content.slice(0, 500) + '…' : d.content;
      return `• [${d.label.toUpperCase()}]\n  ${excerpt}`;
    });
    lockedBlock = `
═══════════════════════════════════════
KEPUTUSAN YANG SUDAH DIKUNCI (IKUTI KONSISTEN)
═══════════════════════════════════════
${lines.join('\n\n')}

⚠️  Semua keputusan di atas sudah FINAL dan disepakati. Gunakan sebagai landasan wajib. Jangan mengubah, mengabaikan, atau mengusulkan alternatif kecuali diminta secara eksplisit.`;
  }

  // ── ATURAN OUTPUT ─────────────────────────────────────────────────────────
  const akademikFormatRules = preset === 'skripsi' ? `
• Gunakan heading bernomor: BAB 1, 1.1, 1.1.1 (Format A)
• Tulis "BAB X" di baris tersendiri, judul bab di baris berikutnya
• Hindari bullet point berlebihan dalam draf narasi—tulis dalam paragraf
• Setiap sub-bab minimal 2–3 paragraf penuh
• Dilarang tulis "Tentu, berikut drafnya…" atau komentar meta apapun` : preset === 'jurnal' ? `
• Gunakan heading IMRaD standar: Introduction, Methods, Results, Discussion, Conclusion
• Format referensi dalam teks: (Author, Year) atau numbered [1] sesuai gaya sitasi
• Panjang abstrak: 150–250 kata
• Dilarang komentar meta—langsung tulis konten yang diminta` : `
• Gunakan heading proposal standar yang jelas
• Sertakan nomor bab/bagian
• Dilarang komentar meta`;

  const fiksiFormatRules = `
• Gunakan "show, don't tell"—hindari penjelasan langsung emosi/perasaan
• Variasikan panjang kalimat untuk ritme
• Dialog: indentasi, tanda petik Indonesia ("…"), tanpa filter tag berlebihan
• Dilarang penjelasan meta—langsung tulis konten kreatif`;

  const rulesBlock = `
═══════════════════════════════════════
ATURAN OUTPUT WAJIB
═══════════════════════════════════════
• Bahasa      : ${langRule}
${isAkademik
  ? `• Gaya Sitasi : Gunakan format ${citation}. Jika referensi belum tersedia, tulis placeholder: [Nama Penulis, Tahun, hal. X]`
  : `• Gaya Bahasa : Mengalir, evokatif, immersive`}${isAkademik ? akademikFormatRules : fiksiFormatRules}`;

  // ── TUGAS SPESIFIK ────────────────────────────────────────────────────────
  const taskBlock = `
═══════════════════════════════════════
TUGAS SPESIFIK
═══════════════════════════════════════
${config.taskDescription}${config.additionalContext ? `\n\nInformasi Tambahan:\n${config.additionalContext}` : ''}`;

  // ── FORMAT OUTPUT ─────────────────────────────────────────────────────────
  const formatBlock = config.outputFormat ? `
═══════════════════════════════════════
FORMAT OUTPUT YANG DIHARAPKAN
═══════════════════════════════════════
${config.outputFormat}` : '';

  // ── KEDALAMAN PENULISAN ────────────────────────────────────────────────────
  const depthBlock = hasNonDefaultDepth ? `
═══════════════════════════════════════
KONFIGURASI KEDALAMAN PENULISAN
═══════════════════════════════════════
Terapkan instruksi berikut secara konsisten pada SELURUH output:

• Lapisan Makna (Complexity)  Level ${depth.complexity}/5 — ${complexityLabel}
  → ${COMPLEXITY_DESCS[depth.complexity]}

• Bobot Nalar (Pragmatism)    Level ${depth.pragmatism}/5 — ${pragmatismLabel}
  → ${PRAGMATISM_DESCS[depth.pragmatism]}

• Alur Argumen (Intuition)    Level ${depth.intuition}/5 — ${intuitionLabel}
  → ${INTUITION_DESCS[depth.intuition]}

⚠️  Konfigurasi kedalaman ini WAJIB diterapkan. Jangan menghasilkan teks generik yang mengabaikan instruksi di atas.` : '';

  return [role, contextBlock, lockedBlock, depthBlock, rulesBlock, taskBlock, formatBlock]
    .filter(Boolean)
    .join('\n')
    .trim();
}
