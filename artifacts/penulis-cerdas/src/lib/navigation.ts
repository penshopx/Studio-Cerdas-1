import {
  Lightbulb, Settings2, FileText, PenTool, CheckSquare,
  GraduationCap, BookOpen, User, Globe, LayoutList,
  MessageSquare, MessageCircle, Scissors, FlaskConical, ScrollText,
  Target, Sparkles, Map, Edit3, Star, Layers, Briefcase
} from "lucide-react";

export interface FieldDef {
  id: string;
  label: string;
  placeholder: string;
  isTextarea?: boolean;
  type?: 'text' | 'textarea' | 'select' | 'radio';
  options?: { value: string; label: string }[];
  hint?: string;
}

export interface ToolDef {
  id: string;
  title: string;
  description: string;
  type: 'wizard' | 'standard' | 'rubric' | 'custom';
  badge?: string;
}

export interface ModeDef {
  id: string;
  title: string;
  icon: any;
  tools: ToolDef[];
}

// ─── AKADEMIK: SKRIPSI ───────────────────────────────────────────────────────

export const akademikSkripsiModes: ModeDef[] = [
  {
    id: "m0-pakar",
    title: "Chat Pakar",
    icon: MessageCircle,
    tools: [
      { id: "chat-pakar", title: "Chat Pakar — 52 Bidang Akademik", description: "Diskusi langsung dengan 52 pakar bidang ilmu (Hukum, Teknik, Psikologi, Ekonomi, dll) + 6 ahli metodologi + 23 departemen profesional. Chatbot berbasis AI dengan pengetahuan domain spesifik.", type: "custom", badge: "Baru ✨" },
    ]
  },
  {
    id: "m1-ide",
    title: "Ide & Premis",
    icon: Lightbulb,
    tools: [
      { id: "brain-dump", title: "Brain Dump → Outline Penelitian", description: "Tuang catatan mentah, diskusi dosen, atau voice note — AI ubah jadi outline penelitian terstruktur.", type: "standard", badge: "Baru" },
      { id: "wizard-ide", title: "Wizard Ide (5 Langkah)", description: "Temukan topik skripsi dari minat Anda secara bertahap.", type: "wizard", badge: "Mulai di sini" },
      { id: "gap-analysis", title: "Problem & Gap Analysis", description: "Rancang rumusan masalah yang tajam (Das Sollen vs Das Sein).", type: "standard" },
      { id: "rq-builder", title: "Research Question Builder", description: "Susun pertanyaan penelitian yang terstruktur dan terukur.", type: "standard" },
      { id: "evaluasi-klaim", title: "Evaluasi Kekuatan Klaim & Hipotesis", description: "Analisis seberapa kuat klaim/hipotesis Anda secara empiris — apakah didukung, diperdebatkan, atau novelty?", type: "standard", badge: "Baru" }
    ]
  },
  {
    id: "m2-metode",
    title: "Metodologi",
    icon: FlaskConical,
    tools: [
      { id: "rancang-metode", title: "Perancangan Metode", description: "Tentukan pendekatan Kuantitatif / Kualitatif / Mixed.", type: "standard" },
      { id: "operasional-var", title: "Operasionalisasi Variabel", description: "Jabarkan variabel ke dalam dimensi dan indikator terukur.", type: "standard" },
      { id: "kalkulator-sampel", title: "Panduan Sampling", description: "Tentukan teknik dan ukuran sampel yang tepat.", type: "standard" },
      { id: "kuesioner-builder", title: "Generator Kuesioner Penelitian", description: "Buat kuesioner Likert ilmiah yang siap disebar — lengkap indikator per variabel, petunjuk pengisian, dan panduan uji validitas & reliabilitas (Cronbach Alpha).", type: "standard", badge: "Baru" },
      { id: "panduan-wawancara", title: "Panduan Wawancara & FGD", description: "Generator panduan wawancara mendalam / FGD untuk penelitian kualitatif — pertanyaan utama, probing questions, panduan etika, dan checklist persiapan.", type: "standard", badge: "Baru" },
      { id: "penelitian-rnd", title: "Desain Penelitian R&D (ADDIE/4D)", description: "Framework penelitian pengembangan — pilih model ADDIE, 4D, Borg & Gall, Design Thinking. Output: tahapan lengkap + instrumen validasi ahli + draft Bab 3.", type: "standard", badge: "Baru" }
    ]
  },
  {
    id: "m3-outline",
    title: "Outline",
    icon: LayoutList,
    tools: [
      { id: "outline-bab1-5", title: "Outline Skripsi Lengkap", description: "Kerangka daftar isi dari Bab 1 hingga Bab 5.", type: "standard" },
      { id: "outline-bab1", title: "Outline Bab 1 Detail", description: "Rancang per-paragraf latar belakang (P1–P10).", type: "standard" }
    ]
  },
  {
    id: "m4-drafting",
    title: "Drafting",
    icon: PenTool,
    tools: [
      { id: "jelaskan-konsep", title: "Jelaskan Konsep & Teori Ini", description: "Pilih kedalaman: ELI5 → Intisari → Deep Dive → Expert. Output siap dikutip di Bab 2 atau disampaikan saat sidang.", type: "standard", badge: "Baru" },
      { id: "draft-bab1", title: "Bab 1 — Pendahuluan", description: "Draf latar belakang, rumusan masalah, tujuan, manfaat.", type: "standard" },
      { id: "draft-bab2", title: "Bab 2 — Tinjauan Pustaka", description: "Sintesis literatur, kerangka teori, dan hipotesis.", type: "standard" },
      { id: "tabel-sintesis", title: "Tabel Sintesis Literatur", description: "Buat tabel penelitian terdahulu otomatis — kolom metode, sampel, temuan, dan relevansi.", type: "standard", badge: "Baru" },
      { id: "draft-bab3", title: "Bab 3 — Metodologi", description: "Prosedur lengkap penelitian subbab 3.1–3.6.", type: "standard" },
      { id: "analisis-data", title: "Analisis Data Penelitian", description: "Interpretasikan output SPSS/SmartPLS/SEM atau hasil coding kualitatif — AI bantu tulis narasi pembahasan Bab 4.", type: "standard", badge: "Baru" },
      { id: "koding-kualitatif", title: "Koding & Analisis Tematik Kualitatif", description: "Paste transkrip wawancara/FGD — AI lakukan open coding, axial coding, selective coding (Grounded Theory) atau Thematic Analysis (Braun & Clarke). Output: tabel kode, tema, dan narasi Bab 4.", type: "standard", badge: "Baru" },
      { id: "draft-bab4", title: "Bab 4 — Hasil & Pembahasan", description: "Sajikan temuan dan diskusikan berdasarkan teori.", type: "standard" },
      { id: "draft-bab5", title: "Bab 5 — Penutup", description: "Kesimpulan, implikasi, dan saran penelitian.", type: "standard" }
    ]
  },
  {
    id: "m5-editor",
    title: "Editor & Reviewer",
    icon: CheckSquare,
    tools: [
      { id: "julycia-orkestrasi", title: "Julycia AI — Orkestrasi Persona", description: "20 persona akademik spesialis × 13 industri. Reviewer, editor, metodolog, dan lebih.", type: "custom", badge: "Baru" },
      { id: "devil-advocate", title: "Devil's Advocate — Tantang Penelitianku", description: "AI jadi kritikus keras dari 5 sudut pandang (penguji, reviewer jurnal, pembimbing, praktisi, metodolog) — persiapan terbaik sebelum sempro/sidang.", type: "standard", badge: "Baru" },
      { id: "audit-naskah-akademik", title: "Audit Naskah Akademik", description: "Simulasi peer review 10 dimensi: skor, critical blockers, roadmap revisi, dan rekomendasi jurnal.", type: "standard", badge: "Canggih" },
      { id: "revisi-teks", title: "Revisi & Perbaikan Teks", description: "Perbaiki tata bahasa, kohesi, dan alur paragraf.", type: "standard" },
      { id: "elaborasi-teks", title: "Elaborasi & Perkaya Teks", description: "Panjangkan draft yang terlalu singkat — elaborasi analitis, jembatan logika, dan konteks teoritis tanpa mengubah substansi.", type: "standard", badge: "Baru" },
      { id: "ringkas-teks", title: "Ringkas & Padat Teks Akademis", description: "Kompres teks panjang menjadi abstrak, executive summary, ringkasan bab, atau catatan belajar — tanpa kehilangan poin utama.", type: "standard", badge: "Baru" },
      { id: "parafrase", title: "Parafrase Paragraf", description: "Ubah paragraf menjadi versi berbeda — efektif untuk menghindari plagiarisme dan menyegarkan tulisan.", type: "standard", badge: "Baru" },
      { id: "ai-to-human", title: "AI to Human — Humanizer Teks", description: "Ubah teks hasil AI agar terasa lebih alami dan manusiawi — kurangi deteksi AI tanpa mengubah makna.", type: "standard", badge: "Baru" },
      { id: "translate-akademik", title: "Translate Karya Tulis Akademik", description: "Terjemahkan abstrak, bab, atau bagian skripsi ke Inggris (atau sebaliknya) dengan gaya akademis dan terminologi yang tepat.", type: "standard", badge: "Baru" },
      { id: "akademisasi-kehidupan", title: "Akademisasi Kehidupan", description: "Ubah kejadian sehari-hari menjadi abstrak jurnal ilmiah yang berbobot — bisa serius, absurd, atau total chaos.", type: "standard", badge: "Viral 🔥" },
      { id: "english-elevator", title: "Elevator Bahasa Inggris Akademis", description: "Upgrade teks bahasa Inggris ke level native academic — dari terjemahan kaku menjadi prosa ilmiah elegan siap jurnal Scopus/WoS.", type: "standard", badge: "Baru" },
      { id: "feedback-dosen", title: "Simulasi Feedback Dosen Pembimbing", description: "Paste draft — AI berperan sebagai dosen pembimbing dan berikan feedback: poin kuat, kelemahan kritis, prioritas revisi, dan pertanyaan yang akan diajukan.", type: "standard", badge: "Baru" },
      { id: "cek-plagiarisme", title: "Cek Plagiarisme & Strategi Originalitas", description: "Identifikasi pola teks berisiko plagiarisme dan dapatkan versi yang lebih original — siap sebelum dicek Turnitin.", type: "standard", badge: "Baru" },
      { id: "evaluasi-rubrik", title: "Evaluasi Rubrik (1–10)", description: "Nilai kualitas tulisan seperti penguji sidang.", type: "rubric" },
      { id: "checklist-kualitas", title: "Checklist Kualitas", description: "Verifikasi kelengkapan dan standar skripsi.", type: "standard" }
    ]
  },
  {
    id: "m6-final",
    title: "Finalisasi",
    icon: GraduationCap,
    tools: [
      { id: "cek-referensi", title: "Cek & Format Referensi / Daftar Pustaka", description: "Validasi kelengkapan elemen sitasi, deteksi kesalahan format, dan hasilkan versi benar — APA, IEEE, Chicago, Vancouver, Harvard.", type: "standard", badge: "Baru" },
      { id: "ringkasan-flashcard", title: "Ringkasan & Flashcard Akademik", description: "Ubah bab skripsi jadi ringkasan terstruktur + flashcard Q&A + simulasi pertanyaan penguji — persiapan sidang terbaik.", type: "standard", badge: "Baru" },
      { id: "jelaskan-konsep", title: "Jelaskan Konsep & Teori Ini", description: "Review kilat teori sebelum sidang — dari ELI5 sampai level penguji. Siap jawab apapun yang ditanyakan.", type: "standard", badge: "Baru" },
      { id: "proposal-lengkap", title: "Kompilasi Proposal Sempro", description: "Gabungkan Bab 1–3 ke dalam proposal yang siap dipresentasikan.", type: "standard" },
      { id: "generator-slide-presentasi", title: "Generator Slide Presentasi Sempro/Sidang", description: "Generate isi slide presentasi akademik otomatis dari naskah — struktur slide, poin utama per slide, speaker notes, timing, dan tips visual. Siap Sempro & Sidang Skripsi.", type: "standard", badge: "vs Skripsita" },
      { id: "simulasi-sempro", title: "Simulasi Sempro", description: "Prediksi 10 pertanyaan penguji seminar proposal.", type: "standard", badge: "Populer" },
      { id: "simulasi-sidang", title: "Simulasi Sidang Akhir", description: "Persiapan mental & materi untuk sidang komprehensif.", type: "standard" },
      { id: "panduan-docx", title: "Panduan Format DOCX", description: "Prompt untuk format A4, TNR12, margin 4/3/3/3.", type: "standard" }
    ]
  },
  {
    id: "m7-lain",
    title: "Karya Tulis Lain",
    icon: ScrollText,
    tools: [
      { id: "laporan-magang", title: "Laporan Magang / PKL / KKN", description: "Generator laporan magang, PKL, KKN, atau MBKM lengkap — Bab 1–4, deskripsi kegiatan, refleksi diri, dan lampiran. Standar perguruan tinggi Indonesia.", type: "standard", badge: "Baru" },
      { id: "laporan-praktikum", title: "Laporan Praktikum / Lab Report", description: "Generator laporan praktikum lengkap — tujuan, dasar teori, alat-bahan, prosedur, hasil pengamatan, pembahasan, kesimpulan. Untuk mahasiswa sains, teknik, farmasi, dan kesehatan.", type: "standard", badge: "Baru" },
      { id: "essay-akademis", title: "Essay Akademis & Personal Statement", description: "Buat essay argumentatif, reflektif, kritis, atau personal statement beasiswa (LPDP, BCA, Unggulan) — dari outline hingga tulisan lengkap yang menjual.", type: "standard", badge: "Baru" },
      { id: "review-jurnal", title: "Review / Ulasan Artikel Jurnal", description: "Analisis dan buat ulasan komprehensif dari satu artikel jurnal — ringkasan, identifikasi tujuan/metode/temuan, analisis kritis, evaluasi kualitas, dan implikasi. Tugas ulasan jurnal jadi mudah.", type: "standard", badge: "Baru" },
      { id: "konsultan-statistik", title: "Konsultan Statistik & SPSS", description: "Panduan lengkap statistik untuk mahasiswa: pilih uji yang tepat, interpretasi output SPSS/tabel, tulis bab hasil & pembahasan, uji asumsi, dan pahami p-value. Cocok untuk pemula yang bingung dengan statistik.", type: "standard", badge: "Baru" },
      { id: "makalah-tugas", title: "Makalah / Paper Tugas Kuliah", description: "Buat makalah akademis dari outline hingga daftar pustaka — deskriptif, analitis, argumentatif, komparatif, atau literature review. Format standar dosen.", type: "standard", badge: "Baru" },
      { id: "konverter-skripsi-artikel", title: "Konverter Skripsi → Artikel Jurnal", description: "Transform bab-bab skripsi menjadi artikel jurnal siap submit — IMRAD, abstrak bilingual, keywords, dan cover letter. Target: SINTA 1–2 atau Scopus. Ubah skripsimu jadi publikasi dalam 1 jam!", type: "standard", badge: "Eksklusif" }
    ]
  }
];

