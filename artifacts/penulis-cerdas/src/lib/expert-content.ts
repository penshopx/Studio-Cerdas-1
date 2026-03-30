// Expert curriculum content per mode — "Wawasan Ahli"
export interface ExpertContent {
  insight: string;
  keyPoints: string[];
  actionItems: string[];
  tools: string[];
  stageLabel?: string;
}

export const expertContent: Record<string, ExpertContent> = {

  // ── SKRIPSI / AKADEMIK ──────────────────────────────────────────────────

  "m1-ide": {
    stageLabel: "Tahap 1 — Inkubator Ide",
    insight: "Topik yang kuat bukan berasal dari yang 'belum pernah diteliti'—tapi dari yang 'belum diteliti di konteks ini, dengan metode ini, pada populasi ini'. Gunakan kerangka Problem-Solution Fit: apakah ada masalah nyata yang bisa Anda ukur dan jawab?",
    keyPoints: [
      "Gunakan teknik SCAMPER untuk memodifikasi penelitian terdahulu.",
      "Pastikan Anda memiliki akses ke data: responden, dokumen, atau sumber sekunder.",
      "Novelty tidak harus besar—cukup satu aspek yang berbeda dari penelitian sebelumnya.",
      "Research Question yang baik bisa dijawab secara empiris, bukan normatif."
    ],
    actionItems: [
      "Tulis 3 masalah yang Anda temui di lapangan atau dari berita terbaru.",
      "Cari minimal 5 jurnal Sinta 1–2 atau Scopus Q3–Q4 terkait topik tersebut.",
      "Buat matriks: penelitian terdahulu vs penelitian Anda (persamaan & perbedaan).",
      "Diskusikan topik secara informal dengan calon dosen pembimbing."
    ],
    tools: ["Google Scholar", "Publish or Perish", "Semantic Scholar"]
  },

  "m2-metode": {
    stageLabel: "Tahap 2 — Laboratorium Riset",
    insight: "Metodologi bukan hanya 'memilih kuantitatif atau kualitatif'. Ini adalah arsitektur penelitian Anda—keputusan di sini menentukan validitas seluruh temuan. Desain yang tepat adalah yang paling mampu menjawab Research Question Anda, bukan yang paling mudah.",
    keyPoints: [
      "Kuantitatif: cocok untuk hubungan kausal/korelasional dengan sampel besar.",
      "Kualitatif: cocok untuk makna, proses, dan fenomena yang belum banyak diteliti.",
      "Mixed Method: powerful tapi membutuhkan lebih banyak sumber daya.",
      "Validitas & reliabilitas instrumen sama pentingnya dengan desain penelitian."
    ],
    actionItems: [
      "Tentukan apakah penelitian Anda bersifat eksplanatif, deskriptif, atau eksplorasi.",
      "Cek instrumen yang sudah tervalidasi di literatur—adaptasi lebih baik dari buat sendiri.",
      "Hitung ukuran sampel minimum sebelum terjun ke lapangan.",
      "Uji coba instrumen ke 10–20 orang sebelum penelitian utama."
    ],
    tools: ["SPSS", "R / R Studio", "NVivo", "Atlas.ti", "SmartPLS"]
  },

  "m3-outline": {
    stageLabel: "Tahap 2 — Laboratorium Riset",
    insight: "Outline adalah 'peta perang' penulisan Anda. Skripsi yang baik tidak ditulis secara linear dari Bab 1 ke 5—biasanya ditulis dari Bab 3 dulu (metodologi paling jelas), lalu Bab 2 (teori mengikuti metode), baru Bab 1 (latar belakang ditulis terakhir setelah semua jelas).",
    keyPoints: [
      "Bab 1: Funnel approach—dari isu global ke masalah spesifik Anda.",
      "Bab 2: Bukan hanya ringkasan teori—tunjukkan RELEVANSI teori dengan penelitian Anda.",
      "Bab 3: Harus reproducible—orang lain bisa ulang penelitian Anda dari penjelasan ini.",
      "Bab 4: Pisahkan 'Hasil' (objektif) dari 'Pembahasan' (interpretatif)."
    ],
    actionItems: [
      "Buat outline sampai level sub-subbab (1.1.1) sebelum mulai menulis.",
      "Tulis 'topic sentence' untuk setiap paragraf lebih dulu, lalu isi isinya.",
      "Minta feedback outline dari pembimbing sebelum mulai drafting.",
      "Gunakan reference manager (Mendeley/Zotero) dari awal."
    ],
    tools: ["Mendeley", "Zotero", "Notion", "Microsoft Word Outline View"]
  },

  "m4-drafting": {
    stageLabel: "Tahap 3 — Studio Penulisan",
    insight: "Kesalahan terbesar penulis skripsi: langsung menulis bab penuh. Mulailah dengan 'kerangka paragraf' (P1: ide pokok, bukti yang dibutuhkan). Draft pertama tidak harus bagus—harus ada dulu. Edit di draft kedua.",
    keyPoints: [
      "Tulis dalam 'blok waktu' 90 menit tanpa distraksi (teknik Pomodoro).",
      "Satu paragraf = satu ide. Topic sentence → bukti → analisis → transisi.",
      "Kutipan langsung maks 40 kata; lebih dari itu parafrase.",
      "Jangan mengedit saat menulis—selesaikan draf dulu, baru baca ulang."
    ],
    actionItems: [
      "Gunakan tools ini untuk KERANGKA dulu, baru isi dengan kalimat lengkap.",
      "Tulis target harian: 500 kata per hari = 1 bab dalam 2 minggu.",
      "Simpan semua versi draft (v1, v2, v3) agar bisa rollback.",
      "Minta pembimbing review per bab, bukan setelah semua selesai."
    ],
    tools: ["Microsoft Word", "Google Docs", "Scrivener (opsional)"]
  },

  "m5-editor": {
    stageLabel: "Tahap 3 — Studio Penulisan",
    insight: "Editing adalah proses terpisah dari writing. Setelah draft selesai, tunggu minimal 24 jam baru edit—otak perlu 'reset'. Fokus pada: (1) logika argumen, (2) transisi antar paragraf, (3) konsistensi terminologi, baru (4) tata bahasa.",
    keyPoints: [
      "Periksa koherensi: apakah setiap paragraf mendukung argumen utama bab?",
      "Konsistensi: satu istilah teknis harus selalu ditulis sama di seluruh dokumen.",
      "Hindari kalimat > 30 kata—pecah menjadi 2 kalimat.",
      "Sitasi: setiap klaim empiris harus didukung referensi."
    ],
    actionItems: [
      "Baca ulang dari sudut pandang 'pembaca asing'—apakah bisa dipahami tanpa konteks?",
      "Gunakan Evaluasi Rubrik untuk mendapat skor objektif sebelum submit.",
      "Minta teman sesama peneliti baca dan berikan feedback jujur.",
      "Cek turnitin/similarity index sebelum kirim ke pembimbing."
    ],
    tools: ["Grammarly (untuk EN)", "EYD Checker", "Turnitin", "iThenticate"]
  },

  "m6-final": {
    stageLabel: "Tahap 4 — Arena Sidang",
    insight: "Sempro dan sidang bukan ujian yang bisa 'dipelajari semalam'. Yang dinilai penguji: apakah Anda MEMAHAMI penelitian sendiri, bukan hanya menghapalnya. Siapkan narasi 2 menit tentang mengapa penelitian ini penting—itu akan jadi 'benang merah' jawaban semua pertanyaan.",
    keyPoints: [
      "Latihan presentasi setidaknya 5 kali—termasuk 2 kali di hadapan orang lain.",
      "Untuk setiap pertanyaan yang tidak tahu jawabnya: akui dengan elegan, tawarkan alternatif.",
      "Persiapkan slide presentasi dengan prinsip: 1 slide = 1 pesan.",
      "Bawa dokumen skripsi cetak ke sidang—penguji sering merujuk halaman tertentu."
    ],
    actionItems: [
      "Simulasi dengan rekan sesama mahasiswa sebagai 'penguji'.",
      "Siapkan daftar 20 pertanyaan tersulit beserta jawaban siap pakai.",
      "Pastikan format DOCX sudah sesuai standar kampus sebelum diserahkan.",
      "Cek konsistensi nomor halaman, daftar isi, dan daftar tabel/gambar."
    ],
    tools: ["PowerPoint / Canva", "Mentimeter (audience interaction)", "Grammarly"]
  },

  // ── JURNAL ─────────────────────────────────────────────────────────────

  "j1-ide": {
    stageLabel: "Tahap 1 — Inkubator Topik",
    insight: "Artikel jurnal yang berhasil lolos review tidak hanya 'baru'—tapi juga 'relevan dan dibutuhkan komunitas'. Temukan intersection antara: apa yang belum diteliti × apa yang relevan saat ini × apa yang bisa Anda buktikan secara empiris.",
    keyPoints: [
      "Cari jurnal target dulu, baru susun tulisan sesuai scope-nya.",
      "Novelty bisa dari: metode baru, konteks baru, populasi baru, atau perspektif teori baru.",
      "Setidaknya 60% referensi harus dari 5 tahun terakhir.",
      "Cek recent publications di jurnal target untuk tahu 'tren' topiknya."
    ],
    actionItems: [
      "Buat shortlist 3–5 jurnal target beserta impact factor dan scope-nya.",
      "Baca 10 artikel terbaru di jurnal target untuk memahami standar mereka.",
      "Tulis 'novelty statement' dalam 2 kalimat sebelum mulai menulis.",
      "Cari co-author jika metodologi membutuhkan keahlian tambahan."
    ],
    tools: ["Scopus", "Web of Science", "SCImago", "Dimensions.ai"]
  },

  "j2-imrad": {
    stageLabel: "Tahap 2 — Studio Penulisan Jurnal",
    insight: "Struktur IMRaD bukan sekadar konvensi—ini adalah alur logika ilmiah yang paling universal. Setiap bagian menjawab pertanyaan berbeda: Why? (Introduction) → How? (Methods) → What? (Results) → So what? (Discussion).",
    keyPoints: [
      "Introduction: Gunakan CARS model (Establishing Territory → Niche → Occupying).",
      "Methods: Harus reproducible—peer reviewer harus bisa ulang penelitian dari bagian ini.",
      "Results: HANYA sajikan data. Tidak ada interpretasi di bagian ini.",
      "Discussion: Mulai dari 'most important finding', bukan ringkasan hasil."
    ],
    actionItems: [
      "Tulis Methods dulu (paling jelas), lalu Results, lalu Discussion, terakhir Introduction.",
      "Setiap klaim di Discussion harus didukung sitasi dari Results atau literatur.",
      "Cek word count target jurnal sebelum mulai—biasanya 4000–8000 kata.",
      "Siapkan visual (tabel/gambar) sebelum menulis Results."
    ],
    tools: ["Overleaf (LaTeX)", "Mendeley", "Excel/SPSS untuk tabel"]
  },

  "j3-revisi": {
    stageLabel: "Tahap 3 — Review & Revisi",
    insight: "Penolakan bukan akhir—hampir semua paper yang akhirnya publish pernah ditolak minimal sekali. Response to Reviewer adalah seni: akui kelemahan dengan jujur, jelaskan keputusan Anda secara ilmiah, dan tunjukkan perubahan konkret dengan nomor baris.",
    keyPoints: [
      "Jangan pernah balas komentar reviewer dengan defensif atau emosional.",
      "Untuk setiap komentar: Acknowledge → Explain → Show change → Point to manuscript.",
      "Bahkan jika tidak setuju, akui dulu perspektif reviewer, baru berikan counter-argument.",
      "Gunakan format tabel: Reviewer Comment | Author Response | Manuscript Change."
    ],
    actionItems: [
      "Baca semua komentar reviewer sebelum mulai merespons satu per satu.",
      "Tandai di manuskrip persis bagian mana yang diubah (bold atau track changes).",
      "Minta kolega review response letter sebelum dikirim.",
      "Set deadline realistis—major revision biasanya diberi 60–90 hari."
    ],
    tools: ["Overleaf Track Changes", "Word Compare Documents", "Grammarly"]
  },

  "j4-submit": {
    stageLabel: "Tahap 4 — Submission & Publikasi",
    insight: "Banyak naskah baik ditolak bukan karena konten—tapi karena formatting atau ketidaklengkapan saat submission. Desk rejection (ditolak tanpa review) sepenuhnya bisa dihindari dengan cek submission checklist secara teliti.",
    keyPoints: [
      "Baca Author Guidelines jurnal dengan seksama—setiap detail penting.",
      "Conflict of interest statement, ethics approval, dan acknowledgment adalah wajib.",
      "Cover letter yang kuat meningkatkan peluang lolos desk review.",
      "Double-cek format referensi sebelum submit—inkonsistensi adalah alasan desk reject."
    ],
    actionItems: [
      "Cek similarity index (maks 20–25% untuk kebanyakan jurnal).",
      "Siapkan semua supplementary files yang diminta.",
      "Tulis cover letter yang menyebut secara eksplisit 'novelty' artikel Anda.",
      "Simpan submission confirmation dan nomor manuscript ID Anda."
    ],
    tools: ["iThenticate", "Editorial Manager", "ScholarOne", "Open Journal System"]
  },

  // ── PROPOSAL ────────────────────────────────────────────────────────────

  "p1-ide": {
    stageLabel: "Tahap 1 — Inkubator Ide Riset",
    insight: "Proposal penelitian yang kuat harus menjawab pertanyaan reviewer dalam 30 detik pertama: 'Mengapa penelitian ini penting, dan mengapa tim ini yang tepat melakukannya?' Bangun urgensi dengan data, bukan dengan asumsi.",
    keyPoints: [
      "Funder ingin tahu: relevance (sesuai prioritas mereka) + feasibility (bisa dilakukan) + significance (dampaknya besar).",
      "Data terbaru lebih powerful dari teori lama—gunakan angka dari 2–3 tahun terakhir.",
      "State-of-the-art paragraph: tunjukkan Anda tahu persis apa yang sudah dan belum dilakukan.",
      "Posisikan penelitian Anda sebagai 'missing link' dalam ekosistem pengetahuan."
    ],
    actionItems: [
      "Baca call-for-proposal dari funder target secara menyeluruh.",
      "Identifikasi 'kata kunci prioritas' funder dan masukkan ke proposal.",
      "Siapkan track record tim (publikasi, proyek sebelumnya) sebagai lampiran.",
      "Cari reviewer internal dari kampus sebelum submit."
    ],
    tools: ["SINTA (untuk track record)", "Mendeley", "Google Scholar Alerts"]
  },

  "p2-metode": {
    stageLabel: "Tahap 2 — Desain Metodologi",
    insight: "Reviewer proposal akan menilai: apakah metode ini cukup kuat untuk menjawab pertanyaan penelitian? Semakin jelas dan detail metodologi, semakin besar kepercayaan reviewer.",
    keyPoints: [
      "Setiap langkah metodologi harus terhubung langsung ke Research Question.",
      "Antisipasi pertanyaan: 'Apa yang terjadi jika rencana A gagal?'—miliki Plan B.",
      "Untuk studi lapangan: pastikan perizinan sudah diantisipasi dalam timeline.",
      "Mixed method lebih kuat tapi harus dijustifikasi kenapa diperlukan."
    ],
    actionItems: [
      "Buat flowchart penelitian (mulai dari input data sampai output/luaran).",
      "Identifikasi risiko metodologis dan tuliskan mitigasinya.",
      "Pastikan tim punya kompetensi untuk setiap tahap metodologi.",
      "Cek etika penelitian: apakah butuh ethical clearance?"
    ],
    tools: ["SPSS", "R", "NVivo", "Qualtrics (survei online)"]
  },

  "p3-rencana": {
    stageLabel: "Tahap 3 — Perencanaan & Luaran",
    insight: "Anggaran yang baik adalah yang 'masuk akal dan terperinci'—bukan terlalu besar (terkesan boros) atau terlalu kecil (terkesan tidak realistis). Justifikasi setiap item dengan argumen logis.",
    keyPoints: [
      "Timeline harus realistis—jangan menjanjikan terlalu banyak dalam waktu terlalu singkat.",
      "Luaran harus terukur dan spesifik: nama jurnal, level Sinta, tanggal target.",
      "Alokasi anggaran: umumnya personalia maks 30–40%, bahan habis pakai, perjalanan.",
      "Diseminasi bukan hanya publikasi—sertakan seminar, workshop, atau policy brief."
    ],
    actionItems: [
      "Bandingkan anggaran dengan proposal yang pernah lolos (jika ada akses).",
      "Minta tanda tangan pimpinan unit untuk komitmen dukungan institusi.",
      "Cek regulasi keuangan funder—ada item yang tidak boleh dibiayai.",
      "Siapkan surat pernyataan tidak sedang menerima hibah lain jika diperlukan."
    ],
    tools: ["Excel (untuk anggaran detail)", "GanttPRO / ProjectLibre"]
  },

  "p4-final": {
    stageLabel: "Tahap 4 — Finalisasi & Submission",
    insight: "Proposal yang rapi secara administratif memberikan kesan profesional sebelum reviewer membaca kontennya. Gunakan bahasa yang tegas dan aktif—hindari 'mungkin akan', gunakan 'akan'.",
    keyPoints: [
      "Ringkasan eksekutif sering dibaca pertama kali—harus sangat kuat.",
      "Konsistensi antara judul, tujuan, metode, dan luaran—harus saling mendukung.",
      "Referensi wajib up-to-date dan diformat konsisten.",
      "Baca ulang proposal dari sudut pandang reviewer: apakah Anda akan setujui?"
    ],
    actionItems: [
      "Minta minimal 2 kolega (bukan anggota tim) baca dan berikan feedback.",
      "Cek semua lampiran: CV, surat dukungan, ethical clearance.",
      "Submit sehari sebelum deadline—jangan menit-menit terakhir.",
      "Simpan bukti submission dan track nomor aplikasi."
    ],
    tools: ["SIMLitabmas / BIMA", "Portal Simbelmawa", "E-proposal kampus"]
  },

  // ── FIKSI ────────────────────────────────────────────────────────────────

  "f1-premis": {
    stageLabel: "Tahap 1 — Inkubator Cerita",
    insight: "Premis yang kuat adalah fondasi segalanya. Sebelum menulis satu kalimat pun, tanyakan: 'Apa yang dipertaruhkan, dan mengapa pembaca harus peduli?' Cerita tanpa stakes adalah cerita tanpa ketegangan.",
    keyPoints: [
      "Premis terbaik punya built-in conflict—bukan hanya situasi menarik.",
      "Cek: apakah premis Anda masih relevan jika karakter berubah jadi lebih pasif? Jika ya, premisnya terlalu plot-driven.",
      "Genre bukan penjara—hibrid genre sering menghasilkan sesuatu yang unik.",
      "Inspirasi dari pengalaman nyata punya kedalaman emosional yang sulit ditandingi."
    ],
    actionItems: [
      "Tulis premis dalam satu kalimat: 'Ketika [trigger], [protagonist] harus [tujuan], atau [konsekuensi].'",
      "Test logline ke 5 orang berbeda—lihat reaksi mereka.",
      "Buat 'mood board' visual: gambar, warna, referensi estetik cerita.",
      "Baca atau tonton 3 karya yang mirip premismu sebagai benchmark."
    ],
    tools: ["Pinterest (mood board)", "Notion / Obsidian", "Canva"]
  },

  "f2-karakter": {
    stageLabel: "Tahap 2 — Studio Karakter",
    insight: "Pembaca tidak ingat plot—mereka ingat karakter. Karakter yang tak terlupakan memiliki wound (luka batin), want (tujuan sadar), need (kebutuhan tak sadar), dan flaw (kelemahan) yang saling berkaitan. Ketika cerita berakhir, need-nya harus terpenuhi—meskipun want-nya tidak.",
    keyPoints: [
      "WANT vs NEED adalah sumber ketegangan internal terkuat.",
      "Kelemahan protagonis harus relevan dengan tema cerita—bukan random.",
      "Antagonis terkuat adalah cermin gelap protagonis: sama goal, beda nilai.",
      "Backstory yang kuat: 1 moment spesifik yang membentuk cara karakter melihat dunia."
    ],
    actionItems: [
      "Tulis 'karakter interview': tanya karakter 10 pertanyaan mendalam.",
      "Buat 'relationship map': bagaimana setiap karakter berhubungan satu sama lain.",
      "Tulis 3 scene yang tidak akan masuk ke cerita tapi membantu Anda mengenal karakter.",
      "Cari 'voice inspirasi': aktor/tokoh nyata yang punya energi mirip karakter Anda."
    ],
    tools: ["Scrivener", "World Anvil (character sheets)", "Notion"]
  },

  "f3-dunia": {
    stageLabel: "Tahap 2 — Studio Dunia",
    insight: "World building yang baik adalah 'iceberg': 80% hanya ada di kepala penulis, 20% yang terlihat oleh pembaca. Tapi 80% yang tersembunyi itu yang membuat 20% terasa real. Bangun dunia Anda sampai Anda bisa menjawab pertanyaan random tentangnya.",
    keyPoints: [
      "Magic system yang kuat punya aturan dan biaya—bukan serbaguna.",
      "Budaya yang believable punya kontradiksi internal, seperti dunia nyata.",
      "Setting harus bereaksi terhadap karakter—bukan hanya backdrop.",
      "Sejarah dunia yang baik membentuk konflik cerita secara organik."
    ],
    actionItems: [
      "Buat 'bible dunia': dokumen internal yang hanya Anda baca.",
      "Gambar peta konseptual—bahkan untuk setting kontemporer.",
      "Tentukan 3 aturan tidak tertulis yang semua orang di dunia ini tahu.",
      "Pikirkan ekonomi dunia: siapa yang kaya, siapa yang miskin, kenapa?"
    ],
    tools: ["World Anvil", "Inkarnate (peta)", "Notion / Obsidian"]
  },

  "f4-outline": {
    stageLabel: "Tahap 3 — Blueprint Cerita",
    insight: "Outline bukan penjara—ini peta yang bisa diubah. Penulis 'pantser' (tanpa outline) sering menghabiskan lebih banyak waktu di revisi. Penulis 'plotter' (full outline) kadang kehilangan spontanitas. Cari titik tengah: outline cukup untuk tidak tersesat, tapi cukup longgar untuk kejutan organik.",
    keyPoints: [
      "Setiap adegan harus mengubah sesuatu: status karakter, informasi, atau dunia.",
      "Midpoint adalah titik paling kritis—di sinilah protagonis berubah cara pandang.",
      "Dark Night of the Soul harus terasa earned—jangan tiba-tiba.",
      "Scene list: mulai dengan 'what happens' dulu, baru 'what it means'."
    ],
    actionItems: [
      "Buat timeline cerita linear (bukan chapter order).",
      "Identifikasi 5 momen emosional puncak yang HARUS ada.",
      "Test outline: apakah setiap karakter punya tujuan yang jelas di setiap babak?",
      "Tandai scene yang bisa dipotong tanpa merusak cerita—itu kandidat delete."
    ],
    tools: ["Scrivener", "Campfire (story planning)", "Index cards (fisik atau digital)"]
  },

  "f5-drafting": {
    stageLabel: "Tahap 4 — Studio Penulisan",
    insight: "Draft pertama bukan karya—itu ekplorasi. Izinkan diri Anda menulis buruk. Stephen King menulis draft pertama dengan 'pintu tertutup' (tidak ada yang baca), draft kedua dengan 'pintu terbuka' (editor boleh baca). Fokus pada selesai dulu, sempurna nanti.",
    keyPoints: [
      "Target kata harian lebih efektif dari target 'menulis setiap hari'.",
      "Opening scene adalah janji kepada pembaca—pastikan cerita menepatinya.",
      "Dialog yang kuat: karakter tidak berkata langsung apa yang mereka maksud.",
      "Deskripsi sensory: visual + suara + bau + tekstur > visual saja."
    ],
    actionItems: [
      "Tetapkan target kata harian yang realistis: 500–1000 kata per sesi.",
      "Tulis scene yang paling Anda excited dulu—momentum lebih penting dari urutan.",
      "Jangan edit saat menulis draft pertama—tandai [FIX LATER] dan lanjut.",
      "Baca scene paling lemah—itu akan tunjukkan pola kelemahan Anda."
    ],
    tools: ["Scrivener", "Draft (versi cloud)", "Freedom (blocker distraksi)"]
  },

  "f6-revisi": {
    stageLabel: "Tahap 4 — Studio Revisi",
    insight: "Revisi adalah tempat cerita benar-benar lahir. Draft pertama adalah tulang; revisi adalah otot, kulit, dan jiwa. Lakukan revisi pass terpisah: pass pertama untuk struktur, kedua untuk karakter, ketiga untuk prose, keempat untuk dialog, kelima untuk grammar.",
    keyPoints: [
      "Print dan baca dengan pena merah—masalah yang tidak terlihat di layar sering terlihat di kertas.",
      "Baca keras-keras: kalimat yang awkward akan terasa di mulut.",
      "Cari kata-kata 'telur kelemahan': very, really, just, that, suddenly, began to.",
      "Cek apakah setiap scene punya purpose—jika tidak, potong."
    ],
    actionItems: [
      "Tunggu minimal 2 minggu setelah selesai draft sebelum revisi.",
      "Minta beta reader yang tepat sasaran—bukan hanya teman yang sopan.",
      "Catat 3 hal terkuat dan 3 hal terlemah dari cerita Anda.",
      "Lakukan 'reverse outline': buat outline DARI draft—lihat apakah sesuai rencana."
    ],
    tools: ["Pro Writing Aid", "Hemingway App", "BetaBooks (beta reader platform)"]
  },

  // ── DOSEN — HIBAH ────────────────────────────────────────────────────────

  "d1-hibah": {
    stageLabel: "Track Hibah — Perolehan Dana Penelitian",
    insight: "Proposal hibah yang lolos bukan hanya yang 'bagus ilmiahnya'—tapi yang paling mampu meyakinkan reviewer dalam 30 detik pertama. Kunci utama: (1) alignment sempurna dengan prioritas skema, (2) track record tim yang terbukti, (3) luaran yang realistis dan terukur. Reviewer membaca puluhan proposal—bedakan Anda dengan urgensi data dan positioning yang kuat.",
    keyPoints: [
      "Baca TOR skema secara word-by-word—kata kunci prioritas funder harus muncul di proposal.",
      "Roadmap penelitian yang logis: dari RQ → luaran → dampak → keberlanjutan.",
      "Anggaran yang wajar: terlalu besar = boros, terlalu kecil = tidak credible.",
      "Luaran wajib realistis: jangan janjikan 3 paper Scopus Q1 dalam 1 tahun."
    ],
    actionItems: [
      "Cek skema hibah yang sesuai: DRTPM Dikti, BRIN, internal kampus, atau industri.",
      "Kumpulkan track record tim: ID SINTA, h-index, jumlah publikasi 5 tahun terakhir.",
      "Siapkan Surat Pernyataan tidak sedang menerima hibah ganda.",
      "Konsultasikan rencana anggaran dengan bagian keuangan kampus sebelum submit."
    ],
    tools: ["SIMLITABMAS / BIMA", "SINTA (sinta.kemdikbud.go.id)", "Scopus Author Search", "GanttPRO"]
  },

  "d2-pkm": {
    stageLabel: "Track PKM — Pemberdayaan Masyarakat",
    insight: "PKM yang berhasil adalah yang menjawab masalah nyata mitra dengan solusi yang bisa dilanjutkan secara mandiri setelah program selesai. Kesalahan umum: PKM yang 'hanya melatih' tanpa transfer kapasitas berkelanjutan. Reviewer menilai: seberapa besar dampak nyata bagi mitra, bukan seberapa canggih teknologinya.",
    keyPoints: [
      "Mitra harus punya masalah yang spesifik dan terukur—bukan 'kurang pengetahuan umum'.",
      "Solusi harus applicable oleh mitra tanpa ketergantungan pada tim peneliti.",
      "Luaran PKM: artikel di jurnal pengabdian (Sinta 2–4), buku ISBN, HKI, atau video.",
      "Dana pendamping dari mitra (in-kind atau cash) memperkuat kredibilitas proposal."
    ],
    actionItems: [
      "Kunjungi dan wawancarai mitra sebelum menulis proposal—data primer lebih kuat.",
      "Siapkan Surat Kesediaan Mitra dengan stempel dan tanda tangan resmi.",
      "Dokumentasikan kondisi awal mitra (foto, data baseline) untuk laporan akhir.",
      "Rencanakan monitoring pascaprogram minimal 3–6 bulan."
    ],
    tools: ["Portal Simbelmawa", "SINTA PKM", "Google Forms (survei mitra)", "Canva (media sosialisasi)"]
  },

  "d3-publikasi": {
    stageLabel: "Track Publikasi — Output Ilmiah Dosen",
    insight: "Dosen dengan H-index tinggi bukan yang paling pintar—tapi yang paling konsisten dan strategis dalam memilih jurnal, menulis, dan merespons reviewer. Bangun 'publication pipeline': 3–5 naskah dalam berbagai tahap sekaligus, bukan satu per satu. Kolaborasi lintas institusi secara signifikan meningkatkan citation.",
    keyPoints: [
      "Pilih jurnal target SEBELUM menulis—bukan setelah. Scope, word limit, dan style guide menentukan cara menulis.",
      "Cover letter yang kuat bisa menyelamatkan paper dari desk rejection.",
      "Co-authorship strategis: cari kolaborator yang melengkapi kelemahan metodologi Anda.",
      "Preprint di ResearchGate / SSRN meningkatkan visibilitas sebelum terbit."
    ],
    actionItems: [
      "Buat daftar jurnal target (3 pilihan per paper: target utama, backup, last resort).",
      "Cek similarity index < 20% sebelum submit ke jurnal manapun.",
      "Set Google Scholar Alert untuk topik Anda—pantau literature baru tiap minggu.",
      "Bergabung di komunitas akademik (ResearchGate, Academia.edu) untuk networking."
    ],
    tools: ["Scopus / Web of Science", "SCImago Journal Rank", "Mendeley / Zotero", "iThenticate"]
  },

  "d4-pengajaran": {
    stageLabel: "Track Pengajaran — Kualitas Pembelajaran",
    insight: "RPS yang baik bukan hanya formalitas administratif—ini kontrak antara dosen dan mahasiswa tentang apa yang akan dipelajari dan bagaimana. RPS berbasis OBE (Outcome Based Education) memastikan setiap kegiatan pembelajaran terhubung langsung ke capaian kompetensi yang terukur.",
    keyPoints: [
      "CPMK (Capaian Pembelajaran Mata Kuliah) harus measurable dengan kata kerja Bloom's Taxonomy.",
      "Assessment yang baik: aligned dengan CPMK—ujian tidak boleh menguji hal yang tidak diajarkan.",
      "Buku Ajar yang baik: bukan ringkasan PowerPoint—tapi narasi yang mengajarkan cara berpikir.",
      "BKD (Beban Kerja Dosen): pahami poin angka kredit untuk jenjang jabatan Anda."
    ],
    actionItems: [
      "Review RPS setiap semester—sesuaikan dengan perkembangan industri dan regulasi terbaru.",
      "Kumpulkan feedback mahasiswa setiap akhir semester untuk evaluasi proses.",
      "Daftarkan Buku Ajar ke ISBN melalui Perpustakaan Nasional untuk angka kredit.",
      "Hitung angka kredit PAK secara berkala—jangan tunggu saat mau naik pangkat."
    ],
    tools: ["SISTER (DIKTI)", "Spada Indonesia", "Google Classroom / LMS", "Mendeley (referensi ajar)"]
  },

  // ── KREATOR & TRAINER ─────────────────────────────────────────────────────

  "p-kreator": {
    stageLabel: "Track Kreator — Digital Product & Online Education",
    insight: "Ebook dan kelas online terlaris bukan yang paling tebal atau paling lengkap—tapi yang paling SPESIFIK. 'Cara Dapat Klien Freelance Pertama Tanpa Portofolio dalam 30 Hari' mengalahkan 'Panduan Lengkap Freelancing'. Semakin sempit niche + semakin spesifik hasil yang dijanjikan = semakin tinggi konversi. Konten kreator yang berhasil menjual produk digital memahami bahwa 80% sukses ada di marketing dan copywriting, bukan di kualitas konten.",
    keyPoints: [
      "Validasi sebelum produksi: pre-order atau waitlist sebelum buat ebook/kelas penuh.",
      "Price anchor: selalu tampilkan versi 'lebih mahal' agar harga utama terasa wajar.",
      "Testimonial dan social proof lebih powerful dari fitur produk—kumpulkan sejak awal.",
      "Sales page yang convert: headline kuat + agitasi masalah + social proof + CTA yang clear."
    ],
    actionItems: [
      "Riset 10 kompetitor di niche Anda: lihat harga, konten, dan review mereka.",
      "Buat 'minimal viable ebook': 20–30 halaman dulu, validasi, baru perluas.",
      "Bangun email list sebelum launch—konversi email 10× lebih baik dari media sosial.",
      "Tetapkan harga dengan percaya diri: underpricing merusak persepsi nilai."
    ],
    tools: ["Gumroad / Teachable / Kajabi", "Canva (desain ebook)", "Carrd / Notion (sales page)", "Mailchimp / ConvertKit"]
  }
};

