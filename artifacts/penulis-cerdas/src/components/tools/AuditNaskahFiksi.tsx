import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Film, Sparkles, Copy, Check, RotateCcw, ChevronDown, ChevronUp,
  AlertTriangle, Star, Clapperboard, Tv, BookOpen, Layers, Mic2, Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/lib/store";

// ─── Audit Dimensions ─────────────────────────────────────────────────────────
const AUDIT_DIMENSIONS = [
  { id: "premis",    icon: "💡", label: "Premis & Logline",           desc: "Apakah inti cerita bisa disampaikan dalam 1–2 kalimat yang memikat?" },
  { id: "struktur",  icon: "🏗️", label: "Struktur Naratif",           desc: "Arsitektur 3 babak, escalation, turning points, klimaks." },
  { id: "karakter",  icon: "🎭", label: "Kompleksitas Karakter",       desc: "Protagonist, antagonist, arc, dan motivasi yang believable." },
  { id: "konflik",   icon: "⚡", label: "Konflik & Stakes",            desc: "Eskalasi konflik, konsekuensi nyata, apa yang dipertaruhkan." },
  { id: "dialog",    icon: "🗣️", label: "Dialog & Voice",             desc: "Kealamian dialog, subtext, perbedaan suara antar karakter." },
  { id: "pacing",    icon: "⏱️", label: "Pacing & Ritme",             desc: "Tempo adegan, distribusi informasi, breathing room." },
  { id: "visual",    icon: "🎬", label: "Visualitas & Sinematik",      desc: "Show don't tell, potensi visual, daya imageabilitas." },
  { id: "tema",      icon: "🌊", label: "Tema & Resonansi Emosional", desc: "Kedalaman tematik, relevansi universal, dampak emosional." },
  { id: "orisinal",  icon: "🔮", label: "Orisinalitas & Diferensiasi", desc: "Apa yang membuat naskah ini berbeda dari ribuan naskah serupa?" },
  { id: "produksi",  icon: "🎯", label: "Potensi Produksi & Pasar",   desc: "Kelayakan budget, target platform, daya jual ke production house." },
];

const FORMAT_OPTIONS = [
  { value: "Skenario Film Bioskop",        icon: <Film className="w-4 h-4" />,         label: "Film Bioskop" },
  { value: "Naskah Serial TV / OTT",       icon: <Tv className="w-4 h-4" />,            label: "Serial TV / OTT" },
  { value: "Naskah Webtoon / Komik",       icon: <Layers className="w-4 h-4" />,        label: "Webtoon / Komik" },
  { value: "Naskah Novel / Prosa",         icon: <BookOpen className="w-4 h-4" />,      label: "Novel / Prosa" },
  { value: "Naskah Theater / Pertunjukan", icon: <Mic2 className="w-4 h-4" />,          label: "Theater" },
  { value: "Short Film / Pendek",          icon: <Clapperboard className="w-4 h-4" />,  label: "Short Film" },
];

const BUDGET_OPTIONS = [
  { value: "Mikro / Indie (< 500 juta)", label: "Mikro / Indie" },
  { value: "Menengah (500 juta – 5 M)",  label: "Menengah" },
  { value: "Besar (5–50 M)",             label: "Besar (5–50 M)" },
  { value: "Blockbuster (> 50 M)",       label: "Blockbuster" },
  { value: "Belum ditentukan",           label: "Belum ditentukan" },
];

const PLATFORM_OPTIONS = [
  "Bioskop Nasional", "Netflix / Prime / Disney+", "WeTV / Viu / iQIYI",
  "TV Nasional (FTA)", "YouTube Original", "Wattpad / Platform Baca", "Panggung / Theater",
];