// ─── AKADEMIK: JURNAL ─────────────────────────────────────────────────────────

export const akademikJurnalModes: ModeDef[] = [
  {
    id: "j0-pakar",
    title: "Chat Pakar",
    icon: MessageCircle,
    tools: [
      { id: "chat-pakar", title: "Chat Pakar — 52 Bidang Akademik", description: "Diskusi langsung dengan 52 pakar bidang ilmu + 6 ahli metodologi. Konsultasikan topik, metodologi, atau substansi penelitian Anda.", type: "custom", badge: "Baru ✨" },
    ]
  },
  {
    id: "j1-ide",
    title: "Ide & Kebaruan",
    icon: Lightbulb,
    tools: [
      { id: "brain-dump", title: "Brain Dump → Outline Penelitian", description: "Tuang catatan mentah, diskusi, atau voice note — AI ubah jadi outline penelitian terstruktur.", type: "standard", badge: "Baru" },
      { id: "jelaskan-konsep", title: "Jelaskan Konsep & Teori Ini", description: "Pilih kedalaman: ELI5 → Deep Dive → Expert. Definisi + dimensi + cara kutip siap masuk Literature Review.", type: "standard", badge: "Baru" },
      { id: "jurnal-topik", title: "Pencarian Topik Jurnal", description: "Temukan topik dengan novelty dan contribution yang kuat.", type: "standard", badge: "Mulai di sini" },
      { id: "jurnal-gap", title: "Literature Gap Analysis", description: "Identifikasi celah dari literatur terdahulu.", type: "standard" },
      { id: "pico-framework", title: "PICO Framework Builder", description: "Susun kerangka PICO (Population, Intervention/Exposure, Comparison, Outcome) secara terstruktur — fondasi wajib sebelum memulai SLR atau penelitian klinis/sosial.", type: "standard", badge: "SLR Wajib" },
      { id: "prisma-protocol", title: "PRISMA Protocol Generator", description: "Generate protokol pencarian SLR lengkap berbasis PRISMA 2020 — search string per database, kriteria inklusi/eksklusi, dan narasi flow diagram.", type: "standard", badge: "SLR Wajib" },
      { id: "skrining-abstrakt", title: "Inklusi/Eksklusi & Screening Abstrak", description: "Paste judul + abstrak artikel — AI nilai INCLUDE / EXCLUDE / UNCERTAIN lengkap dengan alasan dan matriks keputusan siap laporan PRISMA.", type: "standard", badge: "SLR Baru" },
      { id: "evaluasi-klaim", title: "Evaluasi Kekuatan Klaim", description: "Analisis seberapa kuat klaim/hipotesis Anda secara empiris — apakah didukung, diperdebatkan, atau novelty?", type: "standard", badge: "Baru" },
      { id: "tabel-sintesis", title: "Tabel Sintesis Literatur", description: "Buat tabel perbandingan studi terdahulu otomatis — kolom metode, sampel, temuan, relevansi.", type: "standard", badge: "Baru" },
      { id: "journal-finder", title: "Journal Finder — Rekomendasi Jurnal Target", description: "Masukkan abstrak → AI rekomendasikan jurnal Scopus/WoS/Sinta paling cocok, lengkap dengan Impact Factor, Acceptance Rate, dan strategi submit.", type: "standard", badge: "Baru" }
    ]
  },
  {
    id: "j2-imrad",
    title: "Struktur IMRaD",
    icon: Layers,
    tools: [
      { id: "imrad-intro", title: "Introduction", description: "Background, research gap, dan objective penelitian.", type: "standard" },
      { id: "imrad-methods", title: "Methods", description: "Research design, sampling, dan analisis data.", type: "standard" },
      { id: "kuesioner-builder", title: "Generator Kuesioner Penelitian", description: "Buat kuesioner Likert siap disebar — indikator per variabel + uji validitas & reliabilitas. Wajib untuk jurnal kuantitatif.", type: "standard", badge: "Baru" },
      { id: "panduan-wawancara", title: "Panduan Wawancara & FGD", description: "Generator panduan wawancara mendalam atau FGD untuk jurnal kualitatif — probing questions, etika, checklist.", type: "standard", badge: "Baru" },
      { id: "analisis-data", title: "Analisis Data Penelitian", description: "Interpretasikan output SPSS/SmartPLS/SEM atau hasil coding kualitatif — AI bantu tulis narasi Results & Discussion.", type: "standard", badge: "Baru" },
      { id: "koding-kualitatif", title: "Koding & Analisis Tematik Kualitatif", description: "Paste transkrip → AI lakukan Thematic Analysis / Grounded Theory Coding. Tabel kode, tema, dan kutipan verbatim siap masuk Results.", type: "standard", badge: "Baru" },
      { id: "imrad-results", title: "Results", description: "Penyajian temuan secara objektif dan terstruktur.", type: "standard" },
      { id: "imrad-discussion", title: "Discussion", description: "Interpretasi, komparasi, dan implikasi temuan.", type: "standard" },
      { id: "imrad-conclusion", title: "Conclusion & Abstract", description: "Simpulan kuat dan abstrak bilingual.", type: "standard" }
    ]
  },
  {
    id: "j3-revisi",
    title: "Review & Revisi",
    icon: Edit3,
    tools: [
      { id: "julycia-orkestrasi", title: "Julycia AI — Orkestrasi Persona", description: "Reviewer nasional, internasional, metodolog, dan editor jurnal dalam satu sistem.", type: "custom", badge: "Baru" },
      { id: "devil-advocate", title: "Devil's Advocate — Tantang Penelitianku", description: "AI jadi kritikus keras dari 5 sudut pandang berbeda — persiapan terbaik sebelum submit ke jurnal.", type: "standard", badge: "Baru" },
      { id: "audit-naskah-akademik", title: "Audit Naskah Akademik", description: "Simulasi peer review 10 dimensi: skor, critical blockers, roadmap revisi, dan rekomendasi jurnal.", type: "standard", badge: "Canggih" },
      { id: "feedback-dosen", title: "Simulasi Feedback Dosen Pembimbing", description: "AI berperan sebagai dosen pembimbing/editor — feedback terstruktur: poin kuat, kelemahan, prioritas revisi, dan pertanyaan bimbingan.", type: "standard", badge: "Baru" },
      { id: "cek-plagiarisme", title: "Cek Plagiarisme & Strategi Originalitas", description: "Identifikasi pola teks berisiko plagiarisme dan dapatkan versi yang lebih original — siap sebelum cek Turnitin/Urkund.", type: "standard", badge: "Baru" },
      { id: "response-reviewer", title: "Response to Reviewer", description: "Balas komentar reviewer secara profesional.", type: "standard", badge: "Penting" },
      { id: "elaborasi-teks", title: "Elaborasi & Perkaya Teks", description: "Panjangkan bagian jurnal yang terlalu singkat — elaborasi analitis, jembatan logika, dan konteks teoritis tanpa mengubah substansi.", type: "standard", badge: "Baru" },
      { id: "ringkas-teks", title: "Ringkas & Padat Teks Akademis", description: "Kompres teks panjang menjadi abstrak, executive summary, atau catatan belajar — tanpa kehilangan poin utama dan argumen kunci.", type: "standard", badge: "Baru" },
      { id: "parafrase", title: "Parafrase Paragraf", description: "Ubah paragraf menjadi versi berbeda — hindari plagiarisme dan segar kembali tulisan.", type: "standard", badge: "Baru" },
      { id: "ai-to-human", title: "AI to Human — Humanizer Teks", description: "Ubah teks hasil AI agar terasa lebih alami dan manusiawi.", type: "standard", badge: "Baru" },
      { id: "translate-akademik", title: "Translate Karya Tulis Akademik", description: "Terjemahkan abstrak atau bagian jurnal ke Inggris (atau sebaliknya) dengan gaya akademis dan terminologi yang presisi.", type: "standard", badge: "Baru" },
      { id: "english-elevator", title: "Elevator Bahasa Inggris Akademis", description: "Upgrade teks bahasa Inggris ke level native academic — dari terjemahan kaku menjadi prosa ilmiah yang elegan dan siap diterima editor Scopus/WoS.", type: "standard", badge: "Baru" },
      { id: "akademisasi-kehidupan", title: "Akademisasi Kehidupan", description: "Break sejenak dari stres revisi — ubah curahan hati jadi abstrak jurnal. Cocok untuk konten media sosial.", type: "standard", badge: "Viral 🔥" },
      { id: "jurnal-abstrak", title: "Perbaikan Abstrak", description: "Poles abstrak agar sesuai standar jurnal internasional.", type: "standard" }
    ]
  },
  {
    id: "j4-submit",
    title: "Submission",
    icon: Star,
    tools: [
      { id: "journal-finder", title: "Journal Finder — Rekomendasi Jurnal Target", description: "Input abstrak → AI rekomendasikan jurnal Scopus/WoS/Sinta paling cocok + Impact Factor + Acceptance Rate + strategi submit.", type: "standard", badge: "Baru" },
      { id: "cek-referensi", title: "Cek & Format Referensi / Daftar Pustaka", description: "Validasi kelengkapan elemen sitasi, deteksi kesalahan format, dan hasilkan versi benar — APA, IEEE, Chicago, Vancouver, Harvard.", type: "standard", badge: "Baru" },
      { id: "ringkasan-flashcard", title: "Ringkasan & Flashcard Akademik", description: "Ubah draft jurnal jadi ringkasan terstruktur + flashcard Q&A — review kilat sebelum submit atau presentasi.", type: "standard", badge: "Baru" },
      { id: "jurnal-cover-letter", title: "Cover Letter Editor", description: "Surat pengantar ke editor jurnal.", type: "standard" },
      { id: "slr-ke-artikel", title: "Konverter Tabel SLR → Artikel Jurnal SLR", description: "Upload data tabel sintesis SLR → AI generate artikel SLR lengkap (IMRAD) siap submit — latar belakang, metode PRISMA, hasil sintesis, diskusi, dan abstrak bilingual.", type: "standard", badge: "SLR Eksklusif" },
      { id: "konverter-skripsi-artikel", title: "Konverter Skripsi/Tesis → Artikel Jurnal", description: "Transform skripsi atau tesis menjadi artikel jurnal siap submit — IMRAD, abstrak bilingual, keywords, dan cover letter. Ubah naskah akademikmu jadi publikasi!", type: "standard", badge: "Eksklusif" },
      { id: "jurnal-checklist", title: "Submission Checklist", description: "Checklist sebelum submit ke jurnal.", type: "standard" }
    ]
  }
];

