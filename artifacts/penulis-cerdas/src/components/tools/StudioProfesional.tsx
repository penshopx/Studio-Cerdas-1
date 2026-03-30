import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, RotateCcw, ChevronDown, ChevronUp, Sparkles, Zap, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAIStream } from "@/hooks/use-ai-stream";
import { AIResultPanel } from "@/components/AIResultPanel";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Role {
  id: string;
  icon: string;
  label: string;
  tasks: string[];
}

interface Department {
  id: string;
  icon: string;
  label: string;
  desc: string;
  color: string;
  bg: string;
  border: string;
  roles: Role[];
}

const DEPARTMENTS: Department[] = [
  {
    id: "legal", icon: "⚖️", label: "Legal & Hukum", desc: "Layanan hukum, kontrak, kepatuhan",
    color: "text-blue-700 dark:text-blue-300", bg: "bg-blue-50/60 dark:bg-blue-950/20", border: "border-blue-400/40",
    roles: [
      { id: "securities-lawyer", icon: "📈", label: "Securities Lawyer", tasks: ["Kontrak pembelian sekuritas", "Dokumen SEC filing", "Memorandum penempatan privat", "Prospektus investasi", "Perjanjian penasihat investasi", "Kebijakan insider trading", "Perjanjian penjamin emisi", "Perjanjian broker-dealer", "Kode etik korporasi", "Pernyataan registrasi"] },
      { id: "personal-injury", icon: "🤕", label: "Personal Injury Lawyer", tasks: ["Laporan kecelakaan", "Surat gugatan perdata", "Catatan negosiasi penyelesaian", "Laporan penutupan kasus", "Ringkasan kasus hukum", "Permohonan rekam medis", "Transkrip deposisi", "Dokumen barang bukti"] },
      { id: "family-lawyer", icon: "👨‍👦", label: "Family Lawyer", tasks: ["Perjanjian hak asuh anak", "Perjanjian dukungan anak", "Perjanjian pembagian harta", "Perjanjian pranikah", "Perjanjian postnuptial", "Rencana pengasuhan", "Permohonan perceraian", "Perjanjian perpisahan hukum", "Jadwal kunjungan", "Dokumen adopsi", "Surat perintah perlindungan", "Perjanjian mediasi"] },
      { id: "criminal-defense", icon: "🔒", label: "Criminal Defense Lawyer", tasks: ["Pernyataan pembukaan", "Laporan analisis kasus", "Instruksi juri", "Permohonan pretrial", "Pertanyaan cross-examination", "Argumen penutup", "Permohonan pasca-vonis", "Memorandum hukuman", "Laporan saksi ahli", "Waiver konflik kepentingan"] },
      { id: "real-estate-lawyer", icon: "🏡", label: "Real Estate Lawyer", tasks: ["Perjanjian sewa properti", "Laporan title properti", "Dokumen penutupan real estate", "Izin zonasi & kepatuhan", "Laporan inspeksi properti", "Perjanjian manajemen properti", "Surat pernyataan niat (LOI)", "Perjanjian easement", "Kebijakan asuransi title", "Dokumen escrow"] },
      { id: "trust-estates", icon: "🏰", label: "Trust & Estates Lawyer", tasks: ["Surat wasiat & testamen", "Revocable living trust", "Kuasa hukum durable", "Living will", "Dokumen pewarisan", "Laporan estate & pajak", "Penunjukan penerima manfaat", "Dokumen wali amanat", "Pengelolaan trust", "Terminasi trust"] },
      { id: "civil-rights", icon: "✊", label: "Civil Rights Lawyer", tasks: ["Surat gugatan HAM", "Permohonan injungsi", "Brief hukum", "Memo hukum", "Consent decree", "Permohonan banding", "Perjanjian penyelesaian", "Pernyataan saksi", "Afidavit", "Amicus brief"] },
      { id: "bankruptcy-lawyer", icon: "💸", label: "Bankruptcy Lawyer", tasks: ["Petisi kebangkrutan", "Jadwal aset (A/B)", "Jadwal utang (D/E/F)", "Rencana Chapter 13", "Kalkulasi pendapatan bulanan", "Ringkasan aset & kewajiban", "Pengecualian properti", "Surat pemberitahuan kepada debitur"] },
      { id: "immigration-lawyer", icon: "🌐", label: "Immigration Lawyer", tasks: ["Aplikasi visa kerja H-1B", "Aplikasi visa pelajar F-1", "Aplikasi green card", "Permohonan suaka", "Petisi keluarga", "Aplikasi izin kerja", "Aplikasi kewarganegaraan", "Pembelaan deportasi", "Aplikasi visa O-1", "Aplikasi waiver imigrasi"] },
      { id: "paralegal", icon: "📚", label: "Paralegal", tasks: ["Ringkasan deposisi", "Riset hukum", "Kronologi kasus", "Perjanjian klien", "Respons discovery", "Tinjauan dokumen", "Korespondensi klien", "Cek konflik kepentingan", "Pendapat hukum"] },
      { id: "ip-lawyer", icon: "🔏", label: "Intellectual Property Lawyer", tasks: ["Aplikasi paten", "Pendaftaran merek dagang", "Pendaftaran hak cipta", "Cease and desist letter", "Perjanjian trade secret", "Analisis pelanggaran IP", "Strategi portofolio IP", "Perjanjian penugasan IP", "Laporan due diligence IP", "Panduan enforcement IP"] },
      { id: "employment-lawyer", icon: "🤝", label: "Employment Lawyer", tasks: ["Perjanjian pesangon", "Surat PHK", "Laporan investigasi karyawan", "Kebijakan pelecehan di tempat kerja", "Perjanjian non-compete", "Kebijakan cuti karyawan", "Kebijakan manfaat karyawan", "Tinjauan kinerja karyawan", "Kebijakan pelatihan"] },
      { id: "tax-lawyer", icon: "💰", label: "Tax Lawyer", tasks: ["Strategi perencanaan pajak", "Pertahanan audit pajak", "Penyelesaian sengketa pajak", "Memo riset pajak", "Analisis dampak pajak", "Transfer pricing", "Kebijakan akuntansi pajak", "Instruksi persiapan SPT", "Korespondensi KPP"] },
      { id: "corporate-lawyer", icon: "🏢", label: "Corporate Lawyer", tasks: ["Anggaran dasar perusahaan", "Perjanjian merger & akuisisi", "Perjanjian NDA", "Perjanjian joint venture", "Perjanjian pemegang saham", "Perjanjian vendor", "Perjanjian layanan komersial", "Perjanjian lisensi", "Perjanjian pembelian aset", "MOU (Nota Kesepahaman)"] },
      { id: "drafter-kontrak", icon: "📋", label: "Drafter Kontrak & PKS (Indonesia)", tasks: ["MoU / Nota Kesepahaman (antar instansi/perusahaan)", "PKS (Perjanjian Kerja Sama) — layanan, distribusi, kemitraan", "Kontrak pengadaan barang/jasa (PBJP sesuai Perpres 16/2018)", "NDA / Perjanjian Kerahasiaan (Bahasa Indonesia)", "Addendum & Amandemen kontrak yang sudah berjalan", "Perjanjian konsultansi & kontrak lump-sum/time-based", "Kontrak sewa menyewa properti komersial & gudang", "Perjanjian jual beli & serah terima aset", "Klausul force majeure, penyelesaian sengketa & BANI/BPSK", "Checklist review kontrak — risiko & klausul wajib"] },
    ]
  },
  {
    id: "marketing", icon: "📈", label: "Marketing", desc: "Promosi, brand, dan pertumbuhan",
    color: "text-orange-700 dark:text-orange-300", bg: "bg-orange-50/60 dark:bg-orange-950/20", border: "border-orange-400/40",
    roles: [
      { id: "marketing-manager", icon: "🎯", label: "Marketing Manager", tasks: ["Rencana pemasaran tahunan", "Laporan kampanye & ROI", "Analisis target pasar", "Strategi go-to-market", "Riset kompetitor", "Brief kreatif kampanye", "Laporan marketing funnel"] },
      { id: "social-media-manager", icon: "📲", label: "Social Media Manager", tasks: ["Strategi media sosial", "Kalender konten bulanan", "Laporan analitik & engagement", "Panduan brand voice media sosial", "Rencana kampanye influencer", "Template konten", "Crisis management media sosial"] },
      { id: "content-marketing-specialist", icon: "✍️", label: "Content Marketing Specialist", tasks: ["Strategi konten blog", "Artikel pillar page SEO", "Email newsletter campaign", "White paper & e-book", "Studi kasus pelanggan", "Rencana editorial bulanan", "Analisis performa konten"] },
      { id: "seo-specialist", icon: "🔍", label: "SEO Specialist", tasks: ["Audit SEO teknis", "Riset kata kunci kompetitif", "Strategi backlink building", "Laporan peringkat SERP", "Optimasi on-page", "Strategi SEO lokal", "Laporan traffic organik"] },
      { id: "brand-manager", icon: "🌟", label: "Brand Manager", tasks: ["Brand style guide", "Analisis brand positioning", "Strategi brand awareness", "Brand audit report", "Panduan brand voice & tone", "Rencana rebranding", "Laporan brand equity"] },
      { id: "digital-marketing", icon: "💻", label: "Digital Marketing Specialist", tasks: ["Strategi digital marketing 360°", "Rencana paid vs organic", "Marketing automation workflow", "Laporan multi-channel attribution", "Strategi conversion optimization", "Dashboard KPI digital"] },
      { id: "email-marketing", icon: "✉️", label: "Email Marketing Specialist", tasks: ["Strategi email marketing", "Urutan welcome sequence", "Campaign nurturing lead", "Template email promo", "Laporan deliverability & open rate", "A/B testing plan email", "Re-engagement campaign"] },
      { id: "ppc-specialist", icon: "💰", label: "PPC / Paid Ads Specialist", tasks: ["Strategi Google Ads", "Rencana anggaran PPC", "Analisis keyword bidding", "Laporan ROAS & CPA", "Optimasi landing page", "Strategi remarketing", "Rencana Meta Ads"] },
      { id: "market-research", icon: "📊", label: "Market Research Analyst", tasks: ["Laporan riset pasar", "Survey kepuasan pelanggan", "Analisis kompetitor mendalam", "Segmentasi target pasar", "Analisis tren industri", "Laporan SWOT", "Customer persona document"] },
      { id: "copywriter", icon: "📝", label: "Copywriter", tasks: ["Copywriting iklan", "Landing page copy", "Product description e-commerce", "Tagline & slogan brand", "Video script iklan", "Email sales copy", "Social media copy"] },
      { id: "product-marketing", icon: "🚀", label: "Product Marketing Manager", tasks: ["Strategi launch produk", "Messaging & positioning produk", "Competitive battlecard", "Sales enablement material", "Product one-pager", "GTM (Go-to-Market) plan", "Voice of customer report"] },
      { id: "influencer-marketing", icon: "🤳", label: "Influencer Marketing Specialist", tasks: ["Strategi influencer marketing", "Brief kampanye influencer", "Kontrak kerjasama influencer", "Laporan performa kampanye", "Database seleksi influencer", "Template media kit"] },
    ]
  },
  {
    id: "finance", icon: "💹", label: "Finance & Keuangan", desc: "Pengelolaan keuangan, akuntansi, perencanaan",
    color: "text-emerald-700 dark:text-emerald-300", bg: "bg-emerald-50/60 dark:bg-emerald-950/20", border: "border-emerald-400/40",
    roles: [
      { id: "accountant", icon: "🧾", label: "Akuntan", tasks: ["Laporan keuangan bulanan", "Rekonsiliasi bank", "Jurnal akuntansi", "Laporan laba rugi", "Neraca keuangan", "Cash flow statement", "Laporan pajak korporasi"] },
      { id: "financial-analyst", icon: "📊", label: "Financial Analyst", tasks: ["Analisis laporan keuangan", "Model proyeksi keuangan (DCF)", "Valuasi perusahaan", "Analisis variance anggaran", "Laporan due diligence keuangan", "Presentasi investor", "Benchmarking kompetitor"] },
      { id: "financial-planner", icon: "🗓️", label: "Financial Planner", tasks: ["Rencana keuangan personal/bisnis", "Strategi investasi jangka panjang", "Rencana pensiun", "Analisis asuransi & proteksi", "Rencana estate planning", "Strategi optimasi pajak", "Proyeksi arus kas"] },
      { id: "cfo", icon: "👔", label: "CFO (Chief Financial Officer)", tasks: ["Strategi keuangan perusahaan", "Presentasi laporan keuangan ke direksi", "Kebijakan manajemen risiko", "Rencana pendanaan & modal", "Analisis M&A (merger & akuisisi)", "KPI dashboard keuangan", "Laporan investor relations"] },
      { id: "ar-specialist", icon: "📥", label: "Accounts Receivable Specialist", tasks: ["Laporan aging piutang", "Kebijakan kredit pelanggan", "Surat penagihan piutang", "Rekonsiliasi piutang", "Laporan cash collection", "Prosedur write-off piutang"] },
      { id: "ap-specialist", icon: "📤", label: "Accounts Payable Specialist", tasks: ["Proses pembayaran vendor", "Rekonsiliasi utang usaha", "Kebijakan approval invoice", "Laporan aging utang", "Prosedur petty cash", "Review kontrak vendor"] },
    ]
  },
  {
    id: "hr", icon: "🤝", label: "Human Resources", desc: "SDM, rekrutmen, pelatihan, hubungan karyawan",
    color: "text-violet-700 dark:text-violet-300", bg: "bg-violet-50/60 dark:bg-violet-950/20", border: "border-violet-400/40",
    roles: [
      { id: "hr-manager", icon: "👥", label: "HR Manager", tasks: ["Kebijakan HR perusahaan", "Handbook karyawan", "Program employee engagement", "Laporan analitik SDM", "Rencana suksesi jabatan", "Kebijakan remunerasi & tunjangan", "Program onboarding karyawan"] },
      { id: "recruiter", icon: "🔍", label: "Rekruiter", tasks: ["Job description yang menarik", "Alur proses rekrutmen", "Template pertanyaan wawancara", "Employer branding content", "Laporan pipeline rekrutmen", "Offer letter & kontrak kerja", "Candidate rejection letter"] },
      { id: "training-dev", icon: "🎓", label: "Training & Development Specialist", tasks: ["Kurikulum pelatihan karyawan", "Modul onboarding baru", "Program leadership development", "Evaluasi efektivitas pelatihan", "Learning path per jabatan", "Training needs analysis"] },
      { id: "employee-relations", icon: "⚖️", label: "Employee Relations Specialist", tasks: ["Kebijakan disiplin karyawan", "Prosedur penyelesaian grievance", "Laporan investigasi HR", "Kebijakan anti-diskriminasi", "Exit interview template", "Dokumentasi kasus PHK"] },
      { id: "hris-specialist", icon: "📊", label: "HRIS Specialist", tasks: ["Laporan data SDM", "Dashboard HR analytics", "Prosedur input data HRIS", "Audit data karyawan", "Integrasi sistem payroll", "Laporan turnover rate"] },
      { id: "comp-benefits", icon: "💰", label: "Compensation & Benefits Specialist", tasks: ["Struktur gaji & grading jabatan", "Kebijakan tunjangan karyawan", "Benchmarking kompensasi industri", "Kebijakan bonus & insentif", "Kebijakan asuransi kesehatan", "Total rewards statement"] },
      { id: "chro", icon: "👑", label: "CHRO (Chief HR Officer)", tasks: ["Strategi SDM jangka panjang", "Transformasi budaya organisasi", "Rencana workforce planning", "Presentasi HR ke direksi", "Kebijakan diversity & inclusion", "Laporan people analytics"] },
    ]
  },
  {
    id: "it", icon: "💻", label: "Teknologi Informasi", desc: "Infrastruktur, keamanan, dan manajemen IT",
    color: "text-indigo-700 dark:text-indigo-300", bg: "bg-indigo-50/60 dark:bg-indigo-950/20", border: "border-indigo-400/40",
    roles: [
      { id: "software-engineer", icon: "👩‍💻", label: "Software Engineer", tasks: ["Dokumen desain teknis (TDD)", "Dokumentasi API", "Code review checklist", "Rencana refactoring", "Post-mortem insiden teknis", "Spesifikasi kebutuhan software", "Panduan deployment"] },
      { id: "it-manager", icon: "🔧", label: "IT Manager", tasks: ["Kebijakan IT perusahaan", "Rencana pemulihan bencana (DRP)", "Laporan audit IT", "SLA layanan IT", "Rencana IT roadmap tahunan", "Proposal pengadaan teknologi", "IT security policy"] },
      { id: "ciso", icon: "🔒", label: "CISO (Chief Information Security Officer)", tasks: ["Kebijakan keamanan informasi", "Rencana respons insiden keamanan", "Laporan risk assessment", "Security awareness training", "GDPR/PDP compliance report", "Vulnerability assessment report", "Zero trust architecture plan"] },
      { id: "cto", icon: "🚀", label: "CTO (Chief Technology Officer)", tasks: ["Roadmap teknologi perusahaan", "Evaluasi & seleksi vendor teknologi", "Strategi digital transformation", "Presentasi tech stack ke direksi", "Rencana inovasi produk", "Laporan total cost of ownership"] },
      { id: "systems-admin", icon: "⚙️", label: "Systems Administrator", tasks: ["Prosedur backup & recovery", "Konfigurasi server", "Monitoring system report", "Dokumentasi jaringan", "Change management log", "Troubleshooting guide"] },
    ]
  },
  {
    id: "executive", icon: "👑", label: "Executive Management", desc: "Kepemimpinan strategis dan manajemen puncak",
    color: "text-amber-700 dark:text-amber-300", bg: "bg-amber-50/60 dark:bg-amber-950/20", border: "border-amber-400/40",
    roles: [
      { id: "ceo", icon: "👑", label: "CEO (Chief Executive Officer)", tasks: ["Memo strategis kepada tim", "Pidato visi perusahaan", "Laporan tahunan CEO", "Rencana bisnis jangka panjang", "Komunikasi korporat ke stakeholder", "OKR perusahaan", "Analisis strategic fit"] },
      { id: "coo", icon: "⚙️", label: "COO (Chief Operating Officer)", tasks: ["SOP operasional perusahaan", "Laporan operational excellence", "KPI operasional dashboard", "Analisis bottleneck proses", "Rencana efisiensi operasi", "Laporan vendor & supply chain", "Process improvement plan"] },
      { id: "cso", icon: "🎯", label: "CSO (Chief Strategy Officer)", tasks: ["Rencana strategis 3-5 tahun", "Analisis kompetitif mendalam", "SWOT & PESTLE analysis", "Blue ocean strategy canvas", "Portfolio analisis bisnis", "Rekomendasi strategic initiative", "Board strategy presentation"] },
      { id: "cmo", icon: "🚀", label: "CMO (Chief Marketing Officer)", tasks: ["Strategi brand jangka panjang", "Marketing budget & allocation", "Laporan market share", "Rencana ekspansi pasar", "Customer journey map strategis", "Presentasi marketing ke board", "Growth strategy document"] },
    ]
  },
  {
    id: "sales", icon: "💼", label: "Sales & Penjualan", desc: "Generasi revenue dan manajemen klien",
    color: "text-cyan-700 dark:text-cyan-300", bg: "bg-cyan-50/60 dark:bg-cyan-950/20", border: "border-cyan-400/40",
    roles: [
      { id: "sales-manager", icon: "💼", label: "Sales Manager", tasks: ["Rencana penjualan kuartalan", "Laporan pipeline sales", "Sales playbook tim", "Target & kuota penjualan", "Coaching guide untuk sales rep", "Analisis win/loss", "Sales forecast"] },
      { id: "account-executive", icon: "🎯", label: "Account Executive", tasks: ["Proposal penawaran klien", "Sales presentation deck", "Kontrak penjualan", "Account plan strategis", "Follow-up proposal email", "Negosiasi terms & conditions", "Upsell/cross-sell proposal"] },
      { id: "bizdev-manager", icon: "🤝", label: "Business Development Manager", tasks: ["Identifikasi peluang pasar baru", "Proposal kemitraan strategis", "Analisis feasibility ekspansi", "MOU kerjasama bisnis", "Presentasi investor/partner", "Market entry strategy"] },
      { id: "sales-engineer", icon: "🔧", label: "Sales Engineer", tasks: ["Technical proposal & RFP response", "Dokumentasi spesifikasi teknis", "Demo script produk teknis", "Proof of concept (POC) plan", "Perbandingan teknis kompetitor", "Statement of work (SOW)"] },
      { id: "inside-sales", icon: "📞", label: "Inside Sales Representative", tasks: ["Script cold calling", "Email outreach sequence", "Objection handling guide", "Lead qualification framework", "Follow-up cadence", "CRM notes template"] },
      { id: "sales-analyst", icon: "📈", label: "Sales Analyst", tasks: ["Analisis data penjualan", "Laporan tren penjualan", "Segmentasi pelanggan", "Prediksi revenue", "Laporan produktivitas tim sales", "Dashboard KPI penjualan"] },
    ]
  },
  {
    id: "creative", icon: "🎨", label: "Kreatif & Desain", desc: "Konten visual, desain, DKV, animasi, film, dan produksi media",
    color: "text-fuchsia-700 dark:text-fuchsia-300", bg: "bg-fuchsia-50/60 dark:bg-fuchsia-950/20", border: "border-fuchsia-400/40",
    roles: [
      { id: "art-director", icon: "🎨", label: "Art Director", tasks: ["Creative brief kampanye", "Mood board & direction visual", "Review & feedback desain", "Brand identity guidelines", "Visual concept presentation", "Production brief untuk tim kreatif"] },
      { id: "graphic-designer", icon: "🖼️", label: "Graphic Designer", tasks: ["Brief desain grafis", "Style guide visual", "Konsep desain poster/banner", "Proposal redesign material", "Design review checklist", "Spesifikasi file untuk produksi"] },
      { id: "dkv-designer", icon: "🖋️", label: "Desainer Komunikasi Visual (DKV)", tasks: ["Konsep identitas brand (logo, tipografi, warna)", "Panduan brand identity & visual system", "Brief desain kampanye visual", "Layout & komposisi material promosi", "Spesifikasi tipografi & grid sistem", "Moodboard & concept board DKV", "Style guide untuk tim produksi"] },
      { id: "ux-designer", icon: "🕸️", label: "UX Designer", tasks: ["User research plan", "Persona pengguna", "User journey map", "Wireframe & prototype brief", "Usability testing plan", "UX audit report", "Design handoff documentation"] },
      { id: "video-editor", icon: "🎞️", label: "Video Editor", tasks: ["Script/naskah video", "Shot list & treatment video", "Brief editing video", "Storyboard adegan", "Post-production checklist", "Feedback video review"] },
      { id: "copywriter-creative", icon: "✍️", label: "Copywriter", tasks: ["Headline & tagline iklan", "Copy landing page", "Script iklan video", "Social media caption", "Email promo copy", "Product description", "Brand storytelling"] },
      { id: "animator-motion", icon: "🎭", label: "Animator & Motion Graphics", tasks: ["Animation brief & storyboard", "Deskripsi motion graphic & timing", "Script explainer video animasi", "Panduan 12 prinsip animasi Disney untuk proyek", "Pipeline produksi 2D/3D", "Style guide animasi & color palette", "Technical spec render & format output"] },
      { id: "sinematografer", icon: "🎬", label: "Sinematografer & Sutradara", tasks: ["Treatment naskah & shooting script", "Shot list & storyboard film", "Rencana pencahayaan (lighting plan)", "Panduan bahasa kamera (angle, framing, movement)", "Rencana produksi & breakdown jadwal syuting", "Post-production workflow & color grading brief", "Naskah pendek siap produksi"] },
    ]
  },
  {
    id: "education", icon: "🎓", label: "Pendidikan", desc: "Pengajaran, kurikulum, dan pengembangan akademik",
    color: "text-yellow-700 dark:text-yellow-300", bg: "bg-yellow-50/60 dark:bg-yellow-950/20", border: "border-yellow-400/40",
    roles: [
      { id: "teacher", icon: "🍎", label: "Guru", tasks: ["Rencana pelaksanaan pembelajaran (RPP)", "Modul ajar digital", "Soal ulangan & kunci jawaban", "Rubrik penilaian", "Catatan perkembangan siswa", "Komunikasi kepada orang tua", "Program remedial & pengayaan"] },
      { id: "professor", icon: "🎓", label: "Dosen/Professor", tasks: ["Rencana perkuliahan (RPS)", "Bahan ajar & slide kuliah", "Soal UTS/UAS", "Feedback tugas mahasiswa", "Proposal riset akademik", "Artikel ilmiah pendahuluan", "Panduan tugas akhir mahasiswa"] },
      { id: "curriculum-developer", icon: "📚", label: "Pengembang Kurikulum", tasks: ["Desain kurikulum terstruktur", "Peta kompetensi mata pelajaran", "Blueprint soal nasional", "Panduan implementasi kurikulum", "Evaluasi & revisi kurikulum", "Silabus per semester"] },
      { id: "tutor", icon: "📖", label: "Tutor/Pengajar Privat", tasks: ["Rencana sesi bimbingan", "Rangkuman materi per topik", "Latihan soal & pembahasan", "Progress report siswa", "Strategi belajar personal", "Materi flash card"] },
    ]
  },
  {
    id: "medical", icon: "🏥", label: "Medis & Kesehatan", desc: "Layanan kesehatan dan klinis",
    color: "text-rose-700 dark:text-rose-300", bg: "bg-rose-50/60 dark:bg-rose-950/20", border: "border-rose-400/40",
    roles: [
      { id: "physician", icon: "🩺", label: "Dokter Umum", tasks: ["Catatan SOAP pasien", "Surat rujukan spesialis", "Edukasi pasien", "Ringkasan discharge pasien", "Resep obat", "Surat keterangan sakit", "Informed consent pasien"] },
      { id: "nurse", icon: "💉", label: "Perawat / Ners", tasks: ["Catatan asuhan keperawatan", "Rencana asuhan keperawatan (NCP)", "Laporan shift keperawatan", "Edukasi kesehatan kepada pasien", "Checklist prosedur keperawatan", "Laporan insiden pasien"] },
      { id: "psychologist", icon: "🧠", label: "Psikolog Klinis", tasks: ["Laporan psikologis", "Rencana terapi", "Informed consent konseling", "Catatan sesi terapi", "Rekomendasi psikologis", "Laporan asesmen psikologi", "Psikoedukas klien"] },
      { id: "pharmacist", icon: "💊", label: "Apoteker", tasks: ["Konseling penggunaan obat", "Medication reconciliation", "Leaflet informasi obat", "Laporan efek samping obat", "Formularium obat", "Panduan penyimpanan obat"] },
      { id: "dietitian", icon: "🥗", label: "Ahli Gizi / Dietisien", tasks: ["Rencana diet personal", "Panduan nutrisi kondisi khusus", "Edukasi gizi pasien", "Laporan status gizi", "Menu meal plan sehat", "Konseling gizi individu"] },
      { id: "physiotherapist", icon: "💆", label: "Fisioterapis", tasks: ["Rencana program terapi fisik", "Catatan progres pasien", "Panduan latihan di rumah", "Laporan evaluasi fisioterapi", "Edukasi ergonomi", "Discharge summary fisioterapi"] },
    ]
  },
  {
    id: "entrepreneur", icon: "🚀", label: "Entrepreneurship", desc: "Startup, bisnis baru, dan inovasi",
    color: "text-red-700 dark:text-red-300", bg: "bg-red-50/60 dark:bg-red-950/20", border: "border-red-400/40",
    roles: [
      { id: "founder", icon: "🚀", label: "Founder / CEO Startup", tasks: ["Business plan komprehensif", "Pitch deck investor", "Executive summary startup", "Analisis market opportunity", "Financial projections 3-5 tahun", "Product roadmap", "Term sheet & cap table", "One-pager startup"] },
      { id: "startup-advisor", icon: "🌟", label: "Startup Advisor / Mentor", tasks: ["Evaluasi bisnis model", "Go-to-market strategy", "Feedback pitch deck", "Due diligence checklist", "Rekomendasi fundraising", "Growth hacking strategy"] },
      { id: "entrepreneur-cto", icon: "💻", label: "CTO Startup", tasks: ["Technical architecture document", "MVP scope & spec", "Tech stack recommendation", "Engineering hiring plan", "Technical due diligence prep", "Product spec document"] },
    ]
  },
  {
    id: "engineering", icon: "⚙️", label: "Engineering", desc: "Rekayasa, teknik, dan produksi",
    color: "text-slate-700 dark:text-slate-300", bg: "bg-slate-50/60 dark:bg-slate-950/20", border: "border-slate-400/40",
    roles: [
      { id: "civil-engineer", icon: "🌉", label: "Teknik Sipil", tasks: ["Laporan inspeksi struktur", "Spesifikasi material konstruksi", "Analisis beban struktur", "Laporan proyek konstruksi", "Rencana keselamatan konstruksi", "As-built drawing description"] },
      { id: "mechanical-engineer", icon: "🔧", label: "Teknik Mesin", tasks: ["Spesifikasi desain mesin", "Laporan analisis kegagalan (FMEA)", "Prosedur perawatan mesin", "Quality control checklist", "Laporan uji performa mesin", "Bill of materials (BOM)"] },
      { id: "electrical-engineer", icon: "⚡", label: "Teknik Elektro", tasks: ["Spesifikasi sistem kelistrikan", "Laporan analisis power system", "Prosedur commissioning", "Dokumentasi P&ID", "Safety checklist elektrikal", "Laporan energy audit"] },
    ]
  },
  {
    id: "real-estate", icon: "🏠", label: "Real Estate & Properti", desc: "Jual beli, sewa, dan investasi properti",
    color: "text-teal-700 dark:text-teal-300", bg: "bg-teal-50/60 dark:bg-teal-950/20", border: "border-teal-400/40",
    roles: [
      { id: "real-estate-agent", icon: "🏡", label: "Agen Properti", tasks: ["Listing description properti", "Presentasi properti kepada klien", "Analisis harga pasar (CMA)", "Surat penawaran properti", "Checklist due diligence pembeli", "Email follow-up prospek"] },
      { id: "property-manager", icon: "🏘️", label: "Property Manager", tasks: ["Perjanjian sewa menyewa", "Laporan kondisi properti", "Komunikasi kepada penyewa", "Laporan maintenance", "Laporan keuangan properti bulanan", "Prosedur penghentian sewa"] },
      { id: "real-estate-investor", icon: "💰", label: "Real Estate Investor", tasks: ["Analisis investasi properti (ROI/IRR)", "Laporan due diligence properti", "Proposal pembiayaan properti", "Strategi exit investment", "Analisis cash flow properti", "Perbandingan lokasi investasi"] },
      { id: "mortgage-broker", icon: "🏦", label: "Mortgage Broker", tasks: ["Perbandingan produk KPR", "Analisis kemampuan cicilan", "Presentasi opsi pembiayaan", "Checklist dokumen pengajuan KPR", "Penjelasan terms & conditions KPR"] },
    ]
  },
  {
    id: "admin", icon: "🗂️", label: "Administrasi", desc: "Operasional harian, koordinasi, dan dukungan",
    color: "text-sky-700 dark:text-sky-300", bg: "bg-sky-50/60 dark:bg-sky-950/20", border: "border-sky-400/40",
    roles: [
      { id: "executive-assistant", icon: "🗂️", label: "Executive Assistant", tasks: ["Manajemen jadwal eksekutif", "Notulensi rapat direksi", "Koordinasi perjalanan dinas", "Persiapan presentasi eksekutif", "Korespondensi formal eksekutif", "Laporan expense eksekutif"] },
      { id: "office-manager", icon: "🏢", label: "Office Manager", tasks: ["Prosedur operasional kantor", "Pengelolaan aset & inventaris", "Koordinasi vendor fasilitas", "Kebijakan keselamatan kantor", "Laporan biaya operasional", "Orientasi karyawan baru"] },
      { id: "admin-assistant", icon: "📋", label: "Administrative Assistant", tasks: ["Notulensi rapat", "Korespondensi surat resmi", "Manajemen dokumen & arsip", "Koordinasi jadwal tim", "Laporan petty cash", "Pembuatan laporan administrasi"] },
    ]
  },
  {
    id: "pr", icon: "📣", label: "Public Relations", desc: "Reputasi, media, dan komunikasi publik",
    color: "text-pink-700 dark:text-pink-300", bg: "bg-pink-50/60 dark:bg-pink-950/20", border: "border-pink-400/40",
    roles: [
      { id: "pr-manager", icon: "📣", label: "PR Manager", tasks: ["Strategi PR tahunan", "Media kit perusahaan", "Siaran pers (press release)", "Rencana media relations", "Laporan media coverage", "Strategi CSR komunikasi"] },
      { id: "crisis-comm", icon: "🛡️", label: "Crisis Communications Manager", tasks: ["Rencana manajemen krisis", "Pernyataan resmi perusahaan saat krisis", "FAQ stakeholder krisis", "Skrip komunikasi internal krisis", "Post-crisis recovery plan", "Analisis sentimen media"] },
      { id: "social-media-strategist", icon: "📱", label: "Social Media Strategist", tasks: ["Strategi media sosial korporat", "Content calendar 3 bulan", "Community management guide", "Laporan performa media sosial", "Panduan brand voice digital", "Crisis response media sosial"] },
    ]
  },
  {
    id: "customer-success", icon: "🎯", label: "Customer Success", desc: "Kepuasan, retensi, dan pertumbuhan pelanggan",
    color: "text-lime-700 dark:text-lime-300", bg: "bg-lime-50/60 dark:bg-lime-950/20", border: "border-lime-400/40",
    roles: [
      { id: "cs-manager", icon: "🤝", label: "Customer Success Manager", tasks: ["Rencana onboarding pelanggan", "Strategi retensi & churn prevention", "Laporan health score pelanggan", "Quarterly business review (QBR)", "Upsell/cross-sell playbook", "Customer success playbook"] },
      { id: "account-manager-cs", icon: "💼", label: "Account Manager", tasks: ["Account plan strategis", "Komunikasi rutin kepada klien", "Laporan penggunaan produk klien", "Proposal renewal kontrak", "Presentasi value yang disampaikan", "Escalation handling plan"] },
      { id: "onboarding-specialist", icon: "🎓", label: "Onboarding Specialist", tasks: ["Program onboarding pelanggan baru", "Panduan implementasi produk", "Training material untuk klien", "Checklist onboarding", "Email urutan onboarding", "Success milestone plan"] },
    ]
  },
  {
    id: "retail", icon: "🛍️", label: "Retail & Ritel", desc: "Penjualan eceran, merchandising, operasi toko",
    color: "text-orange-700 dark:text-orange-300", bg: "bg-orange-50/60 dark:bg-orange-950/20", border: "border-orange-500/40",
    roles: [
      { id: "store-manager", icon: "🏪", label: "Store Manager", tasks: ["Rencana operasional toko", "Laporan penjualan harian/bulanan", "Jadwal shift karyawan", "SOP operasional toko", "Rencana pelatihan karyawan toko", "Analisis performa vs target"] },
      { id: "retail-buyer", icon: "🛍️", label: "Retail Buyer", tasks: ["Rencana pembelian merchandise", "Analisis tren produk", "Negosiasi dengan supplier", "Open-to-buy plan", "Laporan performa kategori produk", "Seleksi vendor baru"] },
      { id: "visual-merchandiser", icon: "🎨", label: "Visual Merchandiser", tasks: ["Brief visual display toko", "Panduan planogram", "Rencana window display", "Evaluasi efektivitas display", "Kalender visual merchandising", "Feedback foto display"] },
    ]
  },
  {
    id: "personal-dev", icon: "🌱", label: "Pengembangan Diri", desc: "Coaching, pelatihan, dan pertumbuhan personal",
    color: "text-green-700 dark:text-green-300", bg: "bg-green-50/60 dark:bg-green-950/20", border: "border-green-400/40",
    roles: [
      { id: "life-coach", icon: "🌟", label: "Life Coach", tasks: ["Rencana pengembangan pribadi", "Goal setting framework", "Analisis nilai & prioritas hidup", "Action plan mingguan", "Reflection journal template", "Wheel of life assessment"] },
      { id: "career-coach", icon: "🌱", label: "Career Coach", tasks: ["Rencana karir 3-5 tahun", "Strategi personal branding", "Persiapan wawancara kerja", "Analisis kekuatan & kelemahan karir", "LinkedIn profile optimization", "Cover letter & CV review"] },
      { id: "executive-coach", icon: "💼", label: "Executive Coach", tasks: ["Leadership development plan", "Analisis gaya kepemimpinan", "360-degree feedback synthesis", "Rencana perbaikan kompetensi eksekutif", "Strategi stakeholder management", "Personal OKR eksekutif"] },
      { id: "health-coach", icon: "🏋️", label: "Health & Wellness Coach", tasks: ["Rencana gaya hidup sehat", "Program olahraga personal", "Panduan nutrisi praktis", "Rencana manajemen stres", "Tracker kebiasaan sehat", "Motivasi & habit formation"] },
      { id: "financial-coach", icon: "💰", label: "Financial Coach", tasks: ["Rencana keuangan personal", "Strategi penghematan", "Rencana pelunasan hutang", "Panduan investasi pemula", "Budgeting personal", "Emergency fund plan"] },
    ]
  },
  {
    id: "media-comm", icon: "📡", label: "Media & Komunikasi", desc: "Jurnalisme, konten, dan strategi pesan",
    color: "text-purple-700 dark:text-purple-300", bg: "bg-purple-50/60 dark:bg-purple-950/20", border: "border-purple-400/40",
    roles: [
      { id: "content-writer", icon: "✍️", label: "Content Writer", tasks: ["Artikel blog SEO-friendly", "Konten media sosial", "Newsletter & email", "Panduan produk (user guide)", "Script podcast/YouTube", "White paper & laporan industri"] },
      { id: "journalist", icon: "📰", label: "Jurnalis", tasks: ["Artikel berita investigatif", "Feature story", "Wawancara & profil tokoh", "Laporan mendalam (in-depth report)", "Editorial & opini", "Fact-checking report"] },
      { id: "pr-specialist-media", icon: "🎙️", label: "Public Relations Specialist", tasks: ["Siaran pers (press release)", "Media pitch email", "Pernyataan resmi perusahaan", "Materi media briefing", "Laporan media relations", "Talking points eksekutif"] },
    ]
  },
  {
    id: "project-mgmt", icon: "📅", label: "Manajemen Proyek", desc: "Perencanaan, eksekusi, dan penyelesaian proyek",
    color: "text-blue-700 dark:text-blue-300", bg: "bg-blue-50/60 dark:bg-blue-950/20", border: "border-blue-400/40",
    roles: [
      { id: "project-manager", icon: "📋", label: "Project Manager", tasks: ["Project charter dokumen", "WBS (Work Breakdown Structure)", "Rencana proyek & timeline (Gantt)", "Risk register & mitigation plan", "Status report mingguan", "Stakeholder communication plan", "Lessons learned report", "Project closure report"] },
      { id: "scrum-master", icon: "🏃", label: "Scrum Master / Agile Coach", tasks: ["Sprint planning agenda", "Sprint retrospective report", "Backlog grooming notes", "Definition of Done (DoD)", "Velocity report tim", "Impediment log", "Agile transformation roadmap"] },
      { id: "program-manager", icon: "🗺️", label: "Program Manager", tasks: ["Program roadmap strategis", "Portfolio prioritization matrix", "Laporan interdependensi proyek", "Resource allocation plan", "Executive program status report", "Benefit realization plan"] },
    ]
  },
  {
    id: "perhotelan-fb", icon: "🏨", label: "Perhotelan & F&B", desc: "Hotel, restoran, MICE, dan manajemen tamu",
    color: "text-amber-700 dark:text-amber-300", bg: "bg-amber-50/60 dark:bg-amber-950/20", border: "border-amber-400/40",
    roles: [
      { id: "hotel-manager", icon: "🏨", label: "Hotel Manager / GM", tasks: ["SOP operasional hotel (front office, housekeeping, F&B)", "Rencana revenue management & RevPAR optimization", "Laporan occupancy & ADR bulanan", "Strategi pricing & channel distribution", "Panduan service excellence & guest experience", "Rencana pelatihan staf hotel", "Laporan kepuasan tamu (guest satisfaction report)"] },
      { id: "fb-manager", icon: "🍽️", label: "F&B Manager", tasks: ["Menu engineering & analisis profitabilitas menu", "SOP dapur (brigade de cuisine, HACCP)", "Rencana biaya F&B (food cost & beverage cost)", "Strategi promosi restoran & paket menu", "Panduan standar plating & penyajian", "Laporan penjualan F&B & analisis varian", "Program pelatihan tim service"] },
      { id: "mice-planner", icon: "🎪", label: "MICE & Event Planner", tasks: ["Proposal penawaran paket MICE (meeting, incentive, conference, exhibition)", "Rundown acara & briefing vendor", "Rencana anggaran event detail (BEO)", "Strategi pemasaran venue untuk korporat", "Post-event evaluation report", "Panduan koordinasi hari-H event", "Template kontrak kerjasama klien MICE"] },
      { id: "front-office", icon: "🛎️", label: "Front Office Manager", tasks: ["SOP check-in & check-out standar internasional", "Panduan penanganan keluhan tamu (complaint handling)", "Rencana upselling kamar & layanan", "Laporan statistik kamar harian", "Panduan night audit procedure", "Komunikasi internal antar departemen hotel"] },
      { id: "executive-chef", icon: "👨‍🍳", label: "Executive Chef / Koki Profesional", tasks: ["Pengembangan menu baru & resep standar (standard recipe)", "Rencana HACCP & keamanan pangan (food safety plan)", "Panduan mise en place & persiapan dapur", "Analisis food cost per resep", "Rencana culinary event & pop-up dinner", "Profil hidangan nusantara untuk menu hotel"] },
    ]
  },
  {
    id: "pariwisata-destinasi", icon: "✈️", label: "Pariwisata & Destinasi", desc: "Perjalanan, destinasi, panduan wisata, dan halal tourism",
    color: "text-teal-700 dark:text-teal-300", bg: "bg-teal-50/60 dark:bg-teal-950/20", border: "border-teal-400/40",
    roles: [
      { id: "destination-manager", icon: "🗺️", label: "Destination Manager / DMO", tasks: ["Rencana pengembangan destinasi wisata (masterplan)", "Strategi pemasaran destinasi (DMP) berbasis DSP Kemenparekraf", "Laporan kunjungan wisatawan & analisis tren", "Program community-based tourism (CBT)", "Panduan standar destinasi wisata halal", "Proposal kerjasama stakeholder pariwisata lokal", "Evaluasi dampak ekonomi pariwisata"] },
      { id: "tour-planner", icon: "🧳", label: "Tour Planner / Travel Consultant", tasks: ["Itinerari perjalanan wisata detail", "Paket wisata (FIT & GIT) lengkap dengan costing", "Panduan wisata halal & ramah muslim", "Deskripsi destinasi untuk katalog tur", "Strategi promosi paket wisata digital", "Panduan tour guide untuk objek wisata budaya & sejarah", "Proposal fam trip untuk travel agent"] },
      { id: "travel-writer", icon: "✍️", label: "Travel Writer & Content Creator", tasks: ["Artikel liputan destinasi wisata", "Konten media sosial destinasi (Instagram, TikTok)", "Video script vlog perjalanan", "Ulasan hotel & restoran", "Panduan wisata lokal & tips perjalanan", "Narasi budaya & sejarah destinasi untuk konten"] },
      { id: "ecotourism-guide", icon: "🌿", label: "Pengelola Ekowisata & Wisata Budaya", tasks: ["Rencana interpretasi wisata alam & budaya", "Panduan etika wisata berkelanjutan (sustainable tourism)", "Program wisata edukasi & agrowisata", "Rencana kapasitas kunjungan (carrying capacity)", "Narasi kearifan lokal & cerita rakyat untuk pemandu", "Laporan dampak lingkungan ekowisata"] },
    ]
  },
  {
    id: "pemerintahan-kebijakan", icon: "🏛️", label: "Pemerintahan & Kebijakan Publik", desc: "Tata kelola pemerintahan, kebijakan publik, dan layanan publik",
    color: "text-slate-700 dark:text-slate-300", bg: "bg-slate-50/60 dark:bg-slate-950/20", border: "border-slate-400/40",
    roles: [
      { id: "aparatur-sipil", icon: "🏛️", label: "Aparatur Sipil Negara (ASN)", tasks: ["Nota dinas & surat resmi pemerintahan", "Laporan kinerja ASN (SKP & LKPJ)", "Dokumen usulan anggaran (RKA-SKPD)", "Telaahan staf & analisis kebijakan", "Materi sosialisasi regulasi kepada masyarakat", "Laporan pelaksanaan program kegiatan", "Rancangan SOP pelayanan publik"] },
      { id: "analis-kebijakan", icon: "📊", label: "Analis Kebijakan Publik", tasks: ["Policy brief berbasis bukti (evidence-based policy)", "Naskah Akademik (NA) rancangan peraturan daerah", "RIA (Regulatory Impact Assessment) usulan kebijakan", "Analisis siklus kebijakan (agenda setting → evaluasi)", "Dokumen RPJMD & RENSTRA OPD", "Laporan evaluasi program pemerintah", "Kajian benchmarking kebijakan daerah lain"] },
      { id: "pemerintahan-desa", icon: "🌾", label: "Perangkat Desa & BUMDes", tasks: ["Rencana Pembangunan Jangka Menengah Desa (RPJMDes)", "Rencana Kerja Pemerintah Desa (RKPDes)", "Rencana Penggunaan Dana Desa (APBDes)", "Proposal pendirian & pengembangan BUMDes", "Laporan pertanggungjawaban kepala desa", "Panduan musyawarah desa (Musdes)", "Dokumen SOP pelayanan administrasi desa"] },
      { id: "komunikasi-publik", icon: "📢", label: "Pejabat Pengelola Informasi & Dokumentasi (PPID)", tasks: ["Daftar Informasi Publik (DIP) sesuai UU KIP 14/2008", "Laporan pelaksanaan keterbukaan informasi publik", "SOP pelayanan informasi & permohonan keberatan", "Siaran pers & konten komunikasi publik pemerintah", "Rencana manajemen komunikasi kebencanaan", "Laporan dokumentasi & arsip kedinasan", "Panduan pengelolaan media sosial instansi pemerintah"] },
      { id: "legislative-staff", icon: "📜", label: "Staf Legislatif & Fraksi DPRD", tasks: ["Telaahan fraksi atas Raperda", "Daftar Inventarisasi Masalah (DIM) Raperda", "Naskah pandangan fraksi dalam rapat paripurna", "Rencana kerja komisi DPRD", "Laporan kegiatan kunjungan kerja DPRD", "Notulensi & risalah rapat DPRD", "Bahan paparan hearing komisi dengan mitra kerja"] },
    ]
  },
];

