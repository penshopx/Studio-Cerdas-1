export interface FieldGuide {
  title: string;
  content: string;
  tips: string[];
  examples: string[];
  warning?: string;
}

interface FieldGuideMatcher {
  keywords: string[];
  guide: FieldGuide;
}

const MATCHERS: FieldGuideMatcher[] = [
  // ── AKADEMIK ───────────────────────────────────────────────────────────────
  {
    keywords: ['topik penelitian', 'topik / masalah', 'topik / judul', 'topik/masalah'],
    guide: {
      title: 'Topik Penelitian',
      content:
        'Topik penelitian adalah area masalah yang ingin Anda kaji. Topik yang kuat bukan "belum pernah diteliti sama sekali", tapi "belum diteliti di konteks ini, dengan metode ini, pada populasi ini". Spesifisitas adalah kunci.',
      tips: [
        'Hindari topik terlalu luas: "Kualitas Layanan" → lebih baik: "Pengaruh Kualitas Layanan BPJS terhadap Kepuasan Pasien Rawat Jalan di Puskesmas Kota Bandung"',
        'Topik harus bisa dijawab secara empiris — bukan normatif atau filosofis semata',
        'Pastikan ada data yang bisa dikumpulkan (responden, dokumen, arsip, dll.)',
        'Cek minimal 3–5 jurnal SINTA 1–2 terkait — gap yang belum diteliti di sanalah nilai noveltasmu',
      ],
      examples: [
        'Pengaruh Beban Kerja terhadap Burnout Karyawan Generasi Z di Startup Teknologi Jakarta',
        'Efektivitas Model Pembelajaran Problem-Based Learning terhadap Kemampuan Berpikir Kritis Mahasiswa Farmasi',
        'Analisis Sentimen Masyarakat terhadap Kebijakan PPKM menggunakan Twitter Data 2021–2022',
      ],
    },
  },
  {
    keywords: ['das sollen', 'kondisi ideal'],
    guide: {
      title: 'Kondisi Ideal (Das Sollen)',
      content:
        'Das Sollen adalah kondisi seharusnya — standar, regulasi, teori, atau ekspektasi yang menjadi tolok ukur. Ini adalah "realita ideal" yang dijanjikan oleh teori, kebijakan, atau standar yang berlaku.',
      tips: [
        'Sumberkan dari regulasi/UU/Peraturan, teori dari buku/jurnal, atau standar organisasi (ISO, KEMENKES, dll.)',
        'Tulis dalam kalimat positif: "Seharusnya...", "Idealnya...", "Menurut [teori/regulasi]..."',
        'Sertakan sumber spesifik jika ada (misal: UU No. 25 Tahun 2009 tentang Pelayanan Publik)',
      ],
      examples: [
        'Menurut UU No. 36 Tahun 2009, setiap warga negara berhak mendapatkan pelayanan kesehatan yang berkualitas, merata, dan terjangkau',
        'Teori motivasi Herzberg menyatakan bahwa karyawan yang terpuaskan faktor hygiene-nya akan memiliki produktivitas kerja yang optimal',
        'Standar ISO 9001:2015 menetapkan bahwa setiap proses bisnis harus terdokumentasi dan terukur secara konsisten',
      ],
    },
  },
  {
    keywords: ['das sein', 'kondisi realita'],
    guide: {
      title: 'Kondisi Realita (Das Sein)',
      content:
        'Das Sein adalah kondisi nyata di lapangan saat ini — kesenjangan antara harapan (das sollen) dan kenyataan inilah yang menjadi inti masalah penelitianmu. Harus didukung data atau fakta empiris.',
      tips: [
        'Dukung dengan data konkret: angka, persentase, hasil observasi awal, kutipan wawancara informal',
        'Hindari kalimat umum seperti "masih banyak yang belum..." — ganti dengan data spesifik',
        'Data bisa berasal dari: laporan tahunan, BPS, prasurvei, berita terpercaya, atau data primer kecil',
      ],
      examples: [
        'Berdasarkan data BPJS Kesehatan 2023, tingkat kepuasan pasien Puskesmas di Kota Bandung hanya mencapai 62%, jauh di bawah target nasional 80%',
        'Hasil prasurvei terhadap 30 mahasiswa menunjukkan 73% mengalami gejala burnout akademik seperti kelelahan kronis dan penurunan motivasi belajar',
        'Laporan audit internal perusahaan PT XYZ tahun 2023 mencatat bahwa 45% karyawan sering melewatkan deadline proyek karena beban kerja yang tidak terdistribusi merata',
      ],
    },
  },
  {
    keywords: ['dampak kesenjangan', 'gap'],
    guide: {
      title: 'Dampak / Research Gap',
      content:
        'Bagian ini menjelaskan apa akibat nyata dari kesenjangan antara das sollen dan das sein — mengapa masalah ini penting untuk diteliti sekarang, bukan nanti.',
      tips: [
        'Jelaskan dampak ke berbagai pihak: individu, organisasi, masyarakat, atau negara',
        'Bisa berupa: kerugian finansial, penurunan kualitas, risiko sosial, atau inefisiensi sistem',
        'Hubungkan dengan konteks terkini — mengapa relevan di tahun ini?',
      ],
      examples: [
        'Jika tidak segera diatasi, penurunan kepuasan layanan kesehatan ini berisiko menurunkan kepatuhan masyarakat terhadap program JKN dan memperburuk capaian SDGs di bidang kesehatan',
        'Tingginya burnout di kalangan mahasiswa dapat berdampak pada dropout rate yang meningkat dan penurunan kualitas lulusan perguruan tinggi secara nasional',
      ],
    },
  },
  {
    keywords: ['variabel', 'konstruk penelitian'],
    guide: {
      title: 'Variabel / Konstruk Penelitian',
      content:
        'Variabel adalah konsep yang diukur dalam penelitian. Bedakan: Variabel Independen (X) = penyebab, Variabel Dependen (Y) = akibat, Variabel Moderating/Mediating (Z) = pengatur hubungan.',
      tips: [
        'Tulis dalam format: "Variabel X (Bebas): ..., Variabel Y (Terikat): ..."',
        'Setiap variabel harus memiliki indikator yang bisa diukur — bukan hanya nama konsep abstrak',
        'Sertakan teori/ahli yang menjadi dasar setiap variabel (misal: Burnout — Maslach & Jackson, 1981)',
        'Untuk SEM/PLS, setiap konstruk minimal 3 indikator/item',
      ],
      examples: [
        'X1: Beban Kerja (Meshkati, 1988) — 5 indikator: tuntutan fisik, mental, temporal, performa, frustrasi\nX2: Dukungan Sosial (House, 1981) — 4 indikator: informasional, emosional, instrumental, appraisal\nY: Burnout (Maslach & Jackson, 1981) — 3 dimensi: kelelahan emosional, depersonalisasi, pencapaian pribadi',
        'X: Kualitas Pelayanan (Parasuraman et al., 1988) — 5 dimensi SERVQUAL: tangible, reliability, responsiveness, assurance, empathy\nY: Kepuasan Pelanggan (Oliver, 1980) — 3 indikator: kepuasan keseluruhan, ekspektasi terpenuhi, konfirmasi harapan',
      ],
    },
  },
  {
    keywords: ['populasi', 'sampling', 'rencana sampling'],
    guide: {
      title: 'Populasi & Rencana Sampling',
      content:
        'Populasi adalah keseluruhan subjek penelitian. Sampel adalah bagian yang diteliti. Pemilihan teknik sampling menentukan generalisabilitas temuanmu.',
      tips: [
        'Tentukan populasi dengan jelas: siapa + di mana + kapan (misal: "mahasiswa S1 aktif Universitas X tahun 2024")',
        'Kuantitatif: gunakan rumus Slovin atau G*Power untuk menghitung n minimum',
        'Kualitatif: tentukan kriteria informan (purposive/theoretical sampling) — jumlah bukan prioritas, kedalaman informasi yang utama',
        'Jelaskan teknik sampling: Random (probability) atau Non-random (purposive, snowball, convenience)',
      ],
      examples: [
        'Populasi: 850 karyawan tetap PT XYZ. Sampel: 265 orang (Slovin, e=5%). Teknik: Proportionate Stratified Random Sampling berdasarkan divisi',
        'Populasi: manajer menengah di perusahaan manufaktur Jawa Timur. Sampel: 10–12 informan (purposive). Kriteria: minimal 3 tahun menjabat, pernah mengalami restrukturisasi organisasi',
      ],
    },
  },
  {
    keywords: ['instrumen', 'teknik analisis'],
    guide: {
      title: 'Instrumen & Teknik Analisis',
      content:
        'Instrumen adalah alat pengumpul data (kuesioner, pedoman wawancara, lembar observasi). Teknik analisis adalah cara mengolah data yang terkumpul menjadi temuan.',
      tips: [
        'Sebutkan instrumen utama dan uji validitas/reliabilitasnya (Cronbach Alpha ≥ 0.7, loading factor ≥ 0.6)',
        'Kuantitatif: SEM-PLS (SmartPLS), AMOS, SPSS (regresi berganda, ANOVA, uji beda)',
        'Kualitatif: Miles & Huberman (reduksi data → penyajian → kesimpulan), Nvivo/Atlas.ti opsional',
        'Sertakan justifikasi pemilihan alat analisis — mengapa SEM-PLS dan bukan regresi biasa?',
      ],
      examples: [
        'Instrumen: Kuesioner tertutup skala Likert 5 poin (adaptasi dari Maslach Burnout Inventory). Analisis: SEM-PLS (SmartPLS 4.0) — evaluasi model pengukuran (AVE, CR, HTMT) dan model struktural (R², path coefficient, bootstrapping)',
        'Instrumen: Pedoman wawancara semi-terstruktur (15–20 pertanyaan per informan) + observasi lapangan. Analisis: Tematik induktif (Braun & Clarke, 2006) dengan member-checking untuk validasi',
      ],
    },
  },
  {
    keywords: ['teori', 'ahli', 'instrumen yang dijadikan acuan', 'teori referensi'],
    guide: {
      title: 'Teori & Referensi Utama',
      content:
        'Landasan teori adalah fondasi konseptual yang memberi justifikasi ilmiah pada setiap variabel dan hipotesismu. Pilih teori yang relevan, terukur, dan banyak digunakan dalam penelitian sejenis.',
      tips: [
        'Format: Nama Teori (Tokoh, Tahun) — sertakan konsep utama yang relevan',
        'Prioritaskan teori yang sudah dioperasionalisasikan dalam instrumen terstandar (misal: SERVQUAL, MBI, UTAUT)',
        'Untuk tinjauan pustaka, gunakan jurnal terbaru (≤10 tahun) dari Scopus/WoS atau SINTA 1–2',
        'Jika variabel Anda belum banyak diteliti, perkuat dengan teori induk (grand theory) + teori madya',
      ],
      examples: [
        'Grand Theory: Social Cognitive Theory (Bandura, 1986)\nMiddle Theory: Conservation of Resources Theory (Hobfoll, 1989)\nVariabel X: Job Demands-Resources Model (Bakker & Demerouti, 2007)\nVariabel Y: Maslach Burnout Inventory (Maslach & Jackson, 1981)',
        'TAM (Technology Acceptance Model) — Davis (1989): PU & PEOU\nDeLone & McLean IS Success Model (2003): kualitas sistem, informasi, layanan\nUTAUT2 (Venkatesh et al., 2012): untuk adopsi teknologi konsumen',
      ],
    },
  },
  {
    keywords: ['isu utama', 'konteks masalah'],
    guide: {
      title: 'Isu Utama & Konteks Masalah',
      content:
        'Bagian ini menjelaskan latar belakang mengapa topik ini relevan dibahas sekarang — berikan framing yang membuat pembaca atau editor langsung mengerti urgensinya.',
      tips: [
        'Mulai dari konteks makro (nasional/global), lalu persempit ke konteks spesifik yang kamu teliti',
        'Gunakan data terkini dari sumber terpercaya: BPS, Kemenkes, laporan industri, berita nasional',
        'Identifikasi siapa yang terdampak dan mengapa mereka penting',
      ],
      examples: [
        'Di tengah akselerasi transformasi digital pasca-pandemi, UMKM Indonesia menghadapi tekanan ganda: tuntutan adopsi teknologi yang cepat namun keterbatasan literasi digital. Data Kemenkominfo (2023) mencatat baru 22% UMKM yang benar-benar memanfaatkan platform digital untuk transaksi bisnis.',
      ],
    },
  },
  {
    keywords: ['fakta', 'data kunci', 'data/fakta pendukung'],
    guide: {
      title: 'Fakta / Data Kunci',
      content:
        'Kumpulkan fakta dan data yang akan mendukung argumen atau narasi tulisanmu. Semakin spesifik dan terverifikasi, semakin kuat posisimu.',
      tips: [
        'Sertakan sumber dan tahun data — pembaca perlu bisa memverifikasi',
        'Lebih baik 3 fakta spesifik + sumber daripada 10 klaim umum tanpa bukti',
        'Kombinasikan: angka kuantitatif + kutipan ahli + studi kasus konkret',
      ],
      examples: [
        'Fakta 1: Literasi keuangan Indonesia 49,68% (OJK, 2022) — terendah ke-5 di ASEAN\nFakta 2: 67% startup gagal di tahun ke-3 akibat mismanagement arus kas (CB Insights, 2023)\nFakta 3: "Financial literacy is the key differentiator between sustainable and failing SMEs" — World Bank (2022)',
      ],
    },
  },

  // ── PROFESIONAL & KREATOR ─────────────────────────────────────────────────
  {
    keywords: ['target pembaca', 'target peserta', 'target pembeli', 'target audiens'],
    guide: {
      title: 'Target Pembaca / Audiens',
      content:
        'Mendeskripsikan audiens secara spesifik adalah kunci konten yang tepat sasaran. Jangan bilang "semua orang" — semakin spesifik, semakin kuat resonansinya.',
      tips: [
        'Gunakan formula: Demografi + Situasi + Pain Point + Aspirasi',
        'Bayangkan satu orang konkret, bukan segmen abstrak — siapa namanya, apa pekerjaannya, apa yang membuatnya susah tidur?',
        'Sebutkan apa yang sudah mereka coba dan mengapa belum berhasil',
      ],
      examples: [
        'Mahasiswa S1 semester 5–8 yang sedang mengerjakan skripsi, bingung menentukan topik yang "tidak pasaran" tapi tetap feasible, sudah baca puluhan jurnal tapi makin bingung. Ingin lulus tepat waktu tapi takut ditolak proposal.',
        'Freelancer desainer grafis 2–5 tahun pengalaman yang sudah punya klien tapi belum bisa naik harga jasa, takut kehilangan klien lama jika menaikkan rate, ingin transisi ke produk digital tapi tidak tahu mulai dari mana.',
        'Guru SD di daerah yang aktif di komunitas pendidikan, ingin menulis konten edukatif tapi merasa "bukan penulis", punya banyak pengalaman mengajar tapi belum tahu cara mengubahnya jadi konten yang menarik.',
      ],
    },
  },
  {
    keywords: ['masalah utama', 'pain point', 'masalah / pain'],
    guide: {
      title: 'Masalah Utama / Pain Point',
      content:
        'Pain point bukan sekadar "masalah" — ini adalah rasa sakit yang dirasakan audiens secara emosional, bukan hanya rasional. Konten yang menyentuh pain point yang tepat akan terasa seperti "ini tentang gue banget".',
      tips: [
        'Bedakan: Functional pain (masalah fungsional) vs Emotional pain (rasa frustrasi/takut/malu)',
        'Gunakan bahasa audiens — bukan bahasa ilmiah atau marketing',
        'Jelaskan konsekuensi yang mereka rasakan jika masalah ini tidak selesai',
      ],
      examples: [
        'Fungsional: Tidak tahu cara menyusun kerangka skripsi yang runtut\nEmosional: Takut dianggap "tidak serius" oleh dosen pembimbing, malu saat presentasi proposal tidak bisa menjawab pertanyaan dasar',
        'Fungsional: Konten sosmed stagnan di 500 followers setelah 6 bulan aktif posting\nEmosional: Mulai meragukan kemampuan diri sendiri, membandingkan dengan kreator lain yang lebih cepat berkembang, capek posting tapi hasilnya nol',
      ],
    },
  },
  {
    keywords: ['transformasi', 'hasil akhir yang dijanjikan', 'hasil setelah baca', 'output peserta'],
    guide: {
      title: 'Transformasi / Hasil yang Dijanjikan',
      content:
        'Transformasi adalah jembatan antara kondisi audiens SEBELUM dan SESUDAH menggunakan produk/kontenmu. Ini adalah janji utama yang harus bisa disampaikan secara konkret dan terukur.',
      tips: [
        'Formula: "Dari [kondisi sebelum] → menjadi [kondisi sesudah]" — buat spesifik dan terasa nyata',
        'Hindari klaim abstrak: "menjadi lebih sukses" → ganti dengan "mampu menulis proposal skripsi 5 halaman dalam 3 hari"',
        'Bedakan: Transformasi eksternal (hasil nyata) + Transformasi internal (rasa percaya diri, ketenangan)',
      ],
      examples: [
        'Dari: Mahasiswa yang bingung memilih topik dan takut proposal ditolak\nMenjadi: Mampu menyusun proposal skripsi lengkap (BAB 1–3) dengan topik yang jelas, gap terdefinisi, dan siap dipertahankan di depan dosen pembimbing',
        'Dari: Freelancer yang charge Rp 500K per desain dan takut menaikkan harga\nMenjadi: Memiliki strategi pricing berbasis nilai, berani charge Rp 2–5 juta per proyek, dan tahu cara mengkomunikasikan value ke klien ideal',
      ],
    },
  },
  {
    keywords: ['tagline', 'janji utama'],
    guide: {
      title: 'Tagline / Janji Utama',
      content:
        'Tagline yang kuat adalah kalimat tunggal yang langsung membuat target audiens berpikir "ini yang gue butuhkan". Formula terbaik: [Siapa] + [Hasil Konkret] + [Tanpa/Bahkan jika] + [Hambatan umum].',
      tips: [
        'Maksimal 10–15 kata — harus bisa dipahami dalam 3 detik',
        'Fokus pada hasil/manfaat, bukan fitur/proses',
        'Test: apakah audiens bisa membayangkan dirinya dalam tagline ini?',
        'Hindari kata-kata klise: "terbaik", "terpercaya", "solusi komprehensif"',
      ],
      examples: [
        '"Skripsi Selesai Tanpa Revisi Berulang — Bahkan Kalau Kamu Baru Mulai"',
        '"Dari 0 ke 10.000 Followers dalam 90 Hari — Tanpa Harus Posting Setiap Hari"',
        '"Proposal Hibah DIKTI yang Lolos — Bukan Sekadar Lengkap, Tapi Meyakinkan"',
        '"Jual Kelas Online Pertamamu dalam 30 Hari — Meskipun Kamu Belum Punya Audiens"',
      ],
    },
  },
  {
    keywords: ['manfaat konkret', 'manfaat yang didapat'],
    guide: {
      title: 'Manfaat Konkret (Bukan Fitur)',
      content:
        'Fitur adalah apa yang ada/dilakukan produk. Manfaat adalah apa yang dirasakan audiens. Orang tidak beli bor — mereka beli lubang di dinding. Jual manfaatnya, bukan fiturnya.',
      tips: [
        'Formula: "Kamu bisa [manfaat] sehingga [dampak positif yang lebih besar]"',
        'Bedakan: Manfaat langsung (immediate) vs Manfaat akhir (ultimate) — jual yang kedua',
        'Buat daftar 5–7 manfaat, urutkan dari yang paling "wow" untuk audiens',
      ],
      examples: [
        'Fitur: "Modul 6 sesi + template Notion"\nManfaat: "Kamu bisa menyusun kerangka skripsi lengkap dalam weekend tanpa harus bolak-balik revisi konsep bersama dosen"',
        'Fitur: "Akses rekaman selamanya"\nManfaat: "Kamu bisa belajar di sela-sela waktu kerja tanpa takut ketinggalan materi — tonton ulang kapanpun kamu butuh"',
      ],
    },
  },
  {
    keywords: ['cpmk', 'kemampuan yang diukur', 'learning objectives', 'capaian pembelajaran'],
    guide: {
      title: 'CPMK / Learning Objectives',
      content:
        'CPMK (Capaian Pembelajaran Mata Kuliah) atau Learning Objectives adalah pernyataan spesifik tentang apa yang bisa dilakukan mahasiswa/peserta SETELAH mengikuti pembelajaran. Harus bisa diamati dan diukur.',
      tips: [
        'Gunakan kata kerja operasional Taksonomi Bloom: mengingat → memahami → menerapkan → menganalisis → mengevaluasi → mencipta',
        'Format: "Mahasiswa mampu [kata kerja] [objek] [kondisi/kriteria]"',
        'Hindari kata kerja abstrak: "mengerti", "menghargai", "menyadari" — tidak terukur',
        'Setiap CPMK harus terhubung ke CPL (Capaian Program Lulusan) dan dapat diases melalui tugas/ujian',
      ],
      examples: [
        'C1-C2: Mahasiswa mampu menjelaskan konsep dasar kecerdasan buatan dan membedakan supervised, unsupervised, dan reinforcement learning (tes tertulis)\nC3-C4: Mahasiswa mampu mengimplementasikan algoritma klasifikasi menggunakan Python dan menganalisis performa model dengan confusion matrix (praktikum + laporan)\nC5-C6: Mahasiswa mampu merancang solusi ML untuk studi kasus nyata dan mengevaluasi keterbatasan serta risiko etikanya (proyek kelompok + presentasi)',
      ],
    },
  },
  {
    keywords: ['catatan mentah', 'brain dump', 'catatan kasar'],
    guide: {
      title: 'Catatan Mentah / Brain Dump',
      content:
        'Tulis SEMUA yang ada di kepala tentang penelitianmu — tidak perlu rapi, tidak perlu urut, tidak perlu akademis. AI akan mengidentifikasi komponen penting dan mengubahnya menjadi struktur yang terorganisir.',
      tips: [
        'Ini bukan tempat untuk tulisan formal — lebih bebas, lebih baik',
        'Masukkan: topik kasar, hal yang membingungkan, pertanyaan yang belum terjawab, sumber yang pernah dibaca, feedback dari dosen',
        'Transkripsi diskusi dengan teman/dosen juga sangat berguna di sini',
        'Semakin banyak konteks yang kamu berikan, semakin tepat output AI',
      ],
      examples: [
        'jadi aku mau neliti soal burnout di startup, kayaknya banyak yang stress banget apalagi post-pandemi. udah baca paper Chen 2022 kayaknya ada gap soal konteks Asia Tenggara. dosen bilang harus ada variabel moderating tapi aku bingung mau pakai apa. mau kuantitatif karena lebih ke skill-ku. target responden kayaknya karyawan non-manajerial aja.',
        'nulis novel thriller Jakarta. tokoh utama detektif perempuan 30an, latar Jakarta 2025. konflik: kasus pembunuhan yang ternyata nyambung ke korupsi pejabat. genre thriller tapi ada elemen romansa. udah nulis 5 bab tapi stuck di plot twist bab 7. pembaca target: perempuan 25-40 tahun.',
      ],
    },
  },
  {
    keywords: ['premis', 'premis cerita', 'premis singkat'],
    guide: {
      title: 'Premis Cerita',
      content:
        'Premis adalah inti ceritamu dalam 1–2 kalimat. Formula klasik: [Siapa] + [ingin apa] + [tetapi hambatan apa] + [sehingga harus bagaimana]. Premis yang kuat bisa menjual novelmu bahkan sebelum ditulis.',
      tips: [
        'Harus mengandung: tokoh + keinginan + konflik + taruhan (apa yang hilang jika gagal)',
        'Hindari premis "tentang" (deskriptif) — premis harus mengandung konflik dan ketegangan',
        'Test: apakah ada seseorang yang punya kepentingan yang bertabrakan dengan tokoh utama?',
        'Logline film yang baik bisa menjadi inspirasi — coba baca logline film favoritmu',
      ],
      examples: [
        'Seorang detektif yang kehilangan identitasnya akibat amnesia harus memecahkan kasus pembunuhan yang ternyata mengarah pada dirinya sendiri — sebelum si pembunuh menyelesaikan apa yang sudah dimulai.',
        'Mahasiswi kedokteran yang menemukan kejanggalan dalam riset tugas akhirnya terpaksa memilih antara melindungi nama baik kampusnya atau mengungkap kebenaran yang bisa menghancurkan karir mentornya.',
      ],
    },
  },
  {
    keywords: ['karakteristik populasi', 'karakteristik'],
    guide: {
      title: 'Karakteristik Populasi',
      content:
        'Deskripsikan siapa populasi penelitianmu secara detail — ini menentukan validitas eksternal (sejauh mana temuan bisa digeneralisasikan).',
      tips: [
        'Sertakan: kriteria inklusi (siapa yang masuk) + kriteria eksklusi (siapa yang tidak masuk)',
        'Berikan gambaran demografis: usia, pendidikan, lama kerja, lokasi, dll.',
        'Jelaskan mengapa populasi ini relevan dengan masalah penelitianmu',
      ],
      examples: [
        'Karyawan tetap generasi Z (lahir 1997–2012) yang bekerja minimal 1 tahun di startup digital di Jabodetabek dengan jumlah karyawan 10–50 orang. Kriteria eksklusi: karyawan kontrak/outsourcing, remote worker penuh waktu, dan manajer senior (karena perbedaan beban kerja yang signifikan.',
      ],
    },
  },
];

export function lookupFieldGuide(label: string): FieldGuide | null {
  const normalized = label.toLowerCase();
  for (const matcher of MATCHERS) {
    if (matcher.keywords.some(k => normalized.includes(k))) {
      return matcher.guide;
    }
  }
  return null;
}