// ─── AKADEMIK: PROPOSAL ───────────────────────────────────────────────────────

export const akademikProposalModes: ModeDef[] = [
  {
    id: "p0-pakar",
    title: "Chat Pakar",
    icon: MessageCircle,
    tools: [
      { id: "chat-pakar", title: "Chat Pakar — 52 Bidang Akademik", description: "Diskusi langsung dengan 52 pakar bidang ilmu + 6 ahli metodologi. Konsultasikan latar belakang, kerangka teori, dan metodologi proposal Anda.", type: "custom", badge: "Baru ✨" },
    ]
  },
  {
    id: "p1-ide",
    title: "Urgensi & Latar",
    icon: Target,
    tools: [
      { id: "brain-dump", title: "Brain Dump → Outline Penelitian", description: "Tuang catatan mentah, diskusi, atau voice note — AI ubah jadi outline penelitian terstruktur.", type: "standard", badge: "Baru" },
      { id: "jelaskan-konsep", title: "Jelaskan Konsep & Teori Ini", description: "Pilih kedalaman: ELI5 → Deep Dive → Expert. Definisi + dimensi + cara kutip siap masuk Tinjauan Pustaka proposal.", type: "standard", badge: "Baru" },
      { id: "proposal-latar", title: "Latar Belakang Urgensi", description: "Bangun argumen mengapa penelitian ini penting dan mendesak.", type: "standard", badge: "Mulai di sini" },
      { id: "proposal-gap", title: "Research Gap & Novelty", description: "Tunjukkan kebaruan dan gap yang diisi oleh penelitian ini.", type: "standard" },
      { id: "evaluasi-klaim", title: "Evaluasi Kekuatan Klaim", description: "Analisis seberapa kuat klaim/hipotesis Anda secara empiris — apakah didukung, diperdebatkan, atau novelty?", type: "standard", badge: "Baru" },
      { id: "tabel-sintesis", title: "Tabel Sintesis Literatur", description: "Buat tabel perbandingan studi terdahulu otomatis — kolom metode, sampel, temuan, relevansi.", type: "standard", badge: "Baru" }
    ]
  },
  {
    id: "p2-metode",
    title: "Metodologi",
    icon: FlaskConical,
    tools: [
      { id: "rancang-metode", title: "Desain Penelitian", description: "Rancang metodologi lengkap yang feasible.", type: "standard" },
      { id: "operasional-var", title: "Operasionalisasi Variabel", description: "Jabarkan variabel ke indikator terukur.", type: "standard" },
      { id: "analisis-data", title: "Analisis Data Penelitian", description: "Rencanakan strategi analisis data yang tepat — kuantitatif (SPSS/SEM) atau kualitatif (tematik/coding).", type: "standard", badge: "Baru" },
      { id: "kuesioner-builder", title: "Generator Kuesioner Penelitian", description: "Buat kuesioner Likert siap disebar langsung dari proposal — indikator per variabel + panduan uji validitas.", type: "standard", badge: "Baru" },
      { id: "panduan-wawancara", title: "Panduan Wawancara & FGD", description: "Generator panduan wawancara mendalam atau FGD — lengkap probing questions, etika, dan checklist persiapan.", type: "standard", badge: "Baru" },
      { id: "penelitian-rnd", title: "Desain Penelitian R&D (ADDIE/4D)", description: "Framework penelitian pengembangan untuk proposal — pilih model ADDIE, 4D, Borg & Gall. Output: tahapan lengkap + instrumen validasi + draft Bab 3.", type: "standard", badge: "Baru" }
    ]
  },
  {
    id: "p3-rencana",
    title: "Rencana & Luaran",
    icon: Map,
    tools: [
      { id: "proposal-timeline", title: "Timeline Penelitian", description: "Jadwal rinci dari awal hingga laporan akhir.", type: "standard" },
      { id: "proposal-luaran", title: "Target Luaran", description: "Definisikan output: artikel, HKI, prototipe, dll.", type: "standard" },
      { id: "proposal-anggaran", title: "Justifikasi Anggaran", description: "Rincian biaya dan alasan kebutuhan anggaran.", type: "standard" }
    ]
  },
  {
    id: "p4-final",
    title: "Finalisasi",
    icon: ScrollText,
    tools: [
      { id: "devil-advocate", title: "Devil's Advocate — Tantang Penelitianku", description: "AI jadi kritikus keras dari 5 sudut pandang berbeda — persiapan terbaik sebelum sempro.", type: "standard", badge: "Baru" },
      { id: "audit-naskah-akademik", title: "Audit Naskah Akademik", description: "Simulasi peer review 10 dimensi: skor, critical blockers, roadmap revisi, dan rekomendasi jurnal.", type: "standard", badge: "Canggih" },
      { id: "feedback-dosen", title: "Simulasi Feedback Dosen Pembimbing", description: "AI berperan sebagai dosen pembimbing — feedback terstruktur: poin kuat, kelemahan, prioritas revisi, dan pertanyaan yang akan diajukan saat bimbingan.", type: "standard", badge: "Baru" },
      { id: "cek-plagiarisme", title: "Cek Plagiarisme & Strategi Originalitas", description: "Identifikasi pola teks berisiko plagiarisme dan dapatkan versi yang lebih original sebelum dicek Turnitin.", type: "standard", badge: "Baru" },
      { id: "parafrase", title: "Parafrase Paragraf", description: "Ubah paragraf menjadi versi berbeda — hindari plagiarisme dan segar kembali tulisan.", type: "standard", badge: "Baru" },
      { id: "ai-to-human", title: "AI to Human — Humanizer Teks", description: "Ubah teks hasil AI agar terasa lebih alami dan manusiawi.", type: "standard", badge: "Baru" },
      { id: "translate-akademik", title: "Translate Karya Tulis Akademik", description: "Terjemahkan proposal ke Inggris (atau sebaliknya) untuk keperluan jurnal atau presentasi internasional.", type: "standard", badge: "Baru" },
      { id: "cek-referensi", title: "Cek & Format Referensi / Daftar Pustaka", description: "Validasi kelengkapan elemen sitasi, deteksi kesalahan format, dan hasilkan versi benar — APA, IEEE, Chicago, Vancouver, Harvard.", type: "standard", badge: "Baru" },
      { id: "ringkasan-flashcard", title: "Ringkasan & Flashcard Akademik", description: "Ubah proposal jadi ringkasan terstruktur + flashcard Q&A + simulasi pertanyaan penguji sempro.", type: "standard", badge: "Baru" },
      { id: "akademisasi-kehidupan", title: "Akademisasi Kehidupan", description: "Hiburan di tengah stres proposal — ubah curahan hati jadi abstrak jurnal yang berbobot.", type: "standard", badge: "Viral 🔥" },
      { id: "generator-slide-presentasi", title: "Generator Slide Presentasi Sempro", description: "Generate isi slide presentasi proposal otomatis — judul slide, poin per slide, speaker notes, timing, dan tips visual. Siap tampil di depan dewan penguji!", type: "standard", badge: "vs Skripsita" },
      { id: "proposal-lengkap", title: "Kompilasi Proposal Lengkap", description: "Ringkasan eksekutif proposal siap submit.", type: "standard" },
      { id: "evaluasi-rubrik", title: "Review Proposal", description: "Evaluasi kekuatan dan kelemahan proposal.", type: "rubric" }
    ]
  }
];

