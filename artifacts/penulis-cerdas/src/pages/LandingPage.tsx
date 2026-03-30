import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useAuth, useSubscription, createMayarPayment } from "@workspace/replit-auth-web";
import { Link } from "wouter";
import {
  Zap, BookOpen, Brain, Target, CheckCircle2, Star, ArrowRight, Users,
  FileText, Sparkles, Shield, Clock, TrendingUp, Award, ChevronRight,
  Microscope, Pen, GraduationCap, Lightbulb, BarChart3, MessageSquare,
  X, Check, ChevronDown, Copy, ExternalLink, Mail, Crown, Rocket, CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

// ── PROBLEMS ─────────────────────────────────────────────────────────────────
const PROBLEMS = [
  { icon: "😩", title: "Bingung mulai dari mana", desc: "Halaman kosong, deadline mendekat, tidak tahu harus menulis apa dulu." },
  { icon: "⏰", title: "Waktu habis bukan karena nulis", desc: "Habis untuk cari referensi, baca jurnal, dan berpikir apa yang relevan." },
  { icon: "🔍", title: "Sulit menemukan research gap", desc: "Topik sudah ada, tapi bingung menentukan 'apa yang belum diteliti orang lain'." },
  { icon: "😰", title: "Takut tulisan tidak berkualitas", desc: "Khawatir bahasa tidak akademik, argumen tidak logis, atau struktur salah." },
  { icon: "🌀", title: "Revisi tidak ada habisnya", desc: "Dosen selalu ada saja yang direvisi padahal sudah capek menulis ulang." },
  { icon: "📚", title: "Kehilangan ide di tengah jalan", desc: "Semangat di awal, mandek di tengah saat naskah semakin kompleks." },
];

// ── PERSONAS ─────────────────────────────────────────────────────────────────
const PERSONAS = [
  {
    emoji: "🎓",
    title: "Mahasiswa S1/S2/S3",
    bg: "from-blue-50 to-indigo-50",
    border: "border-blue-200",
    accent: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
    desc: "Menulis skripsi, tesis, atau disertasi",
    points: [
      "Wizard Ide 5-langkah untuk menemukan topik yang original",
      "Problem & Gap Analysis dari literatur yang ada",
      "Panduan penulisan bab per bab (Bab 1–5)",
      "Audit naskah sesuai standar perguruan tinggi",
    ],
  },
  {
    emoji: "📝",
    title: "Dosen & Peneliti",
    bg: "from-teal-50 to-emerald-50",
    border: "border-teal-200",
    accent: "text-teal-600",
    badge: "bg-teal-100 text-teal-700",
    desc: "Hibah, jurnal ilmiah, RPS & buku ajar",
    points: [
      "Proposal hibah DIKTI/BRIN siap submit dengan RAB",
      "Research Question Builder berbasis PICO/SPIDER",
      "Generator RPS berbasis OBE & MBKM otomatis",
      "Pipeline PKM + analisis mitra dan luaran wajib",
    ],
  },
  {
    emoji: "✍️",
    title: "Penulis Fiksi & Buku",
    bg: "from-violet-50 to-purple-50",
    border: "border-violet-200",
    accent: "text-violet-600",
    badge: "bg-violet-100 text-violet-700",
    desc: "Novel, cerpen, dan penulisan buku non-fiksi",
    points: [
      "105 Arketip Karakter dalam 13 kategori",
      "World-building generator (setting, budaya, sistem kekuatan)",
      "Plot outline 3-act & outline buku non-fiksi 10 bab",
      "Audit naskah fiksi: pacing, voice, konflik, dialog",
    ],
  },
  {
    emoji: "🚀",
    title: "Kreator & Profesional",
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-200",
    accent: "text-amber-600",
    badge: "bg-amber-100 text-amber-700",
    desc: "Konten profesional, industri kreatif & layanan publik",
    points: [
      "Asisten Profesional: 23 dept & 120+ peran (Perhotelan, Pariwisata, DKV, Film, Pemerintahan & lebih)",
      "Ebook siap jual, silabus kelas online & sales page yang convert",
      "Pakar Bidang Ilmu: 52 persona akademik dengan pengetahuan domain spesifik",
      "Prompt langsung relevan untuk konteks kerja nyata di industri Anda",
    ],
  },
];

// ── STAGES ───────────────────────────────────────────────────────────────────
const STAGES = [
  { icon: "💡", name: "Inkubator Ide", desc: "Topik, gap, & rumusan masalah", color: "from-blue-500 to-indigo-600", num: "01" },
  { icon: "🔬", name: "Laboratorium", desc: "Metodologi & kerangka rigor", color: "from-emerald-500 to-teal-600", num: "02" },
  { icon: "✍️", name: "Studio", desc: "Tulis bab per bab dengan AI", color: "from-violet-500 to-purple-600", num: "03" },
  { icon: "🎓", name: "Arena", desc: "Poles, evaluasi & finalisasi", color: "from-amber-500 to-orange-600", num: "04" },
];

// ── FEATURES ─────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: <Brain className="w-6 h-6" />,
    color: "text-violet-500", bg: "bg-violet-50",
    title: "100+ AI Tools Terintegrasi",
    desc: "Dari Wizard Ide hingga Audit Naskah & Pakar Domain.",
    subs: ["25+ tools Akademik + 52 Pakar Bidang Ilmu berpengetahuan domain spesifik", "15 tools Studio Dosen (Hibah, PKM, RPS, Buku Ajar)", "Asisten Profesional: 23 dept & 120+ peran — Perhotelan, Pariwisata, DKV, Film, Pemerintahan & lebih"],
  },
  {
    icon: <Microscope className="w-6 h-6" />,
    color: "text-teal-500", bg: "bg-teal-50",
    title: "Chaesa AI — Multi-Model",
    desc: "Asisten AI yang tahu konteks proyekmu.",
    subs: ["6 model AI tersedia (Llama, Gemini, Qwen, DeepSeek, Mistral) — inklusif dalam semua paket", "Claude & Gemini Pro untuk analisis mendalam (paket Pro ke atas)", "Tetap ingat topik, gap, dan keputusan aktifmu"],
  },
  {
    icon: <FileText className="w-6 h-6" />,
    color: "text-blue-500", bg: "bg-blue-50",
    title: "Bank Prompt 474+ Siap Pakai",
    desc: "Koleksi prompt terstruktur 24 kategori.",
    subs: ["Dari riset literatur hingga penulisan daftar pustaka", "Filter by mode, kategori, dan tingkat kesulitan", "Favorit & simpan prompt yang sering kamu pakai"],
  },
  {
    icon: <Target className="w-6 h-6" />,
    color: "text-amber-500", bg: "bg-amber-50",
    title: "Sistem Keputusan Terkunci",
    desc: "Konsistensi dari bab 1 hingga penutup.",
    subs: ["Topik, gap, RQ, metodologi, outline tersimpan otomatis", "Setiap prompt otomatis menyertakan konteks proyekmu", "Tidak perlu ketik ulang info yang sama berkali-kali"],
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    color: "text-emerald-500", bg: "bg-emerald-50",
    title: "Progress Tracker Visual",
    desc: "Tahu persis sudah sampai mana.",
    subs: ["Checklist per mode dan per bab skripsi/novel", "Dashboard persentase completion real-time", "Rekomendasi langkah selanjutnya yang kontekstual"],
  },
  {
    icon: <Zap className="w-6 h-6" />,
    color: "text-orange-500", bg: "bg-orange-50",
    title: "Export 1-Klik ke AI Terbaik",
    desc: "Tidak perlu copy-paste manual lagi.",
    subs: ["Buka langsung di ChatGPT, Gemini, atau Claude", "Prompt sudah terisi konteks dan instruksi lengkap", "Simpan riwayat output hingga 3 versi per tool"],
  },
];