// ─── Example ──────────────────────────────────────────────────────────────────
const EXAMPLE = {
  deptId: "marketing",
  roleId: "social-media-manager",
  taskType: "dokumen",
  task: "Strategi media sosial komprehensif untuk launch produk baru di Instagram dan TikTok",
  perusahaan: "PT Batik Nusantara",
  industri: "Fashion & Pakaian Lokal Indonesia",
  konteks: "Brand lokal berusia 5 tahun, target market wanita 25–40 tahun, budget menengah. Akan launch koleksi batik modern Q1 2025. Ingin meningkatkan brand awareness 30% dan penjualan 25% dalam 3 bulan.",
  bahasa: "Bahasa Indonesia",
};

const TASK_TYPES = [
  { id: "dokumen",    icon: "📋", label: "Buat Dokumen" },
  { id: "konsultasi", icon: "💬", label: "Konsultasi Ahli" },
  { id: "analisis",   icon: "📊", label: "Analisis & Laporan" },
  { id: "strategi",   icon: "🎯", label: "Strategi & Rencana" },
  { id: "konten",     icon: "✍️", label: "Tulis Konten" },
  { id: "review",     icon: "🔍", label: "Review & Evaluasi" },
];

const BAHASA_OPTIONS = ["Bahasa Indonesia", "English", "Bilingual (ID + EN)"];