const SECTION_COLORS: Record<string, string> = {
  "PREMIS & LOGLINE":           "border-l-yellow-400   bg-yellow-50/60   dark:bg-yellow-950/20",
  "STRUKTUR NARATIF":           "border-l-orange-400   bg-orange-50/60   dark:bg-orange-950/20",
  "KOMPLEKSITAS KARAKTER":      "border-l-rose-400     bg-rose-50/60     dark:bg-rose-950/20",
  "KONFLIK & STAKES":           "border-l-red-400      bg-red-50/60      dark:bg-red-950/20",
  "DIALOG & VOICE":             "border-l-violet-400   bg-violet-50/60   dark:bg-violet-950/20",
  "PACING & RITME":             "border-l-blue-400     bg-blue-50/60     dark:bg-blue-950/20",
  "VISUALITAS & SINEMATIK":     "border-l-indigo-400   bg-indigo-50/60   dark:bg-indigo-950/20",
  "TEMA & RESONANSI":           "border-l-purple-400   bg-purple-50/60   dark:bg-purple-950/20",
  "ORISINALITAS":               "border-l-fuchsia-400  bg-fuchsia-50/60  dark:bg-fuchsia-950/20",
  "POTENSI PRODUKSI":           "border-l-emerald-400  bg-emerald-50/60  dark:bg-emerald-950/20",
  "VERDICT":                    "border-l-amber-400    bg-amber-50/60    dark:bg-amber-950/20",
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
          {s.header && (
            <p className="text-xs font-bold text-foreground/90 mb-1.5 uppercase tracking-wide">{s.header}</p>
          )}
          <pre className="text-xs text-foreground/75 whitespace-pre-wrap font-sans leading-relaxed">
            {s.body.join("\n").trim()}
          </pre>
        </div>
      ))}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function AuditNaskahFiksi({ nextStep }: { nextStep?: { title: string; href: string } }) {
  const [format, setFormat] = useState<string>("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [formOpen, setFormOpen] = useState(true);

  const setSavedOutputs = useStudioStore(s => s.setSavedOutputs);
  const savedOutputs   = useStudioStore(s => s.savedOutputs);
  const markComplete   = useStudioStore(s => s.markToolComplete);

  const f = (id: string) => fields[id] || "";
  const setF = (id: string, v: string) => {
    setFields(prev => ({ ...prev, [id]: v }));
    setPrompt(null);
  };
  const togglePlatform = (p: string) => {
    setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
    setPrompt(null);
  };

  const canGenerate = !!format && !!f("judul") && !!f("logline");

  const buildPrompt = (): string => {
    const platformStr = platforms.length > 0 ? platforms.join(", ") : "belum ditentukan";
    return `Bertindaklah sebagai Senior Script Analyst dan Production Executive dari production house kelas internasional. Anda telah membaca ribuan naskah dan memutuskan mana yang layak diproduksi. Lakukan AUDIT KOMPREHENSIF terhadap naskah berikut:

══════════════════════════════════════════════
PROFIL NASKAH
══════════════════════════════════════════════
Format       : ${format || "—"}
Judul        : ${f("judul") || "—"}
Logline      : ${f("logline") || "—"}
Genre        : ${f("genre") || "—"}
Target Platform: ${platformStr}
Range Budget : ${f("budget") || "belum ditentukan"}

SINOPSIS / PREMIS LENGKAP:
${f("sinopsis") || "—"}

PROTAGONIST UTAMA:
${f("protagonis") || "—"}

ANTAGONIS / KEKUATAN OPOSISI:
${f("antagonis") || "—"}

KONFLIK SENTRAL:
${f("konflik") || "—"}

SAMPLE DIALOG / ADEGAN (jika ada):
${f("sample_dialog") || "tidak disertakan"}

KEKHAWATIRAN / WEAKNESS YANG DIKETAHUI:
${f("weakness") || "tidak disebutkan"}
══════════════════════════════════════════════

Lakukan audit menyeluruh dengan format berikut (WAJIB menggunakan header bold **NAMA SEKSI**):

**SCORECARD PRODUKSI**
Buat tabel skor untuk 10 dimensi berikut (format: Dimensi | Skor /10 | Status):
- Premis & Logline
- Struktur Naratif  
- Kompleksitas Karakter
- Konflik & Stakes
- Dialog & Voice
- Pacing & Ritme
- Visualitas & Sinematik
- Tema & Resonansi Emosional
- Orisinalitas & Diferensiasi
- Potensi Produksi & Pasar
TOTAL SKOR: [X/100] | KATEGORI: [BLOCKBUSTER / KOMPETITIF / PERLU REVISI / MAJOR REWORK]

**PREMIS & LOGLINE**
Evaluasi kekuatan logline: apakah dalam 1–2 kalimat pembaca langsung memahami who/what/why/stakes? Berikan versi logline yang lebih kuat jika diperlukan.

**STRUKTUR NARATIF**
Analisis arsitektur cerita: apakah tiga babak terasa jelas? Di mana turning point pertama, midpoint, turning point kedua, dan klimaks? Identifikasi sag areas dan bagian yang kehilangan momentum.

**KOMPLEKSITAS KARAKTER**
Evaluasi kedalaman protagonis (want vs need, flaw, arc), kredibilitas antagonis, dan peran pendukung. Apakah karakter terasa hidup atau sekadar fungsional?

**KONFLIK & STAKES**
Seberapa tinggi taruhannya? Apakah konsekuensi kegagalan nyata dan personal? Apakah eskalasi konflik terasa organik atau dipaksakan?

**DIALOG & VOICE**
Kualitas dialog: natural atau kaku? Apakah setiap karakter memiliki voice yang distinctif? Subtext dan unsaid meaning yang kuat?

**PACING & RITME**
Bagian mana yang terlalu lambat/cepat? Apakah ada cukup breathing room di antara momen intens? Rekomendasi scene yang bisa dipotong atau diperkuat.

**VISUALITAS & SINEMATIK**
Seberapa kuat daya imageabilitas naskah ini? Apakah ada iconic scenes/images yang akan diingat penonton? Show vs tell ratio.

**TEMA & RESONANSI EMOSIONAL**
Apa tema universalnya? Seberapa dalam resonansi emosionalnya? Apakah naskah ini punya sesuatu yang ingin dikatakan, atau hanya entertainment kosong?

**ORISINALITAS**
Apa yang benar-benar unik dari naskah ini dibanding kompetitor di pasar? Positioning dalam landscape cerita yang ada saat ini.

**POTENSI PRODUKSI**
Analisis kelayakan untuk target platform (${platformStr}): apakah kompleksitas produksinya sesuai budget yang tersedia? Risiko produksi utama. Rekomendasi platform alternatif jika ada.

**CRITICAL BLOCKERS**
5 masalah KRITIS yang HARUS diselesaikan sebelum naskah ini bisa masuk development. Tanpa perbaikan ini, production house tidak akan mempertimbangkannya.

**PRIORITY REVISION ROADMAP**
Urutan revisi yang direkomendasikan (dari yang paling mendesak):
R1 [KRITIS]: ...
R2 [TINGGI]: ...
R3 [SEDANG]: ...
R4 [RENDAH]: ...
R5 [POLISH]: ...

**VERDICT**
KEPUTUSAN FINAL: [GREENLIGHT / CONDITIONAL DEVELOPMENT / MAJOR REVISION REQUIRED / PASS]
Alasan singkat (3–4 kalimat eksekutif) mengapa keputusan ini diambil.
Positioning terbaik naskah ini di pasar Indonesia saat ini.`;
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const p = buildPrompt();
      setPrompt(p);
      setGenerating(false);
      setFormOpen(false);
      const prev = savedOutputs["audit-naskah-fiksi"] || [];
      setSavedOutputs("audit-naskah-fiksi", [{ text: p, timestamp: Date.now() }, ...prev].slice(0, 3));
      markComplete("audit-naskah-fiksi");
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
      <div className="rounded-2xl overflow-hidden border border-slate-700/60">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-5 relative overflow-hidden">
          {/* Film grain overlay */}
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")" }} />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-600/20 border border-amber-500/30 flex items-center justify-center text-3xl shrink-0">
                🎬
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400/80">Production House Audit System</p>
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">10 Dimensi</span>
                </div>
                <h2 className="text-xl font-bold text-white mb-1">Audit Naskah Fiksi</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Sistem audit 10 dimensi standar Production House — dari premis hingga potensi pasar. Hasilkan laporan audit terstruktur + skor + roadmap revisi.
                </p>
              </div>
            </div>
          </div>

          {/* Dimension bar preview */}
          <div className="relative mt-4 flex gap-1">
            {AUDIT_DIMENSIONS.map(d => (
              <div
                key={d.id}
                title={d.label}
                className="h-1.5 flex-1 rounded-full bg-gradient-to-r from-amber-500/40 to-rose-500/40"
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Rubric Preview ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <div className="px-5 py-3.5 bg-muted/30 border-b border-border/50 flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-500 shrink-0" />
          <p className="text-sm font-semibold text-foreground">10 Dimensi yang Akan Diaudit</p>
          <span className="ml-auto text-[10px] text-muted-foreground">Masing-masing dinilai 1–10</span>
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
              prompt ? "bg-emerald-600 text-white" : "bg-slate-700 text-white"
            )}>
              {prompt ? "✓" : "📋"}
            </span>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Data Naskah</p>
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

                {/* Format Selector */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Format Naskah *</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {FORMAT_OPTIONS.map(opt => (
                      <button
                        key={opt.value}
                        onClick={() => { setFormat(opt.value); setPrompt(null); }}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all",
                          format === opt.value
                            ? "bg-amber-500/10 border-amber-500/50 text-amber-700 dark:text-amber-300 shadow-sm"
                            : "bg-muted/30 border-border/50 text-muted-foreground hover:border-amber-400/40 hover:text-foreground"
                        )}
                      >
                        <span className={format === opt.value ? "text-amber-500" : "text-muted-foreground"}>{opt.icon}</span>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Core Identity */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">1</span>
                    Identitas Naskah
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Judul Naskah *</label>
                      <input
                        value={f("judul")}
                        onChange={e => setF("judul", e.target.value)}
                        placeholder="Judul naskah yang diaudit..."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Logline * <span className="font-normal text-muted-foreground">(1–2 kalimat inti cerita)</span></label>
                      <textarea
                        rows={2}
                        value={f("logline")}
                        onChange={e => setF("logline", e.target.value)}
                        placeholder="Contoh: Seorang detektif yang kehilangan indranya harus memecahkan kasus pembunuhan yang mengarah ke dirinya sendiri—sebelum pembunuh berikutnya menemukannya lebih dulu."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Genre & Tone</label>
                      <input
                        value={f("genre")}
                        onChange={e => setF("genre", e.target.value)}
                        placeholder="Contoh: Psychological thriller × dark comedy. Tone: disturbing tapi dengan sentuhan satire."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Sinopsis */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">2</span>
                    Sinopsis & Struktur
                  </p>
                  <div>
                    <label className="text-xs font-semibold text-foreground/70 block mb-1">
                      Sinopsis Lengkap <span className="font-normal text-muted-foreground">(termasuk ending — tidak ada spoiler di sini)</span>
                    </label>
                    <textarea
                      rows={5}
                      value={f("sinopsis")}
                      onChange={e => setF("sinopsis", e.target.value)}
                      placeholder={`Ceritakan plot lengkap termasuk bagaimana cerita berakhir. Semakin detail, semakin akurat auditnya.\n\nContoh: Act 1 — Reza, seorang analis data di perusahaan asuransi, menemukan pola aneh dalam klaim kematian... [lanjutkan sampai resolusi]`}
                      className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                    />
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Characters */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">3</span>
                    Karakter
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Protagonis — Siapa dia? Apa yang dia inginkan vs butuhkan? Apa kelemahannya?</label>
                      <textarea
                        rows={2}
                        value={f("protagonis")}
                        onChange={e => setF("protagonis", e.target.value)}
                        placeholder="Contoh: Reza, 34 tahun, analis data kompulsif yang hidup dari spreadsheet dan menghindari koneksi manusia sejak istrinya meninggal. Want: membuktikan teorinya. Need: belajar mempercayai orang lagi."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Antagonis / Kekuatan Oposisi</label>
                      <textarea
                        rows={2}
                        value={f("antagonis")}
                        onChange={e => setF("antagonis", e.target.value)}
                        placeholder="Contoh: Direktur perusahaan yang justru tampak seperti mentor Reza — pintar, karismatik, dan punya alasan yang dia percaya benar."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Konflik Sentral</label>
                      <input
                        value={f("konflik")}
                        onChange={e => setF("konflik", e.target.value)}
                        placeholder="Contoh: Reza harus membuktikan fraud perusahaan sendiri tempat dia bekerja, sementara bukti-bukti menghilang dan orang-orang di sekitarnya mulai mati."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Dialog Sample */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">4</span>
                    Sampel Dialog / Adegan <span className="font-normal">(opsional tapi direkomendasikan)</span>
                  </p>
                  <textarea
                    rows={4}
                    value={f("sample_dialog")}
                    onChange={e => setF("sample_dialog", e.target.value)}
                    placeholder={`Tempel 1–2 adegan atau dialog yang menurut Anda paling mewakili naskah ini. Ini akan dianalisis untuk dimensi Dialog & Voice.\n\nContoh:\nREZA: (tanpa menoleh dari monitor) Kamu tahu berapa probabilitas orang mati karena 'kecelakaan' dua kali dalam hidup mereka?\nDINA: ...tidak.\nREZA: Sama. Tidak ada yang tahu, karena tidak ada yang repot-repot menghitung.`}
                    className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50 font-mono"
                  />
                </div>

                <div className="h-px bg-border/50" />

                {/* Production Context */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">5</span>
                    Konteks Produksi
                  </p>
                  <div className="space-y-3">
                    {/* Platform */}
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-2">Target Platform <span className="font-normal text-muted-foreground">(pilih semua yang relevan)</span></label>
                      <div className="flex flex-wrap gap-1.5">
                        {PLATFORM_OPTIONS.map(p => (
                          <button
                            key={p}
                            onClick={() => togglePlatform(p)}
                            className={cn(
                              "text-xs px-2.5 py-1 rounded-full border font-medium transition-all",
                              platforms.includes(p)
                                ? "bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300"
                                : "bg-muted/30 border-border/50 text-muted-foreground hover:border-amber-400/40"
                            )}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Budget */}
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-2">Range Budget Produksi</label>
                      <div className="flex flex-wrap gap-2">
                        {BUDGET_OPTIONS.map(b => (
                          <button
                            key={b.value}
                            onClick={() => { setF("budget", b.value); }}
                            className={cn(
                              "text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all",
                              f("budget") === b.value
                                ? "bg-slate-800 border-slate-600 text-white"
                                : "bg-muted/30 border-border/50 text-muted-foreground hover:border-slate-400"
                            )}
                          >
                            {b.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Known weaknesses */}
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">
                        Kelemahan yang Sudah Anda Sadari <span className="font-normal text-muted-foreground">(jujurlah — ini akan membuat audit lebih akurat)</span>
                      </label>
                      <textarea
                        rows={2}
                        value={f("weakness")}
                        onChange={e => setF("weakness", e.target.value)}
                        placeholder="Contoh: Act 2 terasa sag, karakter antagonis belum cukup terasa mengancam, ending masih terasa terburu-buru..."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>
                </div>

                {/* Required fields notice */}
                {!canGenerate && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/30">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800 dark:text-amber-200">
                      Wajib isi: <strong>Format Naskah</strong>, <strong>Judul</strong>, dan <strong>Logline</strong> untuk memulai audit.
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
              ? "bg-gradient-to-r from-slate-800 via-amber-900/80 to-slate-800 hover:from-slate-700 hover:to-slate-700 text-white shadow-xl border border-amber-700/30"
              : "bg-muted text-muted-foreground cursor-not-allowed",
            generating && "opacity-70 cursor-wait"
          )}
        >
          <Clapperboard className="w-5 h-5" />
          {generating ? "Menganalisis Naskah..." : "Generate Laporan Audit Production House"}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-700/60 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl shrink-0">🎬</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-amber-400/80 font-semibold uppercase tracking-wider">Laporan Audit — Production House</p>
                  <p className="text-sm font-bold text-white truncate">{f("judul") || "Naskah Fiksi"}</p>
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
                    copied ? "bg-emerald-500 text-white" : "bg-amber-500 text-white hover:bg-amber-400")}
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

            {/* Section strip */}
            <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
              {["Scorecard", "10 Dimensi", "Critical Blockers", "Revision Roadmap", "Verdict"].map((s, i) => (
                <span key={s} className="flex items-center gap-1 text-[10px] whitespace-nowrap text-slate-400 font-medium">
                  <span className="text-amber-400 font-bold">{i + 1}.</span>{s}
                  {i < 4 && <span className="ml-1 text-slate-600">·</span>}
                </span>
              ))}
            </div>

            {/* CTA to ChatGPT/Claude */}
            <div className="px-5 py-4 bg-slate-900/60 border-t border-slate-800 flex items-center gap-3">
              <Zap className="w-4 h-4 text-amber-400 shrink-0" />
              <p className="text-xs text-slate-400">
                Salin prompt di atas → paste ke <strong className="text-slate-200">ChatGPT / Gemini / Claude</strong> → dapatkan laporan audit lengkap dengan skor per dimensi dan roadmap revisi.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