// ─── FIKSI ────────────────────────────────────────────────────────────────────

export const fiksiModes: ModeDef[] = [
  {
    id: "f1-premis",
    title: "Premis & Konsep",
    icon: Sparkles,
    tools: [
      { id: "generator-premis", title: "Generator Premis", description: "Cari ide cerita yang unik dengan konflik sentral yang kuat.", type: "standard", badge: "Mulai di sini" },
      { id: "logline-builder", title: "Logline Builder", description: "Rangkum seluruh cerita dalam 1–2 kalimat menarik.", type: "standard" },
      { id: "genre-tone", title: "Tone & Genre Mixer", description: "Tentukan suasana, genre, dan target pembaca.", type: "standard" }
    ]
  },
  {
    id: "f2-karakter",
    title: "Karakter",
    icon: User,
    tools: [
      { id: "arketip-karakter", title: "Perpustakaan Arketip (100+)", description: "Pilih dari 100+ arketip karakter dan generate prompt profil instan.", type: "standard", badge: "Baru" },
      { id: "profil-tokoh", title: "Profil Tokoh Utama", description: "Gali motivasi, kelemahan, ketakutan, dan arc protagonis.", type: "standard" },
      { id: "antagonis", title: "Antagonis & Konflik", description: "Rancang oposisi yang kuat dan believable.", type: "standard" },
      { id: "karakter-pendukung", title: "Karakter Pendukung", description: "Tentukan peran dan dinamika karakter sekunder.", type: "standard" }
    ]
  },
  {
    id: "f3-dunia",
    title: "Dunia & Setting",
    icon: Globe,
    tools: [
      { id: "world-building", title: "World Building", description: "Aturan sihir/teknologi, politik, geografi, dan budaya.", type: "standard" },
      { id: "setting-detail", title: "Detail Setting Adegan", description: "Rancang latar tempat/waktu yang imersif.", type: "standard" }
    ]
  },
  {
    id: "f4-outline",
    title: "Outline Cerita",
    icon: LayoutList,
    tools: [
      { id: "struktur-3babak", title: "Struktur 3 Babak", description: "Kerangka cerita: Setup, Confrontation, Resolution.", type: "standard" },
      { id: "scene-list", title: "Scene List", description: "Daftar adegan utama dengan tujuan plot masing-masing.", type: "standard" }
    ]
  },
  {
    id: "f5-drafting",
    title: "Drafting",
    icon: PenTool,
    tools: [
      { id: "opening-scene", title: "Opening Scene", description: "Tulis adegan pembuka yang langsung menarik perhatian.", type: "standard", badge: "Penting" },
      { id: "dialogue-workshop", title: "Dialogue Workshop", description: "Buat dialog natural, penuh subtext, dan karakter-spesifik.", type: "standard" },
      { id: "deskripsi-adegan", title: "Deskripsi Adegan", description: "Tulis narasi dengan sensory detail yang kaya.", type: "standard" }
    ]
  },
  {
    id: "f6-revisi",
    title: "Revisi",
    icon: CheckSquare,
    tools: [
      { id: "consistency-check", title: "Consistency Check", description: "Cek konsistensi plot, karakter, dan dunia cerita.", type: "standard" },
      { id: "pacing-check", title: "Pacing & Tempo", description: "Evaluasi ritme cerita—terlalu lambat atau terlalu cepat.", type: "standard" }
    ]
  },
  {
    id: "f7-audit",
    title: "Audit Production House",
    icon: Star,
    tools: [
      { id: "audit-naskah-fiksi", title: "Audit Naskah Fiksi", description: "Audit 10 dimensi standar Production House: skor, critical blockers, verdict GREENLIGHT / PASS, dan revision roadmap.", type: "standard", badge: "Canggih" }
    ]
  }
];

