import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, Copy, Check, RotateCcw, ChevronDown, ChevronUp,
  AlertTriangle, Zap, BarChart3, Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/lib/store";
import { useAIStream } from "@/hooks/use-ai-stream";
import { AIResultPanel } from "@/components/AIResultPanel";

// ─── Audit Dimensions + Sub-Criteria ─────────────────────────────────────────
const AUDIT_DIMENSIONS = [
  { id: "gap",        icon: "🎯", label: "Relevansi & Posisi Riset",
    desc: "Gap, urgensi, dan signifikansi kontribusi.",
    sub: ["Kejelasan gap di literatur terdahulu", "Urgensitas dan relevansi praktis saat ini", "Spesifisitas pertanyaan penelitian (RQ)", "Scope yang realistis untuk diselesaikan"] },
  { id: "litrev",     icon: "📚", label: "Tinjauan Literatur",
    desc: "Ketercakupan, kemutakhiran, sintesis kritis.",
    sub: ["Ketercakupan sumber primer & sekunder", "Kemutakhiran referensi (≥70% dalam 10 tahun)", "Sintesis kritis antar literatur (bukan sekadar daftar)", "Konsistensi narrative dengan RQ"] },
  { id: "teori",      icon: "🔭", label: "Kerangka Teoritis",
    desc: "Kesesuaian teori, model konseptual, koherensi.",
    sub: ["Kesesuaian teori dengan fenomena yang diteliti", "Kelengkapan model konseptual / kerangka berpikir", "Justifikasi pemilihan teori vs alternatifnya", "Koherensi hubungan antar konstruk / variabel"] },
  { id: "metode",     icon: "🔬", label: "Desain Metodologi",
    desc: "Kesesuaian desain, validitas, rigor prosedural.",
    sub: ["Kesesuaian desain penelitian dengan RQ", "Ketepatan teknik dan kriteria sampling", "Prosedur pengumpulan data terstandar", "Mitigasi potensi bias metodologis"] },
  { id: "data",       icon: "📊", label: "Kualitas Data & Instrumen",
    desc: "Validitas, reliabilitas, integritas data.",
    sub: ["Uji validitas & reliabilitas instrumen (nilai AVE, CR, loading)", "Kecukupan jumlah dan diversitas data", "Triangulasi atau validasi silang", "Transparansi prosedur pengumpulan & penyimpanan"] },
  { id: "analisis",   icon: "🧮", label: "Analisis & Kekritisan",
    desc: "Rigor teknis, kedalaman, interpretasi tepat.",
    sub: ["Kekakuan teknis analisis (nilai fit, saturasi, dll.)", "Interpretasi output yang akurat & tepat", "Konsistensi analisis dengan pertanyaan riset", "Kedalaman melampaui deskripsi — kritik analitik"] },
  { id: "pembahasan", icon: "💬", label: "Pembahasan & Argumen",
    desc: "Interpretasi kritis, komparasi literatur, implikasi.",
    sub: ["Komparasi aktif dengan literatur terdahulu", "Penjelasan temuan tidak terduga (bukan diabaikan)", "Implikasi teoritis yang eksplisit", "Implikasi praktis yang realistis & actionable"] },
  { id: "novelty",    icon: "✨", label: "Kontribusi & Novelty",
    desc: "Orisinalitas, diferensiasi, signifikansi.",
    sub: ["Klaim kontribusi spesifik & terverifikasi", "Diferensiasi nyata dari penelitian serupa", "Signifikansi kontribusi untuk bidang ilmu", "Novelty dalam metode, teori, konteks, atau temuan"] },
  { id: "penulisan",  icon: "✏️", label: "Penulisan & Integritas",
    desc: "Bahasa ilmiah, sitasi konsisten, etika.",
    sub: ["Kualitas bahasa ilmiah formal (EYD / grammar)", "Konsistensi gaya sitasi & format referensi", "Similarity rate yang acceptable (S1 <15%, S2+ <10%)", "Kepatuhan standar etika penelitian"] },
  { id: "layak",      icon: "🏆", label: "Kelayakan Publikasi/Lulus",
    desc: "Kesiapan menyeluruh untuk target audience.",
    sub: ["Kelengkapan struktur naskah sesuai standar", "Konsistensi internal antar bab / seksi", "Kesiapan untuk audience akademik target", "Kekuatan klaim kontribusi vs level tuntutan"] },
];

// ─── Level-specific priority weights ─────────────────────────────────────────
type Weight = "KRITIS" | "PENTING" | "STANDARD";
const WEIGHTS_BY_LEVEL: Record<string, Record<string, Weight>> = {
  "Skripsi S1":     { gap:"PENTING",  litrev:"PENTING",  teori:"PENTING",  metode:"KRITIS",  data:"KRITIS",  analisis:"PENTING",  pembahasan:"PENTING",  novelty:"STANDARD", penulisan:"KRITIS",  layak:"PENTING"  },
  "Tesis S2":       { gap:"KRITIS",   litrev:"KRITIS",   teori:"KRITIS",   metode:"KRITIS",  data:"KRITIS",  analisis:"KRITIS",   pembahasan:"KRITIS",   novelty:"PENTING",  penulisan:"PENTING", layak:"KRITIS"   },
  "Disertasi S3":   { gap:"KRITIS",   litrev:"KRITIS",   teori:"KRITIS",   metode:"KRITIS",  data:"KRITIS",  analisis:"KRITIS",   pembahasan:"KRITIS",   novelty:"KRITIS",   penulisan:"KRITIS",  layak:"KRITIS"   },
  "Artikel Jurnal": { gap:"KRITIS",   litrev:"KRITIS",   teori:"PENTING",  metode:"KRITIS",  data:"PENTING", analisis:"KRITIS",   pembahasan:"KRITIS",   novelty:"KRITIS",   penulisan:"KRITIS",  layak:"KRITIS"   },
  "Proposal Hibah": { gap:"KRITIS",   litrev:"PENTING",  teori:"PENTING",  metode:"KRITIS",  data:"PENTING", analisis:"STANDARD", pembahasan:"STANDARD", novelty:"KRITIS",   penulisan:"PENTING", layak:"KRITIS"   },
  "Book Chapter":   { gap:"PENTING",  litrev:"KRITIS",   teori:"KRITIS",   metode:"STANDARD",data:"STANDARD",analisis:"PENTING",   pembahasan:"KRITIS",   novelty:"PENTING",  penulisan:"KRITIS",  layak:"KRITIS"   },
};

