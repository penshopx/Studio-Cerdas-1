import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap, Copy, Check, RotateCcw, ChevronDown, ChevronUp,
  AlertTriangle, CheckCircle2, BookMarked, Zap, BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/lib/store";

// ─── Audit Dimensions ─────────────────────────────────────────────────────────
const AUDIT_DIMENSIONS = [
  { id: "gap",       icon: "🎯", label: "Relevansi & Posisi Riset",   desc: "Kejelasan gap penelitian, urgensi, dan signifikansi kontribusi.", color: "blue" },
  { id: "litrev",    icon: "📚", label: "Tinjauan Literatur",         desc: "Ketercakupan, kemutakhiran referensi, dan kualitas sintesis.", color: "indigo" },
  { id: "teori",     icon: "🔭", label: "Kerangka Teoritis",          desc: "Kesesuaian teori, model konseptual, dan hubungan antar konstruk.", color: "violet" },
  { id: "metode",    icon: "🔬", label: "Desain Metodologi",          desc: "Kesesuaian desain, validitas, reliabilitas, dan rigor prosedural.", color: "purple" },
  { id: "data",      icon: "📊", label: "Kualitas Data & Instrumen",  desc: "Ketepatan instrumen, triangulasi, dan integritas data.", color: "fuchsia" },
  { id: "analisis",  icon: "🧮", label: "Analisis & Kekritisan",      desc: "Kedalaman analisis, keakuratan teknis, dan interpretasi yang tepat.", color: "rose" },
  { id: "pembahasan",icon: "💬", label: "Pembahasan & Argumen",       desc: "Ketajaman interpretasi, komparasi dengan literatur, implikasi.", color: "orange" },
  { id: "novelty",   icon: "✨", label: "Kontribusi & Novelty",       desc: "Kejelasan dan signifikansi kontribusi orisinal terhadap ilmu pengetahuan.", color: "amber" },
  { id: "penulisan", icon: "✏️", label: "Penulisan & Integritas",     desc: "Kualitas bahasa ilmiah, konsistensi sitasi, etika penelitian.", color: "emerald" },
  { id: "layak",     icon: "🏆", label: "Kelayakan Publikasi/Lulus",  desc: "Kesiapan keseluruhan untuk sidang, jurnal, atau konferensi.", color: "teal" },
];

const LEVEL_OPTIONS = [
  { value: "Skripsi S1",       icon: "🎓", desc: "Standar skripsi sarjana" },
  { value: "Tesis S2",         icon: "📖", desc: "Standar tesis magister" },
  { value: "Disertasi S3",     icon: "🏛️", desc: "Standar doktoral" },
  { value: "Artikel Jurnal",   icon: "📄", desc: "Standar jurnal nasional/internasional" },
  { value: "Proposal Hibah",   icon: "🏆", desc: "Standar proposal dana riset" },
  { value: "Book Chapter",     icon: "📕", desc: "Standar buku/monograf" },
];

const METODE_OPTIONS = [
  "Kuantitatif Survei (SEM/Regresi)",
  "Kuantitatif Eksperimen",
  "Kualitatif (Fenomenologi/Grounded Theory)",
  "Kualitatif (Studi Kasus)",
  "Mixed Methods",
  "Systematic Literature Review",
  "Bibliometrik",
  "Action Research",
];

const VERDICT_COLORS: Record<string, string> = {
  "ACCEPT":               "text-emerald-600 bg-emerald-50 border-emerald-300",
  "MINOR REVISION":       "text-blue-600 bg-blue-50 border-blue-300",
  "MAJOR REVISION":       "text-amber-600 bg-amber-50 border-amber-300",
  "REJECT / NOT YET":    "text-red-600 bg-red-50 border-red-300",
};