// ─── PROFESIONAL ─────────────────────────────────────────────────────────────

export const profesionalModes: ModeDef[] = [
  {
    id: "prof-pakar",
    title: "Chat Pakar",
    icon: MessageCircle,
    tools: [
      { id: "chat-pakar", title: "Chat Pakar — 23 Departemen Profesional", description: "Chat langsung dengan agen spesialis: Legal, Marketing, Finance, HR, IT, Strategy, Pemerintahan, Pariwisata, Startup, Supply Chain, dan 13 departemen lainnya.", type: "custom", badge: "Baru ✨" },
    ]
  },
  {
    id: "p-asisten",
    title: "Asisten Profesional",
    icon: Briefcase,
    tools: [
      {
        id: "asisten-profesional",
        title: "Asisten Profesional",
        description: "Pilih dari 23 departemen & 120+ peran → generate prompt expert untuk ChatGPT/Gemini/Claude.",
        type: "standard",
        badge: "23 Departemen"
      }
    ]
  },
  {
    id: "p-dosen",
    title: "Dosen & Pengampu",
    icon: GraduationCap,
    tools: [
      {
        id: "feedback-dosen",
        title: "Simulasi Feedback Dosen Pembimbing",
        description: "AI berperan sebagai dosen pembimbing — review draft mahasiswa & hasilkan feedback terstruktur: poin kuat, kelemahan kritis, prioritas revisi, dan prediksi pertanyaan bimbingan.",
        type: "standard",
        badge: "Untuk Dosen"
      },
      {
        id: "cek-plagiarisme",
        title: "Cek Plagiarisme & Strategi Originalitas",
        description: "Analisis teks mahasiswa untuk pola berisiko plagiarisme — kalimat generik, terjemahan literal, parafrase buruk — dan hasilkan strategi orisinalitas konkret.",
        type: "standard",
        badge: "Untuk Dosen"
      },
      {
        id: "rps-silabus",
        title: "Generator RPS & Silabus Berbasis OBE",
        description: "Buat Rencana Pembelajaran Semester (RPS/RPKPS) lengkap berbasis OBE — CPL, CPMK, materi per pertemuan, metode, penilaian, dan referensi — siap upload ke sistem akademik.",
        type: "standard",
        badge: "Untuk Dosen"
      },
      {
        id: "rpp-modul",
        title: "RPP & Modul Ajar per Pertemuan",
        description: "Buat Rencana Pelaksanaan Pembelajaran (RPP) atau Modul Ajar detail untuk satu pertemuan — tujuan, materi, metode, aktivitas (pendahuluan/inti/penutup), penilaian, dan media. Sesuai Kurikulum Merdeka & OBE.",
        type: "standard",
        badge: "Baru"
      },
      {
        id: "generator-soal",
        title: "Generator Soal Ujian & Kunci Jawaban",
        description: "Buat soal ujian (PG, essay, studi kasus, atau campuran) + kunci jawaban + rubrik penilaian dari CPMK dan materi yang ditetapkan — distribusi Bloom's Taxonomy otomatis.",
        type: "standard",
        badge: "Baru"
      },
      {
        id: "ringkas-teks",
        title: "Ringkas & Padat Teks Akademis",
        description: "Kompres teks panjang menjadi abstrak, executive summary, ringkasan bab, atau catatan belajar — tanpa kehilangan poin utama dan argumen kuncinya.",
        type: "standard",
        badge: "Baru"
      },
      {
        id: "buku-ajar",
        title: "Generator Buku Ajar & Modul Perkuliahan",
        description: "Buat draft buku ajar, modul, atau handout perkuliahan — CPMK + isi materi + latihan soal Bloom's + studi kasus + glosarium. Standar Dikti & BAN-PT. Mendukung Angka Kredit dosen.",
        type: "standard",
        badge: "Untuk Dosen"
      },
      {
        id: "makalah-tugas",
        title: "Generator Makalah / Paper Akademik",
        description: "Buat template makalah tugas kuliah (untuk disiapkan ke mahasiswa) — atau buat makalah prosiding/seminar. Deskriptif, analitis, argumentatif, komparatif, atau literature review.",
        type: "standard",
        badge: "Untuk Dosen"
      },
      {
        id: "journal-finder",
        title: "Journal Finder — Rekomendasi Jurnal Target",
        description: "Masukkan abstrak riset → AI rekomendasikan jurnal Scopus/WoS/Sinta paling cocok, lengkap dengan Impact Factor, Acceptance Rate, APC, dan strategi submit terbaik.",
        type: "standard",
        badge: "Baru"
      },
      {
        id: "english-elevator",
        title: "Elevator Bahasa Inggris Akademis",
        description: "Upgrade teks bahasa Inggris dari terjemahan kaku menjadi prosa ilmiah level native — siap diterima editor jurnal Scopus Q1/Q2 dan WoS.",
        type: "standard",
        badge: "Baru"
      },
      {
        id: "cek-referensi",
        title: "Cek & Format Referensi / Daftar Pustaka",
        description: "Validasi kelengkapan sitasi, deteksi kesalahan format, dan hasilkan daftar pustaka yang benar — mendukung APA, IEEE, Chicago, Vancouver, Harvard, dan MLA.",
        type: "standard",
        badge: "Baru"
      }
    ]
  },
  {
    id: "p-kreator",
    title: "Kreator & Trainer",
    icon: Sparkles,
    tools: [
      {
        id: "ebook-populer",
        title: "Ebook Populer & Panduan Siap Jual",
        description: "Buat ebook how-to, panduan, atau self-help yang siap dijual di Tokopedia, Gumroad, atau Whop — outline + isi lengkap + intro yang menjual + CTA per bab.",
        type: "standard",
        badge: "Populer"
      },
      {
        id: "silabus-kelas-online",
        title: "Silabus Kelas / Bootcamp / Workshop",
        description: "Rancang kurikulum kelas online, bootcamp, atau workshop dari nol — breakdown modul, tujuan per sesi, aktivitas, tugas, dan timeline. Siap upload ke platform LMS.",
        type: "standard",
        badge: "Kreator"
      },
      {
        id: "materi-webinar",
        title: "Materi Webinar & Script Presenter",
        description: "Susun slide deck outline + script presenter lengkap per slide — hook pembuka, isi, transisi, storytelling, dan CTA penutup. Siap untuk webinar berbayar maupun gratis.",
        type: "standard",
        badge: "Kreator"
      },
      {
        id: "workbook-latihan",
        title: "Workbook & Lembar Kerja Peserta",
        description: "Buat workbook interaktif untuk peserta kelas/workshop — reflection questions, action plan, latihan implementasi, dan template siap isi. Meningkatkan engagement dan completion rate.",
        type: "standard",
        badge: "Kreator"
      },
      {
        id: "sales-page-kelas",
        title: "Sales Page & Copywriting Kelas Online",
        description: "Tulis halaman penjualan kelas online yang mengkonversi — headline kuat, pain point, manfaat, social proof placeholder, FAQ, dan CTA. Struktur copywriting AIDA + PAS.",
        type: "standard",
        badge: "Jualan"
      }
    ]
  }
];