// ── BEFORE / AFTER ───────────────────────────────────────────────────────────
const COMPARISONS = [
  { before: "Buka Google Docs, stare at blank page 30 menit", after: "Jalankan Wizard Ide 5-langkah, topik terbentuk dalam 10 menit" },
  { before: "Searching Google Scholar tanpa arah yang jelas", after: "Problem & Gap Analysis langsung identify literatur gap yang relevan" },
  { before: "Prompt ChatGPT dari nol, hasilnya generik & tidak relevan", after: "474+ prompt terstruktur + konteks proyekmu = hasil langsung pakai" },
  { before: "Lupa metodologi yang sudah diputuskan di bab 1 saat nulis bab 3", after: "Sistem keputusan terkunci — semua keputusan aktif di setiap prompt" },
  { before: "Proposal hibah DIKTI dikerjakan 2 minggu tapi masih ditolak reviewer", after: "Template hibah DIKTI/BRIN terstruktur — alignment skema + RAB langsung pakai" },
  { before: "Butuh SOP hotel standar internasional atau policy brief pemerintah — bingung prompt-nya", after: "Asisten Profesional 23 departemen — pilih peran spesifik, prompt langsung relevan ke industri" },
];

// ── HOW TO START ─────────────────────────────────────────────────────────────
const STEPS = [
  {
    num: "01",
    icon: <GraduationCap className="w-7 h-7 text-white" />,
    bg: "from-teal-500 to-emerald-600",
    title: "Pilih Track & Preset",
    desc: "Pilih track penulisanmu: Akademik (Skripsi/Jurnal/Proposal/Tesis), Dosen (Hibah/PKM/Pengajaran), Fiksi, Buku, atau Profesional/Kreator. Studio menyesuaikan semua tools secara otomatis.",
  },
  {
    num: "02",
    icon: <Target className="w-7 h-7 text-white" />,
    bg: "from-violet-500 to-purple-600",
    title: "Isi Project Settings",
    desc: "Masukkan detail proyekmu — topik, institusi, bidang studi, dan target pembaca. Studio akan menyuntikkan konteks ini ke setiap prompt yang kamu buat.",
  },
  {
    num: "03",
    icon: <Sparkles className="w-7 h-7 text-white" />,
    bg: "from-amber-500 to-orange-600",
    title: "Jalankan Tools, Export ke AI",
    desc: "Mulai dari Wizard Ide, jalankan tool per mode, dan export prompt 1 klik ke ChatGPT / Gemini / Claude. Chaesa AI siap bantu kapan saja kamu butuh.",
  },
];

// ── PRICING ──────────────────────────────────────────────────────────────────
const ALL_FEATURES_PRICING: { label: string; gratis: string | boolean; mhs: string | boolean; pro: string | boolean; advance: string | boolean; corp: string | boolean }[] = [
  { label: "Masa akses",                              gratis: "7 hari trial", mhs: "Per bulan",      pro: "Per bulan",      advance: "Per bulan",    corp: "Per bulan" },
  { label: "Semua 4 track (Akademik, Dosen, Fiksi, Kreator)", gratis: true,  mhs: true,             pro: true,             advance: true,           corp: true },
  { label: "Chaesa AI — 6 model AI (kuota terbatas di trial)", gratis: true,  mhs: true,             pro: true,             advance: true,           corp: true },
  { label: "Bank Prompt 474+",                        gratis: "Baca saja",    mhs: "Full + Favorit", pro: "Full + Favorit", advance: "Full + Favorit", corp: "Full + Favorit" },
  { label: "Keputusan terkunci per proyek",           gratis: true,           mhs: true,             pro: true,             advance: true,           corp: true },
  { label: "Chaesa AI model premium (Claude/Gemini Pro)", gratis: false,      mhs: false,            pro: true,             advance: true,           corp: true },
  { label: "Export riwayat output",                   gratis: false,          mhs: "3 versi/tool",   pro: "5 versi/tool",   advance: "Tak terbatas", corp: "Tak terbatas" },
  { label: "Progress tracker lanjutan",               gratis: false,          mhs: true,             pro: true,             advance: true,           corp: true },
  { label: "Proyek aktif",                            gratis: "1 proyek",     mhs: "2 proyek",       pro: "5 proyek",       advance: "Tak terbatas", corp: "Tak terbatas" },
  { label: "Template premium & export .docx",         gratis: false,          mhs: false,            pro: false,            advance: true,           corp: true },
  { label: "Akses beta fitur baru",                   gratis: false,          mhs: false,            pro: true,             advance: true,           corp: true },
  { label: "Support",                                 gratis: "Komunitas",    mhs: "Komunitas",      pro: "Prioritas",      advance: "Prioritas",    corp: "Dedicated" },
  { label: "Multi-user / akun tim",                   gratis: false,          mhs: false,            pro: false,            advance: false,          corp: "Hingga 5 akun" },
  { label: "Custom branding & workspace",             gratis: false,          mhs: false,            pro: false,            advance: false,          corp: true },
];

const PLANS = [
  {
    name: "Beta", price: "Gratis", period: "akses penuh", highlight: false, badge: "Sekarang Gratis",
    desc: "Akses semua fitur Studio tanpa batas selama periode Beta. Tidak perlu kartu kredit.",
    cta: "Mulai Sekarang (Gratis)", ctaStyle: "border border-gray-300 text-gray-700 hover:border-teal-400 hover:text-teal-600",
  },
  {
    name: "Mahasiswa", price: "Rp 49.000", period: "per bulan", highlight: false, badge: "Khusus Pelajar",
    desc: "Untuk mahasiswa & pelajar aktif",
    cta: "Mulai Mahasiswa", ctaStyle: "border-2 border-blue-400 text-blue-700 hover:bg-blue-50",
  },
  {
    name: "Pro", price: "Rp 99.000", period: "per bulan", highlight: true, badge: "Terpopuler ⚡",
    desc: "Untuk penulis & peneliti serius",
    cta: "Mulai Pro", ctaStyle: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-600 hover:to-emerald-600 shadow-lg shadow-teal-200",
  },
  {
    name: "Advance", price: "Rp 199.000", period: "per bulan", highlight: false, badge: null,
    desc: "Multi-proyek & fitur premium lengkap",
    cta: "Mulai Advance", ctaStyle: "border-2 border-violet-400 text-violet-700 hover:bg-violet-50",
  },
  {
    name: "Corporate", price: "Rp 499.000", period: "per bulan", highlight: false, badge: "Tim & Institusi",
    desc: "Untuk tim, kampus & lembaga",
    cta: "Hubungi Kami", ctaStyle: "border-2 border-amber-400 text-amber-700 hover:bg-amber-50",
  },
];