const WEIGHT_STYLE: Record<Weight, string> = {
  KRITIS:   "bg-red-500/15 text-red-700 dark:text-red-300 border-red-400/30",
  PENTING:  "bg-amber-400/15 text-amber-700 dark:text-amber-300 border-amber-400/30",
  STANDARD: "bg-slate-400/10 text-slate-500 dark:text-slate-400 border-slate-400/20",
};

// ─── Bidang ilmu ──────────────────────────────────────────────────────────────
const BIDANG_OPTIONS = [
  { value: "Sosial & Humaniora",        icon: "🧑‍🤝‍🧑", hint: "Manajemen, Psikologi, Sosiologi, Komunikasi, Pendidikan, Akuntansi, Ekonomi" },
  { value: "Eksakta & MIPA",            icon: "⚗️",   hint: "Matematika, Fisika, Kimia, Biologi, Statistik" },
  { value: "Kesehatan & Medis",         icon: "🏥",   hint: "Kedokteran, Keperawatan, Farmasi, Kesehatan Masyarakat, Gizi" },
  { value: "Hukum & Kebijakan",         icon: "⚖️",   hint: "Ilmu Hukum, Kebijakan Publik, Administrasi Negara" },
  { value: "Teknik & Teknologi",        icon: "🔧",   hint: "Teknik Sipil, Informatika, Teknik Industri, Arsitektur, Data Science" },
  { value: "Pertanian & Lingkungan",    icon: "🌱",   hint: "Pertanian, Kehutanan, Ilmu Lingkungan, Kelautan" },
];

// ─── Example data ─────────────────────────────────────────────────────────────
const EXAMPLE_AKADEMIK = {
  level: "Tesis S2",
  judul: "Pengaruh Work-Life Integration dan Digital Fatigue terhadap Employee Creativity dengan Work Engagement sebagai Variabel Mediasi pada Karyawan Startup Teknologi Generasi Z di Indonesia",
  bidang: "Sosial & Humaniora",
  metode: "Kuantitatif Survei (SEM/Regresi)",
  target: "Jurnal SINTA 1 (Jurnal Manajemen Indonesia) atau Scopus Q2 (Asia Pacific Journal of Management)",
  abstrak: `Penelitian ini bertujuan menguji pengaruh Work-Life Integration (WLI) dan Digital Fatigue (DF) terhadap Employee Creativity (EC), dengan Work Engagement (WE) sebagai mediasi. Latar belakang: Era hybrid work pasca pandemi menciptakan paradoks—fleksibilitas yang seharusnya meningkatkan kreativitas justru menimbulkan digital fatigue kontraproduktif. Penelitian terdahulu menguji WLI dan DF secara terpisah; belum ada yang mengintegrasikan keduanya dalam satu model dengan mediasi WE pada konteks startup Indonesia.

Metode: Survei kuantitatif dengan 312 responden karyawan startup teknologi Generasi Z (lahir 1997–2010) di Jakarta-Bandung-Surabaya. Sampling: proportionate stratified random. Analisis: SEM-PLS SmartPLS 4.0 dengan mediasi bootstrapping 5000 resampling.

Temuan awal (pilot study n=60): WLI → WE (β=0.38, p<0.05), DF → WE (β=-0.42, p<0.01), WE → EC (β=0.51, p<0.001).

Kontribusi: Pertama kali menguji dual mediasi WLI→WE→EC dan DF→WE→EC dalam model terintegrasi pada konteks startup Indonesia Gen-Z.`,
  variabel: "X1=Work-Life Integration (WLI, 4 dim, 16 item, adaptasi Kossek et al. 2012 & Kelliher 2019), X2=Digital Fatigue (DF, 3 dim, 12 item, dikembangkan dari Leng et al. 2022), M=Work Engagement (WE, 3 dim: Vigor/Dedication/Absorption, UWES-9 Schaufeli 2002), Y=Employee Creativity (EC, 4 dim, 15 item, Zhou & George 2001). Total: 43 item Likert 5-skala.",
  sampel: "312 responden karyawan startup teknologi Gen-Z (lahir 1997–2010) di Jakarta, Bandung, Surabaya. Kriteria: min. 1 tahun kerja di startup, menggunakan ≥3 platform digital kerja, jabatan non-manajerial. Teknik: Proportionate stratified random (kota × ukuran startup). Uji power: Cohen's power analysis, power 80%, effect medium, α=0.05 → n minimal 214.",
  analisis: "SEM-PLS SmartPLS 4.0. Measurement model: outer loading >0.7, AVE >0.5, CR >0.7, discriminant validity HTMT <0.85. Structural model: path coefficients, R², f², Q². Mediasi: bootstrapping 5000 resampling, CI 95%. Multigroup analysis: berdasarkan kota dan ukuran startup.",
  novelty: "1) Model terintegrasi WLI + DF dalam satu jalur mediasi WE→EC (belum ada di literatur Indonesia). 2) Konteks Gen-Z startup Indonesia — berbeda dari penelitian WLI/DF di korporat Barat. 3) Pengembangan skala Digital Fatigue untuk konteks startup (WA+Slack+Zoom overload).",
  status: "Bab 1–3 selesai & disetujui pembimbing. Bab 4 (hasil) 60% selesai. Bab 5 belum dimulai. Catatan pembimbing: 'Pembahasan di Bab 4 terlalu deskriptif, kurang kritis membandingkan dengan literatur.'",
  weakness: "AVE variabel WLI = 0.47 (sedikit di bawah 0.5, sedang direvisi). Referensi untuk Digital Fatigue tipis — hanya 8 penelitian relevan setelah 2020. Pembimbing mempertanyakan apakah 4 dimensi WLI dari teori Barat valid untuk konteks Indonesia.",
};