// ─── AKADEMIK: TESIS & DISERTASI ─────────────────────────────────────────────

export const akademikTesisModes: ModeDef[] = [
  {
    id: "t0-pakar",
    title: "Chat Pakar",
    icon: MessageCircle,
    tools: [
      { id: "chat-pakar", title: "Chat Pakar — 52 Bidang Akademik", description: "Diskusi mendalam dengan 52 pakar bidang ilmu + 6 ahli metodologi. Konsultasikan state of the art, kerangka teori, atau desain riset tesis/disertasi Anda.", type: "custom", badge: "Baru ✨" },
    ]
  },
  {
    id: "t1-ide",
    title: "Ide & Posisioning",
    icon: Lightbulb,
    tools: [
      { id: "brain-dump", title: "Brain Dump → Outline Penelitian", description: "Tuang pemikiran awal, celah literatur, atau arahan promotor — AI ubah jadi outline penelitian terstruktur.", type: "standard", badge: "Mulai di sini" },
      { id: "novelty-contribution", title: "Evaluasi Novelty & Kontribusi Orisinal", description: "Ukur seberapa orisinal penelitian Anda — skor kebaruan teoritis, metodologis, dan empiris. Lengkap dengan argumen kontribusi siap sidang dan submit jurnal.", type: "standard", badge: "Wajib Tesis" },
      { id: "pico-framework", title: "PICO Framework Builder", description: "Susun kerangka PICO (Population, Intervention/Exposure, Comparison, Outcome) secara terstruktur — fondasi wajib sebelum memulai SLR atau penelitian klinis/sosial.", type: "standard", badge: "SLR Wajib" },
      { id: "prisma-protocol", title: "PRISMA Protocol Generator", description: "Generate protokol pencarian SLR lengkap berbasis PRISMA 2020 — search string, database target, kriteria inklusi/eksklusi, dan narasi flow diagram.", type: "standard", badge: "SLR Wajib" },
      { id: "systematic-literature-review", title: "Systematic Literature Review (SLR)", description: "Panduan SLR berbasis PRISMA — protokol pencarian, kriteria inklusi/eksklusi, screening, ekstraksi data, dan sintesis temuan. Siap untuk Bab 2 tesis/disertasi.", type: "standard", badge: "Wajib Tesis" },
      { id: "skrining-abstrakt", title: "Inklusi/Eksklusi & Screening Abstrak", description: "Paste judul + abstrak artikel — AI nilai INCLUDE / EXCLUDE / UNCERTAIN lengkap dengan alasan dan matriks keputusan siap masuk laporan PRISMA.", type: "standard", badge: "SLR Baru" },
      { id: "evaluasi-klaim", title: "Evaluasi Kekuatan Klaim & Hipotesis", description: "Analisis seberapa kuat klaim/hipotesis secara empiris — KUAT/MODERAT/LEMAH/NOVELTY. Critical untuk tesis S2/S3.", type: "standard", badge: "Baru" },
      { id: "tabel-sintesis", title: "Tabel Sintesis Literatur", description: "Buat tabel penelitian terdahulu otomatis — kolom metode, sampel, temuan, relevansi, dan gap penelitian.", type: "standard", badge: "Baru" },
      { id: "jurnal-gap", title: "Literature Gap Analysis", description: "Identifikasi celah dari literatur terdahulu — theoretical gap, methodological gap, empirical gap, contextual gap.", type: "standard" }
    ]
  },
  {
    id: "t2-metode",
    title: "Metodologi",
    icon: FlaskConical,
    tools: [
      { id: "rancang-metode", title: "Perancangan Metode Penelitian", description: "Rancang pendekatan Kuantitatif / Kualitatif / Mixed Methods sesuai tujuan tesis.", type: "standard" },
      { id: "operasional-var", title: "Operasionalisasi Variabel & Konstruk", description: "Jabarkan variabel/konstruk ke dalam dimensi dan indikator terukur — standar CFA/SEM.", type: "standard" },
      { id: "kalkulator-sampel", title: "Panduan Sampling & Kecukupan Data", description: "Tentukan teknik sampling, ukuran sampel minimum, dan power analysis untuk tesis.", type: "standard" },
      { id: "kuesioner-builder", title: "Generator Kuesioner Penelitian", description: "Buat kuesioner Likert ilmiah — blue-print, indikator per variabel, reverse scoring, pilot test protocol, CITC, dan uji CFA/AVE/CR.", type: "standard", badge: "Diperdalam" },
      { id: "panduan-wawancara", title: "Panduan Wawancara Mendalam & FGD", description: "Panduan wawancara fenomenologi/studi kasus — probing taxonomy, informed consent, member checking, saturasi data.", type: "standard", badge: "Diperdalam" },
      { id: "koding-kualitatif", title: "Koding & Analisis Kualitatif Mendalam", description: "Thematic Analysis / Grounded Theory — koding, trustworthiness Lincoln & Guba, thick description, negative case analysis.", type: "standard", badge: "Diperdalam" },
      { id: "penelitian-rnd", title: "Desain R&D — ADDIE/4D/Borg & Gall", description: "Framework R&D lengkap dengan Aiken's V untuk validasi ahli, formative/summative evaluation, dan revisi iterasi.", type: "standard", badge: "Diperdalam" }
    ]
  },
  {
    id: "t3-drafting",
    title: "Drafting Tesis",
    icon: PenTool,
    tools: [
      { id: "jelaskan-konsep", title: "Jelaskan Konsep & Teori Ini", description: "Depth control: ELI5 → Intisari → Deep Dive → Expert. Output siap dikutip di Bab 2 tesis.", type: "standard", badge: "Baru" },
      { id: "draft-bab1", title: "Bab 1 — Pendahuluan Tesis", description: "Draf latar belakang, urgensi, rumusan masalah, tujuan, manfaat, dan novelty penelitian.", type: "standard" },
      { id: "draft-bab2", title: "Bab 2 — Tinjauan Pustaka & Kerangka Teori", description: "Sintesis literatur mendalam, kerangka teoritik, model konseptual, dan hipotesis.", type: "standard" },
      { id: "tabel-sintesis", title: "Tabel Sintesis Literatur", description: "Buat tabel penelitian terdahulu lengkap untuk Bab 2 — metode, sampel, temuan, relevansi.", type: "standard", badge: "Baru" },
      { id: "draft-bab3", title: "Bab 3 — Metodologi Penelitian", description: "Prosedur lengkap — paradigma, rancangan, populasi/sampel, instrumen, teknik analisis.", type: "standard" },
      { id: "analisis-data", title: "Analisis Data & Narasi Temuan", description: "Interpretasikan output SPSS/SmartPLS/SEM atau hasil coding kualitatif — narasi Bab 4 tesis.", type: "standard", badge: "Baru" },
      { id: "draft-bab4", title: "Bab 4 — Hasil & Pembahasan", description: "Sajikan temuan dan diskusikan berdasarkan kerangka teori dan literatur.", type: "standard" },
      { id: "draft-bab5", title: "Bab 5/6 — Penutup", description: "Kesimpulan, implikasi teoritis, implikasi praktis, keterbatasan, dan agenda riset.", type: "standard" }
    ]
  },
  {
    id: "t4-editor",
    title: "Review & Kualitas",
    icon: CheckSquare,
    tools: [
      { id: "julycia-orkestrasi", title: "Julycia AI — Orkestrasi Persona", description: "Promotor, ko-promotor, penguji luar, reviewer jurnal Scopus — 20 persona akademik × 13 bidang.", type: "custom", badge: "Canggih" },
      { id: "devil-advocate", title: "Devil's Advocate — Tantang Penelitianku", description: "AI jadi kritikus keras dari 5 sudut pandang (penguji, reviewer jurnal Q1, promotor, metodolog, praktisi) — persiapan terbaik sebelum ujian tesis.", type: "standard", badge: "Baru" },
      { id: "audit-naskah-akademik", title: "Audit Naskah Akademik", description: "Simulasi peer review 10 dimensi — skor, critical blockers, novelty assessment, roadmap revisi.", type: "standard", badge: "Canggih" },
      { id: "feedback-dosen", title: "Simulasi Feedback Promotor", description: "AI berperan sebagai promotor/ko-promotor — feedback terstruktur dengan standar S2/S3.", type: "standard", badge: "Baru" },
      { id: "cek-plagiarisme", title: "Cek Plagiarisme & Originalitas", description: "Identifikasi pola self-plagiarism dan plagiarisme — penting untuk tesis yang menggunakan data dari skripsi sebelumnya.", type: "standard", badge: "Baru" },
      { id: "english-elevator", title: "Elevator Bahasa Inggris Akademis", description: "Upgrade teks bahasa Inggris ke level native academic — siap untuk jurnal Scopus Q1/Q2 dan WoS.", type: "standard", badge: "Baru" },
      { id: "parafrase", title: "Parafrase Paragraf Akademik", description: "Ubah paragraf menjadi versi berbeda tanpa mengubah makna — hindari self-plagiarism.", type: "standard", badge: "Baru" },
      { id: "cek-referensi", title: "Cek & Format Referensi", description: "Validasi kelengkapan sitasi, deteksi kesalahan format APA/IEEE/Chicago — wajib sebelum submit.", type: "standard", badge: "Baru" }
    ]
  },
  {
    id: "t5-publikasi",
    title: "Ujian & Publikasi",
    icon: Star,
    tools: [
      { id: "simulasi-sidang", title: "Simulasi Ujian Tesis", description: "Prediksi pertanyaan penguji dan promotor — siap jawab dari metodologi, kontribusi, hingga implikasi penelitian.", type: "standard" },
      { id: "generator-slide-presentasi", title: "Generator Slide Presentasi Ujian Tesis", description: "Generate isi slide presentasi tesis/disertasi otomatis — struktur slide, poin per slide, speaker notes, argumen novelty, dan tips menjawab penguji.", type: "standard", badge: "vs Skripsita" },
      { id: "ringkasan-flashcard", title: "Ringkasan & Flashcard Akademik", description: "Ubah tesis jadi ringkasan eksekutif + flashcard Q&A — review kilat sebelum ujian.", type: "standard", badge: "Baru" },
      { id: "slr-ke-artikel", title: "Konverter Tabel SLR → Artikel Jurnal SLR", description: "Upload data tabel sintesis SLR → AI generate artikel SLR lengkap (IMRAD) siap submit — latar belakang, metode PRISMA, hasil sintesis, diskusi, dan abstrak bilingual.", type: "standard", badge: "SLR Eksklusif" },
      { id: "konverter-skripsi-artikel", title: "Konverter Tesis → Artikel Jurnal", description: "Transform bab-bab tesis menjadi artikel jurnal siap submit — IMRAD structure, abstract bilingual, keywords, dan cover letter. Target: SINTA 1–2, Scopus, WoS.", type: "standard", badge: "Eksklusif" },
      { id: "journal-finder", title: "Journal Finder — Rekomendasi Jurnal Target", description: "Input abstrak riset → AI rekomendasikan jurnal Scopus/WoS/Sinta paling cocok + Impact Factor + APC + strategi submit.", type: "standard", badge: "Baru" },
      { id: "jurnal-cover-letter", title: "Cover Letter Submission Jurnal", description: "Surat pengantar ke editor jurnal — highlights kontribusi, novelty, dan fit dengan scope jurnal.", type: "standard" },
      { id: "response-reviewer", title: "Response to Reviewer", description: "Balas komentar reviewer jurnal secara profesional dan sistematis.", type: "standard", badge: "Penting" }
    ]
  }
];

