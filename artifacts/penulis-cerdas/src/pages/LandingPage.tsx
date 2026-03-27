import { motion } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import { Link } from "wouter";
import {
  Zap, BookOpen, Brain, Target, CheckCircle2, Star, ArrowRight, Users,
  FileText, Sparkles, Shield, Clock, TrendingUp, Award, ChevronRight,
  Microscope, Pen, GraduationCap, Lightbulb, BarChart3, MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

// ── PAIN POINTS ─────────────────────────────────────────────────────────────
const PROBLEMS = [
  { icon: "😩", title: "Bingung mulai dari mana", desc: "Halaman kosong, deadline mendekat, tidak tahu harus menulis apa dulu." },
  { icon: "⏰", title: "Waktu habis bukan karena nulis", desc: "Justru habis untuk cari referensi, baca jurnal, dan berpikir apa yang relevan." },
  { icon: "🔍", title: "Sulit menemukan research gap", desc: "Topik sudah ada, tapi bingung menentukan 'apa yang belum diteliti orang lain'." },
  { icon: "😰", title: "Takut tulisan tidak berkualitas", desc: "Khawatir bahasa tidak akademik, argumen tidak logis, atau struktur tidak benar." },
  { icon: "🌀", title: "Revisi tidak ada habisnya", desc: "Dosen selalu ada saja yang direvisi, padahal sudah capek menulis ulang berkali-kali." },
  { icon: "📚", title: "Kehilangan ide di tengah jalan", desc: "Semangat di awal, tapi mandek di tengah saat naskah semakin kompleks." },
];

// ── FEATURES ─────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: <Brain className="w-6 h-6" />,
    color: "text-violet-500",
    bg: "bg-violet-50",
    title: "55+ AI Tools Terintegrasi",
    desc: "Dari Wizard Ide hingga Audit Naskah — setiap langkah penulisan ada toolnya. Akademik (Skripsi, Jurnal, Proposal) dan Fiksi sekaligus.",
  },
  {
    icon: <Microscope className="w-6 h-6" />,
    color: "text-teal-500",
    bg: "bg-teal-50",
    title: "Chaesa AI Assistant",
    desc: "Asisten AI multi-model (Claude, Gemini, Llama, dan model gratis lainnya) yang tahu persis konteks proyekmu dan siap bantu 24/7.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    color: "text-blue-500",
    bg: "bg-blue-50",
    title: "Bank Prompt 474+ Siap Pakai",
    desc: "Koleksi prompt terstruktur dalam 24 kategori. Tinggal pilih, sesuaikan konteks, dan hasilkan konten berkualitas dalam hitungan detik.",
  },
  {
    icon: <Target className="w-6 h-6" />,
    color: "text-amber-500",
    bg: "bg-amber-50",
    title: "Sistem Keputusan Terkunci",
    desc: "Topik, gap, rumusan masalah, metode, dan outline tersimpan otomatis. Konsisten dari bab 1 hingga penutup tanpa perlu ingat-ingat lagi.",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    title: "Progress Tracker Visual",
    desc: "Pantau perjalanan dari Inkubator Ide → Laboratorium → Studio → Arena. Tahu persis sudah sampai mana dan apa yang harus diselesaikan selanjutnya.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    color: "text-orange-500",
    bg: "bg-orange-50",
    title: "Export 1-Klik ke ChatGPT/Claude",
    desc: "Prompt langsung terbuka di ChatGPT, Gemini, atau Claude. Tidak perlu copy-paste manual — satu klik, AI terbaik langsung bekerja untukmu.",
  },
];

// ── STAGES ───────────────────────────────────────────────────────────────────
const STAGES = [
  { icon: "💡", name: "Inkubator Ide", desc: "Temukan topik, gap, & rumusan masalah", color: "from-blue-500 to-indigo-600" },
  { icon: "🔬", name: "Laboratorium", desc: "Bangun metodologi & kerangka rigor", color: "from-emerald-500 to-teal-600" },
  { icon: "✍️", name: "Studio", desc: "Tulis bab per bab dengan panduan AI", color: "from-violet-500 to-purple-600" },
  { icon: "🎓", name: "Arena", desc: "Poles, evaluasi, dan finalisasi naskah", color: "from-amber-500 to-orange-600" },
];

