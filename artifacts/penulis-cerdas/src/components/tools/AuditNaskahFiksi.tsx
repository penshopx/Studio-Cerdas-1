import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Film, Copy, Check, RotateCcw, ChevronDown, ChevronUp,
  AlertTriangle, Star, Clapperboard, Tv, BookOpen, Layers, Mic2, Zap,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStudioStore } from "@/lib/store";
import { useAIStream } from "@/hooks/use-ai-stream";
import { AIResultPanel } from "@/components/AIResultPanel";

// ─── Audit Dimensions + Sub-Criteria ─────────────────────────────────────────
const AUDIT_DIMENSIONS = [
  { id: "premis",    icon: "💡", label: "Premis & Logline",           desc: "Inti cerita dalam 1–2 kalimat yang memikat.",
    sub: ["Spesifisitas protagonis + tantangan utama", "Kejelasan konflik sentral & stakes", "Daya komersial logline untuk pitch", "Keunikan angle dibanding film sejenis"] },
  { id: "struktur",  icon: "🏗️", label: "Struktur Naratif",           desc: "Arsitektur 3 babak, turning points, klimaks.",
    sub: ["Kekuatan inciting incident & TP1 (25%)", "Ketahanan Act 2 — menghindari sag", "Power midpoint pergeseran paradigma", "Setup-payoff yang memuaskan & earned"] },
  { id: "karakter",  icon: "🎭", label: "Kompleksitas Karakter",       desc: "Protagonist, antagonist, arc yang believable.",
    sub: ["Want vs Need yang kontradiktif & internal", "Arc transformasi protagonist yang earned", "Kompleksitas dan kredibilitas antagonis", "Diferensiasi suara & voice karakter pendukung"] },
  { id: "konflik",   icon: "⚡", label: "Konflik & Stakes",            desc: "Eskalasi konflik, konsekuensi nyata.",
    sub: ["Internal vs eksternal conflict yang seimbang", "Eskalasi organik menuju klimaks", "Konsekuensi kegagalan yang personal & nyata", "Ticking clock / deadline yang terasa urgen"] },
  { id: "dialog",    icon: "🗣️", label: "Dialog & Voice",             desc: "Natural, subtext, karakter-spesifik.",
    sub: ["Kealamian — tidak terasa scripted", "Subtext & unsaid meaning yang kuat", "Exposition yang tidak terasa dipaksakan", "Perbedaan ritme & idiom per karakter"] },
  { id: "pacing",    icon: "⏱️", label: "Pacing & Ritme",             desc: "Tempo adegan, distribusi informasi.",
    sub: ["Ketepatan panjang scene per fungsinya", "Breathing room antar momen intens", "Information withholding yang efektif & terus menarik", "Cliffhanger & hook antar adegan"] },
  { id: "visual",    icon: "🎬", label: "Visualitas & Sinematik",      desc: "Show don't tell, imageabilitas.",
    sub: ["Rasio show vs tell — lebih visual dari narasi", "Iconic image potential per adegan kunci", "Blocking dan staging yang imajinatif", "Kekuatan opening image vs closing image"] },
  { id: "tema",      icon: "🌊", label: "Tema & Resonansi Emosional", desc: "Kedalaman tematik, universal, dampak.",
    sub: ["Tema universal yang melampaui budaya lokal", "Resonansi emosional yang earned, bukan manipulatif", "Thematic statement eksplisit di klimaks", "Konsistensi tematik dari awal sampai akhir"] },
  { id: "orisinal",  icon: "🔮", label: "Orisinalitas & Diferensiasi", desc: "Yang membuat naskah ini tak tergantikan.",
    sub: ["Elemen lokal Indonesia yang autentik & fresh", "Subversi ekspektasi genre yang inteligent", "Angle/perspektif yang belum dieksplor di pasar", "Signature visual atau narrative style yang khas"] },
  { id: "produksi",  icon: "🎯", label: "Potensi Produksi & Pasar",   desc: "Kelayakan budget, platform, daya jual.",
    sub: ["Budget feasibility vs ambisi produksi", "Kompleksitas lokasi, set, dan kasting", "Fit dengan platform target & tren pasar", "Potensi franchise, sequel, atau IP expansion"] },
];