// ─── Component ────────────────────────────────────────────────────────────────
export function StudioProfesional() {
  const [deptId, setDeptId] = useState<string | null>(null);
  const [roleId, setRoleId] = useState<string | null>(null);
  const [taskType, setTaskType] = useState<string>("dokumen");
  const [task, setTask] = useState("");
  const [perusahaan, setPerusahaan] = useState("");
  const [industri, setIndustri] = useState("");
  const [konteks, setKonteks] = useState("");
  const [bahasa, setBahasa] = useState("Bahasa Indonesia");
  const [selectedSuggestedTask, setSelectedSuggestedTask] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [search, setSearch] = useState("");
  const [generating, setGenerating] = useState(false);
  const { result: aiResult, phase: aiPhase, error: aiError, agentLabel, run: runAI, reset: resetAI } = useAIStream();

  const dept = DEPARTMENTS.find(d => d.id === deptId);
  const role = dept?.roles.find(r => r.id === roleId);
  const canGenerate = !!dept && !!role && !!(selectedSuggestedTask || task.trim());

  const filteredDepts = search
    ? DEPARTMENTS.filter(d =>
        d.label.toLowerCase().includes(search.toLowerCase()) ||
        d.roles.some(r => r.label.toLowerCase().includes(search.toLowerCase()))
      )
    : DEPARTMENTS;

  const fillExample = () => {
    setDeptId(EXAMPLE.deptId);
    setRoleId(EXAMPLE.roleId);
    setTaskType(EXAMPLE.taskType);
    setTask(EXAMPLE.task);
    setSelectedSuggestedTask(null);
    setPerusahaan(EXAMPLE.perusahaan);
    setIndustri(EXAMPLE.industri);
    setKonteks(EXAMPLE.konteks);
    setBahasa(EXAMPLE.bahasa);
    setPrompt(null);
  };

  const handleSelectDept = (id: string) => {
    if (id === deptId) { setDeptId(null); setRoleId(null); return; }
    setDeptId(id);
    setRoleId(null);
    setSelectedSuggestedTask(null);
    setPrompt(null);
  };

  const handleSelectRole = (id: string) => {
    setRoleId(id);
    setSelectedSuggestedTask(null);
    setPrompt(null);
  };

  const handleSelectSuggested = (t: string) => {
    setSelectedSuggestedTask(prev => prev === t ? null : t);
    setPrompt(null);
  };

  const finalTask = selectedSuggestedTask || task.trim();

  const buildPrompt = () => {
    // Build context block
    const ctxLines: string[] = [];
    if (perusahaan) ctxLines.push(`Perusahaan/Organisasi: ${perusahaan}`);
    if (industri) ctxLines.push(`Industri/Sektor: ${industri}`);
    if (konteks) ctxLines.push(`Detail tambahan: ${konteks}`);
    const ctxBlock = ctxLines.length > 0
      ? `\n\nKonteks:\n${ctxLines.map(l => `• ${l}`).join('\n')}`
      : '';

    // Language instruction (English is the prompt default; add note only when needed)
    const langNote = bahasa === 'Bahasa Indonesia'
      ? '\n\nIMPORTANT: Please respond entirely in formal Bahasa Indonesia.'
      : bahasa === 'Bilingual (ID + EN)'
      ? '\n\nPlease respond in both languages: provide the full response in Bahasa Indonesia first, then the full English version below it.'
      : '';

    const opener = `I want you to act as an expert ${role?.label} with extensive experience in ${dept?.label}.`;

    // ── Task-type specific prompts (aiforwork.co style) ──────────────────────

    if (taskType === 'konsultasi') {
      return `${opener}

I will describe my situation and you will provide me with expert professional advice, clear recommendations, and actionable next steps based on your experience.

My question / situation:
${finalTask}${ctxBlock}

Please provide:
1. Your professional assessment of the situation
2. Key recommendations and advice (specific, not generic)
3. Risks or important considerations to be aware of
4. Concrete next steps I should take immediately

Feel free to ask clarifying questions if you need more information to give the best possible advice.${langNote}`;
    }

    if (taskType === 'dokumen') {
      return `${opener}

Create a comprehensive and professional ${finalTask} that is complete, well-structured, and ready to use.${ctxBlock}

The document must:
• Include all relevant sections, clauses, and components standard for this type of document
• Be professionally formatted and immediately usable without major revisions
• Follow industry best practices and standards for ${dept?.label}
• Be specific to the context provided — not a generic boilerplate

Please begin creating the document now.${langNote}`;
    }

    if (taskType === 'analisis') {
      return `${opener}

Conduct a thorough professional analysis and produce a detailed report on the following:

${finalTask}${ctxBlock}

Structure your report as follows:
1. **Executive Summary** — key findings in 3–5 bullet points
2. **Current Situation Analysis** — what is happening and why it matters
3. **Key Findings & Insights** — data-driven, specific observations
4. **Implications & Impact** — what this means for the organization
5. **Recommendations** — prioritized, specific, and actionable
6. **Next Steps** — clear action items with suggested owners/timeline${langNote}`;
    }

    if (taskType === 'strategi') {
      return `${opener}

Develop a comprehensive strategy and actionable plan for the following objective:

${finalTask}${ctxBlock}

Your strategy should include:
1. **Situation Assessment** — current state, challenges, and opportunities
2. **Strategic Objectives** — clear, measurable goals (SMART)
3. **Key Strategic Initiatives** — the main moves to achieve the objectives
4. **Implementation Roadmap** — phased action plan with timeline
5. **Resource Requirements** — people, budget, tools needed
6. **KPIs & Success Metrics** — how to measure progress and success
7. **Risk Management** — key risks and mitigation strategies${langNote}`;
    }

    if (taskType === 'konten') {
      return `${opener}

Write the following professional content, ready to be published or used without significant editing:

${finalTask}${ctxBlock}

Requirements:
• Tone: professional and appropriate for ${dept?.label}
• Well-structured with clear sections and headings where needed
• Engaging, clear, and free of jargon unless technically necessary
• Tailored specifically to the audience and context described
• Complete and polished — not a rough draft${langNote}`;
    }

    // review / evaluasi
    return `${opener}

Conduct a thorough professional review and evaluation of the following:

${finalTask}${ctxBlock}

Your review must include:
1. **Overall Assessment** — summary judgment with clear rationale
2. **Strengths** — what is working well and why (be specific)
3. **Areas for Improvement** — weaknesses with concrete examples
4. **Priority Recommendations** — ranked by impact, with specific guidance on how to fix each issue
5. **Next Steps** — what should be done immediately, short-term, and long-term

Avoid generic feedback — be direct, specific, and constructive.${langNote}`;
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setPrompt(buildPrompt());
      setGenerating(false);
    }, 200);
  };

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setPrompt(null);
  };

  return (
    <div className="space-y-5">

      {/* ── Header ── */}
      <div className="rounded-2xl overflow-hidden border border-border/60">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-primary/10 to-transparent rounded-full -translate-y-16 translate-x-16" />
          <div className="relative flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center text-3xl shrink-0">🏢</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/70">Studio Profesional</p>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-primary/10 text-primary/80 font-bold border border-primary/20">20 Departemen · 100+ Peran</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Asisten Profesional</h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Pilih departemen dan peran profesional → dapatkan prompt expert untuk ChatGPT / Gemini / Claude yang siap mengerjakan tugas Anda.
              </p>
            </div>
            <button onClick={fillExample} className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl bg-primary/15 text-primary border border-primary/30 hover:bg-primary/25 transition-colors font-semibold shrink-0">
              <Sparkles className="w-3.5 h-3.5" />⚡ Coba Contoh
            </button>
          </div>
        </div>
      </div>

      {/* ── Step 1: Departemen ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <div className="px-5 py-3.5 bg-muted/30 border-b border-border/50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0", deptId ? "bg-primary text-primary-foreground" : "bg-muted-foreground/30 text-muted-foreground")}>
              {deptId ? "✓" : "1"}
            </span>
            <p className="text-sm font-semibold text-foreground">
              {dept ? <span>{dept.icon} {dept.label}</span> : "Pilih Departemen"}
            </p>
            {dept && <button onClick={() => { setDeptId(null); setRoleId(null); setPrompt(null); }} className="text-[10px] text-muted-foreground hover:text-foreground transition-colors ml-1">(ubah)</button>}
          </div>
          <div className="relative">
            <Search className="w-3 h-3 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari departemen..." className="pl-7 pr-3 py-1.5 text-xs rounded-lg border border-border/60 bg-background focus:outline-none focus:ring-1 focus:ring-primary/30 w-40" />
          </div>
        </div>
        <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {filteredDepts.map(d => (
            <button key={d.id} onClick={() => handleSelectDept(d.id)}
              className={cn("p-3 rounded-xl border text-left transition-all",
                deptId === d.id ? `${d.bg} ${d.border} border shadow-sm` : "bg-muted/20 border-border/40 hover:border-border"
              )}>
              <div className="text-xl mb-1">{d.icon}</div>
              <p className={cn("text-xs font-bold leading-tight", deptId === d.id ? d.color : "text-foreground")}>{d.label}</p>
              <p className="text-[9px] text-muted-foreground mt-0.5 leading-snug">{d.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ── Step 2: Peran ── */}
      <AnimatePresence>
        {dept && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-2xl border border-border/60 overflow-hidden">
            <div className="px-5 py-3.5 bg-muted/30 border-b border-border/50 flex items-center gap-2">
              <span className={cn("w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0", roleId ? "bg-primary text-primary-foreground" : "bg-muted-foreground/30 text-muted-foreground")}>
                {roleId ? "✓" : "2"}
              </span>
              <p className="text-sm font-semibold text-foreground">
                {role ? <span>{role.icon} {role.label}</span> : `Pilih Peran — ${dept.icon} ${dept.label}`}
              </p>
              {role && <button onClick={() => { setRoleId(null); setPrompt(null); }} className="text-[10px] text-muted-foreground hover:text-foreground transition-colors ml-1">(ubah)</button>}
            </div>
            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {dept.roles.map(r => (
                <button key={r.id} onClick={() => handleSelectRole(r.id)}
                  className={cn("flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all",
                    roleId === r.id ? `${dept.bg} ${dept.border} border shadow-sm` : "bg-muted/20 border-border/40 hover:border-border"
                  )}>
                  <span className="text-base shrink-0">{r.icon}</span>
                  <div className="min-w-0">
                    <p className={cn("text-xs font-semibold leading-tight", roleId === r.id ? dept.color : "text-foreground")}>{r.label}</p>
                    <p className="text-[9px] text-muted-foreground mt-0.5">{r.tasks.length} tugas tersedia</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Step 3: Task & Context ── */}
      <AnimatePresence>
        {role && !prompt && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="rounded-2xl border border-border/60 overflow-hidden">
            <div className="px-5 py-3.5 bg-muted/30 border-b border-border/50 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-muted-foreground/30 text-muted-foreground flex items-center justify-center text-xs font-bold shrink-0">3</span>
              <p className="text-sm font-semibold text-foreground">Tugas & Konteks — sebagai <span className={dept?.color}>{role.icon} {role.label}</span></p>
            </div>
            <div className="p-5 space-y-5">

              {/* Tipe tugas */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-foreground/70 block mb-2">Tipe Permintaan</label>
                <div className="flex flex-wrap gap-2">
                  {TASK_TYPES.map(t => (
                    <button key={t.id} onClick={() => setTaskType(t.id)}
                      className={cn("flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border font-semibold transition-all",
                        taskType === t.id ? "bg-primary/10 border-primary/50 text-primary" : "bg-muted/30 border-border/50 text-muted-foreground hover:border-primary/30"
                      )}>
                      <span>{t.icon}</span>{t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Suggested tasks */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-foreground/70 block mb-2">
                  Pilih Tugas Cepat <span className="font-normal text-muted-foreground">— atau tulis sendiri di bawah</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {role.tasks.map(t => (
                    <button key={t} onClick={() => handleSelectSuggested(t)}
                      className={cn("text-[10px] px-2.5 py-1.5 rounded-lg border font-medium transition-all text-left",
                        selectedSuggestedTask === t ? `${dept?.bg} ${dept?.border} ${dept?.color} border` : "bg-muted/30 border-border/50 text-muted-foreground hover:border-border hover:text-foreground"
                      )}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom task */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-foreground/70 block mb-1.5">
                  {selectedSuggestedTask ? "Atau tulis tugas kustom:" : "Tulis tugas spesifik Anda: *"}
                </label>
                <textarea rows={2} value={task} onChange={e => { setTask(e.target.value); if (e.target.value) setSelectedSuggestedTask(null); }}
                  placeholder={`Contoh: Buat strategi [tipe dokumen] yang komprehensif untuk [tujuan spesifik]...`}
                  className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50" />
              </div>

              <div className="h-px bg-border/50" />

              {/* Context */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-foreground/70 block mb-3">Konteks (Opsional tapi sangat membantu)</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-foreground/70 block mb-1">Perusahaan / Organisasi</label>
                    <input value={perusahaan} onChange={e => setPerusahaan(e.target.value)} placeholder="Nama perusahaan atau organisasi Anda" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-foreground/70 block mb-1">Industri / Sektor</label>
                    <input value={industri} onChange={e => setIndustri(e.target.value)} placeholder="Contoh: Teknologi, Retail, Kesehatan" className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50" />
                  </div>
                </div>
                <div className="mt-3">
                  <label className="text-xs font-semibold text-foreground/70 block mb-1">Konteks Tambahan <span className="font-normal text-muted-foreground">(situasi, tujuan, constraints, dll.)</span></label>
                  <textarea rows={3} value={konteks} onChange={e => setKonteks(e.target.value)}
                    placeholder="Berikan detail situasi, target audiens, tujuan spesifik, atau hal lain yang perlu diketahui oleh AI untuk memberikan respons yang lebih relevan..."
                    className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50" />
                </div>
                <div className="mt-3">
                  <label className="text-xs font-semibold text-foreground/70 block mb-2">Bahasa Output</label>
                  <div className="flex gap-2">
                    {BAHASA_OPTIONS.map(b => (
                      <button key={b} onClick={() => setBahasa(b)}
                        className={cn("text-xs px-3 py-1.5 rounded-lg border font-medium transition-all",
                          bahasa === b ? "bg-primary/10 border-primary/40 text-primary" : "bg-muted/30 border-border/50 text-muted-foreground hover:border-border"
                        )}>{b}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Generate button ── */}
      {!prompt && (
        <button onClick={handleGenerate} disabled={!canGenerate || generating}
          className={cn("w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-base transition-all",
            canGenerate ? "bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 text-white shadow-xl border border-primary/20" : "bg-muted text-muted-foreground cursor-not-allowed",
            generating && "opacity-70 cursor-wait"
          )}>
          <Zap className="w-5 h-5" />
          {generating ? "Membuat prompt..." : canGenerate ? `Generate Prompt: ${role?.icon} ${role?.label}` : "Pilih Departemen → Peran → Tugas"}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border/60 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl shrink-0">{role?.icon}</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{dept?.label}</p>
                  <p className="text-sm font-bold text-white truncate">{role?.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={handleReset} className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-white/80 hover:bg-white/20 transition-colors"><RotateCcw className="w-3 h-3" /> Ubah</button>
                <button onClick={handleCopy} className={cn("flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold transition-all", copied ? "bg-emerald-500 text-white" : "bg-primary text-primary-foreground hover:bg-primary/90")}>
                  {copied ? <><Check className="w-3.5 h-3.5" />Tersalin!</> : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
                </button>
              </div>
            </div>
            <div className="bg-slate-950">
              <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5 max-h-[500px] overflow-y-auto">{prompt}</pre>
            </div>
            <div className="px-5 py-4 bg-slate-900/60 border-t border-slate-800 flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Zap className="w-4 h-4 text-primary shrink-0" />
                <p className="text-xs text-slate-400 truncate">AI akan bertindak sebagai {role?.label} profesional dan mengerjakan tugas Anda</p>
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

      {aiPhase !== 'idle' && (
        <AIResultPanel
          result={aiResult}
          phase={aiPhase}
          error={aiError}
          agentLabel={agentLabel}
          onReset={resetAI}
          toolTitle={`Studio Profesional${role ? ` — ${role.label}` : ''}`}
        />
      )}
    </div>
  );
}