// ─── Constants ────────────────────────────────────────────────────────────────
const LEVEL_OPTIONS = [
  { value: "Skripsi S1",     icon: "🎓", desc: "Standar skripsi sarjana" },
  { value: "Tesis S2",       icon: "📖", desc: "Standar tesis magister" },
  { value: "Disertasi S3",   icon: "🏛️", desc: "Standar doktoral" },
  { value: "Artikel Jurnal", icon: "📄", desc: "Standar jurnal nasional/internasional" },
  { value: "Proposal Hibah", icon: "🏆", desc: "Standar proposal dana riset" },
  { value: "Book Chapter",   icon: "📕", desc: "Standar buku/monograf" },
];

const METODE_OPTIONS = [
  "Kuantitatif Survei (SEM/Regresi)", "Kuantitatif Eksperimen",
  "Kualitatif (Fenomenologi/Grounded Theory)", "Kualitatif (Studi Kasus)",
  "Mixed Methods", "Systematic Literature Review", "Bibliometrik", "Action Research",
];

const SELF_LABELS: Record<number, string> = { 1: "Lemah", 2: "Cukup", 3: "Kuat", 4: "Sangat Kuat" };
const SELF_COLORS: Record<number, string> = {
  1: "border-red-400/50 bg-red-50/60 dark:bg-red-950/20 text-red-700 dark:text-red-300",
  2: "border-amber-400/50 bg-amber-50/60 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300",
  3: "border-emerald-400/50 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300",
  4: "border-blue-400/50 bg-blue-50/60 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300",
};

const SECTION_COLORS: Record<string, string> = {
  "SCORECARD":            "border-l-blue-400    bg-blue-50/60    dark:bg-blue-950/20",
  "RELEVANSI":            "border-l-indigo-400  bg-indigo-50/60  dark:bg-indigo-950/20",
  "TINJAUAN":             "border-l-violet-400  bg-violet-50/60  dark:bg-violet-950/20",
  "KERANGKA":             "border-l-purple-400  bg-purple-50/60  dark:bg-purple-950/20",
  "METODOLOGI":           "border-l-fuchsia-400 bg-fuchsia-50/60 dark:bg-fuchsia-950/20",
  "KUALITAS DATA":        "border-l-rose-400    bg-rose-50/60    dark:bg-rose-950/20",
  "ANALISIS":             "border-l-orange-400  bg-orange-50/60  dark:bg-orange-950/20",
  "PEMBAHASAN":           "border-l-amber-400   bg-amber-50/60   dark:bg-amber-950/20",
  "KONTRIBUSI":           "border-l-yellow-400  bg-yellow-50/60  dark:bg-yellow-950/20",
  "PENULISAN":            "border-l-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/20",
  "KELAYAKAN":            "border-l-teal-400    bg-teal-50/60    dark:bg-teal-950/20",
  "SELF-ASSESSMENT GAP":  "border-l-sky-400     bg-sky-50/60     dark:bg-sky-950/20",
  "CRITICAL":             "border-l-red-500     bg-red-50/70     dark:bg-red-950/30",
  "PRIORITY":             "border-l-orange-400  bg-orange-50/60  dark:bg-orange-950/20",
  "VERDICT":              "border-l-teal-500    bg-teal-50/70    dark:bg-teal-950/30",
};

