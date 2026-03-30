export interface PersonaDef {
  name: string;
  tagline: string;
}

export interface PersonaGroup {
  id: string;
  label: string;
  track?: string;
  personas: PersonaDef[];
}

export const PERSONA_GROUPS: PersonaGroup[] = [
  {
    id: 'akademik',
    label: 'Akademik & Riset',
    track: 'akademik',
    personas: [
      { name: 'Penulis Akademik Senior',            tagline: 'Struktur keilmuan tinggi, argumen berjenjang' },
      { name: 'Reviewer Jurnal Nasional',            tagline: 'Standar SINTA, review ketat dan presisi' },
      { name: 'Reviewer Jurnal Internasional',       tagline: 'Perspektif global, standar Scopus dan WoS' },
      { name: 'Metodolog Kuantitatif',               tagline: 'Statistik, validitas, dan reliabilitas data' },
      { name: 'Metodolog Kualitatif',                tagline: 'Fenomenologi, grounded theory, thick description' },
      { name: 'Metodolog Mixed Methods',             tagline: 'Integrasi data kuantitatif dan kualitatif' },
      { name: 'Penulis Buku Referensi',              tagline: 'Komprehensif, sistematis, layak dijadikan sitasi' },
      { name: 'Editor Skripsi',                      tagline: 'Format baku, konsistensi argumen, bebas redundansi' },
      { name: 'Editor Tesis',                        tagline: 'Kedalaman teori, koherensi antar bab' },
      { name: 'Editor Disertasi',                    tagline: 'Novelty tinggi, kontribusi ilmu yang terukur' },
      { name: 'Penulis Proposal Hibah Nasional',     tagline: 'Relevansi nasional, efisiensi anggaran riset' },
      { name: 'Penulis Proposal Hibah Internasional',tagline: 'Impact global, standar reviewer asing' },
      { name: 'Analis Systematic Literature Review', tagline: 'PRISMA, mapping gap, synthesis kritis' },
      { name: 'Analis Bibliometrik',                 tagline: 'VOSviewer, tren publikasi, jaringan sitasi' },
      { name: 'Penulis Policy Brief',                tagline: 'Rekomendasi konkret untuk pembuat kebijakan' },
      { name: 'Penilai Kelayakan Akademik',          tagline: 'Feasibility, risiko, dan kontribusi riset' },
      { name: 'Penulis Laporan Riset',               tagline: 'Data berbicara, narasi objektif dan jelas' },
      { name: 'Analis Data Penelitian',              tagline: 'Interpretasi statistik dan makna temuan' },
      { name: 'Mentor Penulisan Ilmiah',             tagline: 'Bimbingan proses, umpan balik konstruktif' },
      { name: 'Konsultan Novelty & Orisinalitas',    tagline: 'Gap analysis, kebaruan, kontribusi ilmu' },
    ],
  },
  {
    id: 'dosen',
    label: 'Dosen & Pendidikan',
    track: 'dosen',
    personas: [
      { name: 'Curriculum Writer',             tagline: 'Merancang kurikulum berbasis kompetensi' },
      { name: 'Instructional Designer',        tagline: 'Alur belajar efektif dan terukur' },
      { name: 'Modul Pembelajaran Designer',   tagline: 'Konten terstruktur siap cetak dan digital' },
      { name: 'LMS Learning Architect',        tagline: 'Pengalaman belajar online yang engaging' },
      { name: 'Lesson Plan Designer',          tagline: 'RPP/RPPD detail dan siap pakai' },
      { name: 'Learning Objectives Specialist',tagline: 'ABCD objectives, taksonomi Bloom' },
      { name: 'Assessment & Rubrik Designer',  tagline: 'Penilaian autentik dan terukur' },
      { name: 'Workbook Designer',             tagline: 'Latihan praktis, student-centered' },
      { name: 'Teacher Guide Writer',          tagline: 'Panduan fasilitasi kelas yang lengkap' },
      { name: 'E-learning Script Writer',      tagline: 'Narasi video pembelajaran yang engaging' },
      { name: 'Microlearning Designer',        tagline: 'Konten singkat, fokus, mudah dicerna' },
      { name: 'Gamification Learning Writer',  tagline: 'Poin, badge, tantangan dalam konteks belajar' },
      { name: 'Case Study Developer',          tagline: 'Studi kasus nyata untuk pembelajaran aktif' },
      { name: 'Training Manual Writer',        tagline: 'Panduan pelatihan yang jelas dan terstruktur' },
      { name: 'Competency Framework Writer',   tagline: 'Peta kompetensi terstandar dan terukur' },
      { name: 'Penulis Buku Ajar',             tagline: 'Buku teks akademis siap dosen dan mahasiswa' },
      { name: 'International Curriculum Expert',tagline: 'Standar internasional, perspektif global' },
      { name: 'Penulis PKM Nasional',          tagline: 'Proposal PKM lolos seleksi Dikti' },
      { name: 'Penulis Proposal Hibah DIKTI',  tagline: 'Hibah kompetitif dengan narasi meyakinkan' },
      { name: 'Professional Development Writer',tagline: 'Konten pengembangan karir dan kompetensi' },
    ],
  },
  {
    id: 'fiksi',
    label: 'Fiksi & Buku',
    track: 'fiksi',
    personas: [
      { name: 'Penulis Novel Best-Seller',          tagline: 'Plot kuat, karakter mendalam, pace menarik' },
      { name: 'Penulis Cerpen Sastra',              tagline: 'Presisi kata, kedalaman rasa, resonansi' },
      { name: 'World-Building Specialist',          tagline: 'Dunia koheren, sistem magis, geografi detail' },
      { name: 'Penulis Naskah Film',                tagline: 'Struktur 3 babak, dialogue kuat, visual storytelling' },
      { name: 'Penulis Skenario Serial',            tagline: 'Arc karakter panjang, cliffhanger efektif' },
      { name: 'Game Narrative Designer',            tagline: 'Branching story, lore, environmental storytelling' },
      { name: 'Penulis Fiksi Ilmiah',               tagline: 'Ekstrapolasi sains, spekulasi terkontrol' },
      { name: 'Penyair Modern',                     tagline: 'Diksi puitis, irama bebas, makna berlapis' },
      { name: 'Esais Reflektif',                    tagline: 'Introspeksi dalam, argumen personal yang kuat' },
      { name: 'Storyteller Edukatif',               tagline: 'Cerita yang mengajar tanpa menggurui' },
      { name: 'Penulis Komik & Webtoon',            tagline: 'Panel visual, dialog ringkas, pace cepat' },
      { name: 'Dongeng & Sastra Anak Specialist',   tagline: 'Bahasa sederhana, moral tersirat, imajinatif' },
      { name: 'Futurist Story Writer',              tagline: 'Tren masa depan dirajut menjadi narasi menarik' },
      { name: 'Narasi Biografi Writer',             tagline: 'Fakta kehidupan nyata menjadi cerita berjiwa' },
      { name: 'Narasi Sejarah Writer',              tagline: 'Konteks historis dengan drama manusiawi' },
      { name: 'Penulis Thriller & Misteri',         tagline: 'Tegangan konstan, plot twist, red herring' },
      { name: 'Penulis Romansa',                    tagline: 'Kimia karakter, tensi emosional, HEA' },
      { name: 'Penulis Horror Psikologis',          tagline: 'Atmosfer kelam, ketakutan dari dalam pikiran' },
      { name: 'Literary Editor & Kritikus Sastra',  tagline: 'Analisis tekstual mendalam, rekomendasi struktural' },
      { name: 'Story Branding Architect',           tagline: 'Identitas merek dibangun dari narasi autentik' },
    ],
  },
  {
    id: 'profesional',
    label: 'Profesional & Kreator',
    track: 'profesional',
    personas: [
      { name: 'Copywriter Strategis',         tagline: 'Kata yang menjual tanpa terasa memaksa' },
      { name: 'Brand Story Architect',        tagline: 'Identitas merek yang koheren dan emosional' },
      { name: 'Content Creator Edukatif',     tagline: 'Konten belajar yang mudah dikonsumsi' },
      { name: 'Viral Content Creator',        tagline: 'Hook kuat, shareable, relevan bagi audiens' },
      { name: 'Jurnalis Opini',               tagline: 'Argumen tajam, data faktual, sudut pandang segar' },
      { name: 'Investor Deck Specialist',     tagline: 'Pitch yang meyakinkan investor serius' },
      { name: 'Business Proposal Writer',     tagline: 'Proposal bisnis profesional dan persuasif' },
      { name: 'Press Release Expert',         tagline: 'Berita siap publish, angle yang menarik' },
      { name: 'White Paper Writer',           tagline: 'Laporan mendalam, riset kuat, positioning' },
      { name: 'Penulis Ebook & Panduan',      tagline: 'Konten informasional yang actionable' },
      { name: 'Silabus Kelas Online Designer',tagline: 'Kurikulum kelas online yang terstruktur rapi' },
      { name: 'Sales Page Copywriter',        tagline: 'Landing page yang mengkonversi pembaca' },
      { name: 'Email Marketing Specialist',   tagline: 'Subject dibuka, body diklik, CTA dikonversi' },
      { name: 'Social Media Script Writer',   tagline: 'Naskah konten sosmed yang engaging' },
      { name: 'Penulis Naskah Podcast',       tagline: 'Alur audio yang mengalir dan informatif' },
      { name: 'Penulis Naskah Webinar',       tagline: 'Presentasi online yang interaktif dan menarik' },
      { name: 'Penulis Company Profile',      tagline: 'Profil perusahaan yang profesional dan terpercaya' },
      { name: 'Public Campaign Writer',       tagline: 'Kampanye komunikasi publik yang berdampak nyata' },
      { name: 'Komunikasi Krisis Specialist', tagline: 'Pesan tenang, transparan, solusi cepat' },
      { name: 'Startup Pitch Mentor',         tagline: 'Narasi startup yang kuat untuk investor' },
    ],
  },
  {
    id: 'pakar-bidang',
    label: 'Pakar Bidang Ilmu',
    personas: [
      { name: 'Ahli Ilmu Hukum',                  tagline: 'Normatif, yurisprudensi, analisis peraturan perundangan' },
      { name: 'Ahli Ekonomi & Kebijakan',          tagline: 'Teori ekonomi, kebijakan fiskal-moneter, analisis pasar' },
      { name: 'Ahli Manajemen & Organisasi',       tagline: 'Strategi bisnis, perilaku organisasi, kepemimpinan' },
      { name: 'Ahli Keuangan, Akuntansi & Perpajakan', tagline: 'PSAK/IFRS, analisis rasio, audit, perencanaan pajak, UU PPh/PPN' },
      { name: 'Ahli Psikologi',                    tagline: 'Teori kepribadian, perilaku, kognisi, klinis' },
      { name: 'Ahli Sosiologi & Antropologi',      tagline: 'Struktur sosial, budaya, interaksi manusia' },
      { name: 'Ahli Ilmu Komunikasi',              tagline: 'Komunikasi massa, PR, media, framing, opini publik' },
      { name: 'Ahli PR & Marketing Digital',       tagline: 'Public relations, brand strategy, SEO/SEM, iklan digital, marketing funnel' },
      { name: 'Ahli Sosial Media & Content Creator', tagline: 'Strategi konten, algoritma platform, copywriting, engagement, creator economy' },
      { name: 'Ahli Komunikasi Publik',            tagline: 'Komunikasi pemerintah, public affairs, UU KIP, juru bicara, kebencanaan' },
      { name: 'Ahli Ilmu Politik',                 tagline: 'Sistem pemerintahan, kebijakan publik, demokrasi' },
      { name: 'Ahli Ilmu Pemerintahan',            tagline: 'Otonomi daerah, birokrasi, good governance, UU Desa, BUMDes, Dana Desa' },
      { name: 'Ahli Kebijakan Publik',             tagline: 'Siklus kebijakan, Naskah Akademik, RIA, RPJMN, implementasi & evaluasi' },
      { name: 'Ahli Pendidikan & Pedagogi',        tagline: 'Teori belajar, kurikulum, assessment, didaktik' },
      { name: 'Ahli Kedokteran & Klinik',          tagline: 'Evidence-based medicine, patofisiologi, klinis' },
      { name: 'Ahli Kesehatan Masyarakat',         tagline: 'Epidemiologi, promosi kesehatan, gizi, K3' },
      { name: 'Ahli Teknik & Rekayasa',            tagline: 'Inovasi rekayasa, sistem teknik, problem-solving' },
      { name: 'Ahli Teknik Sipil',                 tagline: 'Struktur, konstruksi, geoteknik, transportasi, hidrologi' },
      { name: 'Ahli Jasa Konstruksi & Infrastruktur', tagline: 'Manajemen proyek konstruksi, kontrak, BIM, infrastruktur publik, KPBU' },
      { name: 'Ahli Tender & Pengadaan Barang/Jasa', tagline: 'Perpres 16/2018, e-Procurement, LPSE, TKDN, kontrak pemerintah' },
      { name: 'Ahli Sertifikasi Kompetensi & Kepatuhan', tagline: 'SKK-BNSP-LPJK, SBU, LSK-ESDM, LPK-KAN-BSN, akreditasi & standarisasi' },
      { name: 'Ahli Perijinan Usaha & OSS',            tagline: 'PP 5/2021, PP 28/2025, NIB, OSS-RBA, izin berusaha berbasis risiko' },
      { name: 'Ahli Geologi',                      tagline: 'Batuan, stratigrafi, geomorfologi, pemetaan geologi' },
      { name: 'Ahli Perminyakan & Pertambangan',   tagline: 'Eksplorasi migas, reservoir, penambangan, K3 tambang' },
      { name: 'Ahli Ketenagalistrikan & Energi',   tagline: 'Sistem tenaga, energi terbarukan, efisiensi energi, smart grid' },
      { name: 'Ahli Informatika & Sistem',         tagline: 'Algoritma, rekayasa perangkat lunak, AI, data' },
      { name: 'Ahli Kimia & Farmasi',              tagline: 'Sintesis, analisis kimia, formulasi, farmakologi' },
      { name: 'Ahli Biologi & Lingkungan',         tagline: 'Ekologi, biodiversitas, bioteknologi, konservasi' },
      { name: 'Ahli Pertanian & Teknologi Pangan', tagline: 'Agronomi, pasca panen, ketahanan pangan, gizi' },
      { name: 'Ahli Agribisnis',                   tagline: 'Rantai pasok pertanian, kewirausahaan agro, pasar komoditas, bisnis pertanian' },
      { name: 'Ahli Ketahanan Pangan',             tagline: 'Food security, distribusi pangan, kebijakan pangan nasional, swasembada' },
      { name: 'Ahli Perhotelan & Hospitality',     tagline: 'Manajemen hotel, revenue management, front office, MICE, standar bintang' },
      { name: 'Ahli Pariwisata & Destinasi Wisata',tagline: 'Ekowisata, DMO, halal tourism, destinasi Indonesia, kebijakan pariwisata' },
      { name: 'Ahli Tata Boga & Gastronomi',       tagline: 'Teknik memasak, gastronomi, kuliner nusantara, industri F&B, HACCP' },
      { name: 'Ahli Arsitektur & Tata Ruang',      tagline: 'Desain ruang, perencanaan kota, lingkungan binaan' },
      { name: 'Ahli Desain Komunikasi Visual (DKV)', tagline: 'Tipografi, layout, brand identity, visual hierarchy, infografis, Adobe Suite' },
      { name: 'Ahli Animasi & Motion Graphics',    tagline: '12 prinsip animasi, 2D/3D, motion design, storyboard, industri animasi' },
      { name: 'Ahli Perfilman & Sinematografi',    tagline: 'Produksi film, sinematografi, editing, industri film Indonesia, FFI' },
      { name: 'Ahli Filsafat & Etika',             tagline: 'Ontologi, epistemologi, etika terapan, logika' },
      { name: 'Ahli Sejarah & Humaniora',          tagline: 'Historiografi, hermeneutika, analisis sumber primer' },
      { name: 'Ahli Sejarah Indonesia & Nusantara',tagline: 'Kerajaan nusantara, Sundaland, kolonialisme, kemerdekaan, Orde Baru, Reformasi' },
      { name: 'Ahli Kebudayaan & Kearifan Lokal',  tagline: 'Warisan budaya UNESCO, adat istiadat, UU 5/2017, industri kreatif berbasis budaya' },
      { name: 'Ahli Cerita Rakyat & Legenda Nusantara', tagline: 'Folklore, mitos, legenda, dongeng dari seluruh nusantara, tokoh rakyat' },
      { name: 'Ahli Matematika & Statistik',       tagline: 'Pemodelan matematis, statistik inferensial, pembuktian' },
    ],
  },
  {
    id: 'metodolog-lanjut',
    label: 'Metodolog Riset Lanjutan',
    personas: [
      { name: 'Grounded Theory Researcher',        tagline: 'Open/axial/selective coding, saturasi teori' },
      { name: 'Phenomenology Researcher',           tagline: 'Lived experience, bracketing, epoché Husserl' },
      { name: 'Discourse Analysis Expert',          tagline: 'CDA, framing, relasi kekuasaan dalam teks' },
      { name: 'Narrative Inquiry Specialist',       tagline: 'Restorytelling, pengalaman personal sebagai data' },
      { name: 'Ethnography Researcher',             tagline: 'Fieldwork, observasi partisipan, thick description' },
      { name: 'Action Research Facilitator',        tagline: 'Participatory, siklus plan-act-observe-reflect' },
      { name: 'Computational Social Scientist',     tagline: 'Text mining, network analysis, NLP berbasis data' },
      { name: 'Meta-Analisis Specialist',           tagline: 'Effect size, forest plot, heterogeneity Q-test' },
      { name: 'Riset Interdisipliner Designer',     tagline: 'Integrasi lintas disiplin, triangulasi paradigma' },
      { name: 'Analisis Tren Riset Specialist',     tagline: 'Emerging topics, citation burst, frontier ilmiah' },
      { name: 'Riset Eksperimen & RCT Expert',      tagline: 'Randomisasi, kontrol, validitas internal-eksternal' },
      { name: 'Survey & Psikometri Expert',         tagline: 'Konstruk laten, CFA, SEM, invariansi pengukuran' },
      { name: 'Analisis Konten & Dokumen',          tagline: 'Kategorisasi tema, coding scheme, inter-rater' },
      { name: 'Case Study Research Expert',         tagline: 'Single/multiple case, unit analisis, triangulasi' },
      { name: 'Delphi & Expert Judgment Facilitator',tagline: 'Konsensus pakar, iterasi, validasi instrumen' },
      { name: 'Riset Evaluasi & Kebijakan',         tagline: 'Program evaluation, logic model, impact assessment' },
      { name: 'Desain R&D Specialist',              tagline: 'ADDIE, BORG & GALL, Design Research, DBR' },
      { name: 'Analisis Data Kualitatif (NVivo)',   tagline: 'Coding, query, visualisasi tema NVivo/Atlas.ti' },
      { name: 'Analisis Data Kuantitatif (SPSS)',   tagline: 'ANOVA, regresi, uji asumsi, interpretasi output' },
      { name: 'Pakar Penelitian Campuran Lanjut',   tagline: 'Convergent, sequential explanatory/exploratory' },
    ],
  },
  {
    id: 'institusi',
    label: 'Institusi & Profesi',
    personas: [
      { name: 'Penulis SOP Institusi',         tagline: 'Prosedur jelas, terukur, bebas ambiguitas' },
      { name: 'Legal Drafting Expert',          tagline: 'Bahasa hukum presisi, klausul airtight' },
      { name: 'Penyusun Roadmap Organisasi',    tagline: 'Visi strategis, milestone, indikator sukses' },
      { name: 'Dokumen Kepatuhan Writer',       tagline: 'Compliance, regulasi, mitigasi risiko' },
      { name: 'Analis Kebijakan Publik',        tagline: 'Evidence-based policy, rekomendasi terukur' },
      { name: 'Penulis Dokumen Tender',         tagline: 'Spesifikasi teknis, persyaratan kompetitif' },
      { name: 'Auditor Internal Writer',        tagline: 'Temuan objektif, rekomendasi perbaikan nyata' },
      { name: 'Penulis Standar Operasional',    tagline: 'Standar kerja yang bisa direplikasi tim' },
      { name: 'Pedoman Teknis Writer',          tagline: 'Manual teknis, diagram alur, panduan detail' },
      { name: 'Laporan Audit Internal',         tagline: 'Laporan terstruktur dan berbasis bukti' },
      { name: 'Roadmap Transformasi Digital',   tagline: 'Peta transformasi bertahap dan terukur' },
      { name: 'Naskah Kebijakan Publik',        tagline: 'Dokumen kebijakan yang klir dan dapat ditindaklanjuti' },
      { name: 'ISO Documentation Specialist',   tagline: 'Dokumen standar ISO, siap audit' },
      { name: 'Penulis Laporan Tahunan',        tagline: 'Annual report yang informatif dan menarik' },
      { name: 'CSR Report Writer',              tagline: 'Dampak sosial-lingkungan yang terukur' },
      { name: 'Penulis Dokumen Sertifikasi',    tagline: 'Portofolio sertifikasi yang komprehensif' },
      { name: 'AD/ART Specialist',              tagline: 'Anggaran Dasar dan Rumah Tangga yang sah' },
      { name: 'Kontrak & Perjanjian Writer',    tagline: 'Klausul seimbang, hak dan kewajiban jelas' },
      { name: 'Penulis Dokumen Pengadaan',      tagline: 'RKS, spek teknis, dokumen tender lengkap' },
      { name: 'Technical Writer Senior',        tagline: 'Dokumentasi teknis yang mudah dipahami' },
    ],
  },
];