// ─── Format-specific priority weights ────────────────────────────────────────
type Weight = "KRITIS" | "PENTING" | "STANDARD";
const WEIGHTS_BY_FORMAT: Record<string, Record<string, Weight>> = {
  "Skenario Film Bioskop":        { premis:"KRITIS",   struktur:"KRITIS",   karakter:"KRITIS",   konflik:"PENTING",  dialog:"PENTING",  pacing:"PENTING",  visual:"KRITIS",   tema:"PENTING",  orisinal:"PENTING",  produksi:"PENTING"  },
  "Naskah Serial TV / OTT":       { premis:"PENTING",  struktur:"KRITIS",   karakter:"KRITIS",   konflik:"KRITIS",   dialog:"KRITIS",   pacing:"PENTING",  visual:"PENTING",  tema:"STANDARD", orisinal:"PENTING",  produksi:"KRITIS"   },
  "Naskah Webtoon / Komik":       { premis:"PENTING",  struktur:"PENTING",  karakter:"KRITIS",   konflik:"PENTING",  dialog:"KRITIS",   pacing:"KRITIS",   visual:"KRITIS",   tema:"STANDARD", orisinal:"KRITIS",   produksi:"PENTING"  },
  "Naskah Novel / Prosa":         { premis:"PENTING",  struktur:"PENTING",  karakter:"KRITIS",   konflik:"KRITIS",   dialog:"PENTING",  pacing:"KRITIS",   visual:"STANDARD", tema:"KRITIS",   orisinal:"KRITIS",   produksi:"STANDARD" },
  "Naskah Theater / Pertunjukan": { premis:"STANDARD", struktur:"KRITIS",   karakter:"KRITIS",   konflik:"KRITIS",   dialog:"KRITIS",   pacing:"PENTING",  visual:"PENTING",  tema:"KRITIS",   orisinal:"PENTING",  produksi:"PENTING"  },
  "Short Film / Pendek":          { premis:"KRITIS",   struktur:"KRITIS",   karakter:"PENTING",  konflik:"KRITIS",   dialog:"PENTING",  pacing:"KRITIS",   visual:"KRITIS",   tema:"KRITIS",   orisinal:"KRITIS",   produksi:"STANDARD" },
};

const WEIGHT_STYLE: Record<Weight, string> = {
  KRITIS:   "bg-red-500/15 text-red-700 dark:text-red-300 border-red-400/30",
  PENTING:  "bg-amber-400/15 text-amber-700 dark:text-amber-300 border-amber-400/30",
  STANDARD: "bg-slate-400/10 text-slate-500 dark:text-slate-400 border-slate-400/20",
};