function ParsedAudit({ text }: { text: string }) {
  const lines = text.split("\n");
  const sections: Array<{ header: string | null; body: string[]; color: string }> = [];
  let cur: { header: string | null; body: string[]; color: string } = { header: null, body: [], color: "" };
  for (const line of lines) {
    const m = line.match(/^\*\*(.+?)\*\*/);
    if (m && line.trim().startsWith("**")) {
      if (cur.body.length > 0 || cur.header) sections.push(cur);
      const key = Object.keys(SECTION_COLORS).find(k => m[1].toUpperCase().includes(k)) || "";
      cur = { header: m[1], body: [], color: SECTION_COLORS[key] || "border-l-slate-400 bg-slate-50/60 dark:bg-slate-950/20" };
    } else { cur.body.push(line); }
  }
  if (cur.body.length > 0 || cur.header) sections.push(cur);
  if (sections.length <= 1) return <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5">{text}</pre>;
  return (
    <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
      {sections.map((s, i) => (
        <div key={i} className={cn("rounded-xl border-l-4 px-4 py-3", s.color)}>
          {s.header && <p className="text-xs font-bold text-foreground/90 mb-1.5 uppercase tracking-wide">{s.header}</p>}
          <pre className="text-xs text-foreground/75 whitespace-pre-wrap font-sans leading-relaxed">{s.body.join("\n").trim()}</pre>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export function AuditNaskahAkademik({ nextStep }: { nextStep?: { title: string; href: string } }) {
  const [level, setLevel] = useState<string>("");
  const [bidangIlmu, setBidangIlmu] = useState<string>("");
  const [metode, setMetode] = useState<string>("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [selfScores, setSelfScores] = useState<Record<string, number>>({});
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [formOpen, setFormOpen] = useState(true);
  const [selfOpen, setSelfOpen] = useState(false);
  const [rubrikOpen, setRubrikOpen] = useState(true);
  const { result: aiResult, phase: aiPhase, error: aiError, agentLabel, run: runAI, reset: resetAI } = useAIStream();

  const setSavedOutputs = useStudioStore(s => s.setSavedOutputs);
  const savedOutputs    = useStudioStore(s => s.savedOutputs);
  const markComplete    = useStudioStore(s => s.markToolComplete);

  const f    = (id: string) => fields[id] || "";
  const setF = (id: string, v: string) => { setFields(prev => ({ ...prev, [id]: v })); setPrompt(null); };

  const setSelf = (id: string, v: number) => {
    setSelfScores(prev => prev[id] === v ? (({ [id]: _, ...rest }) => rest)(prev) : { ...prev, [id]: v });
  };

  const fillExample = () => {
    setLevel(EXAMPLE_AKADEMIK.level);
    setBidangIlmu(EXAMPLE_AKADEMIK.bidang);
    setMetode(EXAMPLE_AKADEMIK.metode);
    setFields({
      judul:    EXAMPLE_AKADEMIK.judul,
      bidang:   EXAMPLE_AKADEMIK.bidang,
      target:   EXAMPLE_AKADEMIK.target,
      abstrak:  EXAMPLE_AKADEMIK.abstrak,
      variabel: EXAMPLE_AKADEMIK.variabel,
      novelty:  EXAMPLE_AKADEMIK.novelty,
      sampel:   EXAMPLE_AKADEMIK.sampel,
      analisis: EXAMPLE_AKADEMIK.analisis,
      status:   EXAMPLE_AKADEMIK.status,
      weakness: EXAMPLE_AKADEMIK.weakness,
    });
    setPrompt(null);
  };

  const weights = level ? (WEIGHTS_BY_LEVEL[level] || {}) : {};
  const canGenerate = !!level && !!f("judul") && !!f("bidang");
  const hasSelf = Object.keys(selfScores).length > 0;

  const buildPrompt = (): string => {
    const selfBlock = hasSelf
      ? `\nSELF-ASSESSMENT DARI PENELITI (sebelum audit AI):\n${AUDIT_DIMENSIONS.map(d => selfScores[d.id] ? `- ${d.label}: ${SELF_LABELS[selfScores[d.id]]} (${selfScores[d.id]}/4)` : null).filter(Boolean).join("\n")}\n`
      : "";
    const weightBlock = level && WEIGHTS_BY_LEVEL[level]
      ? `\nPROFIL PRIORITAS LEVEL "${level}":\n${AUDIT_DIMENSIONS.map(d => `- ${d.label}: ${(weights[d.id] as Weight) || "STANDARD"}`).join("\n")}\n`
      : "";
    const bidangBlock = bidangIlmu
      ? `\nBIDANG ILMU: ${bidangIlmu} — sesuaikan standar evaluasi dengan konvensi dan norma bidang ini.`
      : "";

    return `Bertindaklah sebagai Tim Reviewer Senior yang telah mengevaluasi ribuan naskah akademik di jurnal bereputasi dan komite penguji pascasarjana internasional. Lakukan AUDIT AKADEMIK KOMPREHENSIF dengan standar tertinggi bidangnya.

══════════════════════════════════════════════
PROFIL NASKAH AKADEMIK
══════════════════════════════════════════════
Level / Tipe     : ${level || "—"}
Judul            : ${f("judul") || "—"}
Bidang / Program : ${f("bidang") || "—"}
Metode           : ${metode || "—"}
Target Publikasi : ${f("target") || "—"}
${bidangBlock}
${weightBlock}
ABSTRAK / RINGKASAN:
${f("abstrak") || "—"}

VARIABEL / KONSTRUK UTAMA:
${f("variabel") || "—"}

SAMPEL & TEKNIK PENGAMBILAN DATA:
${f("sampel") || "—"}

TEKNIK ANALISIS:
${f("analisis") || "—"}

KONTRIBUSI / NOVELTY YANG DIKLAIM:
${f("novelty") || "—"}

BAGIAN YANG SUDAH SELESAI:
${f("status") || "—"}

KELEMAHAN YANG DIKETAHUI PENELITI:
${f("weakness") || "tidak disebutkan"}
${selfBlock}
══════════════════════════════════════════════

Lakukan audit menyeluruh (WAJIB header bold **NAMA SEKSI**):

**SCORECARD AKADEMIK**
Buat tabel skor 10 dimensi (format: Dimensi | Prioritas Level | Skor /10 | Keterangan Singkat):
${AUDIT_DIMENSIONS.map(d => `- ${d.label} [${(weights[d.id] as Weight) || "STANDARD"}]`).join("\n")}
TOTAL: [X/100] | WEIGHTED SCORE: [X/100 berdasarkan bobot ${level}]
KATEGORI: [SIAP PUBLIKASI ≥85 / MINOR REVISION 70–84 / MAJOR REVISION 50–69 / BELUM LAYAK <50]

**RELEVANSI & POSISI RISET**
Evaluasi 4 sub-kriteria:
→ Kejelasan gap di literatur terdahulu
→ Urgensitas dan relevansi praktis saat ini
→ Spesifisitas pertanyaan penelitian
→ Scope yang realistis dan dapat diselesaikan
Apakah RQ ini worth studying saat ini, dan mengapa:

**TINJAUAN LITERATUR**
Evaluasi 4 sub-kriteria:
→ Ketercakupan sumber primer & sekunder
→ Kemutakhiran referensi (≥70% dalam 10 tahun)
→ Kualitas sintesis kritis (bukan sekadar daftar ringkasan)
→ Koherensi narrative dengan RQ
Referensi kunci yang kemungkinan terlewat:

**KERANGKA TEORITIS**
Evaluasi 4 sub-kriteria:
→ Kesesuaian teori dengan fenomena yang diteliti
→ Kelengkapan model konseptual / kerangka berpikir
→ Justifikasi pemilihan teori vs alternatif yang ada
→ Koherensi hubungan antar konstruk
Pertanyaan yang reviewer jurnal pasti ajukan soal kerangka teori ini:

**METODOLOGI**
Evaluasi 4 sub-kriteria:
→ Kesesuaian desain penelitian dengan RQ
→ Ketepatan teknik dan kriteria sampling
→ Rigor prosedur pengumpulan data
→ Mitigasi potensi bias metodologis
Celah metodologis yang paling berisiko ditolak reviewer:

**KUALITAS DATA & INSTRUMEN**
Evaluasi 4 sub-kriteria:
→ Bukti validitas & reliabilitas instrumen (nilai AVE, CR, outer loading, atau setara)
→ Kecukupan jumlah dan diversitas data
→ Triangulasi atau validasi silang
→ Transparansi prosedur
Masalah measurement yang harus diselesaikan sebelum submit:

**ANALISIS & KEKRITISAN**
Evaluasi 4 sub-kriteria berdasarkan metode "${metode || "yang digunakan"}":
→ Kekakuan teknis — nilai fit, threshold, prosedur yang benar
→ Interpretasi output yang akurat & tepat
→ Konsistensi analisis dengan RQ
→ Kedalaman melampaui deskripsi — kritik analitik yang sesungguhnya
Kesalahan teknis yang umum terjadi pada metode ini dan apakah ada indikasinya:

**PEMBAHASAN & ARGUMEN**
Evaluasi 4 sub-kriteria:
→ Komparasi aktif dengan literatur (bukan hanya "sejalan dengan...")
→ Penjelasan temuan tidak terduga atau kontradiktif
→ Implikasi teoritis yang eksplisit dan kontributif
→ Implikasi praktis yang realistis dan actionable
Perbedaan kritis antara pembahasan yang baik dan yang hanya deskriptif pada konteks ini:

**KONTRIBUSI & NOVELTY**
Evaluasi 4 sub-kriteria:
→ Klaim kontribusi yang spesifik dan dapat diverifikasi
→ Diferensiasi nyata dari penelitian serupa yang sudah ada
→ Signifikansi kontribusi untuk bidang ${f("bidang") || "ini"}
→ Jenis novelty: metode, teori, konteks, atau temuan empiris baru
Verdict jujur: apakah ini benar-benar novelty atau sekadar replikasi dengan konteks berbeda:

**PENULISAN & INTEGRITAS AKADEMIK**
Evaluasi 4 sub-kriteria:
→ Kualitas bahasa ilmiah formal
→ Konsistensi gaya sitasi dan format referensi
→ Estimasi similarity rate dan risiko plagiarism
→ Kepatuhan standar etika penelitian
Red flags penulisan yang akan langsung ditolak editor:

**KELAYAKAN PUBLIKASI/KELULUSAN**
Penilaian holistik kesiapan untuk ${f("target") || level || "tujuan yang ditentukan"}:
→ Kelengkapan struktur
→ Konsistensi internal antar bab/seksi
→ Kesiapan untuk audience target
→ Kekuatan klaim vs tuntutan standar
Apa satu hal terpenting yang masih harus diselesaikan:
${hasSelf ? `
**SELF-ASSESSMENT GAP ANALYSIS**
Bandingkan penilaian peneliti dengan penilaian AI:
- Dimensi di mana peneliti underestimate kekuatannya (lebih baik dari yang disadari)
- Dimensi di mana peneliti overestimate (masalah yang belum disadari)
- Blind spot terbesar berdasarkan gap ini
- Kesimpulan: apakah peneliti punya accurate self-perception tentang karyanya?
` : ""}
**CRITICAL BLOCKERS**
Masalah KRITIS yang WAJIB diselesaikan sebelum submit/sidang:
BLOCKER 1 [FATAL — reviewer pasti menolak]: ...
BLOCKER 2 [FATAL]: ...
BLOCKER 3 [SERIUS — major revision]: ...
BLOCKER 4 [SERIUS]: ...
BLOCKER 5 [MODERAT]: ...

**PRIORITY REVISION ROADMAP**
R1 [KRITIS — selesaikan sekarang juga]: ...
R2 [TINGGI — sebelum submit]: ...
R3 [SEDANG — selama proses revisi]: ...
R4 [RENDAH — polish & language]: ...
R5 [OPSIONAL — value add]: ...

**VERDICT**
KEPUTUSAN REVIEWER: [ACCEPT / MINOR REVISION / MAJOR REVISION / REJECT — REVISE & RESUBMIT]
Justifikasi 4 kalimat dari perspektif reviewer:
Rekomendasi jurnal/venue (3 spesifik dengan reasoning singkat kenapa match):
1. [Nama Jurnal/Venue] — [alasan]
2. [Nama Jurnal/Venue] — [alasan]
3. [Nama Jurnal/Venue] — [alasan]
Estimasi waktu revisi yang realistis:`;
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const p = buildPrompt();
      setPrompt(p);
      setGenerating(false);
      setFormOpen(false);
      setSelfOpen(false);
      const prev = savedOutputs["audit-naskah-akademik"] || [];
      setSavedOutputs("audit-naskah-akademik", [{ text: p, timestamp: Date.now() }, ...prev].slice(0, 3));
      markComplete("audit-naskah-akademik");
    }, 220);
  };

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-5">

      {/* ── Header ── */}
      <div className="rounded-2xl overflow-hidden border border-blue-200/60 dark:border-blue-800/40">
        <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 px-6 py-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -translate-y-10 translate-x-10" />
          <div className="absolute bottom-0 left-20 w-24 h-24 rounded-full bg-white/5 translate-y-8" />
          <div className="relative flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-3xl shrink-0">📋</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200/80">Academic Manuscript Audit System</p>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/15 text-white font-bold border border-white/20">10 Dimensi × 4 Sub-Kriteria</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Audit Naskah Akademik</h2>
              <p className="text-sm text-blue-100/80 leading-relaxed">
                Simulasi peer review dari Skripsi S1 hingga Scopus Q1. Weighted scoring per level, bidang ilmu, self-assessment gap analysis, dan 3 rekomendasi jurnal.
              </p>
            </div>
            <button
              onClick={fillExample}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl bg-white/15 text-white border border-white/25 hover:bg-white/25 transition-colors font-semibold shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />⚡ Coba Contoh
            </button>
          </div>
          <div className="relative mt-4 flex gap-0.5">
            {AUDIT_DIMENSIONS.map(d => <div key={d.id} title={d.label} className="h-1 flex-1 rounded-full bg-white/20" />)}
          </div>
        </div>
      </div>

      {/* ── Rubric Preview ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button onClick={() => setRubrikOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/30 border-b border-border/50 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-500 shrink-0" />
            <p className="text-sm font-semibold text-foreground">10 Dimensi × 4 Sub-Kriteria</p>
            {level && <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 font-bold border border-blue-400/20">Bobot {level}</span>}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground">Total skor /100</span>
            {rubrikOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
          </div>
        </button>
        <AnimatePresence initial={false}>
          {rubrikOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AUDIT_DIMENSIONS.map((d, i) => {
                  const w = weights[d.id] as Weight | undefined;
                  return (
                    <div key={d.id} className="p-3 rounded-xl bg-muted/30 border border-border/40">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm shrink-0 leading-none">{d.icon}</span>
                          <div>
                            <span className="text-[9px] text-muted-foreground/60 font-bold">#{i+1}</span>
                            <p className="text-xs font-bold text-foreground leading-tight">{d.label}</p>
                          </div>
                        </div>
                        {w && <span className={cn("text-[9px] px-1.5 py-0.5 rounded-full border font-bold shrink-0", WEIGHT_STYLE[w as Weight])}>{w as string}</span>}
                      </div>
                      <ul className="space-y-0.5">
                        {d.sub.map((s, si) => (
                          <li key={si} className="flex items-start gap-1.5">
                            <span className="text-[9px] text-blue-500 font-bold shrink-0 mt-0.5">{si + 1}.</span>
                            <span className="text-[10px] text-muted-foreground leading-snug">{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Self-Assessment ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button onClick={() => setSelfOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/20 hover:bg-muted/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="text-lg">🪞</span>
            <div className="text-left">
              <p className="text-xs font-bold text-foreground">Self-Assessment Peneliti <span className="font-normal text-muted-foreground">(Opsional)</span></p>
              <p className="text-[10px] text-muted-foreground">Nilai dimensi mana yang Anda rasa kuat/lemah → AI akan analisis gap dan blind spot</p>
            </div>
            {hasSelf && <span className="text-[9px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-400/30 font-bold">{Object.keys(selfScores).length} dinilai</span>}
          </div>
          {selfOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>
        <AnimatePresence initial={false}>
          {selfOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
              <div className="p-4">
                <p className="text-[10px] text-muted-foreground mb-3">Nilai diri sendiri sebelum AI menilai. AI akan membandingkan, mendeteksi blind spot, dan menilai apakah self-perception Anda akurat.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AUDIT_DIMENSIONS.map(d => (
                    <div key={d.id} className="p-2.5 rounded-xl border border-border/40 bg-muted/20">
                      <p className="text-[10px] font-bold text-foreground mb-1.5">{d.icon} {d.label}</p>
                      <div className="flex gap-1">
                        {[1,2,3,4].map(v => (
                          <button key={v} onClick={() => setSelf(d.id, v)}
                            className={cn("flex-1 text-[9px] py-1 rounded-lg border font-bold transition-all",
                              selfScores[d.id] === v ? SELF_COLORS[v] : "bg-muted/30 border-border/40 text-muted-foreground/60 hover:border-slate-400"
                            )}>
                            {SELF_LABELS[v]}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {hasSelf && <button onClick={() => setSelfScores({})} className="mt-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors">↩ Reset semua penilaian</button>}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Form ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button onClick={() => setFormOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-3">
            <span className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0", prompt ? "bg-emerald-600 text-white" : "bg-blue-600 text-white")}>
              {prompt ? "✓" : "📋"}
            </span>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Data Naskah Akademik</p>
              <p className="text-sm font-semibold text-foreground">{f("judul") ? `"${f("judul").slice(0, 50)}${f("judul").length > 50 ? "…" : ""}"` : "Isi detail naskah untuk diaudit"}</p>
            </div>
          </div>
          {formOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>

        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
              <div className="p-5 space-y-6">

                {/* Level */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Level / Tipe Naskah *</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {LEVEL_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => { setLevel(opt.value); setPrompt(null); }}
                        className={cn("flex items-start gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all",
                          level === opt.value ? "bg-blue-600/10 border-blue-500/50 shadow-sm" : "bg-muted/30 border-border/50 hover:border-blue-400/40"
                        )}>
                        <span className="text-lg leading-none shrink-0">{opt.icon}</span>
                        <div>
                          <p className={cn("text-xs font-bold leading-snug", level === opt.value ? "text-blue-700 dark:text-blue-300" : "text-foreground")}>{opt.value}</p>
                          <p className="text-[10px] text-muted-foreground">{opt.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  {level && WEIGHTS_BY_LEVEL[level] && (
                    <div className="mt-2.5 p-3 rounded-xl bg-blue-950/30 border border-blue-800/40">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-blue-400/70 mb-1.5">Profil bobot penilaian — {level}</p>
                      <div className="flex flex-wrap gap-1">
                        {AUDIT_DIMENSIONS.map(d => {
                          const w = WEIGHTS_BY_LEVEL[level]?.[d.id] as Weight;
                          return (
                            <span key={d.id} className={cn("text-[9px] px-1.5 py-0.5 rounded-full border font-semibold", WEIGHT_STYLE[w])}>
                              {d.icon} {d.label.split(" ")[0]} · {w}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bidang Ilmu */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Bidang Ilmu <span className="font-normal text-muted-foreground">(menyesuaikan standar evaluasi)</span></p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {BIDANG_OPTIONS.map(b => (
                      <button key={b.value} onClick={() => { setBidangIlmu(b.value); setF("bidang", b.value); setPrompt(null); }}
                        className={cn("flex items-start gap-2 px-3 py-2.5 rounded-xl border text-left transition-all",
                          bidangIlmu === b.value ? "bg-indigo-600/10 border-indigo-500/50 shadow-sm" : "bg-muted/30 border-border/50 hover:border-indigo-400/40"
                        )}>
                        <span className="text-base leading-none shrink-0">{b.icon}</span>
                        <div>
                          <p className={cn("text-xs font-bold leading-snug", bidangIlmu === b.value ? "text-indigo-700 dark:text-indigo-300" : "text-foreground")}>{b.value}</p>
                          <p className="text-[9px] text-muted-foreground leading-snug">{b.hint}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Identitas */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">1</span>Identitas Naskah
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Judul *</label>
                      <input value={f("judul")} onChange={e => setF("judul", e.target.value)} placeholder="Judul lengkap naskah akademik..." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Program Studi / Disiplin Ilmu Spesifik *</label>
                      <input value={f("bidang")} onChange={e => setF("bidang", e.target.value)} placeholder="Contoh: Manajemen SDM, Teknik Informatika, Psikologi Pendidikan, Farmasi Klinik" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Target Publikasi / Kelulusan</label>
                      <input value={f("target")} onChange={e => setF("target", e.target.value)} placeholder="Contoh: SINTA 1 (Jurnal Manajemen Indonesia), Sidang Oktober 2025, Scopus Q2" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Inti Penelitian */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">2</span>Inti Penelitian
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Abstrak / Ringkasan <span className="font-normal text-muted-foreground">(tempel abstrak asli jika ada)</span></label>
                      <textarea rows={6} value={f("abstrak")} onChange={e => setF("abstrak", e.target.value)} placeholder="Tempel abstrak lengkap atau ringkasan isi naskah. Semakin detail, semakin akurat penilaiannya..." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Variabel / Konstruk Utama</label>
                      <input value={f("variabel")} onChange={e => setF("variabel", e.target.value)} placeholder="Contoh: X1=Work From Home → M=Work Engagement → Y=Kreativitas. Sebutkan dimensi & jumlah item." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Kontribusi / Novelty yang Diklaim</label>
                      <textarea rows={2} value={f("novelty")} onChange={e => setF("novelty", e.target.value)} placeholder="Apa yang benar-benar baru? Novelty teori, metode, konteks, atau temuan empiris? Sebutkan secara spesifik." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Metodologi */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">3</span>Metodologi & Data
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-2">Metode Penelitian</label>
                      <div className="flex flex-wrap gap-1.5">
                        {METODE_OPTIONS.map(m => (
                          <button key={m} onClick={() => { setMetode(m); setPrompt(null); }}
                            className={cn("text-xs px-2.5 py-1 rounded-full border font-medium transition-all",
                              metode === m ? "bg-blue-600/10 border-blue-500/50 text-blue-700 dark:text-blue-300" : "bg-muted/30 border-border/50 text-muted-foreground hover:border-blue-400/40"
                            )}>{m}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Sampel & Teknik Pengambilan Data</label>
                      <input value={f("sampel")} onChange={e => setF("sampel", e.target.value)} placeholder="Contoh: 312 karyawan startup Jakarta-Bandung, proportionate stratified random, Slovin 5%, uji Cohen power 80%" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Teknik Analisis</label>
                      <input value={f("analisis")} onChange={e => setF("analisis", e.target.value)} placeholder="Contoh: SEM-PLS SmartPLS 4.0, mediasi bootstrapping 5000 resampling, HTMT <0.85" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Status */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">4</span>Status & Kekhawatiran
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Bagian yang Sudah Selesai & Catatan Pembimbing</label>
                      <input value={f("status")} onChange={e => setF("status", e.target.value)} placeholder="Contoh: Bab 1–4 selesai, Bab 5 draft 70%. Pembimbing: 'pembahasan terlalu deskriptif, perkuat novelty.'" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Kelemahan yang Sudah Anda Sadari</label>
                      <textarea rows={3} value={f("weakness")} onChange={e => setF("weakness", e.target.value)}
                        placeholder={`Jujurlah — semakin akurat self-diagnosis, semakin tajam audit.\nContoh:\n- AVE variabel X = 0.44 (di bawah 0.5)\n- Referensi Digital Fatigue tipis setelah 2020\n- Tidak yakin kontribusi cukup novel untuk Scopus`}
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                {!canGenerate && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/60 dark:border-blue-700/30">
                    <AlertTriangle className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-800 dark:text-blue-200">Wajib isi: <strong>Level</strong>, <strong>Judul</strong>, dan <strong>Program Studi / Bidang</strong>.</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Generate ── */}
      {!prompt && (
        <button onClick={handleGenerate} disabled={!canGenerate || generating}
          className={cn("w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-base transition-all duration-200",
            canGenerate ? "bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white shadow-xl shadow-blue-500/20" : "bg-muted text-muted-foreground cursor-not-allowed",
            generating && "opacity-70 cursor-wait"
          )}>
          <GraduationCap className="w-5 h-5" />
          {generating ? "Menganalisis..." : `Generate Audit${hasSelf ? " + Self-Assessment Gap" : ""}${bidangIlmu ? ` (${bidangIlmu.split(" ")[0]})` : ""}`}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-blue-200/60 dark:border-blue-800/40 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl shrink-0">📋</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-blue-200/80 font-semibold uppercase tracking-wider">Laporan Audit — Peer Review Akademik</p>
                  <p className="text-sm font-bold text-white truncate">{f("judul")?.slice(0,40) || "Naskah Akademik"}{(f("judul")?.length || 0) > 40 ? "…" : ""} · {level}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => setShowRaw(v => !v)} className="text-[10px] px-2 py-1 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-colors">{showRaw ? "Terformat" : "Raw"}</button>
                <button onClick={() => { setPrompt(null); setFormOpen(true); }} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-white/80 hover:bg-white/20 transition-colors"><RotateCcw className="w-3 h-3" /> Ubah</button>
                <button onClick={handleCopy} className={cn("flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold transition-all", copied ? "bg-emerald-500 text-white" : "bg-white text-blue-700 hover:bg-white/90")}>
                  {copied ? <><Check className="w-3.5 h-3.5" />Tersalin!</> : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
                </button>
              </div>
            </div>
            <div className="bg-slate-950">
              {showRaw ? <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5 max-h-[600px] overflow-y-auto">{prompt}</pre> : <ParsedAudit text={prompt} />}
            </div>
            <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
              {["Scorecard Berbobot", "10 Dimensi × 4 Sub-Kriteria", hasSelf && "Self-Assessment Gap", "Critical Blockers", "Revision Roadmap", "Verdict + 3 Rekomendasi Jurnal"].filter(Boolean).map((s, i) => (
                <span key={String(s)} className="flex items-center gap-1 text-[10px] whitespace-nowrap text-slate-400 font-medium">
                  <span className="text-blue-400 font-bold">{i+1}.</span>{s}{i < 5 && <span className="ml-1 text-slate-600">·</span>}
                </span>
              ))}
            </div>
            <div className="px-5 py-4 bg-slate-900/60 border-t border-slate-800 flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Zap className="w-4 h-4 text-blue-400 shrink-0" />
                <p className="text-xs text-slate-400 truncate">Jalankan langsung di sini atau salin ke ChatGPT / Claude</p>
              </div>
              <button
                onClick={() => prompt && runAI(prompt)}
                disabled={aiPhase === 'creating' || aiPhase === 'streaming'}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all shrink-0"
              >
                <Zap className="w-3 h-3" />
                {aiPhase === 'creating' || aiPhase === 'streaming' ? 'Berjalan…' : 'Jalankan dengan AI'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Result Panel */}
      {aiPhase !== 'idle' && (
        <AIResultPanel
          result={aiResult}
          phase={aiPhase}
          error={aiError}
          agentLabel={agentLabel}
          onReset={resetAI}
          toolTitle="Audit Naskah Akademik"
        />
      )}
    </div>
  );
}