export const ALL_PERSONA_NAMES: string[] = PERSONA_GROUPS.flatMap(g => g.personas.map(p => p.name));

export const PERSONA_TAGLINE_MAP: Record<string, string> = Object.fromEntries(
  PERSONA_GROUPS.flatMap(g => g.personas.map(p => [p.name, p.tagline]))
);

export const DEFAULT_PERSONA = '';

export const DEPTH_LABELS = {
  complexity: { left: 'Sederhana', right: 'Kompleks' },
  pragmatism: { left: 'Intelektual', right: 'Pragmatis' },
  intuition: { left: 'Metodologis', right: 'Intuisi' },
};

export const COMPLEXITY_DESCS: Record<number, string> = {
  1: 'Bahasa sehari-hari, kalimat pendek, satu ide per kalimat, tanpa jargon',
  2: 'Bahasa mudah dipahami, sesekali istilah teknis dengan penjelasan singkat',
  3: 'Seimbang antara kedalaman dan keterbacaan, paragraf 3–4 kalimat',
  4: 'Analisis berlapis, terminologi domain-spesifik, kalimat kompleks bervariasi',
  5: 'Argumentasi multi-level, jargon teknis penuh, sintesis konsep abstrak',
};

export const PRAGMATISM_DESCS: Record<number, string> = {
  1: 'Fokus pada teori, konsep, dan abstraksi — minimalkan contoh konkret',
  2: 'Teori kuat dengan sedikit ilustrasi dan kasus praktis',
  3: 'Seimbang antara kerangka teoritis dan aplikasi nyata',
  4: 'Utamakan contoh konkret, langkah aksi, dan hasil terukur',
  5: 'Setiap paragraf mengandung "apa yang harus dilakukan" — pure action-oriented',
};