// ─── BUKU ────────────────────────────────────────────────────────────────────

export const bukuModes: ModeDef[] = [
  {
    id: "b-perancangan",
    title: "Perancangan Buku",
    icon: Lightbulb,
    tools: [
      { id: "konsep-buku", title: "Konsep & Ide Buku", description: "Kembangkan ide mentah menjadi konsep buku yang matang — tema utama, benang merah, sudut pandang unik, dan relevansi pembaca.", type: "standard", badge: "Mulai di sini" },
      { id: "target-pembaca", title: "Analisis Target Pembaca", description: "Definisikan persona pembaca ideal — profil demografis, kebutuhan, pain point, dan ekspektasi — agar setiap bab berbicara tepat sasaran.", type: "standard" },
      { id: "judul-buku", title: "Generator Judul & Subjudul Buku", description: "Generate 10+ alternatif judul + subjudul yang menarik, memorable, dan SEO-friendly — lengkap dengan analisis keunggulan tiap judul.", type: "standard", badge: "Populer" },
      { id: "positioning-buku", title: "Positioning & Keunikan Buku", description: "Tentukan posisi buku di pasar — analisis kompetitor, proposisi nilai unik, dan argumen mengapa buku ini harus ada.", type: "standard" },
    ]
  },
  {
    id: "b-outline",
    title: "Outline & Struktur",
    icon: LayoutList,
    tools: [
      { id: "outline-buku", title: "Outline Lengkap Buku", description: "Susun kerangka buku menyeluruh — daftar bab, subbab, pokok bahasan, dan alur argumen dari bab 1 hingga penutup.", type: "standard", badge: "Inti" },
      { id: "sinopsis-bab", title: "Sinopsis per Bab", description: "Buat sinopsis detail untuk setiap bab — isi, tujuan, poin utama, dan kaitannya dengan bab sebelum/sesudahnya.", type: "standard" },
      { id: "flow-bab", title: "Alur Logis & Keterhubungan Bab", description: "Audit dan perkuat logical flow antar bab — pastikan narasi mengalir mulus dari pendahuluan hingga kesimpulan tanpa lompatan logika.", type: "standard" },
    ]
  },
  {
    id: "b-penulisan",
    title: "Penulisan Bab",
    icon: PenTool,
    tools: [
      { id: "draft-bab-lengkap", title: "Draft Bab Lengkap", description: "Generate draft bab lengkap dengan pembuka, isi terstruktur per subbab, dan penutup — siap diedit dan disempurnakan.", type: "standard", badge: "Inti" },
      { id: "pembuka-penutup", title: "Pembuka & Penutup Bab", description: "Tulis kalimat/paragraf pembuka yang memancing rasa ingin tahu dan penutup yang mengikat serta memotivasi pembaca lanjut.", type: "standard" },
      { id: "contoh-studi-kasus", title: "Contoh, Studi Kasus & Latihan Soal", description: "Perkaya bab dengan contoh konkret, studi kasus nyata/hipotetis, dan soal latihan berbasis Taksonomi Bloom — cocok untuk buku ajar.", type: "standard", badge: "Buku Ajar" },
    ]
  },
  {
    id: "b-elemen",
    title: "Elemen Pendukung",
    icon: BookOpen,
    tools: [
      { id: "prakata-buku", title: "Prakata & Kata Pengantar", description: "Tulis prakata penulis yang autentik dan kata pengantar dari perspektif akademis — membangun kredibilitas dan koneksi emosional.", type: "standard" },
      { id: "blurb-buku", title: "Blurb & Sinopsis Penerbit", description: "Generate blurb back cover yang menjual + sinopsis 200 kata untuk proposal ke penerbit — formula HOOK → PROBLEM → PROMISE → CTA.", type: "standard", badge: "Penting" },
      { id: "glosarium-buku", title: "Generator Glosarium", description: "Buat glosarium istilah kunci buku secara otomatis — definisi ringkas, konteks penggunaan, dan referensi silang antar istilah.", type: "standard" },
      { id: "daftar-pustaka-buku", title: "Format Daftar Pustaka Buku", description: "Susun dan format daftar referensi buku sesuai standar APA, Chicago, atau Turabian — lengkap dengan catatan kaki dan endnote.", type: "standard" },
    ]
  },
  {
    id: "b-finalisasi",
    title: "Review & Finalisasi",
    icon: CheckSquare,
    tools: [
      { id: "audit-keterbacaan", title: "Audit Keterbacaan & Konsistensi", description: "Audit seluruh naskah — skor Flesch-Kincaid, konsistensi terminologi, keseimbangan antar bab, dan rekomendasi perbaikan spesifik.", type: "standard", badge: "Canggih" },
      { id: "koherensi-buku", title: "Koherensi & Kelengkapan Buku", description: "Evaluasi apakah setiap bab memenuhi janjinya di outline — cek gap konten, redundansi, dan keselarasan dengan tujuan buku.", type: "standard" },
      { id: "humanisasi-naskah-buku", title: "Humanisasi & Originalitas Naskah Buku", description: "Identifikasi pola teks yang terasa 'robot' dan ubah menjadi tulisan yang natural, berkarakter, dan orisinal — tanpa mengubah makna. Lolos AI detector, cocok untuk buku populer dan buku ajar.", type: "standard", badge: "Anti-AI Detection" },
      { id: "pitch-penerbit", title: "Pitch & Proposal ke Penerbit", description: "Susun proposal lengkap untuk penerbit — sinopsis, target pasar, analisis kompetitor, profil penulis, dan jadwal penyelesaian naskah.", type: "standard", badge: "Eksklusif" },
    ]
  },
];