// ── PRICING ──────────────────────────────────────────────────────────────────
const PLANS = [
  {
    name: "Gratis",
    price: "Rp 0",
    period: "selamanya",
    highlight: false,
    badge: null,
    features: [
      "10 tools akademik per hari",
      "Bank Prompt 474+ (baca-only)",
      "Chaesa AI (model gratis)",
      "Progress tracker dasar",
      "Export ke ChatGPT & Gemini",
    ],
    cta: "Mulai Gratis",
    ctaStyle: "border border-gray-300 text-gray-700 hover:border-teal-400 hover:text-teal-600",
  },
  {
    name: "Pro",
    price: "Rp 49.000",
    period: "per bulan",
    highlight: true,
    badge: "Terpopuler ⚡",
    features: [
      "Semua tools tanpa batas",
      "Bank Prompt penuh + favorit",
      "Chaesa AI semua model (Claude, Gemini, dll)",
      "Keputusan terkunci tersinkron",
      "Progress tracker lanjutan",
      "Export + riwayat output tersimpan",
      "Priority support via chat",
    ],
    cta: "Mulai Pro",
    ctaStyle: "bg-gradient-to-r from-teal-500 to-emerald-500 text-white hover:from-teal-600 hover:to-emerald-600 shadow-lg shadow-teal-200",
  },
  {
    name: "Lifetime",
    price: "Rp 299.000",
    period: "bayar sekali",
    highlight: false,
    badge: "Hemat 90%",
    features: [
      "Semua fitur Pro",
      "Akses selamanya tanpa langganan",
      "Update fitur baru gratis",
      "Bonus: template naskah premium",
      "Akses beta fitur terbaru",
    ],
    cta: "Beli Lifetime",
    ctaStyle: "border-2 border-amber-400 text-amber-700 hover:bg-amber-50",
  },
];

// ── TESTIMONIALS ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  {
    name: "Farhan Rizki",
    role: "Mahasiswa S1 Manajemen, Universitas Diponegoro",
    avatar: "F",
    color: "bg-teal-500",
    stars: 5,
    text: "Bab 1 skripsi saya selesai dalam 3 hari pakai Studio ini. Sebelumnya 3 minggu mentok di rumusan masalah. Chaesa-nya pintar banget, langsung kasih arahan yang konkret.",
  },
  {
    name: "Siti Nurhaliza",
    role: "Mahasiswi S2 Psikologi, Universitas Gadjah Mada",
    avatar: "S",
    color: "bg-violet-500",
    stars: 5,
    text: "Sudah coba banyak AI tool, tapi Studio Penulis Cerdas yang paling 'ngerti' kebutuhan akademik Indonesia. Promptnya terstruktur dan hasilnya langsung bisa diadaptasi.",
  },
  {
    name: "Budi Santoso",
    role: "Penulis Fiksi, Komunitas Penulis Indonesia",
    avatar: "B",
    color: "bg-amber-500",
    stars: 5,
    text: "Studio Fiksinya luar biasa! 55 tools untuk nulis novel, dari arketip karakter sampai audit naskah. Saya pakai setiap hari untuk nulis serial yang sedang jalan.",
  },
];

// ── STATS ─────────────────────────────────────────────────────────────────────
const STATS = [
  { value: "55+", label: "Tools AI Terintegrasi" },
  { value: "474+", label: "Prompt Siap Pakai" },
  { value: "6", label: "Model AI Gratis" },
  { value: "4", label: "Track Penulisan" },
];