// ── TESTIMONIALS ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Farhan Rizki", role: "Mahasiswa S1 Manajemen, Undip", avatar: "F", color: "bg-teal-500", stars: 5,
    text: "Bab 1 skripsi saya selesai dalam 3 hari. Sebelumnya 3 minggu mentok di rumusan masalah. Wizard Idenya luar biasa — langkah demi langkah sangat jelas.",
    tag: "Skripsi Selesai",
  },
  {
    name: "Siti Nurhaliza", role: "Mahasiswi S2 Psikologi, UGM", avatar: "S", color: "bg-violet-500", stars: 5,
    text: "Sudah coba banyak AI tool, tapi Studio Penulis Cerdas yang paling 'ngerti' kebutuhan akademik Indonesia. Chaesa-nya selalu tahu konteks proyekku.",
    tag: "Tesis S2",
  },
  {
    name: "Budi Santoso", role: "Penulis Novel, Jakarta", avatar: "B", color: "bg-amber-500", stars: 5,
    text: "Studio Fiksinya luar biasa! 33 tools dari arketip karakter sampai audit naskah. Saya pakai setiap hari untuk serial yang sedang jalan.",
    tag: "Novel Seri",
  },
  {
    name: "Dewi Lestari", role: "Dosen & Peneliti, ITB", avatar: "D", color: "bg-blue-500", stars: 5,
    text: "Research Question Builder-nya sangat membantu validasi novelty sebelum submit ke jurnal. Hemat waktu review internal yang biasanya panjang.",
    tag: "Jurnal Sinta 2",
  },
  {
    name: "Ahmad Fauzi", role: "Mahasiswa S3 Hukum, UI", avatar: "A", color: "bg-emerald-500", stars: 5,
    text: "Sistem keputusan terkunci adalah game changer. Tidak perlu khawatir inkonsistensi antara bab. Methodologi yang sudah dikunci otomatis masuk ke setiap prompt.",
    tag: "Disertasi",
  },
  {
    name: "Mira Kusuma", role: "Content Creator & Penulis", avatar: "M", color: "bg-pink-500", stars: 5,
    text: "Studio Profesionalnya membantu banget untuk nulis konten yang lebih terstruktur. Promptnya langsung bisa dipakai tanpa banyak editing.",
    tag: "Studio Profesional",
  },
  {
    name: "Rizal Firmansyah", role: "Hotel Manager, Bali", avatar: "R", color: "bg-teal-700", stars: 5,
    text: "Department Perhotelan & F&B di Asisten Profesional sangat relevan. Prompt untuk SOP service excellence, RevPAR strategy, dan MICE proposal langsung spesifik ke industri — tidak generik seperti ChatGPT biasa.",
    tag: "Asisten Profesional",
  },
  {
    name: "Andi Saputra", role: "Analis Kebijakan, Pemprov Jatim", avatar: "A", color: "bg-slate-600", stars: 5,
    text: "Akhirnya ada tool yang 'ngerti' kebutuhan pemerintahan. Policy brief berbasis bukti, template APBDes, dan panduan Musdes — semuanya langsung relevan. Pakar Kebijakan Publiknya sangat terasa depth-nya.",
    tag: "Pakar Bidang Ilmu",
  },
];

// ── FAQ ──────────────────────────────────────────────────────────────────────
const FAQS = [
  {
    q: "Studio menghasilkan prompt saja, atau bisa langsung menulis?",
    a: "Studio punya dua mode output yang bisa kamu pilih sesuai kebutuhan. (1) Prompt Generator — sebagian besar tool menghasilkan prompt terstruktur yang sudah otomatis memuat konteks proyekmu (topik, metodologi, outline). Kamu tinggal copy dan paste ke ChatGPT, Gemini, atau Claude. (2) Chaesa AI bawaan — kamu bisa langsung kirim prompt ke Chaesa AI di dalam Studio tanpa keluar ke aplikasi lain, dan teks respons AI keluar langsung di sana. Di kedua mode ini, kamu tetap yang mengedit dan menyempurnakan hasil akhir tulisanmu.",
  },
  {
    q: "Apa itu Chaesa AI dan apa bedanya dengan menggunakan ChatGPT biasa?",
    a: "Chaesa AI adalah asisten AI multi-model yang sudah terintegrasi langsung di dalam Studio. Tersedia 6 model AI — termasuk Llama 3.3 70B, DeepSeek V3, Qwen 3, dan Mistral — sudah inklusif dalam semua paket berlangganan tanpa perlu membeli langganan ChatGPT Plus terpisah. Bedanya dengan ChatGPT biasa: Chaesa sudah 'tahu' konteks proyekmu (topik, metodologi, dll.) karena terintegrasi dengan Project Settings. Paket Pro ke atas membuka model premium seperti Claude Sonnet dan Gemini Pro.",
  },
  {
    q: "Apakah saya perlu berlangganan ChatGPT Plus atau Gemini Pro untuk menggunakan Studio?",
    a: "Tidak perlu! Chaesa AI bawaan Studio sudah inklusif dalam setiap paket berlangganan — 6 model AI sudah tersedia tanpa biaya tambahan di luar paketmu. Atau kamu tetap bisa paste prompt ke ChatGPT (GPT-4o mini) atau Gemini secara mandiri. Model premium seperti Claude Sonnet dan Gemini Pro tersedia di dalam Chaesa mulai paket Pro.",
  },
  {
    q: "Apakah output dari Studio bisa lolos deteksi AI (Turnitin, iThenticate)?",
    a: "Ini tergantung mode yang kamu pakai. Jika pakai mode Prompt Generator, output-nya adalah prompt — bukan teks jadi, jadi tidak ada yang bisa dideteksi. Teks akhir sepenuhnya kamu tulis sendiri berdasarkan arahan dari prompt itu. Jika pakai Chaesa AI, output-nya adalah teks dari AI yang tetap harus kamu edit, parafrase, dan padukan dengan pemahamanmu sendiri sebelum dijadikan naskah final. Studio membantu proses menulis, bukan menggantikanmu.",
  },
  {
    q: "Apakah bisa digunakan untuk menulis selain skripsi?",
    a: "Ya! Studio memiliki 4 track utama: (1) Akademik — Skripsi, Jurnal, Proposal, Tesis/Disertasi + 52 Pakar Bidang Ilmu dengan pengetahuan domain spesifik (Hukum, Teknik, Pariwisata, Film, DKV, Pemerintahan, Kuliner, dan 45+ bidang lainnya); (2) Dosen — Hibah DIKTI/BRIN, PKM, RPS-OBE, Buku Ajar; (3) Fiksi & Buku — Novel, Cerpen, Buku Non-Fiksi; (4) Profesional & Kreator — Asisten Profesional 23 departemen & 120+ peran (Perhotelan & F&B, Pariwisata & Destinasi, Pemerintahan & Kebijakan, DKV & Film, dan 19 departemen lainnya), ditambah Ebook, Silabus Kelas Online, Sales Page, dan Materi Webinar. Setiap track punya preset dan tools tersendiri yang disesuaikan.",
  },
  {
    q: "Bagaimana sistem 'keputusan terkunci' bekerja?",
    a: "Saat kamu mengisi Project Settings — topik, research gap, rumusan masalah, metodologi, outline — semua informasi ini otomatis disuntikkan ke setiap prompt yang kamu buat di tool manapun. Hasilnya: prompt-mu selalu konsisten dengan konteks proyekmu tanpa perlu ketik ulang. Ini memastikan tidak ada inkonsistensi antara bab 1, 2, dan seterusnya.",
  },
  {
    q: "Apa bedanya paket Mahasiswa, Pro, Advance, dan Corporate?",
    a: "Paket Mahasiswa (Rp 49.000/bln) khusus pelajar/mahasiswa aktif — akses semua track + Bank Prompt Full. Paket Pro (Rp 99.000/bln) menambahkan model AI premium (Claude/Gemini Pro), 5 proyek aktif, akses beta, dan priority support. Paket Advance (Rp 199.000/bln) menambahkan template premium, export .docx, dan proyek tak terbatas. Paket Corporate (Rp 499.000/bln) untuk tim hingga 5 akun dengan dedicated support dan custom workspace.",
  },
  {
    q: "Bagaimana cara mulai menggunakan Studio?",
    a: "Klik 'Mulai Sekarang' — tidak perlu kartu kredit, langsung akses semua fitur secara gratis. Pilih track (Akademik/Fiksi/Buku/Profesional), isi Project Settings dengan konteks proyekmu, lalu mulai jalankan tool dari mode pertama. Chaesa AI siap memandu kapan saja.",
  },
  {
    q: "Apakah ada garansi jika tidak puas?",
    a: "Akses Beta saat ini sepenuhnya gratis — tidak perlu kartu kredit, tidak ada risiko sama sekali. Gunakan semua fitur sepuasnya. Kami akan mengumumkan jadwal berbayar terlebih dahulu sebelum ada perubahan.",
  },
];

// ── STATS ────────────────────────────────────────────────────────────────────
const STATS = [
  { value: "100+", label: "Tools AI Terintegrasi" },
  { value: "474+", label: "Prompt Siap Pakai" },
  { value: "52", label: "Pakar Bidang Ilmu" },
  { value: "23", label: "Dept Profesional" },
];

function PricingCell({ value }: { value: string | boolean }) {
  if (value === true) return <Check className="w-5 h-5 text-teal-500 mx-auto" />;
  if (value === false) return <X className="w-4 h-4 text-gray-300 mx-auto" />;
  return <span className="text-xs text-gray-600 font-medium">{value}</span>;
}