// Stage definitions for the Journey Map
export const stageMap = [
  {
    id: 'inkubator',
    title: 'Inkubator Ide',
    emoji: '💡',
    description: 'Temukan dan validasi topik penelitian yang kuat',
    modeIds: ['m1-ide', 'j1-ide', 'p1-ide', 'f1-premis'],
    color: 'blue'
  },
  {
    id: 'laboratorium',
    title: 'Laboratorium Riset',
    emoji: '🔬',
    description: 'Rancang metodologi dan kerangka teoritis',
    modeIds: ['m2-metode', 'm3-outline', 'j2-imrad', 'p2-metode', 'p3-rencana', 'f2-karakter', 'f3-dunia', 'f4-outline'],
    color: 'emerald'
  },
  {
    id: 'studio',
    title: 'Studio Penulisan',
    emoji: '✍️',
    description: 'Drafting dan penyempurnaan naskah',
    modeIds: ['m4-drafting', 'm5-editor', 'j3-revisi', 'f5-drafting', 'f6-revisi'],
    color: 'violet'
  },
  {
    id: 'arena',
    title: 'Arena Sidang',
    emoji: '🎓',
    description: 'Finalisasi, submission, dan presentasi',
    modeIds: ['m6-final', 'j4-submit', 'p4-final'],
    color: 'amber'
  }
];