const SECTION_COLORS: Record<string, string> = {
  "SCORECARD":            "border-l-blue-400    bg-blue-50/60    dark:bg-blue-950/20",
  "RELEVANSI":            "border-l-indigo-400  bg-indigo-50/60  dark:bg-indigo-950/20",
  "TINJAUAN LITERATUR":   "border-l-violet-400  bg-violet-50/60  dark:bg-violet-950/20",
  "KERANGKA TEORITIS":    "border-l-purple-400  bg-purple-50/60  dark:bg-purple-950/20",
  "METODOLOGI":           "border-l-fuchsia-400 bg-fuchsia-50/60 dark:bg-fuchsia-950/20",
  "KUALITAS DATA":        "border-l-rose-400    bg-rose-50/60    dark:bg-rose-950/20",
  "ANALISIS":             "border-l-orange-400  bg-orange-50/60  dark:bg-orange-950/20",
  "PEMBAHASAN":           "border-l-amber-400   bg-amber-50/60   dark:bg-amber-950/20",
  "KONTRIBUSI":           "border-l-yellow-400  bg-yellow-50/60  dark:bg-yellow-950/20",
  "PENULISAN":            "border-l-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/20",
  "KELAYAKAN":            "border-l-teal-400    bg-teal-50/60    dark:bg-teal-950/20",
  "CRITICAL":             "border-l-red-500     bg-red-50/60     dark:bg-red-950/20",
  "PRIORITY":             "border-l-orange-400  bg-orange-50/60  dark:bg-orange-950/20",
  "VERDICT":              "border-l-teal-500    bg-teal-50/60    dark:bg-teal-950/20",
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
    } else {
      cur.body.push(line);
    }
  }
  if (cur.body.length > 0 || cur.header) sections.push(cur);

  if (sections.length <= 1) {
    return <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5">{text}</pre>;
  }

  return (
    <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
      {sections.map((s, i) => (
        <div key={i} className={cn("rounded-xl border-l-4 px-4 py-3", s.color)}>
          {s.header && <p className="text-xs font-bold text-foreground/90 mb-1.5 uppercase tracking-wide">{s.header}</p>}
          <pre className="text-xs text-foreground/75 whitespace-pre-wrap font-sans leading-relaxed">
            {s.body.join("\n").trim()}
          </pre>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export function AuditNaskahAkademik({ nextStep }: { nextStep?: { title: string; href: string } }) {
  const [level, setLevel] = useState<string>("");
  const [metode, setMetode] = useState<string>("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [formOpen, setFormOpen] = useState(true);

  const setSavedOutputs = useStudioStore(s => s.setSavedOutputs);
  const savedOutputs    = useStudioStore(s => s.savedOutputs);
  const markComplete    = useStudioStore(s => s.markToolComplete);

  const f  = (id: string) => fields[id] || "";
  const setF = (id: string, v: string) => { setFields(prev => ({ ...prev, [id]: v })); setPrompt(null); };

  const canGenerate = !!level && !!f("judul") && !!f("bidang");

  const buildPrompt = (): string => `Bertindaklah sebagai Tim Reviewer Senior yang telah mengevaluasi ribuan naskah akademik di berbagai jurnal bereputasi dan komite penguji pascasarjana. Lakukan AUDIT AKADEMIK KOMPREHENSIF terhadap naskah berikut dengan standar tertinggi bidangnya.

══════════════════════════════════════════════
PROFIL NASKAH AKADEMIK
══════════════════════════════════════════════
Level / Tipe     : ${level || "—"}
Judul            : ${f("judul") || "—"}
Bidang / Program : ${f("bidang") || "—"}
Metode Penelitian: ${metode || f("metode_manual") || "—"}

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

TARGET PUBLIKASI / KELULUSAN:
${f("target") || "—"}

BAGIAN YANG SUDAH SELESAI:
${f("status") || "—"}

KEKHAWATIRAN / KELEMAHAN YANG DIKETAHUI:
${f("weakness") || "tidak disebutkan"}
══════════════════════════════════════════════

Lakukan audit menyeluruh dengan format berikut (WAJIB menggunakan header bold **NAMA SEKSI**):

**SCORECARD AKADEMIK**
Buat tabel skor 10 dimensi berikut (format: Dimensi | Skor /10 | Keterangan Singkat):
1. Relevansi & Posisi Riset
2. Tinjauan Literatur
3. Kerangka Teoritis
4. Desain Metodologi
5. Kualitas Data & Instrumen
6. Analisis & Kekritisan
7. Pembahasan & Argumen
8. Kontribusi & Novelty
9. Penulisan & Integritas Akademik
10. Kelayakan Publikasi/Kelulusan

TOTAL SKOR: [X/100]
KATEGORI: [SIAP PUBLIKASI / MINOR REVISION / MAJOR REVISION / BELUM LAYAK]

**RELEVANSI & POSISI RISET**
Evaluasi: apakah gap penelitian teridentifikasi dengan jelas? Apakah urgensi penelitian ini meyakinkan? Bagaimana penelitian ini memposisikan diri dalam lanskap literatur yang ada?

**TINJAUAN LITERATUR**
Evaluasi ketercakupan (coverage), kemutakhiran (minimum referensi 5 tahun terakhir), dan kualitas sintesis. Apakah literatur hanya dirangkum atau benar-benar disintesis secara kritis?

**KERANGKA TEORITIS**
Apakah teori yang digunakan benar-benar tepat untuk menjawab RQ? Apakah model konseptual konsisten dengan hipotesis/proposisi? Kelemahan utama kerangka teori.

**METODOLOGI**
Evaluasi kesesuaian desain penelitian dengan pertanyaan riset, rigor prosedural, ketepatan teknik sampling, dan potensi bias metodologis yang belum ditangani.

**KUALITAS DATA & INSTRUMEN**
Apakah instrumen pengukuran valid dan reliabel? Apakah ada bukti validasi instrumen? Risiko measurement error dan cara mengatasinya.

**ANALISIS & KEKRITISAN**
Evaluasi kedalaman analisis, keakuratan teknis (jika kuantitatif: nilai AVE, CR, R², f²; jika kualitatif: trustworthiness criteria), dan interpretasi yang tepat terhadap hasil.

**PEMBAHASAN & ARGUMEN**
Seberapa kritis pembahasan menginterpretasikan temuan dalam konteks literatur? Apakah penulis hanya mendeskripsi hasil atau benar-benar menganalisis dan berdebat secara ilmiah?

**KONTRIBUSI & NOVELTY**
Evaluasi klaim kontribusi orisinal: apakah benar-benar novelty atau sekadar replikasi? Seberapa signifikan kontribusinya bagi perkembangan ilmu pengetahuan di bidang ${f("bidang") || "ini"}?

**PENULISAN & INTEGRITAS AKADEMIK**
Evaluasi: (1) kualitas bahasa ilmiah, (2) konsistensi sitasi dan format referensi, (3) potensi masalah similarity/plagiarism, (4) kepatuhan standar etika penelitian.

**KELAYAKAN PUBLIKASI/KELULUSAN**
Penilaian holistik kesiapan naskah untuk ${f("target") || level || "tujuan yang ditentukan"}. Apa yang harus dipenuhi agar naskah ini diterima tanpa keberatan serius?

**CRITICAL BLOCKERS**
Identifikasi MAKSIMAL 5 masalah KRITIS yang WAJIB diselesaikan sebelum naskah bisa diajukan. Tanpa perbaikan ini, reviewer/penguji pasti menolak:
BLOCKER 1 [FATAL]: ...
BLOCKER 2 [FATAL]: ...
BLOCKER 3 [SERIUS]: ...

**PRIORITY REVISION ROADMAP**
Urutan revisi terstruktur dari paling mendesak:
R1 [KRITIS — lakukan sekarang]: ...
R2 [TINGGI — sebelum submit]: ...
R3 [SEDANG — selama revisi]: ...
R4 [RENDAH — polish akhir]: ...
R5 [OPSIONAL — value add]: ...

**VERDICT**
KEPUTUSAN REVIEWER: [ACCEPT / MINOR REVISION / MAJOR REVISION / REJECT — REVISE AND RESUBMIT]
Alasan keputusan (3–4 kalimat perspektif reviewer): ...
Rekomendasi jurnal / venue yang paling sesuai berdasarkan level kontribusi (3 rekomendasi spesifik dengan reasoning): ...
Estimasi waktu revisi yang realistis: ...`;

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const p = buildPrompt();
      setPrompt(p);
      setGenerating(false);
      setFormOpen(false);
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
            <div className="w-14 h-14 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-3xl shrink-0">
              📋
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200/80">Academic Manuscript Audit System</p>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/15 text-white font-bold border border-white/20">10 Dimensi</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Audit Naskah Akademik</h2>
              <p className="text-sm text-blue-100/80 leading-relaxed">
                Simulasi peer review dari skripsi S1 hingga artikel Scopus Q1. Dapatkan skor per dimensi, critical blockers, dan roadmap revisi terstruktur.
              </p>
            </div>
          </div>
          <div className="relative mt-4 flex gap-0.5">
            {AUDIT_DIMENSIONS.map(d => (
              <div key={d.id} title={d.label} className="h-1.5 flex-1 rounded-full bg-white/20" />
            ))}
          </div>
        </div>
      </div>

      {/* ── Rubric Preview ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <div className="px-5 py-3.5 bg-muted/30 border-b border-border/50 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-500 shrink-0" />
          <p className="text-sm font-semibold text-foreground">10 Dimensi Penilaian Akademik</p>
          <span className="ml-auto text-[10px] text-muted-foreground">Skor 1–10 per dimensi, total 100</span>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {AUDIT_DIMENSIONS.map((d, i) => (
            <div key={d.id} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-muted/30 border border-border/40">
              <span className="text-base shrink-0 leading-none mt-0.5">{d.icon}</span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[9px] font-bold text-muted-foreground/60">#{i + 1}</span>
                  <p className="text-xs font-bold text-foreground">{d.label}</p>
                </div>
                <p className="text-[10px] text-muted-foreground leading-snug">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Form Section ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button
          onClick={() => setFormOpen(v => !v)}
          className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
              prompt ? "bg-emerald-600 text-white" : "bg-blue-600 text-white"
            )}>
              {prompt ? "✓" : "📋"}
            </span>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Data Naskah Akademik</p>
              <p className="text-sm font-semibold text-foreground">
                {f("judul") ? `"${f("judul")}"` : "Isi detail naskah untuk diaudit"}
              </p>
            </div>
          </div>
          {formOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>

        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="p-5 space-y-6">

                {/* Level */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Level / Tipe Naskah *</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {LEVEL_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setLevel(opt.value); setPrompt(null); }}
                        className={cn(
                          "flex items-start gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all",
                          level === opt.value
                            ? "bg-blue-600/10 border-blue-500/50 shadow-sm"
                            : "bg-muted/30 border-border/50 hover:border-blue-400/40"
                        )}
                      >
                        <span className="text-lg leading-none shrink-0">{opt.icon}</span>
                        <div>
                          <p className={cn("text-xs font-bold leading-snug", level === opt.value ? "text-blue-700 dark:text-blue-300" : "text-foreground")}>
                            {opt.value}
                          </p>
                          <p className="text-[10px] text-muted-foreground">{opt.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Section 1: Identity */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">1</span>
                    Identitas Naskah
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Judul *</label>
                      <input
                        value={f("judul")}
                        onChange={e => setF("judul", e.target.value)}
                        placeholder="Judul lengkap naskah akademik..."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Bidang / Program Studi *</label>
                      <input
                        value={f("bidang")}
                        onChange={e => setF("bidang", e.target.value)}
                        placeholder="Contoh: Manajemen SDM, Teknik Sipil, Psikologi Pendidikan, Akuntansi Keuangan"
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">
                        Target Publikasi / Kelulusan
                      </label>
                      <input
                        value={f("target")}
                        onChange={e => setF("target", e.target.value)}
                        placeholder="Contoh: Jurnal SINTA 1 (Jurnal Manajemen Indonesia), Sidang Tesis Oktober 2025, Scopus Q2"
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Section 2: Research Core */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">2</span>
                    Inti Penelitian
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">
                        Abstrak / Ringkasan Naskah <span className="font-normal text-muted-foreground">(tempel abstrak asli jika ada)</span>
                      </label>
                      <textarea
                        rows={5}
                        value={f("abstrak")}
                        onChange={e => setF("abstrak", e.target.value)}
                        placeholder="Tempel abstrak lengkap atau ringkasan isi naskah. Semakin detail, semakin akurat penilaiannya..."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Variabel / Konstruk Utama</label>
                      <input
                        value={f("variabel")}
                        onChange={e => setF("variabel", e.target.value)}
                        placeholder="Contoh: X1=Work From Home, X2=Digital Leadership → Y=Kinerja Karyawan (Mediasi: Work Engagement)"
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Kontribusi / Novelty yang Diklaim</label>
                      <textarea
                        rows={2}
                        value={f("novelty")}
                        onChange={e => setF("novelty", e.target.value)}
                        placeholder="Contoh: Pertama kali menguji mediasi Work Engagement dalam konteks hybrid work di Indonesia pasca pandemi menggunakan CFA konfirmatori."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Section 3: Methodology */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">3</span>
                    Metodologi & Data
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-2">Metode Penelitian</label>
                      <div className="flex flex-wrap gap-1.5">
                        {METODE_OPTIONS.map(m => (
                          <button
                            key={m}
                            onClick={() => { setMetode(m); setF("metode_manual", m); setPrompt(null); }}
                            className={cn(
                              "text-xs px-2.5 py-1 rounded-full border font-medium transition-all",
                              metode === m
                                ? "bg-blue-600/10 border-blue-500/50 text-blue-700 dark:text-blue-300"
                                : "bg-muted/30 border-border/50 text-muted-foreground hover:border-blue-400/40"
                            )}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Sampel & Teknik Pengambilan Data</label>
                      <input
                        value={f("sampel")}
                        onChange={e => setF("sampel", e.target.value)}
                        placeholder="Contoh: 312 responden karyawan startup Jakarta-Bandung, proportionate stratified random sampling, Slovin 5%"
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Teknik Analisis</label>
                      <input
                        value={f("analisis")}
                        onChange={e => setF("analisis", e.target.value)}
                        placeholder="Contoh: SEM-PLS SmartPLS 4.0, mediasi bootstrapping 5000 resampling, multigroup analysis"
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Section 4: Status & Concerns */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-blue-500/20 text-blue-600 text-[9px] font-bold flex items-center justify-center">4</span>
                    Status & Kekhawatiran
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Bagian yang Sudah Selesai</label>
                      <input
                        value={f("status")}
                        onChange={e => setF("status", e.target.value)}
                        placeholder="Contoh: Bab 1–4 selesai, Bab 5 draft 80%, belum ada kesimpulan. Revisi dari pembimbing: perkuat novelty."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">
                        Kelemahan yang Sudah Anda Sadari <span className="font-normal text-muted-foreground">(jujur = audit lebih akurat)</span>
                      </label>
                      <textarea
                        rows={3}
                        value={f("weakness")}
                        onChange={e => setF("weakness", e.target.value)}
                        placeholder={`Contoh:\n- Pembimbing bilang pembahasan terlalu deskriptif\n- AVE variabel Work Engagement = 0.41 (di bawah 0.5)\n- Referensi banyak yang lebih dari 10 tahun\n- Tidak yakin apakah kontribusi cukup novel untuk SINTA 1`}
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                {!canGenerate && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/60 dark:border-blue-700/30">
                    <AlertTriangle className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-800 dark:text-blue-200">
                      Wajib isi: <strong>Level/Tipe Naskah</strong>, <strong>Judul</strong>, dan <strong>Bidang/Program Studi</strong>.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Generate Button ── */}
      {!prompt && (
        <button
          onClick={handleGenerate}
          disabled={!canGenerate || generating}
          className={cn(
            "w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-base transition-all duration-200",
            canGenerate
              ? "bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white shadow-xl shadow-blue-500/20"
              : "bg-muted text-muted-foreground cursor-not-allowed",
            generating && "opacity-70 cursor-wait"
          )}
        >
          <GraduationCap className="w-5 h-5" />
          {generating ? "Menganalisis Naskah..." : "Generate Laporan Audit Akademik"}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-blue-200/60 dark:border-blue-800/40 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-blue-700 to-indigo-700 px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl shrink-0">📋</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-blue-200/80 font-semibold uppercase tracking-wider">Laporan Audit — Peer Review Akademik</p>
                  <p className="text-sm font-bold text-white truncate">{f("judul") || "Naskah Akademik"} · {level}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => setShowRaw(v => !v)} className="text-[10px] px-2 py-1 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-colors font-medium">
                  {showRaw ? "Terformat" : "Raw"}
                </button>
                <button onClick={() => { setPrompt(null); setFormOpen(true); }} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-white/80 hover:bg-white/20 transition-colors">
                  <RotateCcw className="w-3 h-3" /> Ubah
                </button>
                <button
                  onClick={handleCopy}
                  className={cn("flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold transition-all",
                    copied ? "bg-emerald-500 text-white" : "bg-white text-blue-700 hover:bg-white/90")}
                >
                  {copied ? <><Check className="w-3.5 h-3.5" />Tersalin!</> : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
                </button>
              </div>
            </div>

            <div className="bg-slate-950">
              {showRaw
                ? <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5 max-h-[600px] overflow-y-auto">{prompt}</pre>
                : <ParsedAudit text={prompt} />}
            </div>

            <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
              {["Scorecard 10 Dimensi", "Analisis per Dimensi", "Critical Blockers", "Revision Roadmap", "Verdict + Rekomendasi Jurnal"].map((s, i) => (
                <span key={s} className="flex items-center gap-1 text-[10px] whitespace-nowrap text-slate-400 font-medium">
                  <span className="text-blue-400 font-bold">{i + 1}.</span>{s}
                  {i < 4 && <span className="ml-1 text-slate-600">·</span>}
                </span>
              ))}
            </div>

            <div className="px-5 py-4 bg-slate-900/60 border-t border-slate-800 flex items-center gap-3">
              <Zap className="w-4 h-4 text-blue-400 shrink-0" />
              <p className="text-xs text-slate-400">
                Salin prompt → paste ke <strong className="text-slate-200">ChatGPT / Gemini / Claude</strong> → dapatkan laporan audit lengkap dengan skor per dimensi, critical blockers, dan rekomendasi jurnal.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