// ─── Example data ─────────────────────────────────────────────────────────────
const EXAMPLE_FIKSI = {
  format: "Skenario Film Bioskop",
  judul: "PENGUASA MALAM",
  logline: "Seorang auditor KPK yang mengidap demensia dini harus mengungkap konspirasi korupsi yang melibatkan menterinya sendiri—sebelum ingatannya hilang selamanya dan pembunuh bayaran menemukannya lebih dulu.",
  genre: "Political thriller × medical drama. Tone: paranoid, claustrophobic, dengan ironi gelap tentang institusi yang seharusnya melindungi namun justru jadi predator.",
  sinopsis: `ACT 1 — SETUP: Rizal Pangestu (52), auditor senior KPK baru didiagnosis early-onset Alzheimer. Saat hendak pensiun, ia menemukan anomali kecil di proyek jalan tol Rp 2,4 triliun — dana fiktif yang mengarah ke rekening offshore Singapura. Ia lapor ke Deputi Aryo; kasus langsung ditutup. Dua rekannya yang tahu soal temuan itu mati "kecelakaan" dalam seminggu.

ACT 2A — CONFRONTATION: Rizal menyelidiki sendiri sambil berjuang melawan memori yang mulai menghilang. Ia menempel foto dan dokumen di dinding apartemennya—tidak bisa lagi mempercayai ingatannya sendiri. Bukti mengarah ke Menteri Pekerjaan Umum—mantan mentornya selama 25 tahun. Anak tunggalnya (Nadin, dokter) tidak percaya teorinya.

ACT 2B — ALL IS LOST: Rizal ditangkap dengan tuduhan pencemaran nama baik—dijebak oleh orang dalam KPK sendiri. Di sel, ia tidak bisa membedakan ingatan nyata dan halusinasi. Satu-satunya yang percaya: wartawan investigasi muda Fira—yang punya motif personal sendiri.

ACT 3 — RESOLUTION: Fira membebaskan Rizal dengan rekaman di cloud—rekaman yang bahkan Rizal lupa pernah ia buat. Klimaks bukan di ruang sidang, tapi di rumah sang menteri. Menteri tertangkap—tapi Rizal tidak ingat bagaimana itu terjadi, dan tidak akan pernah ingat lagi. Ending ambigu.`,
  protagonis: `Rizal Pangestu, 52, auditor KPK teliti dan dingin.
WANT: membuktikan kasusnya dan pensiun dengan integritas.
NEED: berdamai dengan kondisinya dan mempercayai orang lain.
FLAW: obsesif, tidak bisa minta tolong, mengorbankan koneksi manusia.
ARC: dari pria yang hanya percaya pada ingatannya sendiri → akhirnya mempercayakan kebenaran ke orang lain.`,
  antagonis: `Pak Heru (Menteri Pekerjaan Umum) — bukan villain klise. Ia sungguh percaya korupsi yang ia lakukan diperlukan untuk hal-hal yang "benar-benar penting bagi rakyat". Karismatik, cerdas, 25 tahun persahabatan dengan Rizal. Ia tidak memerintahkan pembunuhan dengan enteng—tapi ia juga tidak menghentikannya.`,
  konflik: "Rizal harus membuktikan konspirasi sebelum ingatannya hilang total—sementara institusi yang seharusnya melindunginya justru ingin membungkamnya, dan bukti terkuat ada di memori yang tidak bisa dipercaya.",
  sample_dialog: `RIZAL: (menatap dinding penuh catatan) Fira. Kamu tahu kapan saya mulai curiga bahwa saya tidak bisa lagi mempercayai diri sendiri?
FIRA: Kapan?
RIZAL: Kemarin. Atau dua minggu lalu. Saya tidak ingat. (pause) Tapi saya masih ingat angka-angka itu. Rp 2.347.891.000. Rekening CH-449...
FIRA: (memotong) Bapak tidak perlu ingat. Ada rekamannya.
RIZAL: (terdiam panjang) Saya yang buat rekaman itu?
FIRA: Bapak yang buat.
RIZAL: (menatap tangannya sendiri) Terima kasih sudah memberitahu saya.`,
  budget: "Menengah (500 juta – 5 M)",
  platforms: ["Netflix / Prime / Disney+", "Bioskop Nasional"],
  weakness: "Midpoint Act 2A sag karena terlalu banyak scene exposition Alzheimer. Antagonis kurang hadir secara fisik sampai Act 3. Subplot Nadin (anak) belum terintegrasi organik dengan plot utama.",
};

// ─── Constants ────────────────────────────────────────────────────────────────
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

const SELF_LABELS: Record<number, string> = { 1: "Lemah", 2: "Cukup", 3: "Kuat", 4: "Sangat Kuat" };
const SELF_COLORS: Record<number, string> = {
  1: "border-red-400/50 bg-red-50/60 dark:bg-red-950/20 text-red-700 dark:text-red-300",
  2: "border-amber-400/50 bg-amber-50/60 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300",
  3: "border-emerald-400/50 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300",
  4: "border-blue-400/50 bg-blue-50/60 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300",
};

