import { useStudioStore } from './store';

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

  // ── ROLE ──────────────────────────────────────────────────────────────────
  const roleDefault = isAkademik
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

  return [role, contextBlock, lockedBlock, rulesBlock, taskBlock, formatBlock]
    .filter(Boolean)
    .join('\n')
    .trim();
}