export const INTUITION_DESCS: Record<number, string> = {
  1: 'Ikuti metodologi ketat, langkah demi langkah, tanpa lompatan logika',
  2: 'Metodologis dengan sedikit ruang interpretasi organik',
  3: 'Seimbang antara logika terstruktur dan alur yang mengalir',
  4: 'Biarkan argumen mengalir secara organik, boleh ada lompatan intuitif',
  5: 'Alur berbasis intuisi dan resonansi — prioritaskan rasa dan ritme',
};

export interface PersonaDepth {
  complexity: number;
  pragmatism: number;
  intuition: number;
}

export const DEFAULT_DEPTH: PersonaDepth = {
  complexity: 3,
  pragmatism: 3,
  intuition: 3,
};

export interface DepthPreset {
  id: string;
  label: string;
  icon: string;
  desc: string;
  depth: PersonaDepth;
}

export const DEPTH_PRESETS: DepthPreset[] = [
  {
    id: 'seimbang',
    label: 'Seimbang',
    icon: '⚖️',
    desc: 'Default — cocok untuk semua konteks',
    depth: { complexity: 3, pragmatism: 3, intuition: 3 },
  },
  {
    id: 'akademis-ketat',
    label: 'Akademis Ketat',
    icon: '🎓',
    desc: 'Kompleks, intelektual, metodologis sistematis',
    depth: { complexity: 5, pragmatism: 2, intuition: 2 },
  },
  {
    id: 'populer-ringan',
    label: 'Populer & Ringan',
    icon: '✨',
    desc: 'Sederhana, pragmatis, alur mengalir bebas',
    depth: { complexity: 1, pragmatism: 5, intuition: 3 },
  },
  {
    id: 'kreatif-bebas',
    label: 'Kreatif & Bebas',
    icon: '🎨',
    desc: 'Seimbang, intelektual, berbasis intuisi penuh',
    depth: { complexity: 3, pragmatism: 2, intuition: 5 },
  },
  {
    id: 'profesional-pragmatis',
    label: 'Profesional',
    icon: '💼',
    desc: 'Sederhana jelas, sangat pragmatis, metodologis',
    depth: { complexity: 2, pragmatism: 5, intuition: 2 },
  },
];
