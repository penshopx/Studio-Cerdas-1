export interface FaqItem {
  q: string;
  a: string;
}

export const faqContent: Record<string, FaqItem[]> = {
  "m1-ide": [
    {
      q: "Apakah topik saya harus 100% baru dan belum pernah diteliti?",
      a: "Tidak. Novelty dalam skripsi cukup datang dari satu aspek yang berbeda: konteks baru (kota/populasi berbeda), metode baru (pendekatan berbeda dari penelitian serupa), atau variabel baru yang belum dikombinasikan sebelumnya. Mencari yang 'belum pernah sama sekali' justru sering menyesatkan."
    },
    {
      q: "Saya punya banyak ide tapi bingung memilih. Bagaimana cara mempersempit?",
      a: "Gunakan filter 3A: Akses data (apakah mudah dapat data?), Antusias (apakah Anda benar-benar tertarik?), Akademis (apakah ada teori yang mendukung?). Hanya topik yang lolos ketiganya yang layak lanjut."
    },
    {
      q: "Berapa banyak variabel yang ideal untuk skripsi S1?",
      a: "Untuk S1, 2–3 variabel sudah cukup dan lebih aman. Lebih dari 3 variabel meningkatkan kompleksitas metodologi dan risiko tidak lulus tepat waktu. Lebih baik penelitian sederhana tapi tajam daripada kompleks tapi dangkal."
    },
    {
      q: "Kapan saya perlu ganti topik?",
      a: "Pertimbangkan ganti topik jika: (1) tidak ada akses ke data primer, (2) sudah ada >5 penelitian identik dari kampus yang sama, atau (3) dosen pembimbing tidak punya expertise di bidang itu. Lebih baik ganti awal daripada ganti di tengah jalan."
    }
  ],

  "m2-metode": [
    {
      q: "Kapan saya harus memilih kuantitatif vs kualitatif?",
      a: "Kuantitatif cocok jika Research Question Anda bertanya 'seberapa besar' atau 'apakah ada hubungan/pengaruh' — diukur dengan angka. Kualitatif cocok jika bertanya 'bagaimana' atau 'mengapa' — diungkap melalui narasi, makna, dan pengalaman. Pilih yang paling mampu menjawab RQ Anda, bukan yang paling mudah."
    },
    {
      q: "Apakah saya bisa pakai kuesioner dari penelitian orang lain?",
      a: "Ya, dan itu justru dianjurkan! Kuesioner/instrumen yang sudah tervalidasi lebih kuat secara metodologis daripada buatan sendiri. Tuliskan bahwa Anda mengadaptasi dari [Nama Peneliti, tahun], dan lakukan uji validitas ulang pada konteks baru Anda."
    },
    {
      q: "Berapa sampel minimum yang aman untuk penelitian kuantitatif?",
      a: "Dengan rumus Slovin (tingkat error 5%), untuk populasi 100 → n≈80, populasi 500 → n≈222, populasi 1000+ → n≈285. Untuk regresi berganda, rule of thumb: minimal 10× jumlah variabel prediktor. Jangan percayai aturan 'asal lebih dari 30'."
    },
    {
      q: "Apa itu uji validitas dan reliabilitas, dan wajibkah?",
      a: "Uji validitas memastikan instrumen mengukur apa yang seharusnya diukur (nilai r > 0,3 atau loading factor > 0,5). Uji reliabilitas memastikan hasil konsisten (Cronbach Alpha > 0,7). Keduanya WAJIB untuk penelitian kuantitatif. Lakukan pilot test ke 20–30 responden sebelum pengambilan data utama."
    }
  ],

  "m3-outline": [
    {
      q: "Apakah saya harus menulis dari Bab 1 dulu?",
      a: "Tidak harus! Banyak peneliti berpengalaman menulis dari Bab 3 (Metodologi) dulu karena paling jelas dan definitif, lalu Bab 2 (teori mengikuti metode), baru Bab 1 (latar belakang lebih mudah ditulis setelah semuanya jelas). Bab 1 yang bagus justru sering ditulis terakhir."
    },
    {
      q: "Outline saya sudah disetujui pembimbing, tapi mau berubah saat menulis. Apa yang harus dilakukan?",
      a: "Wajar sekali. Outline adalah peta, bukan penjara. Yang penting: informasikan perubahan signifikan kepada pembimbing sebelum terlanjur menulis terlalu jauh. Perubahan kecil (rename sub-bab, urutan paragraf) tidak perlu lapor — perubahan besar (tambah/hilangkan variabel, ganti metode) harus dikonsultasikan."
    },
    {
      q: "Seberapa detail outline yang diperlukan sebelum mulai menulis?",
      a: "Idealnya sampai level 3 (contoh: 3.3.2 Prosedur Pengambilan Sampel) sebelum mulai drafting. Minimal sampai level 2 (3.3 Teknik Sampling). Outline yang hanya sampai level 1 terlalu abstrak dan akan membuat Anda mandeg saat menulis."
    }
  ],

  "m4-drafting": [
    {
      q: "Draft pertama saya jelek sekali. Apakah ini normal?",
      a: "100% normal dan bahkan diharapkan. Draft pertama hanya perlu ADA, bukan bagus. Anne Lamott menyebutnya 'shitty first drafts' — penulis profesional pun menulis draf pertama yang berantakan. Yang penting adalah: selesaikan draf, baru edit. Jangan edit saat menulis."
    },
    {
      q: "Berapa kata yang harus saya tulis per hari?",
      a: "Target 300–500 kata per hari untuk pemula adalah realistis dan berkelanjutan. 500 kata/hari = 1 bab dalam ~2 minggu. Yang lebih penting dari jumlah kata adalah konsistensi — menulis 300 kata setiap hari lebih baik dari 2000 kata sekali seminggu."
    },
    {
      q: "Kapan saya boleh mengutip langsung vs parafrase?",
      a: "Kutipan langsung: hanya untuk definisi konsep yang spesifik, pernyataan sangat khas seorang ahli, atau teks hukum/regulasi. Maksimal 40 kata per kutipan. Semua hal lain: parafrase dengan tetap mencantumkan sitasi. Terlalu banyak kutipan langsung mengurangi nilai akademis tulisan."
    },
    {
      q: "Dosen pembimbing tidak pernah balas pesan. Bagaimana agar bisa terus maju?",
      a: "Jangan menunggu untuk mulai menulis. Tulis saja dulu berdasarkan outline yang sudah ada, lalu kirim draf untuk review — bukan menunggu izin. Sebagian besar dosen lebih responsif jika ada draf konkret yang bisa dikomentar daripada pertanyaan abstrak."
    }
  ],

  "m5-editor": [
    {
      q: "Apakah perlu menunggu semua bab selesai sebelum revisi?",
      a: "Tidak. Revisi per bab jauh lebih efektif: selesaikan Bab 1 → minta feedback → revisi → baru lanjut Bab 2. Ini mencegah kesalahan struktural yang terlambat terdeteksi. Revisi setelah semua selesai sering menghasilkan kepanikan karena feedback datang bertumpuk."
    },
    {
      q: "Berapa persen similarity (turnitin) yang aman?",
      a: "Standar umum di Indonesia: di bawah 20–25%. Tapi setiap kampus berbeda — cek panduan institusi Anda. Yang lebih penting: similarity yang tinggi karena kutipan langsung tanpa tanda kutip (plagiarisme) jauh lebih berbahaya daripada similarity dari frasa teknis/umum yang memang tidak bisa diubah."
    },
    {
      q: "Feedback reviewer AI terasa terlalu keras. Apakah bisa dipercaya?",
      a: "AI reviewer memang dikalibrasi untuk bersikap kritis — persis seperti penguji sidang. Gunakan sebagai 'worst case scenario': jika prompt ini tidak punya masalah menurut AI reviewer, maka tulisan Anda kemungkinan besar aman. Tapi keputusan akhir tetap pada pertimbangan Anda dan dosen."
    }
  ],

  "m6-final": [
    {
      q: "Berapa lama biasanya sidang berlangsung dan apa yang dinilai?",
      a: "Sidang skripsi biasanya 60–90 menit: ~15 menit presentasi, ~45 menit tanya jawab. Penguji menilai: (1) penguasaan materi bukan hapal, (2) kemampuan menjawab pertanyaan kritis, (3) konsistensi antara judul-metode-temuan-kesimpulan, (4) kualitas penyajian visual."
    },
    {
      q: "Bagaimana menjawab pertanyaan yang tidak saya tahu jawabannya?",
      a: "Jangan panik atau mengarang. Jawab jujur: 'Terima kasih atas pertanyaannya. Untuk pertanyaan spesifik ini saya belum memiliki data/referensi yang cukup, namun berdasarkan temuan penelitian saya, [kaitkan dengan apa yang Anda tahu].' Kejujuran diapresiasi lebih dari jawaban ngawur."
    },
    {
      q: "Apakah format Power Point sangat penting untuk sidang?",
      a: "Sangat penting, tapi bukan soal estetika. Prinsip kunci: satu slide = satu pesan. Penguji sering bertanya berdasarkan apa yang ada di slide — jadi pastikan tidak ada angka atau pernyataan yang tidak bisa Anda jelaskan. Hindari bullet point panjang; gunakan visual, tabel, dan grafik."
    }
  ],

  "j1-ide": [
    {
      q: "Bagaimana cara menemukan 'gap' penelitian dengan cepat?",
      a: "Cara paling efektif: baca bagian 'limitations' dan 'future research' dari 10 paper terbaru di topik Anda. Para peneliti sendiri yang menunjukkan apa yang belum diteliti. Gap biasanya ada di: konteks/populasi berbeda, metode yang belum dicoba, variabel moderasi/mediasi yang diabaikan."
    },
    {
      q: "Jurnal SINTA berapa yang cocok untuk tujuan kenaikan pangkat dosen?",
      a: "Untuk angka kredit kenaikan pangkat: SINTA 1 = setara internasional bereputasi, SINTA 2 = internasional, SINTA 3–4 = nilai lebih rendah tapi tetap dihitung. Untuk jabatan Lektor ke atas, minimal SINTA 2. Cek aturan terbaru di SK Dikti karena berubah berkala."
    }
  ],

  "j2-imrad": [
    {
      q: "Apa perbedaan Results dan Discussion di IMRaD?",
      a: "Results: hanya sajikan data apa adanya, tanpa interpretasi. 'Analisis regresi menunjukkan koefisien β = 0,45 (p < 0,01).' Discussion: interpretasi kenapa demikian, kaitannya dengan teori, dan apa artinya. 'Temuan ini mengkonfirmasi teori X karena...'. Mencampur keduanya adalah kesalahan paling umum."
    },
    {
      q: "Haruskah abstract ditulis pertama atau terakhir?",
      a: "Abstract sebaiknya ditulis TERAKHIR, setelah seluruh paper selesai. Banyak peneliti menulis abstract di awal lalu lupa mengupdate-nya — hasilnya abstract tidak sesuai konten. Abstract yang baik adalah miniatur paper: satu kalimat per bagian IMRaD ditambah satu kalimat implikasi."
    }
  ],

  "j3-revisi": [
    {
      q: "Berapa lama biasanya proses peer review?",
      a: "Rata-rata 4–8 minggu untuk jurnal bereputasi. Bisa lebih cepat (2 minggu) untuk fast-track, atau lebih lama (6 bulan) untuk top journal. Major revision biasanya diberi 60–90 hari untuk revisi. Jika tidak ada kabar > 3 bulan, etis untuk mengirim email follow-up ke editor."
    },
    {
      q: "Bolehkah saya tidak setuju dengan komentar reviewer?",
      a: "Boleh — dan kadang perlu! Caranya: akui perspektif reviewer ('Kami memahami kekhawatiran reviewer'), jelaskan alasan ilmiah mengapa Anda tidak melakukan perubahan ('Namun, perubahan ini akan menyimpang dari tujuan penelitian karena...'), dan tunjukkan bukti pendukung. Reviewer menghargai counter-argument yang berdasar daripada kepatuhan buta."
    }
  ],

  "j4-submit": [
    {
      q: "Apa yang dimaksud desk rejection dan bagaimana menghindarinya?",
      a: "Desk rejection terjadi ketika editor menolak paper tanpa mengirimnya ke reviewer — biasanya karena: scope tidak sesuai jurnal, format tidak mengikuti author guidelines, similarity terlalu tinggi, atau kualitas bahasa sangat buruk. Cara menghindari: baca author guidelines kata per kata, dan kirim ke jurnal yang scope-nya benar-benar sesuai."
    }
  ],

  "p1-ide": [
    {
      q: "Apa yang pertama kali dibaca reviewer proposal hibah?",
      a: "Biasanya: (1) judul dan abstrak — apakah relevan dengan prioritas funder?, (2) CV peneliti utama — apakah kompeten?, (3) anggaran — apakah wajar?. Baru kemudian isi metodologi. Artinya: judul, abstrak, dan track record tim harus sangat kuat sebelum masuk detail."
    },
    {
      q: "Apakah proposal yang ditolak bisa diajukan ulang ke kompetisi berikutnya?",
      a: "Bisa, dan bahkan dianjurkan. Gunakan feedback dari reviewer sebelumnya (jika diberikan) untuk memperkuat proposal. Banyak proposal yang akhirnya lolos setelah revisi di 2–3 kompetisi. Yang penting: revisi sungguh-sungguh, bukan hanya ganti sampul."
    }
  ],

  "p2-metode": [
    {
      q: "Seberapa detail metodologi yang harus ada di proposal?",
      a: "Cukup detail untuk meyakinkan reviewer bahwa Anda BISA melakukannya, tapi tidak harus setail laporan final. Wajib ada: desain penelitian, prosedur pengumpulan data, teknik analisis, dan timeline. Ethical clearance juga harus diantisipasi jika penelitian melibatkan subjek manusia/hewan."
    }
  ],

  "p3-rencana": [
    {
      q: "Berapa persen anggaran yang biasanya dialokasikan untuk honorarium peneliti?",
      a: "Bergantung pada funder, tapi umum: honorarium peneliti maksimal 30–40% dari total anggaran. Beberapa funder (seperti Kemendikbud-Ristek) memiliki standar khusus — selalu cek panduan biaya masing-masing program. Anggaran yang terlihat 'terlalu besar untuk honorarium' sering menjadi alasan penilaian rendah."
    }
  ],

  "p4-final": [
    {
      q: "Cover letter proposal hibah itu penting atau formalitas saja?",
      a: "Sangat penting, terutama untuk hibah kompetitif. Cover letter yang baik secara eksplisit menyebutkan: (1) program yang dituju, (2) judul dan ringkasan dalam 2 kalimat, (3) novelty/kontribusi unik, dan (4) mengapa tim Anda layak. Editor/reviewer sering membaca cover letter sebelum proposal itu sendiri."
    }
  ],

  "f1-premis": [
    {
      q: "Premis saya terlalu mirip dengan cerita yang sudah ada. Apa yang harus dilakukan?",
      a: "Premis yang mirip bukan masalah — CARA bercerita yang membedakan. Romeo & Juliet sudah ada ratusan 'klone'-nya tapi semua berbeda. Pertanyaan kunci: apa yang unik dari sudut pandang, dunia, atau karakter Anda? Ubah satu elemen kunci (setting, protagonis, atau stakes) untuk menciptakan pembeda yang cukup."
    },
    {
      q: "Bagaimana cara tahu apakah premis saya cukup kuat?",
      a: "Test logline ke 5 orang berbeda yang tidak tahu proyek Anda. Jika 3 dari 5 bilang 'wah, menarik!' atau langsung bertanya 'terus gimana?' — premisnya kuat. Jika reaksinya datar atau bingung, ada yang perlu diperbaiki di level konflik atau stakes."
    }
  ],

  "f2-karakter": [
    {
      q: "Apa perbedaan 'want' dan 'need' karakter, dan mengapa itu penting?",
      a: "'Want' adalah apa yang karakter pikir dia butuhkan (tujuan sadar, biasanya eksternal: kekayaan, cinta, kemenangan). 'Need' adalah apa yang benar-benar dibutuhkan karakternya untuk tumbuh (biasanya internal: belajar memaafkan, menerima diri, dll). Konflik terbaik muncul ketika want dan need saling bertentangan."
    },
    {
      q: "Karakter saya terasa datar. Bagaimana cara memperkuatnya?",
      a: "Coba teknik 'three-dimensionalization': (1) tambahkan satu kebiasaan unik yang tidak ada hubungannya dengan plot, (2) berikan satu pandangan yang kontradiktif dengan kepribadian utamanya, (3) tentukan backstory wound spesifik yang membentuk worldview-nya. Karakter 3D adalah yang punya kontradiksi internal."
    }
  ],

  "f3-dunia": [
    {
      q: "Seberapa banyak detail world building yang harus saya tulis vs yang muncul di cerita?",
      a: "Prinsip iceberg: 80% detail dunia cukup ada di 'bible' privat Anda, 20% yang terlihat oleh pembaca. Tapi 80% itu yang membuat 20% terasa nyata dan konsisten. Jangan world-build dulu sebelum ada cerita — bangun dunia sesuai kebutuhan plot, bukan sebaliknya."
    }
  ],

  "f4-outline": [
    {
      q: "Apa itu three-act structure dan haruskah saya menggunakannya?",
      a: "Three-act structure adalah: Setup (perkenalan dunia & karakter, ~25%) → Confrontation (konflik berkembang, midpoint, all-hope-seems-lost, ~50%) → Resolution (klimaks dan resolusi, ~25%). Tidak wajib, tapi sangat membantu untuk mendeteksi plot holes dan pace yang off. Banyak penulis menggunakannya sebagai scaffolding sebelum mengabaikannya di draf."
    },
    {
      q: "Saya sudah outline detail tapi masih merasa cerita 'kosong'. Kenapa?",
      a: "Outline yang 'kosong' biasanya berarti scene tidak punya internal stakes — hanya external event. Setiap scene perlu menjawab: 'Bagaimana hal ini mengubah karakter atau hubungan antar karakter?' Plot yang menggerakkan karakter vs karakter yang menggerakkan plot — yang kedua jauh lebih kuat."
    }
  ],

  "f5-drafting": [
    {
      q: "Haruskah saya menulis cerita secara linear dari awal sampai akhir?",
      a: "Tidak harus. Banyak penulis menulis scene yang paling mereka excited dulu untuk menjaga momentum — lalu mengisi bagian yang 'wajib ada' belakangan. Yang penting adalah konsistensi karakterisasi dan timeline: catat di mana setiap scene terjadi dalam kronologi cerita."
    },
    {
      q: "Dialog saya terasa kaku dan tidak natural. Apa solusinya?",
      a: "Baca dialog Anda dengan keras — kalimat yang awkward akan terasa di mulut. Trick terbaik: kurangi dialog yang terlalu informatif ('Kamu tahu kan, kita bertemu 5 tahun lalu di...') — karakter nyata tidak bicara seperti itu. Tambahkan subtext: apa yang karakter TIDAK katakan? Dialog terbaik memiliki 2 lapisan: apa yang terucap dan apa yang sebenarnya dimaksud."
    }
  ],

  "f6-revisi": [
    {
      q: "Kapan saya tahu cerita sudah siap untuk dibaca orang lain (beta reader)?",
      a: "Setelah selesai revisi struktur besar (plot, karakter arc) dan Anda tidak lagi malu menunjukkannya. Jangan kirim ke beta reader terlalu awal — feedback di draft yang terlalu mentah sering tidak actionable dan bisa membuat Anda down. Namun, jangan tunggu 'sempurna' — itu tidak pernah datang."
    },
    {
      q: "Beta reader saya bilang cerita saya membosankan di bagian tengah. Bagaimana memperbaikinya?",
      a: "'Sagging middle' adalah masalah paling umum. Solusi: (1) naikkan stakes di midpoint — sesuatu yang irreversible terjadi, (2) tambahkan plot twist atau revelation baru yang memaksa karakter mengubah pendekatan, (3) potong scene yang tidak mengubah apa-apa. The golden rule: setiap scene harus mengubah sesuatu — status karakter, informasi, atau dunia."
    }
  ],

  // ── DOSEN — HIBAH ────────────────────────────────────────────────────────

  "d1-hibah": [
    {
      q: "Skema hibah mana yang paling realistis untuk dosen baru (asisten ahli)?",
      a: "Untuk dosen baru: mulai dari hibah internal kampus atau Penelitian Dosen Pemula (PDP) dari DRTPM. Syaratnya lebih ringan dan persaingannya lebih sedikit. Hindari skema kompetitif nasional (Penelitian Dasar/Terapan) sebelum punya minimal 2–3 publikasi Sinta 2 dan pengalaman hibah sebelumnya."
    },
    {
      q: "Berapa lama waktu yang dibutuhkan untuk menulis satu proposal hibah yang kompetitif?",
      a: "Proposal hibah yang serius membutuhkan 4–8 minggu kerja intensif, bukan 3 hari sebelum deadline. Breakdown: minggu 1 (riset skema + studi literatur), minggu 2–3 (penulisan konten utama), minggu 4 (anggaran + lampiran), minggu 5–6 (review kolega + revisi), minggu 7–8 (finalisasi + submit). Proposal yang dikebut sering terlihat dari kualitasnya."
    },
    {
      q: "Apakah boleh memasukkan mahasiswa sebagai anggota tim hibah?",
      a: "Boleh dan bahkan dianjurkan untuk hibah yang melibatkan komponen pengembangan SDM. Namun pastikan peran mahasiswa jelas dan justified — misalnya sebagai enumerator, asisten laboratorium, atau co-author laporan. Honorarium mahasiswa juga harus sesuai standar SBU (Standar Biaya Umum) yang berlaku."
    },
    {
      q: "Apa perbedaan laporan kemajuan dan laporan akhir hibah?",
      a: "Laporan kemajuan (biasanya di pertengahan tahun) melaporkan progres vs timeline: apa yang sudah tercapai, apa yang belum, dan mengapa. Laporan akhir adalah dokumentasi lengkap seluruh kegiatan, realisasi anggaran 100%, dan capaian luaran. Keduanya wajib — keterlambatan bisa memengaruhi kesempatan hibah berikutnya."
    }
  ],

  "d2-pkm": [
    {
      q: "Bagaimana cara menemukan mitra PKM yang tepat?",
      a: "Mitra yang baik punya tiga syarat: (1) masalah yang spesifik dan terukur (bukan 'kurang pengetahuan'), (2) antusiasme dan komitmen untuk berpartisipasi aktif, (3) kapasitas untuk melanjutkan program secara mandiri. Cari di lingkungan terdekat: desa binaan kampus, UMKM lokal, atau lembaga sosial yang sudah punya hubungan dengan institusi Anda."
    },
    {
      q: "Seberapa penting Surat Kesediaan Mitra dan apa isinya?",
      a: "Sangat penting — ini bukti mitra nyata dan berkomitmen, bukan fiktif. Isinya minimal: identitas mitra (nama, alamat, bidang usaha/kegiatan), masalah yang diakui dan ingin dipecahkan, bentuk dukungan mitra (tempat, waktu, dana pendamping jika ada), dan tanda tangan pimpinan dengan stempel resmi."
    },
    {
      q: "Apa luaran yang paling dinilai untuk PKM?",
      a: "Luaran prioritas (dari tertinggi): (1) Publikasi di jurnal pengabdian terindeks Sinta, (2) HKI (Hak Kekayaan Intelektual) — paten sederhana, merek, atau hak cipta, (3) Buku/modul ber-ISBN, (4) Video dokumentasi program (YouTube dengan views signifikan). Kombinasi minimal 2 jenis luaran akan memperkuat laporan akhir."
    }
  ],

  "d3-publikasi": [
    {
      q: "Berapa lama proses review di jurnal Sinta 1 atau Scopus Q2–Q3?",
      a: "Rata-rata 3–6 bulan dari submit hingga keputusan pertama. Jurnal top bisa 6–12 bulan. Strategi: jangan submit satu jurnal, tunggu, baru submit lagi jika ditolak — tapi manajemen pipeline: kirim paper A ke jurnal X, sambil kerjakan paper B. Jika tidak ada kabar > 3 bulan, kirim email follow-up sopan ke editor."
    },
    {
      q: "Bolehkah satu data penelitian dipecah menjadi dua paper (salami slicing)?",
      a: "Boleh jika setiap paper punya pertanyaan penelitian dan kontribusi yang benar-benar berbeda. Namun yang tidak boleh: memecah satu paper menjadi dua hanya karena word count — ini disebut 'salami slicing' dan bisa berujung retraksi. Selalu disclosure ke editor jika ada paper terkait yang sedang diproses di tempat lain."
    },
    {
      q: "Bagaimana cara merespons major revision dari reviewer dengan efektif?",
      a: "Gunakan format tabel: kolom 1 (komentar reviewer lengkap), kolom 2 (respons Anda), kolom 3 (perubahan di manuskrip beserta nomor halaman/baris). Untuk setiap komentar: akui → jelaskan → tunjukkan perubahan. Jika tidak setuju, tetap akui perspektif reviewer dulu, baru berikan counter-argument berbasis data. Deadline major revision biasanya 60–90 hari."
    }
  ],

  "d4-pengajaran": [
    {
      q: "Apa perbedaan RPS yang OBE vs RPS tradisional?",
      a: "RPS tradisional berfokus pada 'apa yang diajarkan dosen' (teacher-centered). RPS OBE (Outcome Based Education) berfokus pada 'apa yang bisa dilakukan mahasiswa setelah belajar' (student-centered). Perbedaan kunci: CPMK harus menggunakan kata kerja Bloom's Taxonomy yang terukur (misalnya 'mahasiswa mampu menganalisis...' bukan 'mahasiswa mengerti...'). Setiap kegiatan dan penilaian harus aligned dengan CPMK."
    },
    {
      q: "Berapa poin angka kredit untuk menulis buku ajar?",
      a: "Berdasarkan BKD: Buku Ajar ber-ISBN = 3 poin angka kredit per buku (sebagai penulis pertama). Buku referensi = 3 poin. Modul/diktat = 1,5 poin. Angka kredit ini dihitung dalam komponen Penelitian/Pengembangan, bukan Pengajaran. Pastikan ISBN sudah diperoleh sebelum diklaim di SISTER."
    },
    {
      q: "Bagaimana cara menyusun soal ujian yang baik dan sesuai CPMK?",
      a: "Soal yang baik harus aligned dengan CPMK yang diukur — ini disebut constructive alignment. Gunakan taksonomi Bloom: C1 (Ingat/Remember) untuk soal hafalan, C2 (Pahami) untuk pemahaman konsep, C3 (Terapkan) untuk kasus, C4–C6 (Analisis/Evaluasi/Mencipta) untuk level tinggi. Distribusi ideal untuk S1: 20% C1–C2, 50% C3–C4, 30% C5–C6."
    }
  ],

  // ── KREATOR & TRAINER ─────────────────────────────────────────────────────

  "p-kreator": [
    {
      q: "Berapa panjang ideal ebook yang bisa dijual dengan harga Rp 100–300 ribu?",
      a: "Panjang bukan penentu harga — spesifisitas dan hasil yang dijanjikan yang menentukan. Ebook 30–50 halaman yang sangat actionable bisa dijual lebih mahal dari ebook 200 halaman yang generik. Rule of thumb: setiap halaman harus ada 'quick win' yang bisa langsung dipraktikkan pembaca. Mulai dengan Minimum Viable Ebook: 20–30 halaman, validasi, baru perluas."
    },
    {
      q: "Haruskah saya buat kelas online dulu atau ebook dulu?",
      a: "Mulai dengan ebook: lebih cepat dibuat (1–2 minggu), lebih murah diproduksi, dan bisa jadi 'validator' apakah ada yang mau bayar untuk topik ini. Jika ebook laku, maka kelas online adalah natural upsell. Urutan ideal: ebook → kelas basic → kelas advanced/mentorship. Jangan loncat langsung ke kelas tanpa validasi pasar."
    },
    {
      q: "Bagaimana cara menetapkan harga ebook atau kelas online?",
      a: "Jangan hitung dari biaya produksi — hitung dari nilai yang diterima pembeli. Jika ebook Anda membantu seseorang dapat klien pertama senilai Rp 5 juta, harga Rp 150 ribu sangat wajar. Strategi: riset 5 kompetitor, ambil harga median mereka, lalu diferensiasi berdasarkan spesifisitas dan hasil yang dijanjikan. Underpricing merusak persepsi nilai — jangan takut pasang harga fair."
    },
    {
      q: "Apa platform terbaik untuk jual ebook atau kelas online di Indonesia?",
      a: "Untuk ebook: Gumroad (internasional, mudah setup), Lynks.id atau Sociabuzz (lokal, bayar via transfer lokal), atau Tokopedia Digital. Untuk kelas: Teachable / Kajabi (internasional, fitur lengkap), Skill.id atau Whello (lokal). Mulai dari yang paling sederhana — kelebihan fitur tidak sepenting mulai lebih cepat dan validasi pasar."
    }
  ]
};