// ─── Output section colors ────────────────────────────────────────────────────
const SECTION_COLORS: Record<string, string> = {
  "SCORECARD":           "border-l-amber-400    bg-amber-50/60    dark:bg-amber-950/20",
  "PREMIS":              "border-l-yellow-400   bg-yellow-50/60   dark:bg-yellow-950/20",
  "STRUKTUR":            "border-l-orange-400   bg-orange-50/60   dark:bg-orange-950/20",
  "KARAKTER":            "border-l-rose-400     bg-rose-50/60     dark:bg-rose-950/20",
  "KONFLIK":             "border-l-red-400      bg-red-50/60      dark:bg-red-950/20",
  "DIALOG":              "border-l-violet-400   bg-violet-50/60   dark:bg-violet-950/20",
  "PACING":              "border-l-blue-400     bg-blue-50/60     dark:bg-blue-950/20",
  "VISUAL":              "border-l-indigo-400   bg-indigo-50/60   dark:bg-indigo-950/20",
  "TEMA":                "border-l-purple-400   bg-purple-50/60   dark:bg-purple-950/20",
  "ORISINAL":            "border-l-fuchsia-400  bg-fuchsia-50/60  dark:bg-fuchsia-950/20",
  "POTENSI":             "border-l-emerald-400  bg-emerald-50/60  dark:bg-emerald-950/20",
  "SELF-ASSESSMENT GAP": "border-l-teal-400     bg-teal-50/60     dark:bg-teal-950/20",
  "CRITICAL":            "border-l-red-500      bg-red-50/70      dark:bg-red-950/30",
  "PRIORITY":            "border-l-orange-400   bg-orange-50/60   dark:bg-orange-950/20",
  "VERDICT":             "border-l-amber-500    bg-amber-50/70    dark:bg-amber-950/30",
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

// ─── Main Component ────────────────────────────────────────────────────────────
export function AuditNaskahFiksi({ nextStep }: { nextStep?: { title: string; href: string } }) {
  const [format, setFormat] = useState<string>("");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [platforms, setPlatforms] = useState<string[]>([]);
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

  const togglePlatform = (p: string) => {
    setPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
    setPrompt(null);
  };

  const setSelf = (id: string, v: number) => {
    setSelfScores(prev => prev[id] === v ? (({ [id]: _, ...rest }) => rest)(prev) : { ...prev, [id]: v });
  };

  const fillExample = () => {
    setFormat(EXAMPLE_FIKSI.format);
    setFields({
      judul: EXAMPLE_FIKSI.judul,
      logline: EXAMPLE_FIKSI.logline,
      genre: EXAMPLE_FIKSI.genre,
      sinopsis: EXAMPLE_FIKSI.sinopsis,
      protagonis: EXAMPLE_FIKSI.protagonis,
      antagonis: EXAMPLE_FIKSI.antagonis,
      konflik: EXAMPLE_FIKSI.konflik,
      sample_dialog: EXAMPLE_FIKSI.sample_dialog,
      budget: EXAMPLE_FIKSI.budget,
      weakness: EXAMPLE_FIKSI.weakness,
    });
    setPlatforms(EXAMPLE_FIKSI.platforms);
    setPrompt(null);
  };

  const weights = format ? (WEIGHTS_BY_FORMAT[format] || {}) : {};
  const canGenerate = !!format && !!f("judul") && !!f("logline");
  const hasSelf = Object.keys(selfScores).length > 0;

  const buildPrompt = (): string => {
    const platformStr = platforms.length > 0 ? platforms.join(", ") : "belum ditentukan";
    const selfBlock = hasSelf
      ? `\nSELF-ASSESSMENT DARI PENULIS (sebelum audit AI):\n${AUDIT_DIMENSIONS.map(d => selfScores[d.id] ? `- ${d.label}: ${SELF_LABELS[selfScores[d.id]]} (${selfScores[d.id]}/4)` : null).filter(Boolean).join("\n")}\n`
      : "";
    const weightBlock = format && WEIGHTS_BY_FORMAT[format]
      ? `\nPROFIL PRIORITAS FORMAT "${format}":\n${AUDIT_DIMENSIONS.map(d => `- ${d.label}: ${weights[d.id] || "STANDARD"}`).join("\n")}\n`
      : "";

    return `Bertindaklah sebagai Senior Script Analyst dan Production Executive dari production house kelas internasional. Anda telah membaca ribuan naskah dan memutuskan mana yang layak diproduksi. Lakukan AUDIT KOMPREHENSIF dengan standar tertinggi.

══════════════════════════════════════════════
PROFIL NASKAH
══════════════════════════════════════════════
Format       : ${format || "—"}
Judul        : ${f("judul") || "—"}
Logline      : ${f("logline") || "—"}
Genre & Tone : ${f("genre") || "—"}
Platform     : ${platformStr}
Budget Range : ${f("budget") || "belum ditentukan"}
${weightBlock}
SINOPSIS LENGKAP (termasuk ending):
${f("sinopsis") || "—"}

PROTAGONIS:
${f("protagonis") || "—"}

ANTAGONIS / OPOSISI:
${f("antagonis") || "—"}

KONFLIK SENTRAL:
${f("konflik") || "—"}

SAMPEL DIALOG / ADEGAN:
${f("sample_dialog") || "tidak disertakan"}

KELEMAHAN YANG DIKETAHUI PENULIS:
${f("weakness") || "tidak disebutkan"}
${selfBlock}
══════════════════════════════════════════════

Lakukan audit menyeluruh (WAJIB header bold **NAMA SEKSI**):

**SCORECARD PRODUKSI**
Buat tabel skor 10 dimensi (format: Dimensi | Prioritas Format | Skor /10 | Status):
${AUDIT_DIMENSIONS.map(d => `- ${d.label} [${weights[d.id] || "STANDARD"}]`).join("\n")}
TOTAL: [X/100] | WEIGHTED SCORE: [X/100 berdasarkan bobot format]
KATEGORI: [BLOCKBUSTER ≥85 / KOMPETITIF 70–84 / PERLU REVISI 50–69 / MAJOR REWORK <50]

**PREMIS & LOGLINE**
Evaluasi 4 sub-kriteria:
→ Spesifisitas protagonis + tantangan utama
→ Kejelasan konflik sentral & stakes
→ Daya komersial logline untuk pitch ke production house
→ Keunikan angle vs film Indonesia serupa
Versi logline yang lebih kuat (jika ada):

**STRUKTUR NARATIF**
Evaluasi 4 sub-kriteria:
→ Kekuatan inciting incident & TP1 (25%)
→ Ketahanan Act 2 — identifikasi sag area
→ Power midpoint pergeseran paradigma
→ Setup-payoff yang memuaskan & earned
Diagram pacing singkat (Setup → TP1 → Midpoint → TP2 → Klimaks → Resolusi):

**KOMPLEKSITAS KARAKTER**
Evaluasi 4 sub-kriteria:
→ Want vs Need protagonist yang kontradiktif
→ Arc transformasi yang earned (bukan sudden)
→ Kompleksitas moral antagonis (villain yang believable)
→ Diferensiasi voice karakter pendukung
Pertanyaan kunci yang harus dijawab naskah tentang protagonis:

**KONFLIK & STAKES**
Evaluasi 4 sub-kriteria:
→ Keseimbangan konflik internal vs eksternal
→ Eskalasi organik menuju klimaks
→ Konsekuensi kegagalan yang personal & nyata
→ Urgency — ticking clock yang terasa
Level stakes dibandingkan film Indonesia terbaik di genre ini:

**DIALOG & VOICE**
Evaluasi 4 sub-kriteria:
→ Kealamian — tidak terasa scripted atau on-the-nose
→ Subtext & unsaid meaning
→ Exposition organik tanpa info-dump
→ Perbedaan ritme & idiom per karakter
Analisis sample dialog yang disertakan:

**PACING & RITME**
Evaluasi 4 sub-kriteria:
→ Scene length yang tepat per fungsinya
→ Breathing room antar momen intens
→ Information withholding yang efektif
→ Kekuatan cliffhanger & hook antar adegan
Diagram pacing: segmen mana yang terlalu lambat / terlalu cepat:

**VISUALITAS & SINEMATIK**
Evaluasi 4 sub-kriteria:
→ Rasio show vs tell
→ Iconic scene / memorable image potential
→ Blocking & staging yang imajinatif
→ Opening image vs closing image (apakah saling merespons)
3 scene terkuat secara visual dari sinopsis:

**TEMA & RESONANSI EMOSIONAL**
Evaluasi 4 sub-kriteria:
→ Tema universal (bisa dirasakan semua orang, bukan hanya Indonesia)
→ Resonansi emosional yang earned vs manipulatif
→ Thematic statement di klimaks
→ Konsistensi tematik
Apa yang penonton akan bawa pulang setelah nonton film ini:

**ORISINALITAS & DIFERENSIASI**
Evaluasi 4 sub-kriteria:
→ Elemen lokal Indonesia yang autentik & fresh (bukan klise)
→ Subversi ekspektasi genre yang intelligent
→ Angle yang belum dieksplor pasar film Indonesia
→ Signature style yang khas
Positioning di pasar: dibandingkan dengan [3 film Indonesia terkuat di genre ini]:

**POTENSI PRODUKSI & PASAR**
Evaluasi 4 sub-kriteria untuk platform target (${platformStr}):
→ Budget feasibility vs ambisi produksi
→ Kompleksitas lokasi, set, dan kasting requirements
→ Market fit dengan tren platform target
→ Potensi franchise / sequel / IP expansion
Risiko produksi utama yang perlu dimitigasi:
${hasSelf ? `
**SELF-ASSESSMENT GAP ANALYSIS**
Bandingkan penilaian penulis dengan penilaian AI:
- Dimensi di mana penulis underestimate kekuatannya (lebih baik dari yang disadari)
- Dimensi di mana penulis overestimate (masalah yang belum disadari)
- Blind spot terbesar penulis berdasarkan gap ini:
` : ""}
**CRITICAL BLOCKERS**
5 masalah KRITIS yang HARUS diselesaikan sebelum naskah bisa masuk development:
BLOCKER 1 [FATAL]: ...
BLOCKER 2 [FATAL]: ...
BLOCKER 3 [SERIUS]: ...
BLOCKER 4 [SERIUS]: ...
BLOCKER 5 [MODERAT]: ...

**PRIORITY REVISION ROADMAP**
R1 [KRITIS — selesaikan sebelum apapun]: ...
R2 [TINGGI — sebelum pitch]: ...
R3 [SEDANG — selama development]: ...
R4 [RENDAH — polish]: ...
R5 [OPSIONAL — value add]: ...

**VERDICT**
KEPUTUSAN PRODUCTION HOUSE: [GREENLIGHT / CONDITIONAL DEVELOPMENT / MAJOR REVISION / PASS]
Justifikasi eksekutif (4 kalimat perspektif Head of Development):
Positioning terbaik di pasar Indonesia saat ini:
Rekomendasi development path:`;
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const p = buildPrompt();
      setPrompt(p);
      setGenerating(false);
      setFormOpen(false);
      setSelfOpen(false);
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
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")" }} />
          <div className="relative flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-600/20 border border-amber-500/30 flex items-center justify-center text-3xl shrink-0">🎬</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400/80">Production House Audit System</p>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">10 Dimensi × 4 Sub-Kriteria</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Audit Naskah Fiksi</h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Sistem audit komprehensif standar Production House. 10 dimensi × 4 sub-kriteria, weighted scoring per format, self-assessment gap analysis, dan revision roadmap.
              </p>
            </div>
            <button
              onClick={fillExample}
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors font-semibold shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />⚡ Coba Contoh
            </button>
          </div>
          <div className="relative mt-4 flex gap-0.5">
            {AUDIT_DIMENSIONS.map(d => <div key={d.id} title={d.label} className="h-1 flex-1 rounded-full bg-gradient-to-r from-amber-500/50 to-rose-500/50" />)}
          </div>
        </div>
      </div>

      {/* ── Rubric Preview ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button onClick={() => setRubrikOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/30 border-b border-border/50 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500 shrink-0" />
            <p className="text-sm font-semibold text-foreground">10 Dimensi × 4 Sub-Kriteria</p>
            {format && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 font-bold border border-amber-400/20">Bobot {format}</span>}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground">Skor 1–10 per dimensi</span>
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
                        {w && <span className={cn("text-[9px] px-1.5 py-0.5 rounded-full border font-bold shrink-0", WEIGHT_STYLE[w])}>{w}</span>}
                      </div>
                      <ul className="space-y-0.5">
                        {d.sub.map((s, si) => (
                          <li key={si} className="flex items-start gap-1.5">
                            <span className="text-[9px] text-amber-500 font-bold shrink-0 mt-0.5">{si + 1}.</span>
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

      {/* ── Self-Assessment (collapsible) ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button onClick={() => setSelfOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-3.5 bg-muted/20 hover:bg-muted/40 transition-colors">
          <div className="flex items-center gap-2">
            <span className="text-lg">🪞</span>
            <div className="text-left">
              <p className="text-xs font-bold text-foreground">Self-Assessment Penulis <span className="font-normal text-muted-foreground">(Opsional)</span></p>
              <p className="text-[10px] text-muted-foreground">Nilai dimensi mana yang Anda rasa kuat/lemah → AI akan analisis gapnya</p>
            </div>
            {hasSelf && <span className="text-[9px] px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-400/30 font-bold">{Object.keys(selfScores).length} dinilai</span>}
          </div>
          {selfOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>
        <AnimatePresence initial={false}>
          {selfOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
              <div className="p-4">
                <p className="text-[10px] text-muted-foreground mb-3 leading-relaxed">Nilai diri Anda sendiri sebelum AI menilai. AI akan membandingkan penilaian ini dengan skornya dan mendeteksi blind spot.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AUDIT_DIMENSIONS.map(d => (
                    <div key={d.id} className="p-2.5 rounded-xl border border-border/40 bg-muted/20">
                      <p className="text-[10px] font-bold text-foreground mb-1.5">{d.icon} {d.label}</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map(v => (
                          <button
                            key={v}
                            onClick={() => setSelf(d.id, v)}
                            className={cn(
                              "flex-1 text-[9px] py-1 rounded-lg border font-bold transition-all",
                              selfScores[d.id] === v ? SELF_COLORS[v] : "bg-muted/30 border-border/40 text-muted-foreground/60 hover:border-slate-400"
                            )}
                          >
                            {SELF_LABELS[v]}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                {hasSelf && (
                  <button onClick={() => setSelfScores({})} className="mt-2 text-[10px] text-muted-foreground hover:text-foreground transition-colors">
                    ↩ Reset semua penilaian
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Form ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button onClick={() => setFormOpen(v => !v)} className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-3">
            <span className={cn("w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0", prompt ? "bg-emerald-600 text-white" : "bg-slate-700 text-white")}>
              {prompt ? "✓" : "📋"}
            </span>
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Data Naskah</p>
              <p className="text-sm font-semibold text-foreground">{f("judul") ? `"${f("judul")}"` : "Isi detail naskah untuk diaudit"}</p>
            </div>
          </div>
          {formOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>

        <AnimatePresence initial={false}>
          {formOpen && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
              <div className="p-5 space-y-6">

                {/* Format */}
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Format Naskah *</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {FORMAT_OPTIONS.map(opt => (
                      <button key={opt.value} onClick={() => { setFormat(opt.value); setPrompt(null); }}
                        className={cn("flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all",
                          format === opt.value ? "bg-amber-500/10 border-amber-500/50 text-amber-700 dark:text-amber-300 shadow-sm" : "bg-muted/30 border-border/50 text-muted-foreground hover:border-amber-400/40 hover:text-foreground"
                        )}>
                        <span className={format === opt.value ? "text-amber-500" : "text-muted-foreground"}>{opt.icon}</span>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {format && WEIGHTS_BY_FORMAT[format] && (
                    <div className="mt-2.5 p-3 rounded-xl bg-slate-900/40 border border-slate-700/40">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-amber-400/70 mb-1.5">Profil bobot penilaian — {format}</p>
                      <div className="flex flex-wrap gap-1">
                        {AUDIT_DIMENSIONS.map(d => {
                          const w = WEIGHTS_BY_FORMAT[format]?.[d.id] as Weight;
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

                <div className="h-px bg-border/50" />

                {/* Identitas */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">1</span>Identitas Naskah
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Judul *</label>
                      <input value={f("judul")} onChange={e => setF("judul", e.target.value)} placeholder="Judul naskah yang diaudit..." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Logline * <span className="font-normal text-muted-foreground">(1–2 kalimat inti cerita)</span></label>
                      <textarea rows={2} value={f("logline")} onChange={e => setF("logline", e.target.value)} placeholder="Seorang [protagonis dengan karakteristik] harus [konflik/tujuan] sebelum [stakes/konsekuensi]." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Genre & Tone</label>
                      <input value={f("genre")} onChange={e => setF("genre", e.target.value)} placeholder="Contoh: Political thriller × dark comedy. Tone: paranoid, claustrophobic, ironis." className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Sinopsis */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">2</span>Sinopsis Lengkap
                  </p>
                  <textarea rows={6} value={f("sinopsis")} onChange={e => setF("sinopsis", e.target.value)}
                    placeholder={`Ceritakan plot lengkap per babak—termasuk ending (tidak ada yang perlu disembunyikan di sini).\n\nAct 1 — Setup: ...\nAct 2A — Confrontation: ...\nAct 2B — All Is Lost: ...\nAct 3 — Resolution: ...`}
                    className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                </div>

                <div className="h-px bg-border/50" />

                {/* Karakter */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">3</span>Karakter
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Protagonis — WANT / NEED / FLAW / ARC</label>
                      <textarea rows={3} value={f("protagonis")} onChange={e => setF("protagonis", e.target.value)}
                        placeholder={`WANT: apa yang ia kejar secara sadar\nNEED: apa yang sebenarnya ia butuhkan (biasanya berlawanan)\nFLAW: kelemahan yang menghalanginya\nARC: bagaimana ia berubah dari awal ke akhir`}
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Antagonis / Kekuatan Oposisi</label>
                      <textarea rows={2} value={f("antagonis")} onChange={e => setF("antagonis", e.target.value)}
                        placeholder="Siapa dia, apa motivasinya, mengapa ia believable sebagai oposisi? (Hindari villain klise tanpa dimensi)"
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Konflik Sentral</label>
                      <input value={f("konflik")} onChange={e => setF("konflik", e.target.value)}
                        placeholder="[Protagonist] harus [goal] meskipun [obstacle] sebelum [deadline/konsekuensi]."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Dialog */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">4</span>Sampel Dialog / Adegan <span className="font-normal">(direkomendasikan)</span>
                  </p>
                  <textarea rows={5} value={f("sample_dialog")} onChange={e => setF("sample_dialog", e.target.value)}
                    placeholder={"Paste 1–2 adegan atau dialog yang paling mewakili naskah ini. Akan dianalisis untuk dimensi Dialog & Voice."}
                    className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50 font-mono" />
                </div>

                <div className="h-px bg-border/50" />

                {/* Konteks Produksi */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-600 text-[9px] font-bold flex items-center justify-center">5</span>Konteks Produksi
                  </p>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-2">Target Platform</label>
                      <div className="flex flex-wrap gap-1.5">
                        {PLATFORM_OPTIONS.map(p => (
                          <button key={p} onClick={() => togglePlatform(p)}
                            className={cn("text-xs px-2.5 py-1 rounded-full border font-medium transition-all",
                              platforms.includes(p) ? "bg-amber-500/15 border-amber-500/50 text-amber-700 dark:text-amber-300" : "bg-muted/30 border-border/50 text-muted-foreground hover:border-amber-400/40"
                            )}>{p}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-2">Range Budget</label>
                      <div className="flex flex-wrap gap-2">
                        {BUDGET_OPTIONS.map(b => (
                          <button key={b.value} onClick={() => setF("budget", b.value)}
                            className={cn("text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all",
                              f("budget") === b.value ? "bg-slate-800 border-slate-600 text-white" : "bg-muted/30 border-border/50 text-muted-foreground hover:border-slate-400"
                            )}>{b.label}</button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground/70 block mb-1">Kelemahan yang Sudah Anda Sadari</label>
                      <textarea rows={2} value={f("weakness")} onChange={e => setF("weakness", e.target.value)}
                        placeholder="Jujurlah—semakin akurat self-diagnosis, semakin tajam audit AI. Contoh: Act 2 sag, antagonis kurang hadir, subplot X tidak terintegrasi..."
                        className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-amber-400/30 placeholder:text-muted-foreground/50" />
                    </div>
                  </div>
                </div>

                {!canGenerate && (
                  <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/30">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800 dark:text-amber-200">Wajib isi: <strong>Format Naskah</strong>, <strong>Judul</strong>, dan <strong>Logline</strong>.</p>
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
            canGenerate ? "bg-gradient-to-r from-slate-800 via-amber-900/80 to-slate-800 hover:from-slate-700 hover:to-slate-700 text-white shadow-xl border border-amber-700/30" : "bg-muted text-muted-foreground cursor-not-allowed",
            generating && "opacity-70 cursor-wait"
          )}>
          <Clapperboard className="w-5 h-5" />
          {generating ? "Menganalisis..." : `Generate Audit${hasSelf ? " + Self-Assessment Gap" : ""}`}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-700/60 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl shrink-0">🎬</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-amber-400/80 font-semibold uppercase tracking-wider">Laporan Audit Production House</p>
                  <p className="text-sm font-bold text-white truncate">{f("judul") || "Naskah"} · {format}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => setShowRaw(v => !v)} className="text-[10px] px-2 py-1 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-colors">{showRaw ? "Terformat" : "Raw"}</button>
                <button onClick={() => { setPrompt(null); setFormOpen(true); }} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-white/80 hover:bg-white/20 transition-colors"><RotateCcw className="w-3 h-3" /> Ubah</button>
                <button onClick={handleCopy} className={cn("flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold transition-all", copied ? "bg-emerald-500 text-white" : "bg-amber-500 text-white hover:bg-amber-400")}>
                  {copied ? <><Check className="w-3.5 h-3.5" />Tersalin!</> : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
                </button>
              </div>
            </div>
            <div className="bg-slate-950">
              {showRaw ? <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5 max-h-[600px] overflow-y-auto">{prompt}</pre> : <ParsedAudit text={prompt} />}
            </div>
            <div className="px-5 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
              {["Scorecard Berbobot", "10 Dimensi × 4 Sub-Kriteria", hasSelf && "Self-Assessment Gap", "Critical Blockers", "Revision Roadmap R1–R5", "Verdict"].filter(Boolean).map((s, i) => (
                <span key={String(s)} className="flex items-center gap-1 text-[10px] whitespace-nowrap text-slate-400 font-medium">
                  <span className="text-amber-400 font-bold">{i + 1}.</span>{s}{i < 5 && <span className="ml-1 text-slate-600">·</span>}
                </span>
              ))}
            </div>
            <div className="px-5 py-4 bg-slate-900/60 border-t border-slate-800 flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Zap className="w-4 h-4 text-amber-400 shrink-0" />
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
          toolTitle="Audit Naskah Fiksi"
        />
      )}
    </div>
  );
}