export function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();

  const login = () => {
    const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
    window.location.href = `/api/login?returnTo=${encodeURIComponent(base + "/studio")}`;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">

      {/* ── NAVBAR ─────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
              <Pen className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">Penulis Cerdas</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#fitur" className="hover:text-teal-600 transition-colors">Fitur</a>
            <a href="#cara-kerja" className="hover:text-teal-600 transition-colors">Cara Kerja</a>
            <a href="#harga" className="hover:text-teal-600 transition-colors">Harga</a>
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
                <button
                  onClick={login}
                  className="px-4 py-1.5 text-sm text-gray-700 hover:text-teal-600 transition-colors font-medium"
                >
                  Masuk
                </button>
                <button
                  onClick={login}
                  className="px-4 py-1.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                >
                  Daftar Gratis
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-teal-50 to-transparent rounded-full blur-3xl opacity-60" />
          <div className="absolute top-20 right-10 w-64 h-64 bg-violet-100 rounded-full blur-3xl opacity-30" />
          <div className="absolute top-40 left-10 w-48 h-48 bg-emerald-100 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          <motion.div initial="hidden" animate="show" variants={stagger}>
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-sm font-medium mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Platform AI Writing #1 untuk Mahasiswa & Penulis Indonesia
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6"
            >
              Tulis Skripsi, Jurnal &{" "}
              <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">
                Karya Fiksi
              </span>
              <br />10× Lebih Cepat
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed"
            >
              Platform prompt AI pertama yang dirancang khusus untuk mahasiswa & penulis Indonesia.{" "}
              <strong>55+ tools terintegrasi</strong>, Chaesa AI assistant multi-model, dan panduan
              step-by-step dari ide hingga naskah selesai.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
              {isAuthenticated ? (
                <Link href="/studio">
                  <button className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg shadow-teal-200 hover:shadow-xl hover:-translate-y-0.5">
                    Buka Studio Saya <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
              ) : (
                <>
                  <button
                    onClick={login}
                    className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-semibold text-lg hover:from-teal-600 hover:to-emerald-600 transition-all shadow-lg shadow-teal-200 hover:shadow-xl hover:-translate-y-0.5"
                  >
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

            {/* Stats bar */}
            <motion.div
              variants={fadeUp}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {STATS.map((s) => (
                <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
                  <div className="text-3xl font-extrabold text-teal-600">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── PROBLEM ─────────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-red-500 uppercase tracking-wide mb-2">Masalah yang Kamu Hadapi</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Kenapa menulis terasa <span className="text-red-500">begitu menyiksa?</span>
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          >
            {PROBLEMS.map((p) => (
              <motion.div
                key={p.title}
                variants={fadeUp}
                className="bg-white rounded-2xl p-5 border border-red-50 shadow-sm hover:shadow-md hover:border-red-100 transition-all"
              >
                <div className="text-3xl mb-3">{p.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SOLUTION / HOW IT WORKS ─────────────────────────────────────── */}
      <section id="cara-kerja" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Solusi Kami</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perjalanan menulis terstruktur,{" "}
              <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">
                dari nol hingga selesai
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-600 max-w-2xl mx-auto">
              4 tahap perjalanan yang memandu kamu dari ide awal hingga naskah final yang siap dikumpulkan atau diterbitkan.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          >
            {STAGES.map((s, i) => (
              <motion.div key={s.name} variants={fadeUp} className="relative text-center">
                {i < STAGES.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent" />
                )}
                <div className={cn("w-16 h-16 rounded-2xl bg-gradient-to-br mx-auto mb-4 flex items-center justify-center text-2xl shadow-md", s.color)}>
                  {s.icon}
                </div>
                <div className="text-xs font-bold text-gray-400 mb-1">TAHAP {i + 1}</div>
                <h3 className="font-bold text-gray-900 mb-1">{s.name}</h3>
                <p className="text-xs text-gray-500">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA bridge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-teal-500 to-emerald-500 rounded-3xl p-8 text-center text-white"
          >
            <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-90" />
            <h3 className="text-2xl font-bold mb-2">Cocok untuk Skripsi, Jurnal, Proposal & Novel</h3>
            <p className="text-teal-100 mb-6">Preset yang disesuaikan untuk setiap jenis karya tulis — akademik maupun fiksi.</p>
            <button
              onClick={login}
              className="px-8 py-3 bg-white text-teal-600 rounded-xl font-semibold hover:bg-teal-50 transition-colors shadow-lg"
            >
              Coba Sekarang — Gratis
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────────────────── */}
      <section id="fitur" className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-violet-600 uppercase tracking-wide mb-2">Fitur Unggulan</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900">
              Semua yang kamu butuhkan,{" "}
              <span className="text-violet-600">dalam satu platform</span>
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
          >
            {FEATURES.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4", f.bg, f.color)}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── UNIQUE VALUE PROP ────────────────────────────────────────────── */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm font-semibold text-amber-600 uppercase tracking-wide mb-2">Unfair Advantage</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Bukan sekadar AI biasa —<br />
                <span className="text-amber-600">dirancang untuk konteks Indonesia</span>
              </h2>
              <div className="space-y-4">
                {[
                  { icon: <Shield className="w-4 h-4 text-teal-500" />, text: "Prompt dioptimasi untuk standar akademik perguruan tinggi Indonesia" },
                  { icon: <Lightbulb className="w-4 h-4 text-amber-500" />, text: "Chaesa AI memahami konteks proyekmu — bukan AI generik yang lupa konteks" },
                  { icon: <Clock className="w-4 h-4 text-violet-500" />, text: "Sistem keputusan terkunci: topik, gap, metode konsisten dari awal hingga akhir" },
                  { icon: <Award className="w-4 h-4 text-emerald-500" />, text: "6 model AI gratis — tidak perlu bayar subscription AI lain" },
                  { icon: <TrendingUp className="w-4 h-4 text-blue-500" />, text: "Progress terlihat jelas — tahu persis sudah sampai mana dan apa yang tersisa" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 text-white shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
                  <Microscope className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-sm font-semibold text-teal-300">Chaesa AI</span>
                <span className="ml-auto text-xs text-green-400 bg-green-900/40 px-2 py-0.5 rounded-full">● Online</span>
              </div>
              <div className="space-y-3">
                <div className="bg-gray-700/50 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-200 max-w-[85%]">
                  Halo! Saya Chaesa. Saya lihat kamu sedang mengerjakan skripsi tentang "Pengaruh Media Sosial terhadap Produktivitas Mahasiswa". Ada yang bisa saya bantu?
                </div>
                <div className="bg-teal-500 rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-white ml-auto max-w-[85%]">
                  Bantu saya tulis latar belakang yang kuat dong
                </div>
                <div className="bg-gray-700/50 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-200 max-w-[85%]">
                  Berdasarkan topik dan research gap yang sudah kamu kunci, saya sarankan mulai dari data tren penggunaan medsos di kalangan mahasiswa Indonesia (Hootsuite 2024) kemudian hubungkan dengan fenomena prokrastinasi digital...
                  <span className="inline-block w-1 h-3 bg-teal-400 animate-pulse ml-1 align-middle" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────────── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-teal-600 uppercase tracking-wide mb-2">Testimoni Pengguna</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-gray-900">
              Mereka sudah membuktikannya
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {TESTIMONIALS.map((t) => (
              <motion.div key={t.name} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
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
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mt-8 text-sm text-gray-500"
          >
            <Users className="w-4 h-4 text-teal-500" />
            Bergabung bersama <strong className="text-gray-700 mx-1">10.000+</strong> mahasiswa & penulis Indonesia
          </motion.div>
        </div>
      </section>

      {/* ── PRICING ─────────────────────────────────────────────────────── */}
      <section id="harga" className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-sm font-semibold text-emerald-600 uppercase tracking-wide mb-2">Harga Transparan</motion.p>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Pilih paket yang sesuai
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-500">
              Mulai gratis, upgrade kapan saja. Tidak ada biaya tersembunyi.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {PLANS.map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                className={cn(
                  "rounded-2xl p-6 border flex flex-col relative",
                  plan.highlight
                    ? "border-teal-400 bg-gradient-to-b from-teal-50 to-white shadow-xl shadow-teal-100 scale-105"
                    : "border-gray-200 bg-white shadow-sm"
                )}
              >
                {plan.badge && (
                  <span className={cn(
                    "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap",
                    plan.highlight ? "bg-teal-500 text-white" : "bg-amber-100 text-amber-700 border border-amber-300"
                  )}>
                    {plan.badge}
                  </span>
                )}
                <div className="mb-4">
                  <h3 className="font-bold text-gray-900 text-lg">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-3xl font-extrabold text-gray-900">{plan.price}</span>
                    <span className="text-sm text-gray-500">/{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={login}
                  className={cn("w-full py-2.5 rounded-xl font-semibold text-sm transition-all", plan.ctaStyle)}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </motion.div>
          <p className="text-center text-xs text-gray-400 mt-6">
            * Harga dalam Rupiah. Integrasi pembayaran segera hadir. Daftar sekarang untuk mendapat harga early-bird.
          </p>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-teal-200">
              <MessageSquare className="w-8 h-8 text-white" />
            </motion.div>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Mulai perjalanan menulis<br />
              <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">
                Anda hari ini
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Bergabung gratis. Tidak perlu kartu kredit. Tidak ada komitmen.
              Mulai tulis naskah berkualitas dengan bantuan AI dalam 5 menit.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={login}
                className="flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-2xl font-bold text-xl hover:from-teal-600 hover:to-emerald-600 transition-all shadow-2xl shadow-teal-200 hover:shadow-teal-300 hover:-translate-y-1"
              >
                <Sparkles className="w-5 h-5" />
                Daftar Gratis Sekarang
              </button>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-4 text-sm text-gray-400 flex items-center justify-center gap-1">
              <BookOpen className="w-4 h-4" />
              Sudah {">"}10.000 pengguna aktif · Tidak perlu kartu kredit
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center">
                <Pen className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white">Studio Penulis Cerdas</span>
            </div>
            <p className="text-sm">Platform AI untuk mahasiswa & penulis Indonesia</p>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/studio" className="hover:text-white transition-colors">Coba Gratis</Link>
              <a href="#fitur" className="hover:text-white transition-colors">Fitur</a>
              <a href="#harga" className="hover:text-white transition-colors">Harga</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6 text-center text-xs text-gray-600">
            © 2025 Studio Penulis Cerdas. Dibuat dengan ❤️ untuk penulis Indonesia.
          </div>
        </div>
      </footer>
    </div>
  );
}