// ─── AKADEMIK: DOSEN (Hibah & PKM) ───────────────────────────────────────────

export const akademikDosenModes: ModeDef[] = [
  {
    id: "d0-pakar",
    title: "Chat Pakar",
    icon: MessageCircle,
    tools: [
      { id: "chat-pakar", title: "Chat Pakar — 52 Bidang Akademik", description: "Diskusi dengan 52 pakar bidang ilmu + 6 ahli metodologi + 23 departemen profesional. Konsultasikan penelitian, hibah, atau pengembangan akademik Anda.", type: "custom", badge: "Baru ✨" },
    ]
  },
  {
    id: "d1-hibah",
    title: "Hibah Penelitian",
    icon: FlaskConical,
    tools: [
      { id: "proposal-hibah", title: "Proposal Hibah Penelitian", description: "Susun proposal hibah penelitian DIKTI/BRIN siap submit — latar belakang urgensi, state of the art, roadmap, metodologi, dan RAB yang meyakinkan reviewer.", type: "standard", badge: "Mulai di sini" },
      { id: "roadmap-penelitian", title: "Roadmap & State of the Art", description: "Petakan posisi penelitian Anda dalam roadmap 5 tahun — state of the art, novelty, dan kontribusi keilmuan yang kuat untuk memenangkan reviewer hibah.", type: "standard", badge: "Wajib Hibah" },
      { id: "justifikasi-anggaran-hibah", title: "Justifikasi Anggaran Hibah", description: "Susun Rencana Anggaran Biaya (RAB) yang detail dan terdefensikan — tiap pos anggaran disertai justifikasi ilmiah dan harga referensi pasar.", type: "standard" },
      { id: "laporan-hibah", title: "Laporan Kemajuan & Laporan Akhir Hibah", description: "Generate laporan kemajuan 70% atau laporan akhir hibah — realisasi anggaran, capaian luaran, kendala, dan rencana tindak lanjut sesuai format DIKTI/BRIN.", type: "standard" },
    ]
  },
  {
    id: "d2-pkm",
    title: "Pengabdian Kepada Masyarakat",
    icon: Globe,
    tools: [
      { id: "proposal-pkm", title: "Proposal Pengabdian kepada Masyarakat", description: "Buat proposal PKM/pengabmas mono atau multitahun — analisis situasi mitra, permasalahan, solusi, metode pelaksanaan, dan target luaran sesuai skema DIKTI.", type: "standard", badge: "Mulai di sini" },
      { id: "analisis-mitra-pkm", title: "Analisis Kebutuhan & Profil Mitra", description: "Susun analisis kebutuhan mitra yang tajam — profil mitra, identifikasi permasalahan prioritas, potensi dan peluang, serta justifikasi mengapa mitra ini layak didampingi.", type: "standard" },
      { id: "luaran-pkm", title: "Generator Luaran PKM", description: "Bantu rencanakan dan tulis luaran PKM yang kuat — artikel pengabmas, video edukasi, modul pelatihan, atau dokumen permohonan HKI. Disesuaikan dengan skema dan kluster PKM Anda.", type: "standard", badge: "Penting" },
      { id: "laporan-pkm", title: "Laporan Akhir PKM", description: "Generate laporan akhir pengabdian masyarakat — realisasi kegiatan, evaluasi capaian, bukti luaran, dan keberlanjutan program pasca hibah berakhir.", type: "standard" },
    ]
  },
  {
    id: "d3-publikasi",
    title: "Publikasi & Karier Akademik",
    icon: Star,
    tools: [
      { id: "konverter-skripsi-artikel", title: "Konverter Hasil Penelitian → Artikel Jurnal", description: "Transform laporan hibah atau hasil penelitian menjadi artikel jurnal siap submit — IMRAD, abstrak bilingual, keywords, dan cover letter. Target: SINTA 1–2, Scopus.", type: "standard", badge: "Eksklusif" },
      { id: "slr-ke-artikel", title: "Konverter Tabel SLR → Artikel Jurnal SLR", description: "Upload tabel sintesis SLR → AI generate artikel review lengkap (IMRAD) siap submit.", type: "standard", badge: "SLR" },
      { id: "jurnal-cover-letter", title: "Cover Letter Submission Jurnal", description: "Surat pengantar ke editor jurnal — highlights kontribusi, novelty, dan fit dengan scope jurnal target.", type: "standard" },
      { id: "response-reviewer", title: "Response to Reviewer", description: "Balas komentar reviewer secara profesional dan sistematis — poin per poin, terstruktur, dan meyakinkan.", type: "standard", badge: "Penting" },
      { id: "journal-finder", title: "Journal Finder — Rekomendasi Jurnal Target", description: "Input abstrak → AI rekomendasikan jurnal Scopus/WoS/Sinta paling cocok + Impact Factor + APC + strategi submit.", type: "standard" },
      { id: "audit-naskah-akademik", title: "Audit Naskah Akademik", description: "Simulasi peer review 10 dimensi: skor, critical blockers, roadmap revisi, dan rekomendasi jurnal.", type: "standard", badge: "Canggih" },
    ]
  },
  {
    id: "d4-pengajaran",
    title: "Pengajaran & Administrasi Akademik",
    icon: BookOpen,
    tools: [
      { id: "rps-generator", title: "Generator RPS (Rencana Pembelajaran Semester)", description: "Susun RPS lengkap sesuai KKNI/OBE — CLO/CPMK, minggu per minggu, metode, penilaian, dan daftar pustaka. Siap upload ke SISTER atau SIAKAD.", type: "standard", badge: "Populer" },
      { id: "buku-ajar", title: "Outline & Draft Buku Ajar ber-ISBN", description: "Rancang buku ajar/buku referensi yang memenuhi syarat ISBN dan insentif DIKTI — outline 10–15 bab, setiap bab dengan CP, materi inti, contoh kasus, dan latihan soal.", type: "standard", badge: "ISBN" },
      { id: "soal-ujian", title: "Generator Soal Ujian (Taksonomi Bloom)", description: "Generate soal UTS/UAS berbasis taksonomi Bloom (C1–C6) — pilihan ganda, esai, kasus, atau soal HOTS lengkap dengan kunci jawaban dan rubrik penilaian.", type: "standard", badge: "Hemat Waktu" },
      { id: "bkd-generator", title: "Laporan BKD (Beban Kerja Dosen)", description: "Bantu susun narasi dan dokumentasi BKD triwulanan — tridarma (pendidikan, penelitian, pengabmas) dalam format yang sesuai dengan SISTER dan kebutuhan institusi.", type: "standard" },
      { id: "pak-angka-kredit", title: "Dokumen PAK & Kenaikan Jabatan Akademik", description: "Panduan dan draft dokumen untuk Penilaian Angka Kredit (PAK) — dari Asisten Ahli hingga Guru Besar. Generate deskripsi bukti tridarma, self-assessment, dan narasi portofolio jabatan.", type: "standard", badge: "Karier" },
    ]
  }
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

export function getModesForTrack(track: string, preset: string): ModeDef[] {
  if (track === 'fiksi') return fiksiModes;
  if (track === 'profesional') return profesionalModes;
  if (track === 'buku') return bukuModes;
  if (preset === 'jurnal') return akademikJurnalModes;
  if (preset === 'proposal') return akademikProposalModes;
  if (preset === 'tesis') return akademikTesisModes;
  if (preset === 'dosen') return akademikDosenModes;
  return akademikSkripsiModes;
}

export function getToolDetails(track: string, preset: string, toolId: string): ToolDef | undefined {
  const modes = getModesForTrack(track, preset);
  for (const mode of modes) {
    const tool = mode.tools.find(t => t.id === toolId);
    if (tool) return tool;
  }
  return undefined;
}