type UpgradePlan = "Mahasiswa" | "Pro" | "Advance" | "Corporate";

const PLAN_META: Record<UpgradePlan, { price: string; color: string; icon: React.ReactNode; highlights: string[] }> = {
  Mahasiswa: {
    price: "Rp 49.000/bulan",
    color: "bg-gradient-to-br from-blue-500 to-indigo-600",
    icon: <GraduationCap className="w-6 h-6 text-white" />,
    highlights: ["Akses semua 4 track penulisan", "Bank Prompt 474+ full + favorit", "Progress tracker & 2 proyek aktif", "Verifikasi status pelajar/mahasiswa"],
  },
  Pro: {
    price: "Rp 99.000/bulan",
    color: "bg-gradient-to-br from-teal-500 to-emerald-600",
    icon: <Rocket className="w-6 h-6 text-white" />,
    highlights: ["Chaesa AI model premium (Claude & Gemini Pro)", "5 proyek aktif + export 5 versi/tool", "Akses beta fitur baru lebih awal", "Priority support langsung dari tim"],
  },
  Advance: {
    price: "Rp 199.000/bulan",
    color: "bg-gradient-to-br from-violet-500 to-purple-600",
    icon: <Crown className="w-6 h-6 text-white" />,
    highlights: ["Proyek & export tak terbatas", "Template premium + export .docx langsung", "Semua fitur Pro + onboarding 1-on-1", "Priority support & akses API"],
  },
  Corporate: {
    price: "Rp 499.000/bulan",
    color: "bg-gradient-to-br from-amber-400 to-orange-500",
    icon: <Users className="w-6 h-6 text-white" />,
    highlights: ["Hingga 5 akun untuk tim/institusi", "Custom branding & workspace khusus", "Dedicated support & laporan penggunaan", "Training tim + onboarding prioritas"],
  },
};

function UpgradeModal({ plan, onClose }: { plan: UpgradePlan; onClose: () => void }) {
  const { isAuthenticated, login } = useAuth();
  const { subscription } = useSubscription();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const meta = PLAN_META[plan];

  const mayarEnabled = subscription?.mayarEnabled ?? false;
  const adminWa = subscription?.adminWhatsapp;

  const handleMayarPay = async () => {
    if (!isAuthenticated) { login(); return; }
    setLoading(true);
    setError("");
    const result = await createMayarPayment(plan.toLowerCase());
    if ("url" in result && result.url) {
      window.location.href = result.url;
      return;
    }
    setError("error" in result ? result.error : "Terjadi kesalahan saat membuat link pembayaran.");
    setLoading(false);
  };

  const handleWaContact = () => {
    const waNum = (adminWa ?? "").replace(/[^0-9]/g, "");
    const msg = encodeURIComponent(
      `Halo, saya ingin berlangganan Paket ${plan} Penulis Cerdas (${meta.price}/bulan). Mohon info pembayaran selanjutnya. Terima kasih.`
    );
    window.open(`https://wa.me/${waNum}?text=${msg}`, "_blank");
  };

  const handleEarlyAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    const key = "upgrade_interest";
    const existing = JSON.parse(localStorage.getItem(key) || "[]") as { email: string; plan: string }[];
    if (!existing.some((x) => x.email === email.trim() && x.plan === plan)) {
      localStorage.setItem(key, JSON.stringify([...existing, { email: email.trim(), plan }]));
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", meta.color)}>
            {meta.icon}
          </div>
          <div>
            <p className="font-bold text-gray-900 text-lg">Paket {plan}</p>
            <p className="text-sm text-gray-500">{meta.price}/bulan</p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-teal-500" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Permintaan diterima!</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-5">
              Tim kami akan menghubungi <strong>{email}</strong> untuk konfirmasi aktivasi paket.
            </p>
            <button onClick={onClose} className="px-6 py-2.5 bg-teal-500 text-white rounded-xl text-sm font-semibold hover:bg-teal-600 transition-colors">
              Kembali ke Studio
            </button>
          </div>
        ) : (
          <>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-5">
              <p className="text-gray-700 text-sm font-semibold mb-2">Yang kamu dapatkan di Paket {plan}:</p>
              <ul className="space-y-1.5">
                {meta.highlights.map((h, i) => (
                  <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                    <Check className="w-4 h-4 mt-0.5 shrink-0 text-teal-500" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-3">
                <p className="text-red-700 text-xs">{error}</p>
              </div>
            )}

            {mayarEnabled ? (
              <>
                <button
                  onClick={handleMayarPay}
                  disabled={loading}
                  className={cn(
                    "w-full py-3 rounded-xl font-semibold text-white text-sm transition-all shadow-lg flex items-center justify-center gap-2",
                    meta.color,
                    loading && "opacity-70 cursor-not-allowed"
                  )}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Menyiapkan pembayaran...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      {isAuthenticated ? `Bayar Paket ${plan} via Mayar.id` : "Masuk untuk Berlangganan"}
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-gray-400 mt-2">
                  Pembayaran aman via Mayar.id · QRIS · Transfer Bank · E-Wallet
                </p>
              </>
            ) : adminWa ? (
              <>
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-4">
                  <p className="text-green-800 text-xs font-semibold">💬 Pembayaran manual via WhatsApp — konfirmasi dalam 1×24 jam</p>
                </div>
                <button
                  onClick={handleWaContact}
                  className="w-full py-3 rounded-xl font-semibold text-white text-sm bg-green-500 hover:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Hubungi via WhatsApp
                </button>
                <p className="text-center text-xs text-gray-400 mt-2">
                  Kirim bukti transfer ke admin — paket aktif setelah dikonfirmasi
                </p>
              </>
            ) : (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                  <p className="text-amber-800 text-xs font-semibold">🎯 Pembayaran segera hadir — daftar untuk harga early access terkunci</p>
                </div>
                <form onSubmit={handleEarlyAccessSubmit} className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email untuk notifikasi</label>
                    <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
                      <Mail className="w-4 h-4 text-gray-400 shrink-0" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="flex-1 bg-transparent outline-none text-sm text-gray-900 placeholder:text-gray-400"
                      />
                    </div>
                  </div>
                  <button type="submit" className={cn("w-full py-3 rounded-xl font-semibold text-white text-sm transition-all shadow-lg", meta.color)}>
                    Daftar Early Access
                  </button>
                  <p className="text-center text-xs text-gray-400">Tidak ada spam. Kami hanya mengirim notifikasi peluncuran.</p>
                </form>
              </>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-2xl bg-white overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4 text-sm leading-snug">{q}</span>
        <ChevronDown className={cn("w-5 h-5 text-gray-400 shrink-0 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <p className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const [showAllTestimonials, setShowAllTestimonials] = useState(false);
  const [upgradeModal, setUpgradeModal] = useState<UpgradePlan | null>(null);

  const login = () => {
    const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
    window.location.href = `/api/login?returnTo=${encodeURIComponent(base + "/studio")}`;
  };

  const visibleTestimonials = showAllTestimonials ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">

      {/* ── NAVBAR ──────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
              <Pen className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Penulis Cerdas</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#untuk-siapa" className="hover:text-teal-600 transition-colors">Untuk Siapa</a>
            <a href="#fitur" className="hover:text-teal-600 transition-colors">Fitur</a>
            <a href="#cara-kerja" className="hover:text-teal-600 transition-colors">Cara Kerja</a>
            <a href="#harga" className="hover:text-teal-600 transition-colors">Harga</a>
            <a href="#faq" className="hover:text-teal-600 transition-colors">FAQ</a>
          </div>
          <div className="flex items-center gap-2">
            {isLoading ? (
              <div className="w-20 h-8 rounded-lg bg-gray-100 animate-pulse" />
            ) : isAuthenticated ? (
              <Link href="/studio">
                <button className="flex items-center gap-1.5 px-4 py-1.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                  Buka Studio <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            ) : (
              <>
                <button onClick={login} className="px-4 py-1.5 text-sm text-gray-700 hover:text-teal-600 transition-colors font-medium">
                  Masuk
                </button>
                <button onClick={login} className="px-4 py-1.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                  Daftar Gratis
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="pt-24 pb-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-teal-50 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute top-20 right-0 w-72 h-72 bg-violet-100 rounded-full blur-3xl opacity-25" />
          <div className="absolute top-40 left-0 w-56 h-56 bg-emerald-100 rounded-full blur-3xl opacity-35" />
        </div>
        <div className="max-w-5xl mx-auto relative">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center mb-10">
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-sm font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Platform AI Writing #1 untuk Mahasiswa & Penulis Indonesia
              </span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-5">
              Tulis Skripsi, Jurnal &{" "}
              <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">Karya Fiksi</span>
              <br />10× Lebih Cepat
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Platform prompt AI pertama yang dirancang khusus untuk mahasiswa & penulis Indonesia.{" "}
              <strong>100+ tools terintegrasi</strong> untuk Akademik, Dosen, Fiksi & Buku, serta Kreator/Profesional — 52 Pakar Bidang Ilmu, 23 Departemen Profesional, Chaesa AI multi-model siap mendampingi.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
              {isAuthenticated ? (
                <Link href="/studio">
                  <button className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg shadow-teal-200 hover:shadow-xl hover:-translate-y-0.5">
                    Buka Studio Saya <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              ) : (
                <>
                  <button onClick={login} className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg shadow-teal-200 hover:shadow-xl hover:-translate-y-0.5">
                    Mulai Gratis Sekarang <ArrowRight className="w-5 h-5" />
                  </button>
                  <Link href="/studio">
                    <button className="flex items-center gap-2 px-8 py-3.5 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold text-lg hover:border-teal-300 hover:text-teal-600 transition-all">
                      Lihat Demo <ChevronRight className="w-5 h-5" />
                    </button>
                  </Link>
                </>
              )}
            </motion.div>
          </motion.div>

          {/* App preview mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden max-w-4xl mx-auto"
          >
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <div className="flex-1 mx-4 bg-gray-700 rounded-md px-3 py-1 text-xs text-gray-400 font-mono">
                studio.penuliscerdas.id/studio
              </div>
            </div>
            {/* Mock studio UI */}
            <div className="flex h-52">
              {/* Sidebar */}
              <div className="w-44 bg-gray-950 border-r border-gray-800 p-3 shrink-0">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-5 h-5 rounded bg-teal-500/20 flex items-center justify-center">
                    <Pen className="w-3 h-3 text-teal-400" />
                  </div>
                  <span className="text-xs font-bold text-white">Penulis Cerdas</span>
                </div>
                <div className="space-y-1">
                  {["✏️ Akademik", "📖 Fiksi", "💼 Profesional"].map((t, i) => (
                    <div key={t} className={cn("text-xs px-2 py-1.5 rounded-lg", i === 0 ? "bg-teal-500/20 text-teal-300 font-semibold" : "text-gray-500")}>
                      {t}
                    </div>
                  ))}
                  <div className="border-t border-gray-800 my-2" />
                  <div className="text-xs text-gray-600 uppercase tracking-wider px-2 mb-1">Mode</div>
                  {["💡 Ide & Premis", "🔬 Metodologi", "✍️ Outline", "📝 Drafting"].map((m, i) => (
                    <div key={m} className={cn("text-xs px-2 py-1.5 rounded-lg flex items-center justify-between", i === 0 ? "bg-teal-500/10 text-teal-400" : "text-gray-600")}>
                      {m}
                      {i < 2 && <span className="text-xs text-teal-500">●</span>}
                    </div>
                  ))}
                </div>
              </div>
              {/* Main content */}
              <div className="flex-1 p-4 overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-xs text-teal-400 font-semibold mb-0.5">STUDIO AKADEMIK — SKRIPSI</div>
                    <div className="text-sm font-bold text-white">Wizard Ide Penelitian</div>
                  </div>
                  <div className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">42% selesai</div>
                </div>
                <div className="bg-gray-800 rounded-xl p-3 mb-2">
                  <div className="text-xs text-gray-400 mb-1.5">Topik Penelitian (Dikunci ✓)</div>
                  <div className="text-xs text-white font-medium">Pengaruh Media Sosial terhadap Produktivitas Mahasiswa di Era Post-Pandemi</div>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-800 rounded-xl p-3">
                    <div className="text-xs text-gray-400 mb-1">Research Gap</div>
                    <div className="text-xs text-amber-300">⚡ Sedang dianalisis...</div>
                  </div>
                  <div className="flex-1 bg-gray-800 rounded-xl p-3">
                    <div className="text-xs text-gray-400 mb-1">Metodologi</div>
                    <div className="text-xs text-gray-500">Belum dikunci</div>
                  </div>
                </div>
              </div>
              {/* Chatbot */}
              <div className="w-52 bg-gray-900 border-l border-gray-800 p-3 shrink-0 flex flex-col">
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="w-5 h-5 rounded-full bg-teal-500/20 flex items-center justify-center">
                    <Microscope className="w-3 h-3 text-teal-400" />
                  </div>
                  <span className="text-xs font-bold text-teal-300">Chaesa AI</span>
                  <span className="ml-auto text-xs text-green-400">● Live</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="bg-gray-800 rounded-xl rounded-tl-sm px-2.5 py-2 text-xs text-gray-300">
                    Saya lihat topikmu sudah dikunci. Mau lanjut ke Research Gap?
                  </div>
                  <div className="bg-teal-500 rounded-xl rounded-tr-sm px-2.5 py-2 text-xs text-white ml-4">
                    Iya, bantu analisis dong
                  </div>
                  <div className="bg-gray-800 rounded-xl rounded-tl-sm px-2.5 py-2 text-xs text-gray-300">
                    Saya temukan 3 gap literatur yang menarik...
                    <span className="inline-block w-1 h-3 bg-teal-400 animate-pulse ml-0.5 align-middle" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-8"
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
                <div className="text-3xl font-extrabold text-teal-600">{s.value}</div>
                <div className="text-xs text-gray-500 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── PROBLEM ──────────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-red-500 uppercase tracking-wide mb-2">Masalah yang Kamu Hadapi</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Kenapa menulis terasa <span className="text-red-500">begitu menyiksa?</span>
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {PROBLEMS.map((p) => (
              <motion.div key={p.title} variants={fadeUp} className="bg-white rounded-2xl p-5 border border-red-50 shadow-sm hover:shadow-md hover:border-red-100 transition-all">
                <div className="text-3xl mb-3">{p.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── UNTUK SIAPA ─────────────────────────────────────────────────── */}
      <section id="untuk-siapa" className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Untuk Siapa</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Dirancang untuk <span className="text-teal-600">kebutuhan spesifik</span> kamu
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 mt-3 max-w-2xl mx-auto">
              Bukan platform generik — setiap persona punya tools, prompt, dan panduan yang berbeda.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PERSONAS.map((p) => (
              <motion.div key={p.title} variants={fadeUp} className={cn("rounded-2xl p-6 border bg-gradient-to-br", p.bg, p.border, "hover:shadow-lg transition-all")}>
                <div className="text-4xl mb-3">{p.emoji}</div>
                <span className={cn("text-xs font-bold px-2 py-1 rounded-full", p.badge)}>{p.desc}</span>
                <h3 className={cn("font-bold text-lg mt-3 mb-3 text-gray-900")}>{p.title}</h3>
                <ul className="space-y-2">
                  {p.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className={cn("w-4 h-4 shrink-0 mt-0.5", p.accent)} />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ──────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-violet-600 uppercase tracking-wide mb-2">Transformasi Nyata</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Hidup sebelum vs sesudah{" "}
              <span className="text-violet-600">Studio Penulis Cerdas</span>
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <div className="grid grid-cols-2 gap-4 mb-3">
              <div className="bg-red-50 rounded-xl px-4 py-2 flex items-center gap-2 border border-red-100">
                <X className="w-4 h-4 text-red-400" />
                <span className="text-sm font-semibold text-red-600">Sebelum (Manual)</span>
              </div>
              <div className="bg-teal-50 rounded-xl px-4 py-2 flex items-center gap-2 border border-teal-100">
                <Check className="w-4 h-4 text-teal-500" />
                <span className="text-sm font-semibold text-teal-600">Sesudah (Dengan Studio)</span>
              </div>
            </div>
            {COMPARISONS.map((c, i) => (
              <motion.div key={i} variants={fadeUp} className="grid grid-cols-2 gap-4 mb-2">
                <div className="bg-white border border-red-100 rounded-xl px-4 py-3 text-sm text-gray-600 flex items-start gap-2">
                  <X className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                  {c.before}
                </div>
                <div className="bg-teal-50 border border-teal-100 rounded-xl px-4 py-3 text-sm text-gray-700 flex items-start gap-2">
                  <Check className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                  {c.after}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="cara-kerja" className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Perjalanan 4 Tahap</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Dari nol hingga naskah selesai —{" "}
              <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">terstruktur & terarah</span>
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {STAGES.map((s, i) => (
              <motion.div key={s.name} variants={fadeUp} className="relative text-center">
                {i < STAGES.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[62%] w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent" />
                )}
                <div className={cn("w-16 h-16 rounded-2xl bg-gradient-to-br mx-auto mb-3 flex items-center justify-center text-2xl shadow-md relative", s.color)}>
                  {s.icon}
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white border-2 border-gray-200 text-xs font-bold text-gray-500 flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <div className="text-xs font-bold text-gray-400 mb-1">TAHAP {s.num}</div>
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{s.name}</h3>
                <p className="text-xs text-gray-500">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* 3 steps getting started */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h3 variants={fadeUp} className="text-xl font-bold text-gray-900 text-center mb-6">
              🚀 Cara Mulai dalam 3 Langkah
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((step) => (
                <motion.div key={step.num} variants={fadeUp} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all">
                  <div className={cn("w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4 shadow-md", step.bg)}>
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold text-gray-400 mb-1">LANGKAH {step.num}</div>
                  <h4 className="font-bold text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Bridge */}
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-teal-500 to-emerald-500 rounded-3xl p-8 text-center text-white mt-8">
            <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-90" />
            <h3 className="text-2xl font-bold mb-2">Cocok untuk Skripsi, Jurnal, Proposal & Novel</h3>
            <p className="text-teal-100 mb-5">Preset yang disesuaikan — akademik maupun fiksi, semuanya ada.</p>
            <button onClick={login} className="px-8 py-3 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors shadow-lg">
              Coba Trial 7 Hari
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section id="fitur" className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-violet-600 uppercase tracking-wide mb-2">Fitur Unggulan</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Semua yang kamu butuhkan,{" "}
              <span className="text-violet-600">dalam satu platform</span>
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <motion.div key={f.title} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", f.bg, f.color)}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{f.desc}</p>
                <ul className="space-y-1.5">
                  {f.subs.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-xs text-gray-600">
                      <Check className={cn("w-3.5 h-3.5 shrink-0 mt-0.5", f.color)} />
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── UNIQUE VALUE / CHAESA DEMO ────────────────────────────────────── */}
      <section className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <p className="text-sm font-semibold text-amber-600 uppercase tracking-wide mb-2">Keunggulan Unik</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-5">
                Bukan sekadar AI biasa —<br />
                <span className="text-amber-600">dirancang untuk konteks Indonesia</span>
              </h2>
              <div className="space-y-4">
                {[
                  { icon: <Shield className="w-4 h-4 text-teal-500" />, title: "Standar Akademik Indonesia", text: "Prompt dioptimasi untuk standar Dikti, APA 7, IEEE, dan Chicago — bukan template barat yang perlu banyak disesuaikan" },
                  { icon: <Lightbulb className="w-4 h-4 text-amber-500" />, title: "AI yang Tahu Konteks Proyekmu", text: "Chaesa AI mengingat topik, gap, metode, dan keputusan aktifmu — bukan AI generik yang lupa konteks setiap sesi" },
                  { icon: <Clock className="w-4 h-4 text-violet-500" />, title: "Konsistensi Otomatis", text: "Sistem keputusan terkunci menjamin bab 3 konsisten dengan bab 1 — tidak perlu ingat-ingat atau cek ulang" },
                  { icon: <Award className="w-4 h-4 text-emerald-500" />, title: "6 Model AI Inklusif", text: "Llama 3.3 70B, DeepSeek V3, Qwen 3, Gemini Flash, Mistral Small — sudah termasuk dalam paket, tanpa langganan AI lain" },
                  { icon: <TrendingUp className="w-4 h-4 text-blue-500" />, title: "Progress Transparan", text: "Tahu persis sudah sampai mana dan apa yang tersisa — tidak lagi kerja tanpa arah yang jelas" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 mt-0.5 border border-gray-100">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm mb-0.5">{item.title}</div>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center">
                  <Microscope className="w-3.5 h-3.5 text-teal-400" />
                </div>
                <span className="text-sm font-semibold text-teal-300">Chaesa AI</span>
                <span className="text-xs text-gray-500 ml-1">· Llama 3.3 70B</span>
                <span className="ml-auto text-xs text-green-400 bg-green-900/40 px-2 py-0.5 rounded-full">● Online</span>
              </div>
              {/* Context chip */}
              <div className="flex gap-2 mb-3 flex-wrap">
                {["Skripsi Manajemen", "Gap: produktivitas digital", "Metode: Mixed"].map((tag) => (
                  <span key={tag} className="text-xs bg-teal-500/15 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/20">{tag}</span>
                ))}
              </div>
              <div className="space-y-3">
                <div className="bg-gray-700/50 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-200 max-w-[88%]">
                  Halo! Saya Chaesa. Saya lihat kamu sedang mengerjakan skripsi tentang produktivitas digital mahasiswa. Mau lanjut ke analisis research gap?
                </div>
                <div className="bg-teal-500 rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white ml-auto max-w-[88%]">
                  Iya, tapi saya bingung bedain gap empiris sama gap metodologis
                </div>
                <div className="bg-gray-700/50 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-200 max-w-[88%]">
                  <span className="font-semibold text-teal-300">Gap empiris</span> = temuan belum ada di populasi tertentu (mahasiswa Indonesia post-pandemi). <span className="font-semibold text-violet-300">Gap metodologis</span> = penelitian ada tapi pakai metode kuantitatif, kamu bisa pakai mixed methods untuk data lebih kaya.
                  <span className="inline-block w-1 h-3 bg-teal-400 animate-pulse ml-1 align-middle" />
                </div>
                <div className="flex gap-2">
                  <button className="text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                    <Copy className="w-3 h-3" /> Salin
                  </button>
                  <button className="text-xs bg-teal-500/20 hover:bg-teal-500/30 text-teal-300 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                    <ExternalLink className="w-3 h-3" /> Buka di ChatGPT
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ─────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Perbandingan</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900 mb-3">
              Studio Penulis Cerdas vs AI lainnya
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500 max-w-xl mx-auto">
              ChatGPT, Gemini, dan Claude adalah alat hebat — tapi bukan untuk riset akademik Indonesia. Inilah perbedaannya.
            </motion.p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white rounded-2xl border border-gray-100 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-5 py-4 font-semibold text-gray-600 w-[38%]">Aspek</th>
                    <th className="text-center px-4 py-4 font-bold text-teal-700 bg-teal-50 border-l border-teal-100 w-[22%]">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="text-base">✍️</span>
                        <span>Studio Penulis<br />Cerdas</span>
                      </div>
                    </th>
                    <th className="text-center px-4 py-4 font-semibold text-gray-500 border-l border-gray-100 w-[20%]">ChatGPT /<br />Gemini / Claude</th>
                    <th className="text-center px-4 py-4 font-semibold text-gray-500 border-l border-gray-100 w-[20%]">Asisten AI<br />Riset Lainnya</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      aspek: "Fokus Akademik Indonesia",
                      kami: { icon: "✅", text: "Dirancang khusus: skripsi, jurnal, proposal, tesis Dikti" },
                      gpt: { icon: "⚠️", text: "Umum, perlu prompt manual & sering tidak paham konteks lokal" },
                      lain: { icon: "⚠️", text: "Sebagian ada, tapi tidak mencakup standar Indonesia" },
                    },
                    {
                      aspek: "Input Tanpa Prompting",
                      kami: { icon: "✅", text: "57+ tools dengan form terstruktur — tinggal isi, langsung jadi" },
                      gpt: { icon: "❌", text: "Harus menulis prompt sendiri — trial & error berkali-kali" },
                      lain: { icon: "⚠️", text: "Ada form, tapi terbatas pada beberapa tool saja" },
                    },
                    {
                      aspek: "Konteks Proyek Tersimpan",
                      kami: { icon: "✅", text: "Topik, gap, metode, dan keputusan tersimpan & dipakai semua tools" },
                      gpt: { icon: "❌", text: "Lupa konteks setiap sesi baru — harus jelaskan ulang" },
                      lain: { icon: "❌", text: "Umumnya tidak ada sistem konteks proyek" },
                    },
                    {
                      aspek: "Progress Tracker Visual",
                      kami: { icon: "✅", text: "Dashboard progress per bab — tahu persis posisi & langkah berikutnya" },
                      gpt: { icon: "❌", text: "Tidak ada — tidak tahu sudah sampai mana" },
                      lain: { icon: "❌", text: "Umumnya tidak ada" },
                    },
                    {
                      aspek: "AI Humanizer & Parafrase",
                      kami: { icon: "✅", text: "AI to Human + Parafrase built-in — teks terasa natural, aman plagiarisme" },
                      gpt: { icon: "⚠️", text: "Bisa, tapi perlu prompt khusus & hasilnya sering tidak konsisten" },
                      lain: { icon: "⚠️", text: "Beberapa memiliki, tapi tidak terintegrasi dengan workflow" },
                    },
                    {
                      aspek: "Model AI Multi-pilihan",
                      kami: { icon: "✅", text: "Claude, Gemini, Llama 3.3, DeepSeek V3, Qwen — bebas pilih" },
                      gpt: { icon: "⚠️", text: "Terkunci pada satu provider — GPT, Gemini, atau Claude saja" },
                      lain: { icon: "⚠️", text: "Umumnya satu model AI saja" },
                    },
                    {
                      aspek: "Harga",
                      kami: { icon: "✅", text: "Akses Beta gratis sekarang. Paket berbayar terjangkau — jauh lebih murah dari ChatGPT Plus" },
                      gpt: { icon: "❌", text: "ChatGPT Plus ~Rp 300rb/bln. Gemini Advanced ~Rp 320rb/bln" },
                      lain: { icon: "⚠️", text: "Bervariasi, tapi biasanya berbayar penuh dari awal" },
                    },
                  ].map((row, i) => (
                    <tr key={row.aspek} className={cn("border-b border-gray-50", i % 2 === 0 ? "bg-white" : "bg-gray-50/50")}>
                      <td className="px-5 py-4 text-gray-700 font-medium text-sm">{row.aspek}</td>
                      <td className="px-4 py-4 bg-teal-50/60 border-l border-teal-100">
                        <div className="flex items-start gap-2">
                          <span className="text-base shrink-0 mt-0.5">{row.kami.icon}</span>
                          <span className="text-xs text-teal-800 leading-relaxed">{row.kami.text}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 border-l border-gray-100">
                        <div className="flex items-start gap-2">
                          <span className="text-base shrink-0 mt-0.5">{row.gpt.icon}</span>
                          <span className="text-xs text-gray-500 leading-relaxed">{row.gpt.text}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 border-l border-gray-100">
                        <div className="flex items-start gap-2">
                          <span className="text-base shrink-0 mt-0.5">{row.lain.icon}</span>
                          <span className="text-xs text-gray-500 leading-relaxed">{row.lain.text}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Testimoni Pengguna</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">Mereka sudah membuktikannya</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <AnimatePresence>
              {visibleTestimonials.map((t) => (
                <motion.div key={t.name} variants={fadeUp} layout initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.stars }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-xs bg-teal-50 text-teal-600 px-2 py-0.5 rounded-full border border-teal-100">{t.tag}</span>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm", t.color)}>
                      {t.avatar}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="text-center mt-6">
            <button onClick={() => setShowAllTestimonials(!showAllTestimonials)}
              className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1.5 mx-auto">
              {showAllTestimonials ? "Sembunyikan" : "Lihat lebih banyak testimoni"}{" "}
              <ChevronDown className={cn("w-4 h-4 transition-transform", showAllTestimonials && "rotate-180")} />
            </button>
          </div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mt-5 text-sm text-gray-500">
            <Users className="w-4 h-4 text-teal-500" />
            Bergabung bersama <strong className="text-gray-700 mx-1">10.000+</strong> mahasiswa & penulis Indonesia
          </motion.div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <section id="harga" className="py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">Harga Transparan</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Pilih paket yang sesuai</motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500">Akses Beta gratis — gunakan semua fitur tanpa batas. Upgrade ke paket berbayar kapan saja.</motion.p>
          </motion.div>

          {/* Plan cards */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {PLANS.map((plan) => (
              <motion.div key={plan.name} variants={fadeUp}
                className={cn("rounded-2xl p-5 border flex flex-col relative",
                  plan.highlight
                    ? "border-teal-400 bg-gradient-to-b from-teal-50 to-white shadow-xl shadow-teal-100 lg:scale-105 z-10"
                    : "border-gray-200 bg-white shadow-sm")}>
                {plan.badge && (
                  <span className={cn(
                    "absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap",
                    plan.highlight ? "bg-teal-500 text-white"
                    : plan.name === "Mahasiswa" ? "bg-blue-100 text-blue-700 border border-blue-200"
                    : "bg-amber-100 text-amber-700 border border-amber-300")}>
                    {plan.badge}
                  </span>
                )}
                <div className="mb-3">
                  <h3 className="font-bold text-gray-900 text-base">{plan.name}</h3>
                  <p className="text-gray-400 text-[11px] mt-0.5 leading-snug">{plan.desc}</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-2xl font-extrabold text-gray-900">{plan.price}</span>
                  </div>
                  <span className="text-xs text-gray-400">{plan.period}</span>
                </div>
                <button
                  onClick={
                    plan.name === "Beta" ? login
                    : plan.name === "Mahasiswa" ? () => setUpgradeModal("Mahasiswa")
                    : plan.name === "Pro" ? () => setUpgradeModal("Pro")
                    : plan.name === "Advance" ? () => setUpgradeModal("Advance")
                    : () => setUpgradeModal("Corporate")
                  }
                  className={cn("w-full py-2 rounded-xl font-semibold text-xs transition-all mt-auto", plan.ctaStyle)}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </motion.div>

          {/* Comparison table */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left px-4 py-3 font-semibold text-gray-700 w-[32%]">Fitur</th>
                  <th className="text-center px-2 py-3 font-semibold text-teal-500 text-xs">Beta<br/><span className="font-normal text-teal-300 text-[10px]">Gratis</span></th>
                  <th className="text-center px-2 py-3 font-semibold text-blue-600 text-xs">Mahasiswa<br/><span className="font-normal text-blue-400 text-[10px]">Rp 49k/bln</span></th>
                  <th className="text-center px-2 py-3 font-semibold text-teal-600 text-xs bg-teal-50">Pro ⚡<br/><span className="font-normal text-teal-400 text-[10px]">Rp 99k/bln</span></th>
                  <th className="text-center px-2 py-3 font-semibold text-violet-600 text-xs">Advance<br/><span className="font-normal text-violet-400 text-[10px]">Rp 199k/bln</span></th>
                  <th className="text-center px-2 py-3 font-semibold text-amber-600 text-xs">Corporate<br/><span className="font-normal text-amber-400 text-[10px]">Rp 499k/bln</span></th>
                </tr>
              </thead>
              <tbody>
                {ALL_FEATURES_PRICING.map((row, i) => (
                  <tr key={row.label} className={cn("border-b border-gray-50", i % 2 === 0 ? "bg-gray-50/50" : "bg-white")}>
                    <td className="px-4 py-2.5 text-gray-700 text-xs">{row.label}</td>
                    <td className="px-2 py-2.5 text-center"><PricingCell value={row.gratis} /></td>
                    <td className="px-2 py-2.5 text-center"><PricingCell value={row.mhs} /></td>
                    <td className="px-2 py-2.5 text-center bg-teal-50/50"><PricingCell value={row.pro} /></td>
                    <td className="px-2 py-2.5 text-center"><PricingCell value={row.advance} /></td>
                    <td className="px-2 py-2.5 text-center"><PricingCell value={row.corp} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
          <p className="text-center text-xs text-gray-400 mt-4">
            * Harga dalam Rupiah. Pembayaran via <strong>Mayar.id</strong> (QRIS, VA, Dompet Digital). Saat ini semua fitur dapat diakses <strong>gratis selama Beta</strong>.
          </p>
        </div>
      </section>

      {/* ── CARA UPGRADE ─────────────────────────────────────────────────── */}
      <section className="py-14 px-4 bg-gray-900">
        <div className="max-w-5xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}
            className="text-center mb-12">
            <motion.p variants={fadeUp} className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-2">Cara Upgrade</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white mb-3">
              Aktivasi Paket dalam 4 Langkah
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-400 text-sm">
              Pembayaran aman via <span className="text-teal-400 font-semibold">Mayar.id</span> — QRIS, Virtual Account, atau Dompet Digital
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01", icon: Crown,
                title: "Pilih Paket",
                desc: "Tentukan paket yang sesuai — Mahasiswa, Pro, Advance, atau Corporate. Daftar early access gratis untuk harga terkunci.",
                color: "text-teal-400", bg: "bg-teal-500/10 border-teal-500/20",
              },
              {
                step: "02", icon: CreditCard,
                title: "Pembayaran",
                desc: "Selesaikan transaksi aman lewat Mayar.id menggunakan QRIS, Virtual Account, atau e-wallet favorit kamu.",
                color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20",
              },
              {
                step: "03", icon: CheckCircle2,
                title: "Verifikasi Otomatis",
                desc: "Sistem otomatis memverifikasi pembayaranmu secara real-time. Tidak perlu konfirmasi manual atau tunggu lama.",
                color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20",
              },
              {
                step: "04", icon: Rocket,
                title: "Akses Langsung",
                desc: "Studio langsung aktif dengan semua fitur paketmu. Model premium, proyek tambahan, dan semua tools terbuka penuh.",
                color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20",
              },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeUp}
                className={cn("rounded-2xl border p-6 flex flex-col gap-4 group hover:-translate-y-1 transition-transform duration-300", item.bg)}>
                <div className="flex items-center justify-between">
                  <div className={cn("w-11 h-11 rounded-xl border flex items-center justify-center", item.bg)}>
                    <item.icon className={cn("w-5 h-5", item.color)} />
                  </div>
                  <span className={cn("text-3xl font-black opacity-20", item.color)}>{item.step}</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-base mb-1.5">{item.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-teal-500" />
              <span>Transaksi dienkripsi & diamankan Mayar.id</span>
            </div>
            <span className="hidden sm:block text-gray-700">·</span>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-teal-500" />
              <span>Garansi 7 hari uang kembali untuk semua paket berbayar</span>
            </div>
            <span className="hidden sm:block text-gray-700">·</span>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-teal-500" />
              <span>Aktivasi instan setelah pembayaran terverifikasi</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section id="faq" className="py-14 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.p variants={fadeUp} className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">FAQ</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">Pertanyaan yang Sering Ditanya</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="space-y-2">
            {FAQS.map((faq) => (
              <motion.div key={faq.q} variants={fadeUp}>
                <FaqItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp} className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-teal-200">
              <MessageSquare className="w-8 h-8 text-white" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Mulai perjalanan menulis<br />
              <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">Anda hari ini</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-gray-600 mb-3 max-w-2xl mx-auto">
              Bergabung gratis. Tidak perlu kartu kredit. Tidak ada komitmen.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base text-gray-500 mb-8 max-w-xl mx-auto">
              Dari mahasiswa yang mandek di bab 1 hingga selesai dalam waktu yang jauh lebih singkat — Studio Penulis Cerdas hadir untuk itu.
            </motion.p>
            <motion.div variants={fadeUp}>
              <button onClick={login}
                className="flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-2xl font-bold text-xl hover:from-teal-600 hover:to-emerald-600 transition-all shadow-2xl shadow-teal-200 hover:shadow-teal-300 hover:-translate-y-1 mx-auto">
                <Sparkles className="w-5 h-5" />
                Daftar Gratis Sekarang
              </button>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-5 text-sm text-gray-400 flex items-center justify-center gap-1">
              <BookOpen className="w-4 h-4" />
              Sudah {">"}10.000 pengguna aktif · Tidak perlu kartu kredit · Akses instan
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
                  <Pen className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">Penulis Cerdas</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">Platform AI untuk mahasiswa, dosen & penulis Indonesia. 100+ tools. 474+ prompt. 52 Pakar Bidang Ilmu. 23 departemen profesional.</p>
            </div>
            <div>
              <div className="font-semibold text-white text-sm mb-3">Platform</div>
              <div className="space-y-2 text-sm">
                <a href="#untuk-siapa" className="block hover:text-white transition-colors">Untuk Siapa</a>
                <a href="#fitur" className="block hover:text-white transition-colors">Fitur Lengkap</a>
                <a href="#cara-kerja" className="block hover:text-white transition-colors">Cara Kerja</a>
                <Link href="/prompt-bank" className="block hover:text-white transition-colors">Bank Prompt</Link>
              </div>
            </div>
            <div>
              <div className="font-semibold text-white text-sm mb-3">Studio</div>
              <div className="space-y-2 text-sm">
                <Link href="/studio" className="block hover:text-white transition-colors">Studio Akademik</Link>
                <Link href="/studio" className="block hover:text-white transition-colors">Studio Dosen</Link>
                <Link href="/studio" className="block hover:text-white transition-colors">Studio Fiksi & Buku</Link>
                <Link href="/studio" className="block hover:text-white transition-colors">Studio Kreator</Link>
                <Link href="/studio" className="block hover:text-white transition-colors">Chaesa AI</Link>
              </div>
            </div>
            <div>
              <div className="font-semibold text-white text-sm mb-3">Harga</div>
              <div className="space-y-2 text-sm">
                <a href="#harga" className="block hover:text-white transition-colors">Paket Trial (7 Hari)</a>
                <button onClick={() => setUpgradeModal("Mahasiswa")} className="block text-left hover:text-white transition-colors w-full">Paket Mahasiswa</button>
                <button onClick={() => setUpgradeModal("Pro")} className="block text-left hover:text-white transition-colors w-full">Paket Pro</button>
                <button onClick={() => setUpgradeModal("Advance")} className="block text-left hover:text-white transition-colors w-full">Paket Advance</button>
                <button onClick={() => setUpgradeModal("Corporate")} className="block text-left hover:text-white transition-colors w-full">Paket Corporate</button>
                <a href="#faq" className="block hover:text-white transition-colors">FAQ</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <span>© 2026 Studio Penulis Cerdas. Dibuat dengan ❤️ untuk penulis Indonesia.</span>
            <div className="flex gap-4">
              <span className="hover:text-gray-400 cursor-pointer">Kebijakan Privasi</span>
              <span className="hover:text-gray-400 cursor-pointer">Syarat & Ketentuan</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── UPGRADE MODAL ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {upgradeModal && (
          <UpgradeModal plan={upgradeModal} onClose={() => setUpgradeModal(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
