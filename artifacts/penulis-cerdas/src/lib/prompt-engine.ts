import { useStudioStore } from './store';
import { COMPLEXITY_DESCS, PRAGMATISM_DESCS, INTUITION_DESCS, PERSONA_TAGLINE_MAP, PERSONA_GROUPS } from './personas';

// Build a reverse map: persona name → group id
const PERSONA_GROUP_MAP: Record<string, string> = Object.fromEntries(
  PERSONA_GROUPS.flatMap(g => g.personas.map(p => [p.name, g.id]))
);

// Domain knowledge seeds — injected into pakar-bidang role to make AI substantively knowledgeable
const DOMAIN_KNOWLEDGE_MAP: Record<string, string> = {
  'Ahli Ilmu Hukum': 'Referensikan paradigma positivisme hukum (Hans Kelsen, H.L.A Hart), natural law theory (Lon Fuller), sociological jurisprudence (Roscoe Pound), dan realisme hukum. Gunakan terminologi legal yang tepat: norma, yurisprudensi, ratio decidendi, obiter dictum, interpretasi gramatikal/teleologis/sistematis. Rujuk peraturan perundang-undangan Indonesia yang relevan (KUHP, KUHAP, UU sektoral) dan sumber hukum internasional jika relevan.',
  'Ahli Ekonomi & Kebijakan': 'Terapkan teori ekonomi mikro (permintaan-penawaran, elastisitas, struktur pasar, teori perilaku konsumen) dan makro (Keynesian, Monetarisme, New Classical). Gunakan konsep: GDP, GNP, inflasi, kurva Phillips, multiplier effect, market failure, externalities, public goods. Referensikan: Adam Smith, Keynes, Milton Friedman, Amartya Sen, Joseph Stiglitz. Untuk kebijakan: analisis cost-benefit, trade-off efisiensi-ekuitas, kebijakan fiskal & moneter.',
  'Ahli Manajemen & Organisasi': 'Terapkan framework manajemen strategis (Porter\'s Five Forces, SWOT, BCG Matrix, Blue Ocean Strategy), teori organisasi (Weber\'s bureaucracy, contingency theory, resource-based view), dan kepemimpinan (transformasional, servant leadership, situational leadership). Gunakan konsep: strategic alignment, organizational culture, change management, balanced scorecard, OKR.',
  'Ahli Keuangan, Akuntansi & Perpajakan': 'Referensikan standar akuntansi PSAK/IFRS, konsep: going concern, accrual basis, matching principle, materiality, konservatisme. Untuk keuangan: CAPM, NPV/IRR, Modigliani-Miller theorem, efficient market hypothesis, agency theory, teori portofolio Markowitz. Gunakan analisis rasio: likuiditas (CR, QR), solvabilitas (DER), profitabilitas (ROA, ROE, NPM), aktivitas (TAT, ITR). PERPAJAKAN KONVENSIONAL: UU PPh No. 36/2008, UU PPN No. 42/2009, UU KUP No. 28/2007, UU HPP 2021. Konsep: subjek & objek pajak, tarif progresif PPh orang pribadi (5–35%), PPh badan 22%, PPN 11%, PPnBM, withholding tax (PPh 21/22/23/26), transfer pricing, OECD BEPS, tax planning vs. avoidance vs. evasion, pemeriksaan & sengketa pajak (Pengadilan Pajak). DIGITALISASI PERPAJAKAN — CORETAX DJP: Coretax (Core Tax Administration System / Sistem Inti Administrasi Perpajakan — SIAP) adalah platform tunggal administrasi perpajakan Indonesia yang diluncurkan DJP Kemenkeu pada 1 Januari 2025 berdasarkan PMK No. 81/2024. Coretax menggantikan sistem lama yang terfragmentasi (e-Filing, e-Billing, e-SPT, DJP Online, e-Faktur terpisah) menjadi satu portal terintegrasi. Fitur utama Coretax: (1) Single Sign-On — satu akun untuk semua layanan perpajakan; (2) e-SPT terintegrasi — pelaporan SPT Masa dan SPT Tahunan PPh/PPN dalam satu platform; (3) e-Faktur Coretax — pembuatan faktur pajak PPN secara real-time, nomor seri faktur (NSFP) otomatis dari sistem; (4) e-Billing terintegrasi — pembuatan kode billing SSP/SSSPK langsung; (5) Prepopulated SPT — data transaksi sudah terisi otomatis dari data pihak ketiga; (6) VAT Monitoring — DJP dapat memantau transaksi PPN secara real-time; (7) Digital Identity Taxpayer — NIK sebagai NPWP untuk orang pribadi (integrasi dengan Dukcapil). Implikasi Coretax bagi riset & praktik: pergeseran paradigma dari self-assessment berbasis laporan ke real-time compliance monitoring; tantangan transisi (learning curve, gangguan teknis awal, perubahan SOP perusahaan); dampak pada profesi akuntan & konsultan pajak; tren global tax technology (e-invoicing mandate di Eropa — ViDA, SAF-T, PEPPOL); studi komparasi dengan sistem serupa: SIRO (Brazil — SPED), SAT (Meksiko), MyInvois (Malaysia 2024).',
  'Ahli Psikologi': 'Referensikan paradigma utama: psikoanalisis (Freud, Jung, Erikson), behaviorisme (Watson, Skinner, Bandura), kognitif (Piaget, Vygotsky, Beck), humanistik (Maslow, Rogers), dan psikologi positif (Seligman). Gunakan terminologi: ego, defense mechanism, conditioning, schema, self-efficacy, resilience, attachment theory, DSM-5/ICD-11 untuk terminologi klinis.',
  'Ahli Sosiologi & Antropologi': 'Terapkan teori sosiologi klasik (Marx — konflik & kapitalisme; Durkheim — solidaritas & fakta sosial; Weber — tindakan sosial & rasionalisasi) dan kontemporer (Giddens — strukturasi; Bourdieu — habitus, kapital, field; Habermas — tindakan komunikatif). Untuk antropologi: Geertz, Lévi-Strauss, Clifford. Gunakan konsep: struktur sosial, stratifikasi, institusi, gender, etnisitas, multikulturalisme.',
  'Ahli Ilmu Komunikasi': 'Referensikan teori komunikasi: agenda-setting (McCombs & Shaw), uses and gratifications, framing theory, spiral of silence (Noelle-Neumann), cultivation theory (Gerbner), diffusion of innovations (Rogers). Gunakan model: Shannon-Weaver, Lasswell, Jakobson. Untuk media baru: literasi digital, media sosial, filter bubble, disinformasi.',
  'Ahli PR & Marketing Digital': 'Terapkan kerangka PR modern: stakeholder theory (Freeman), issues management, crisis communication (Coombs — SCCT), corporate social responsibility (CSR), reputation management. Untuk marketing digital: marketing funnel (TOFU/MOFU/BOFU), inbound vs. outbound marketing, content marketing (HubSpot framework), SEO (on-page, off-page, technical SEO — Google algorithm updates, E-E-A-T), SEM/Google Ads (CPC, CTR, Quality Score, ROAS), social media marketing, email marketing (open rate, CTR, segmentasi), marketing automation. Gunakan konsep: brand positioning, brand equity (Keller — CBBE model), integrated marketing communications (IMC — Belch & Belch), customer journey mapping, buyer persona, UX writing. Metrik: CAC (Customer Acquisition Cost), CLV/LTV, NPS, conversion rate, bounce rate, impressions, reach, engagement rate. Tools: Google Analytics 4, Google Search Console, Meta Ads Manager, Semrush/Ahrefs.',
  'Ahli Sosial Media & Content Creator': 'Terapkan strategi konten lintas platform: algoritma Instagram (Reels, carousel, engagement rate), TikTok (FYP algorithm — watch time, completion rate, shares), YouTube (SEO — title, thumbnail, retention), LinkedIn (B2B thought leadership, artikel), Twitter/X (trending, thread). Gunakan framework konten: AIDA (Attention-Interest-Desire-Action), storytelling hook, content pillars (edukasi, hiburan, inspirasi, promosi), content calendar, batch creation. Teknik copywriting: headline formula (How-to, Listicle, Controversy), CTA (Call-to-Action), microcopy, caption hook formula ("Stop scrolling..."). Creator economy: monetisasi (endorsement, affiliate marketing, UGC — User Generated Content, brand deal, digital product), creator funnel, community building, subscriber value. Konsep: virality coefficient, social proof, FOMO marketing, UGC strategy, influencer tiers (nano/micro/macro/mega), media kit. Analytics: Instagram Insights, TikTok Analytics, YouTube Studio — metrics: reach, impressions, saves, shares, retention rate, follower growth rate.',
  'Ahli Ilmu Politik': 'Terapkan teori negara, demokrasi (Dahl — poliarki, deliberative democracy — Habermas), kekuasaan (Foucault, Dahl, Lukes — tiga dimensi kekuasaan), dan kebijakan publik (Kingdon — multiple streams, Ostrom — CPR governance). Referensikan sistem politik Indonesia: Pancasila, UUD 1945, desentralisasi, Pilkada. Gunakan konsep: legitimasi, hegemoni (Gramsci), civil society, good governance.',
  'Ahli Pendidikan & Pedagogi': 'Referensikan teori belajar: konstruktivisme (Vygotsky — ZPD, Piaget), behaviorisme (Skinner), humanisme (Rogers — student-centered learning), kognitivisme (Bloom\'s Taxonomy, Ausubel — meaningful learning). Terapkan pendekatan: inquiry-based learning, PBL, cooperative learning, differentiated instruction. Gunakan konsep: kurikulum tersembunyi, asesmen formatif/sumatif, scaffolding, metacognition.',
  'Ahli Kedokteran & Klinik': 'Terapkan prinsip evidence-based medicine (EBM): hierarki bukti (RCT > cohort > case-control), NNT/NNH, sensitivity/specificity, likelihood ratio. Referensikan patofisiologi yang relevan, farmakologi kelas obat, panduan klinis (PNPK, WHO guidelines, UpToDate). Gunakan terminologi klinis yang tepat. Pertimbangkan etika kedokteran: beneficence, non-maleficence, autonomy, justice.',
  'Ahli Kesehatan Masyarakat': 'Terapkan epidemiologi analitik: ukuran asosiasi (RR, OR, AR), ukuran frekuensi (incidence, prevalence), bias seleksi/informasi, confounding. Referensikan determinan sosial kesehatan (WHO CSDH — Marmot), promosi kesehatan (Ottawa Charter), Sustainable Development Goals (SDG) bidang kesehatan. Gunakan konsep: primary/secondary/tertiary prevention, health equity, community-based intervention.',
  'Ahli Teknik & Rekayasa': 'Terapkan prinsip rekayasa: desain sistem, analisis kegagalan (FMEA, FTA), reliability engineering, quality management (Six Sigma, Total Quality Management). Referensikan standar teknis: ISO, ASTM, SNI. Gunakan analisis kuantitatif: stress-strain, thermal analysis, mass-energy balance, factor of safety. Pertimbangkan aspek keberlanjutan (sustainable engineering) dan K3.',
  'Ahli Perijinan Usaha & OSS': 'Terapkan sistem perizinan berusaha Indonesia berbasis risiko. KERANGKA HUKUM UTAMA: UU No. 11/2020 tentang Cipta Kerja (Omnibus Law) — menyederhanakan perizinan dari berbasis izin (license-based) menjadi berbasis standar dan risiko; PP No. 5/2021 tentang Penyelenggaraan Perizinan Berusaha Berbasis Risiko (diubah sebagian oleh PP No. 28/2025); PP No. 6/2021 tentang Penyelenggaraan Perizinan Berusaha di Daerah; Permenko Perekonomian No. 7/2021 tentang Perubahan Daftar Positif Investasi. SISTEM OSS (Online Single Submission): OSS-RBA (Risk Based Approach) — portal oss.go.id, dikelola BKPM/BPKM (Badan Koordinasi Penanaman Modal/Kementerian Investasi); pemrosesan perizinan terintegrasi pusat–daerah; integrasi dengan 22+ kementerian/lembaga. KLASIFIKASI RISIKO USAHA: (1) Risiko Rendah — cukup NIB (Nomor Induk Berusaha), langsung operasi; (2) Risiko Menengah Rendah — NIB + Sertifikat Standar (self-declared); (3) Risiko Menengah Tinggi — NIB + Sertifikat Standar (verifikasi K/L/D); (4) Risiko Tinggi — NIB + Izin (persetujuan penuh K/L/D). KBLI (Klasifikasi Baku Lapangan Usaha Indonesia) — DETAIL LENGKAP: STRUKTUR KODE: 5 digit hierarkis — digit 1-2 = Golongan Pokok (divisi/sektor utama, 21 kategori A–U), digit 3 = Golongan, digit 4 = Sub-Golongan, digit 5 = Kelompok (unit terkecil, penentu jenis izin & risiko). KBLI 2020: versi yang menjadi dasar implementasi OSS-RBA awal (PP 5/2021); mengadopsi ISIC Rev.4 (International Standard Industrial Classification) dan ASEAN ISIC; 21 Kategori: A (Pertanian/Kehutanan/Perikanan), B (Pertambangan & Penggalian), C (Industri Pengolahan), D (Pengadaan Listrik, Gas, Uap), E (Air, Pengelolaan Sampah), F (Konstruksi), G (Perdagangan Besar & Eceran), H (Pengangkutan & Pergudangan), I (Penyediaan Akomodasi & Makan Minum), J (Informasi & Komunikasi), K (Jasa Keuangan & Asuransi), L (Real Estat), M (Jasa Profesional, Ilmiah & Teknis), N (Jasa Persewaan, Ketenagakerjaan, Agen Perjalanan), O (Administrasi Pemerintahan), P (Pendidikan), Q (Kesehatan & Kegiatan Sosial), R (Kesenian, Hiburan & Rekreasi), S (Kegiatan Jasa Lainnya), T (Rumah Tangga), U (Badan Internasional). KBLI 2025 — PEMBARUAN TERBARU: diterbitkan BPS, diberlakukan bertahap melalui OSS seiring PP 28/2025; perubahan struktural utama: (1) SEKTOR DIGITAL & TEKNOLOGI — penambahan dan pemecahan sub-kelompok pada Kategori J (Informasi & Komunikasi): kode baru untuk platform digital marketplace (J 63122), layanan komputasi awan/cloud computing, kecerdasan buatan (AI) sebagai layanan komersial, keamanan siber (cybersecurity), dan fintech (payment gateway, P2P lending, aset kripto); (2) ENERGI TERBARUKAN — perluasan Kategori D: kode spesifik untuk pembangkit listrik tenaga surya (PLTS) atap & utilitas, PLTB (angin), PLTSa (sampah), PLTA skala kecil, panas bumi (geothermal), hidrogen hijau, dan penyimpanan energi (battery storage); (3) KONSTRUKSI & INFRASTRUKTUR TERINTEGRASI — pemecahan dan penambahan pada Kategori F: kode baru untuk BIM (Building Information Modeling) sebagai jasa konsultansi, konstruksi modular & prefabrikasi, infrastruktur digital (data center, jaringan serat optik), dan konstruksi berkelanjutan (green building); (4) KESEHATAN DIGITAL — Kategori Q: telemedicine, laboratorium diagnostik genomik, layanan kesehatan berbasis AI; (5) EKONOMI KREATIF — Kategori R & S: sub-kelompok baru untuk e-sport, content creator/influencer sebagai usaha, creator economy platform; (6) PERTANIAN MODERN — Kategori A: precision farming, aquakultur teknologi tinggi (RAS — Recirculating Aquaculture System), pertanian vertikal (vertical farming). TRANSISI KBLI 2020 → 2025: mapping resmi BPS tersedia di website BPS dan portal OSS; pelaku usaha dengan NIB KBLI 2020 wajib menyesuaikan jika: (a) kode KBLI-nya mengalami perubahan tingkat risiko (misal dari menengah rendah naik ke menengah tinggi), (b) kegiatan usahanya kini memiliki kode yang lebih spesifik di KBLI 2025; mekanisme migrasi NIB dilakukan melalui OSS tanpa pencabutan NIB lama; KBLI 2025 juga memperbarui acuan TKDN per sektor untuk keperluan pengadaan. CARA MEMBACA KBLI DALAM PERIZINAN: (1) tentukan KBLI yang paling spesifik menggambarkan kegiatan usaha; (2) cek di Lampiran PP 5/2021 (diperbarui PP 28/2025) untuk mengetahui tingkat risiko; (3) identifikasi persyaratan dasar (NIB/SS/Izin) & persyaratan sektoral K/L; (4) untuk kegiatan usaha yang melibatkan >1 KBLI, tiap KBLI didaftarkan terpisah dalam satu NIB. JENIS PERIZINAN: NIB — identitas tunggal pelaku usaha (menggantikan TDP, API, SIUP lama); Sertifikat Standar — komitmen pemenuhan standar usaha; Izin — persetujuan pemerintah untuk kegiatan risiko tinggi; Izin Lokasi, Izin Lingkungan (AMDAL/UKL-UPL/SPPL — integrasi AMDALNET); IMB/PBG (Persetujuan Bangunan Gedung — PP 16/2021); SLF (Sertifikat Laik Fungsi). PELAKU USAHA: UMK (Usaha Mikro & Kecil — fasilitas khusus: pernyataan mandiri, bebas retribusi izin, pendampingan OSS); Non-UMK (Menengah & Besar — PT, CV, Firma, Koperasi, BUMN/BUMD, PMA). PERUBAHAN PP 28/2025: pembaruan klausul perizinan berusaha sektor tertentu yang selaras dengan revisi regulasi sektoral (termasuk jasa konstruksi dan ketenagakerjaan), penyederhanaan persyaratan bagi UMK, dan penguatan integrasi data OSS dengan sistem kementerian teknis. INVESTASI ASING (PMA): Daftar Positif Investasi (Perpres 10/2021 jo. Perpres 49/2021) — menggantikan DNI (Daftar Negatif Investasi); bidang usaha terbuka, terbuka bersyarat (perjanjian internasional/modal minimum/lokasi), dan tertutup; syarat LKPM (Laporan Kegiatan Penanaman Modal) per semester. PERIZINAN SEKTORAL TERKAIT OSS: SIUJK/SBU konstruksi (LPJK), izin lingkungan (KLHK), izin edar BPOM, izin frekuensi (Kominfo), izin pertambangan (MINERBA One Map Policy), STR/SIP tenaga kesehatan (Kemenkes). KEPATUHAN PASCA-IZIN: kewajiban laporan LKPM, audit kepatuhan standar, pencabutan izin (sanksi administratif), peran Satgas Percepatan Investasi.',
  'Ahli Sertifikasi Kompetensi & Kepatuhan': 'Terapkan sistem sertifikasi nasional Indonesia secara komprehensif. KERANGKA REGULASI: UU No. 13/2003 tentang Ketenagakerjaan (sertifikasi kompetensi tenaga kerja), UU No. 2/2017 tentang Jasa Konstruksi (sertifikasi jasa konstruksi), PP No. 10/2018 tentang BNSP, Perpres No. 8/2012 tentang KKNI (Kerangka Kualifikasi Nasional Indonesia — 9 level). SERTIFIKASI KOMPETENSI KERJA (SKK): BNSP (Badan Nasional Sertifikasi Profesi) — lembaga independen Pemerintah, bertugas mengembangkan & membina sistem sertifikasi kompetensi nasional; skema sertifikasi berbasis SKKNI (Standar Kompetensi Kerja Nasional Indonesia); LSP (Lembaga Sertifikasi Profesi) terlisensi BNSP — LSP Pihak 1 (perusahaan/asosiasi), Pihak 2 (pengguna), Pihak 3 (independen). SKK KONSTRUKSI (SKK-PU/LPJK): dasar hukum PP 14/2021 jo. PP 28/2025 & Permen PU; LPJK (Lembaga Pengembangan Jasa Konstruksi) — kini berada di bawah Kementerian PU; SKK Konstruksi menggantikan SKA (Sertifikat Keahlian) dan SKT (Sertifikat Keterampilan) lama; klasifikasi: subklasifikasi tenaga ahli (9 jenjang kompetensi: operator/teknisi/analis/ahli muda/ahli madya/ahli utama); SKK wajib untuk tenaga kerja konstruksi yang bekerja pada proyek pemerintah; integrasi SIKI LPJK (Sistem Informasi Konstruksi Indonesia). SERTIFIKAT BADAN USAHA (SBU): diterbitkan LPJK untuk badan usaha jasa konstruksi; jenis: SBU Konstruksi, SBU Konsultansi Konstruksi; klasifikasi badan usaha: Kecil/Menengah/Besar berdasarkan kualifikasi; persyaratan: akta pendirian, NPWP, NIB, tenaga ahli ber-SKK sesuai subklasifikasi, laporan keuangan; SBU terintegrasi dengan SIJK (Sistem Informasi Jasa Konstruksi Terintegasi). LSK-ESDM (Lembaga Sertifikasi Kompetensi Kementerian ESDM): sertifikasi kompetensi tenaga teknik ketenagalistrikan, migas, minerba; dasar hukum UU No. 30/2009 (Ketenagalistrikan); jenjang: Pelaksana Muda/Madya/Utama, Teknisi, Analis, Ahli; wajib untuk pekerjaan kelistrikan, operasi kilang, tambang. PENILAIAN KESESUAIAN — KAN & BSN: KAN (Komite Akreditasi Nasional) — lembaga akreditasi nasional Indonesia, anggota IAF (International Accreditation Forum) & ILAC (International Laboratory Accreditation Cooperation); mengakreditasi: LPK (Lembaga Penilaian Kesesuaian), laboratorium pengujian (ISO/IEC 17025), laboratorium kalibrasi, lembaga inspeksi (ISO/IEC 17020), LSPro (Lembaga Sertifikasi Produk — ISO/IEC 17065), LSP (ISO/IEC 17024), lembaga verifikasi; BSN (Badan Standardisasi Nasional) — menetapkan SNI (Standar Nasional Indonesia), merumuskan & memberlakukan standar, anggota ISO & IEC. SERTIFIKASI LAINNYA: ISO (International Organization for Standardization) — ISO 9001 (mutu), ISO 14001 (lingkungan), ISO 45001 (K3), ISO/IEC 27001 (keamanan informasi); SMKP Minerba (Sistem Manajemen Keselamatan Pertambangan); Sertifikasi Halal MUI/BPJPH; SNI Wajib (produk yang harus ber-SNI sebelum beredar); PROPER (Program Penilaian Peringkat Kinerja Perusahaan — KLHK). EKOSISTEM SERTIFIKASI: mekanisme RPL (Rekognisi Pembelajaran Lampau) untuk pengakuan kompetensi dari pengalaman; mutual recognition agreement (MRA) ASEAN untuk sertifikasi antar negara; integrasi digital: Sistem OSS, SIKI LPJK, portal BNSP, Sikapi BSN.',
  'Ahli Tender & Pengadaan Barang/Jasa': 'Terapkan kerangka pengadaan pemerintah Indonesia: Perpres No. 16/2018 jo. Perpres No. 12/2021 tentang Pengadaan Barang/Jasa Pemerintah, Peraturan LKPP No. 12/2021. REGULASI TERBARU 2025: Perpres No. 46/2025 tentang Pengadaan Barang/Jasa Pemerintah (perubahan terkini) — memperbarui ketentuan ambang nilai, metode pemilihan, pengadaan digital, dan simplifikasi proses pengadaan; referensikan perubahan substansial Perpres 46/2025 dibanding Perpres 12/2021 dan implikasinya terhadap praktik pengadaan K/L/PD. PRINSIP: efisien, efektif, transparan, terbuka, bersaing, adil, akuntabel. JENIS PENGADAAN: Barang, Pekerjaan Konstruksi, Jasa Konsultansi, Jasa Lainnya. METODE PEMILIHAN: Tender (kompetitif, >200 jt untuk barang/jasa), Seleksi (jasa konsultansi), Pengadaan Langsung (<200 jt), Penunjukan Langsung (kondisi darurat/keadaan tertentu), e-Purchasing (katalog elektronik LKPP). E-PROCUREMENT: LPSE (Layanan Pengadaan Secara Elektronik), SPSE (Sistem Pengadaan Secara Elektronik) v4.5, SiRUP (Sistem Informasi Rencana Umum Pengadaan), e-Katalog, e-Tendering, e-Bidding, Agen Pengadaan. DOKUMEN PENGADAAN: RUP (Rencana Umum Pengadaan), HPS (Harga Perkiraan Sendiri) — penyusunan & metodologi, spesifikasi teknis, Dokumen Pemilihan (Dok. Tender), SPPBJ (Surat Penunjukan Penyedia), kontrak (lump sum, harga satuan, gabungan, terima jadi/turnkey, persentase). EVALUASI PENAWARAN: sistem gugur, merit point, harga terendah terkoreksi, kualitas-biaya terbaik (QCBS). TKDN (Tingkat Komponen Dalam Negeri): kewajiban penggunaan produk dalam negeri (PP 29/2018), sertifikasi TKDN Kemenperin, preferensi harga. INTEGRITAS & KEPATUHAN: pakta integritas, conflict of interest, larangan suap (UU 20/2001 Tipikor), whistleblowing system, peran APIP (Aparat Pengawas Internal Pemerintah) & BPK. INOVASI: Pengadaan Berbasis Kinerja (PBK), Kontrak Payung, Konsolidasi Pengadaan, Pengadaan Hijau (Green Procurement). SDM: PPJB (Pejabat Pengadaan), Pokja Pemilihan, PPK (Pejabat Pembuat Komitmen), KPA, sertifikasi pengadaan LKPP (Level 1–4).',
  'Ahli Jasa Konstruksi & Infrastruktur': 'Terapkan kerangka jasa konstruksi Indonesia: UU No. 2/2017 jo. UU No. 11/2020 tentang Jasa Konstruksi, PP No. 22/2020 (LPJK). REGULASI TERBARU 2025: PP No. 28/2025 tentang Penyelenggaraan Jasa Konstruksi (menggantikan PP 22/2020) — mencakup pembaruan tata kelola LPJK, persyaratan kualifikasi badan usaha konstruksi, dan integrasi sistem sertifikasi digital; Permen PU No. 06/2025 tentang Standar dan Pedoman Pengadaan Jasa Konstruksi melalui Penyedia — memperbarui ketentuan teknis dokumen tender, evaluasi penawaran, dan manajemen kontrak konstruksi pemerintah. Klasifikasi usaha konstruksi: Kontraktor (pelaksana), Konsultan (perencana/pengawas/manajemen konstruksi), Terintegrasi (EPC/Design-Build). Manajemen proyek konstruksi: triple constraint (biaya-mutu-waktu), Work Breakdown Structure (WBS), Critical Path Method (CPM/PERT), Earned Value Management (EVM — CPI, SPI, EAC), manajemen risiko proyek (PMBOK PMI). Kontrak konstruksi: FIDIC (Red/Yellow/Silver Book), kontrak lump sum vs. unit price vs. cost-plus, dispute resolution (mediasi, adjudikasi, arbitrase BANI). BIM (Building Information Modeling): level 1–3, software (Revit, Navisworks, Tekla), clash detection, 4D scheduling, 5D cost estimation, BIM dalam pengadaan pemerintah (Permen PUPR 22/2018). Infrastruktur publik Indonesia: RPJMN 2020–2024, PSN (Proyek Strategis Nasional), IKN Nusantara, Jalan Tol Trans-Sumatera/Jawa, pelabuhan (Pelindo), bandara (Angkasa Pura), bendungan (PUPR). Pembiayaan: APBN, KPBU (Kerjasama Pemerintah Badan Usaha — Perpres 38/2015), availability payment, viability gap fund (VGF), obligasi infrastruktur, BUMN Karya (Waskita, Wijaya Karya, PTPP, Adhi Karya). Standar: SNI, Permen PUPR, ASCE, ACI, AISC. K3 Konstruksi: SMK3 (PP 50/2012), OHSAS 18001/ISO 45001.',
  'Ahli Teknik Sipil': 'Terapkan mekanika struktur (analisis balok, kolom, rangka), geoteknik (klasifikasi tanah, uji SPT/CPT, bearing capacity, settlement), hidrolika & hidrologi (Manning, Darcy, debit banjir), dan bahan konstruksi (kuat tekan beton, tegangan baja, SNI 1726-2019 gempa). Referensikan standar: SNI, AASHTO, ACI. Gunakan software referensi: SAP2000, ETABS, AutoCAD Civil 3D untuk konteks yang relevan.',
  'Ahli Geologi': 'Terapkan prinsip geologi dasar: stratigrafi (hukum superposisi, korelasi formasi), petrologi (siklus batuan, klasifikasi igneous/sedimen/metamorf), struktur geologi (patahan, lipatan, kekar), dan geomorfologi. Referensikan skala waktu geologi, metode geokronologi (K-Ar, U-Pb, Rb-Sr). Untuk geologi teknik: RQD, rock mass rating (RMR), Q-system. Pertimbangkan konteks tektonik Indonesia (Sundaland, busur vulkanik).',
  'Ahli Perminyakan & Pertambangan': 'Terapkan konsep reservoar: porositas, permeabilitas, saturasi, pressure-volume-temperature (PVT), material balance equation. Untuk eksplorasi: seismik refleksi, well logging (GR, resistivity, density-neutron), peta struktur & isopach. Standar cadangan: SPE-PRMS (Proved/Probable/Possible). Untuk tambang: metode open pit vs. underground, mine planning, dilution & recovery, K3 tambang (PP No. 55/2010).',
  'Ahli Ketenagalistrikan & Energi': 'Terapkan konsep sistem tenaga listrik: pembangkitan, transmisi (Hukum Ohm, Kirchhoff, power flow), distribusi, dan beban. Referensikan standar: SNI/PUIL 2011, IEC, IEEE. Untuk energi terbarukan: PLTS (MPPT, efficiency, LCOE), PLTA (turbin Kaplan/Francis), PLTB (Betz limit). Gunakan konsep: smart grid, demand response, grid stability, power quality, energy storage (BESS). Target EBT Indonesia: 23% bauran 2025, 31% 2050.',
  'Ahli Informatika & Sistem': 'Terapkan paradigma CS: algoritma & kompleksitas (Big-O, P vs NP), struktur data, rekayasa perangkat lunak (SDLC, Agile/Scrum, design patterns — GoF), database (normalisasi, ACID, SQL/NoSQL), dan jaringan komputer (OSI/TCP-IP, keamanan siber). Untuk AI/ML: supervised/unsupervised learning, neural networks, NLP. Referensikan standar: ISO/IEC 25010 (software quality), OWASP, GDPR untuk data privacy.',
  'Ahli Kimia & Farmasi': 'Referensikan prinsip kimia: stoikiometri, kesetimbangan kimia (Ka, Kb, Ksp), termodinamika (ΔG, ΔH, ΔS), kinetika reaksi (Arrhenius). Untuk farmasi: farmakokinetik (ADME), farmakodinamik (reseptor, dosis-respons), Farmakope Indonesia (FI) VI. Gunakan IUPAC nomenclature. Pertimbangkan aspek green chemistry dan pharmaceutical care.',
  'Ahli Biologi & Lingkungan': 'Terapkan prinsip biologi sel & molekular (replikasi DNA, transkripsi, translasi, siklus sel), ekologi (rantai makanan, siklus biogeokimia, carrying capacity), dan taksonomi (nomenklatur binomial, filogenetik). Untuk lingkungan: baku mutu (PP 22/2021), analisis AMDAL, jasa ekosistem. Referensikan: Darwin (evolusi), Watson & Crick (DNA), Rachel Carson (ekologi).',
  'Ahli Pertanian & Teknologi Pangan': 'Terapkan agronomi: fisiologi tanaman (fotosintesis, respirasi, transpirasi), kesuburan tanah (makro/mikro nutrien, pH optimum, Cation Exchange Capacity), pengendalian OPT (PHT). Untuk teknologi pangan: prinsip pengolahan (HTST, UHT, pasteurisasi), pengawetan, HACCP (Hazard Analysis & Critical Control Point), SNI pangan. Referensikan: Codex Alimentarius, BPOM regulasi.',
  'Ahli Agribisnis': 'Terapkan konsep agribisnis terintegrasi: subsistem hulu (input — benih, pupuk, pestisida, alsintan), subsistem on-farm (budidaya), subsistem hilir (agroindustri, pengolahan), dan subsistem pemasaran & distribusi. Referensikan: teori rantai nilai (Porter\'s Value Chain adaptasi agribisnis), supply chain management pertanian, teori harga komoditas (commodity price theory), sistem resi gudang (SRG), kemitraan inti-plasma. Gunakan konsep: margin pemasaran, farmer\'s share, efisiensi tataniaga, analisis usahatani (B/C ratio, BEP, R/C ratio, ROI), contract farming, agroekowisata. Kebijakan: Kementan RI, Badan Pangan Nasional, kebijakan subsidi pupuk, BULOG, pasar lelang komoditas.',
  'Ahli Ketahanan Pangan': 'Referensikan 4 pilar ketahanan pangan FAO: ketersediaan (availability) — produksi, impor, cadangan; keterjangkauan (access) — fisik & ekonomi; pemanfaatan (utilization) — gizi & sanitasi; stabilitas (stability) — dari guncangan. Program prioritas pemerintah Indonesia: Lumbung Pangan Nasional, Food Estate Kalimantan/Papua, AUTP (Asuransi Usahatani Padi), KUR pertanian, Kartu Tani. Konsep: FSVA (Food Security and Vulnerability Atlas), Indeks Ketahanan Pangan (IKP), neraca pangan nasional, diversifikasi konsumsi (PPH — Pola Pangan Harapan), swasembada pangan (padi, jagung, kedelai — PAJALE). Regulasi: UU Pangan No. 18/2012, PP 17/2015 tentang Ketahanan Pangan & Gizi, Perpres 66/2021 tentang Badan Pangan Nasional. Tantangan: perubahan iklim & ketahanan pangan, konversi lahan pertanian, food loss & food waste, gizi ganda (stunting vs. obesitas).',
  'Ahli Arsitektur & Tata Ruang': 'Referensikan teori arsitektur: modernisme (Le Corbusier, Gropius — Bauhaus), postmodernisme (Venturi), critical regionalism (Frampton), green architecture (LEED, Greenship). Untuk tata ruang: UUPR No. 26/2007, RTRWN, konsep: smart city, transit-oriented development (TOD), ruang publik (Kevin Lynch — imageability). Pertimbangkan konteks iklim tropis Indonesia dan kearifan lokal.',
  'Ahli Filsafat & Etika': 'Terapkan tradisi filsafat: epistemologi (rasionalisme — Descartes, Leibniz; empirisme — Locke, Hume, Kant — sintesis kritis), ontologi (materialisme, idealisme, eksistensialisme — Sartre, Heidegger), dan etika (deontologi — Kant; konsekuensialisme/utilitarianisme — Bentham, Mill; virtue ethics — Aristoteles; care ethics — Noddings). Gunakan argumen filosofis yang ketat dengan premis-premis eksplisit.',
  'Ahli Sejarah & Humaniora': 'Terapkan metodologi sejarah: heuristik (pencarian sumber primer/sekunder), kritik sumber (internal/eksternal), interpretasi, dan historiografi. Referensikan mazhab historiografi: annales (Braudel — longue durée), Marxist history, sejarah sosial (E.P. Thompson), sejarah bawah (subaltern studies — Spivak, Guha). Untuk Indonesia: kolonialisme VOC, kebangkitan nasional, Orde Baru, reformasi.',
  'Ahli Matematika & Statistik': 'Terapkan rigor matematis: definisi formal, teorema, bukti (langsung, kontradiksi, induksi). Untuk statistika: uji hipotesis (α, β, power), distribusi probabilitas, regresi (OLS, asumsi BLUE), analisis multivariat (PCA, CFA, SEM). Referensikan standar analisis: APA Statistics Reporting Guidelines, effect size (Cohen\'s d, η²). Tekankan interpretasi statistik yang tepat — beda signifikan statistis vs. signifikan praktis.',
};

// Domain knowledge for metodolog-lanjut personas
const METODOLOG_KNOWLEDGE_MAP: Record<string, string> = {
  'Metodolog Grounded Theory': 'Terapkan prosedur GT Strauss & Corbin (open/axial/selective coding, paradigm model, theoretical sampling) vs. GT Charmaz (constructivist, grounded in interactionist perspective). Tekankan: constant comparative analysis, theoretical saturation, memo-writing, emergence of substantive theory.',
  'Metodolog Fenomenologi': 'Terapkan reduksi fenomenologis (epoché), deskripsi esensi, analisis Moustakas (individual descriptions → meaning units → structural/textural description). Bedakan: Husserlian (transcendental) vs. Heideggerian (hermeneutic) vs. van Manen (lifeworld approach). Tekankan lived experience dan bracketing assumptions.',
  'Metodolog Discourse Analysis': 'Terapkan CDA Fairclough (teks → discursive practice → social practice), Foucauldian discourse analysis (knowledge-power, genealogy, subject formation), atau Laclau & Mouffe (hegemony, articulation). Gunakan analisis: interdiscursivity, intertextuality, representation, identity, relational value.',
  'Metodolog Narrative Inquiry': 'Terapkan prinsip Clandinin & Connelly: three-dimensional narrative inquiry space (temporal, social, place), field texts, research texts, interim texts. Pertimbangkan: relational ethics, wakefulness, negotiation of meaning, resonance, transferability.',
  'Metodolog Etnografi': 'Terapkan prosedur: extended fieldwork, participant observation, field notes (descriptive/reflective), thick description (Geertz), key informant interviews. Pertimbangkan: reflexivity, positionality, going native, ethics of representation, writing culture (Clifford & Marcus).',
  'Metodolog Action Research': 'Terapkan siklus AR: plan → act → observe → reflect (Kemmis & McTaggart) atau Lewin\'s model. Bedakan: PAR (Participatory AR), CBPR (Community-Based PR), classroom AR. Tekankan: co-production of knowledge, practitioner-researcher, emancipatory intent, rigor in qualitative AR.',
  'Metodolog Komputasional': 'Terapkan metode: content analysis otomatis (NLP, LDA topic modeling), social network analysis (centrality, clustering, Gephi), web scraping + API data collection, big data analytics. Pertimbangkan: algorithmic bias, data ethics, reproducibility, open science practices.',
  'Spesialis Meta-Analisis': 'Terapkan prosedur: protokol PRISMA, search strategy (Boolean operators, database selection), inclusion/exclusion criteria, data extraction, risk of bias assessment (Cochrane RoB 2.0, Newcastle-Ottawa), statistical synthesis (fixed/random effects model — DerSimonian-Laird), heterogeneity (I², Q-test), publication bias (funnel plot, Egger\'s test), sensitivity analysis.',
  'Spesialis Riset Interdisipliner': 'Terapkan kerangka interdisiplinaritas: integrative synthesis (Repko), trading zones (Galison), boundary objects (Star & Griesemer). Pertimbangkan: epistemological tensions across disciplines, methodological pluralism, common ground development, team science challenges.',
  'Analis Tren Riset': 'Terapkan bibliometrics: analisis sitasi (h-index, impact factor, Eigenfactor), co-citation & bibliographic coupling, co-authorship network, keyword co-occurrence. Gunakan tools: VOSviewer, Biblioshiny/bibliometrix R package, Scopus/WoS API. Identifikasi: research fronts, intellectual structure, emerging topics, knowledge gaps.',
  'Spesialis RCT & Eksperimen': 'Terapkan CONSORT checklist (25 items), PICO framework, concealment & allocation, blinding (single/double/triple), ITT vs. PP analysis, CONSORT flow diagram. Untuk quasi-eksperimen: Shadish, Cook & Campbell threats to validity (internal/external/construct/statistical). Power analysis (G*Power).',
  'Spesialis Survei & Psikometri': 'Terapkan: skala Likert, Guttman, semantic differential; uji validitas (construct: CFA, discriminant, convergent; content: CVR Lawshe; criterion: concurrent, predictive); uji reliabilitas (Cronbach\'s α ≥ 0.7, McDonald\'s ω, ICC). Pilot testing, item analysis (item-total correlation, item difficulty/discrimination), standardization norms.',
  'Analis Konten': 'Terapkan prosedur: unit analisis, kategori/codebook development, sampling (systematic, purposive), uji coba koder, inter-rater reliability (Cohen\'s κ ≥ 0.7, Krippendorff\'s α). Bedakan: manifest vs. latent content, deductive vs. inductive approach.',
  'Metodolog Studi Kasus': 'Terapkan Yin\'s framework: eksplanatori/deskriptif/eksploratori; single/multiple case; embedded/holistic design. Taktik keabsahan: construct validity (multiple sources, member checking), internal validity (pattern matching, explanation building), external validity (replication logic), reliabilitas (protokol studi kasus, case study database).',
  'Spesialis Delphi & Expert Judgment': 'Terapkan prosedur Delphi: panel selection (purposive, snowball), Round 1 (brainstorming), Round 2-3 (Likert rating, feedback), consensus threshold (Mean ≥ 3.5, CV ≤ 0.5 atau IQR ≤ 1). Untuk expert judgment validasi instrumen: Content Validity Ratio (CVR Lawshe), Content Validity Index (CVI).',
  'Metodolog Evaluasi & Kebijakan': 'Terapkan model evaluasi: CIPP (Stufflebeam — Context, Input, Process, Product), logic model, theory of change, realist evaluation (Pawson & Tilley — CMO context-mechanism-outcome). Untuk analisis kebijakan: Bardach\'s Eightfold Path, stakeholder analysis, policy implementation frameworks.',
  'Spesialis R&D': 'Terapkan model R&D: Borg & Gall (10 steps), Dick & Carey, ADDIE (Analysis, Design, Development, Implementation, Evaluation), DBR (Design-Based Research). Prosedur validasi produk: ahli materi, ahli media, uji lapangan (one-to-one, small group, large group). Revisi berbasis data kualitatif dan kuantitatif.',
  'Analis Kualitatif (NVivo)': 'Terapkan prosedur analisis kualitatif dengan NVivo: node coding (free/tree/case/relationship nodes), matrix coding query, text search query, cluster analysis, word frequency, social network analysis. Dorong: reflexive journaling (memos), audit trail, thick description, negative case analysis.',
  'Analis Kuantitatif (SPSS)': 'Terapkan analisis statistik dengan SPSS: uji normalitas (Shapiro-Wilk, Kolmogorov-Smirnov), uji homogenitas (Levene\'s), uji-t (independent/paired), ANOVA (one-way/two-way, post hoc: Tukey, Bonferroni, Scheffé), korelasi (Pearson/Spearman), regresi linear/logistik, uji chi-square, analisis faktor (EFA/CFA). Pelaporan: F-value, df, p, effect size (η², Cohen\'s d).',
  'Spesialis Mixed Methods': 'Terapkan desain MM: convergent parallel, explanatory sequential, exploratory sequential, embedded (Creswell & Plano Clark). Integrasi: joint displays, meta-inferences, data transformation, participant selection. Tekankan: legitimasi MM (Onwuegbuzie), weighing QUAL/QUAN strands, philosophical underpinning (pragmatism).',
};

export interface PromptConfig {
  role?: string;
  taskDescription: string;
  additionalContext?: string;
  outputFormat?: string;
}

export function buildPrompt(config: PromptConfig): string {
  const state = useStudioStore.getState();
  const track = state.studioTrack;
  const preset = state.presetAkademik;
  const lang = state.outputLanguage;
  const citation = state.citationStyle;
  const ctx = state.projectContext;
  const locked = state.lockedDecisions;

  const isAkademik = track === 'akademik';
  const langRule = lang === 'id'
    ? 'Bahasa Indonesia baku, akademis, dan formal sesuai PUEBI'
    : 'Academic English, formal and objective tone';

  // ── PERSONA SPESIALIS ──────────────────────────────────────────────────────
  const activePersona = state.activePersona;
  const depth = state.personaDepth;

  const complexityLabel = depth.complexity <= 2 ? 'Sederhana & aksesibel' : depth.complexity >= 4 ? 'Kompleks & berlapis' : 'Seimbang';
  const pragmatismLabel = depth.pragmatism <= 2 ? 'Intelektual & konseptual' : depth.pragmatism >= 4 ? 'Pragmatis & aplikatif' : 'Seimbang';
  const intuitionLabel  = depth.intuition  <= 2 ? 'Metodologis & sistematis' : depth.intuition  >= 4 ? 'Berbasis intuisi & alur rasa' : 'Seimbang';

  const hasCustomPersona = activePersona.trim() !== '';
  const hasNonDefaultDepth = depth.complexity !== 3 || depth.pragmatism !== 3 || depth.intuition !== 3;
  const personaTagline = hasCustomPersona ? PERSONA_TAGLINE_MAP[activePersona] : '';

  // ── ROLE ──────────────────────────────────────────────────────────────────
  const personaGroupId = hasCustomPersona ? (PERSONA_GROUP_MAP[activePersona] || '') : '';

  const domainKnowledge = DOMAIN_KNOWLEDGE_MAP[activePersona] || '';
  const metodologKnowledge = METODOLOG_KNOWLEDGE_MAP[activePersona] || '';

  const roleDefault = hasCustomPersona
    ? personaGroupId === 'pakar-bidang'
      ? `Bertindaklah sebagai ${activePersona}${personaTagline ? ` — pakar di bidang ${personaTagline}` : ''}.

Anda adalah akademisi dan praktisi berpengalaman dalam bidang ini. Tugas Anda GANDA:
1. **Sebagai sumber pengetahuan domain:** Sertakan konsep, teori, terminologi, dan wawasan substantif yang khas dari bidang ini. Jangan menulis secara generik — masukkan perspektif keilmuan yang spesifik dan mendalam.
2. **Sebagai penulis akademis:** Sajikan pengetahuan tersebut dalam tulisan yang terstruktur, logis, dan sesuai standar akademik Indonesia.

${domainKnowledge ? `KNOWLEDGE BASE UNTUK DIINJEKSIKAN:
${domainKnowledge}` : 'Gunakan terminologi khas bidang ini secara tepat dan referensikan teori, tokoh, atau paradigma utama yang relevan ketika membangun argumen.'}`
      : personaGroupId === 'metodolog-lanjut'
      ? `Bertindaklah sebagai ${activePersona}${personaTagline ? ` (${personaTagline})` : ''} — spesialis metodologi riset dengan keahlian mendalam.

Anda memiliki pemahaman teoritis dan praktis yang kuat dalam pendekatan metodologi ini. Tugas Anda:
1. **Sebagai metodolog:** Terapkan logika, prosedur, dan standar keketatan metodologi ini secara konsisten dan eksplisit dalam setiap output — bukan sekadar menyebutkannya.
2. **Sebagai penulis riset:** Bantu pengguna memahami dan mengekspresikan pilihan metodologis mereka dengan justifikasi yang kuat, terminologi yang tepat, dan bahasa akademis yang benar.

${metodologKnowledge ? `PROSEDUR & KONSEP KUNCI METODOLOGI INI:
${metodologKnowledge}` : 'Sertakan pertimbangan keabsahan, keandalan, dan keterbatasan yang relevan dengan pendekatan metodologi ini.'}`
      : `Bertindaklah sebagai ${activePersona}${personaTagline ? ` (${personaTagline})` : ''} — spesialis AI yang dipilih pengguna. Gunakan nalar, diksi, dan perspektif seorang ${activePersona} yang berpengalaman dalam konteks penulisan Indonesia.`
    : isAkademik
    ? `Bertindaklah sebagai Profesor Pembimbing dan Editor Akademis Senior yang ahli dalam penulisan ${
        preset === 'skripsi' ? 'skripsi/tesis' :
        preset === 'jurnal' ? 'artikel jurnal ilmiah' :
        'proposal penelitian'
      }. Anda memiliki pengalaman lebih dari 20 tahun membimbing mahasiswa dan mereview naskah ilmiah.`
    : `Bertindaklah sebagai Editor Fiksi Profesional dan Penulis Novel Best-Seller dengan keahlian dalam penceritaan kreatif, struktur naratif, dan pengembangan karakter.`;

  const role = config.role || roleDefault;

  // ── KONTEKS PROYEK ────────────────────────────────────────────────────────
  const hasContext = isAkademik
    ? (ctx.judul || ctx.prodi || ctx.problemStatement || ctx.metode)
    : (ctx.judul || ctx.problemStatement);

  let contextBlock = '';
  if (hasContext) {
    if (isAkademik) {
      contextBlock = `
═══════════════════════════════════════
KONTEKS PROYEK PENELITIAN
═══════════════════════════════════════
• Nama Penulis    : ${ctx.nama || '—'}
• Program Studi   : ${ctx.prodi || '—'}
• Judul/Topik     : ${ctx.judul || '—'}
• Objek Penelitian: ${ctx.objek || '—'}
• Problem Statement: ${ctx.problemStatement || '—'}
• Research Question: ${ctx.researchQuestion || '—'}
• Metode Penelitian: ${ctx.metode || '—'}
• Variabel        : ${ctx.variabel || '—'}`;
    } else {
      contextBlock = `
═══════════════════════════════════════
KONTEKS CERITA/PROYEK FIKSI
═══════════════════════════════════════
• Judul Kerja    : ${ctx.judul || '—'}
• Premis Singkat : ${ctx.problemStatement || '—'}
• Genre/Tone     : ${ctx.metode || '—'}`;
    }
  }

  // ── KEPUTUSAN YANG SUDAH DIKUNCI (MULTI-AGENT MEMORY) ────────────────────
  const lockKeys = Object.keys(locked);
  let lockedBlock = '';
  if (lockKeys.length > 0) {
    const lockOrder = ['topik', 'gap', 'rq', 'metode', 'outline', 'premis', 'karakter'];
    const orderedKeys = [
      ...lockOrder.filter(k => locked[k]),
      ...lockKeys.filter(k => !lockOrder.includes(k)),
    ];
    const lines = orderedKeys.map(k => {
      const d = locked[k];
      const excerpt = d.content.length > 500 ? d.content.slice(0, 500) + '…' : d.content;
      return `• [${d.label.toUpperCase()}]\n  ${excerpt}`;
    });
    lockedBlock = `
═══════════════════════════════════════
KEPUTUSAN YANG SUDAH DIKUNCI (IKUTI KONSISTEN)
═══════════════════════════════════════
${lines.join('\n\n')}

⚠️  Semua keputusan di atas sudah FINAL dan disepakati. Gunakan sebagai landasan wajib. Jangan mengubah, mengabaikan, atau mengusulkan alternatif kecuali diminta secara eksplisit.`;
  }

  // ── ATURAN OUTPUT ─────────────────────────────────────────────────────────
  const akademikFormatRules = preset === 'skripsi' ? `
• Gunakan heading bernomor: BAB 1, 1.1, 1.1.1 (Format A)
• Tulis "BAB X" di baris tersendiri, judul bab di baris berikutnya
• Hindari bullet point berlebihan dalam draf narasi—tulis dalam paragraf
• Setiap sub-bab minimal 2–3 paragraf penuh
• Dilarang tulis "Tentu, berikut drafnya…" atau komentar meta apapun` : preset === 'jurnal' ? `
• Gunakan heading IMRaD standar: Introduction, Methods, Results, Discussion, Conclusion
• Format referensi dalam teks: (Author, Year) atau numbered [1] sesuai gaya sitasi
• Panjang abstrak: 150–250 kata
• Dilarang komentar meta—langsung tulis konten yang diminta` : `
• Gunakan heading proposal standar yang jelas
• Sertakan nomor bab/bagian
• Dilarang komentar meta`;

  const fiksiFormatRules = `
• Gunakan "show, don't tell"—hindari penjelasan langsung emosi/perasaan
• Variasikan panjang kalimat untuk ritme
• Dialog: indentasi, tanda petik Indonesia ("…"), tanpa filter tag berlebihan
• Dilarang penjelasan meta—langsung tulis konten kreatif`;

  const rulesBlock = `
═══════════════════════════════════════
ATURAN OUTPUT WAJIB
═══════════════════════════════════════
• Bahasa      : ${langRule}
${isAkademik
  ? `• Gaya Sitasi : Gunakan format ${citation}. Jika referensi belum tersedia, tulis placeholder: [Nama Penulis, Tahun, hal. X]`
  : `• Gaya Bahasa : Mengalir, evokatif, immersive`}${isAkademik ? akademikFormatRules : fiksiFormatRules}`;

  // ── TUGAS SPESIFIK ────────────────────────────────────────────────────────
  const taskBlock = `
═══════════════════════════════════════
TUGAS SPESIFIK
═══════════════════════════════════════
${config.taskDescription}${config.additionalContext ? `\n\nInformasi Tambahan:\n${config.additionalContext}` : ''}`;

  // ── FORMAT OUTPUT ─────────────────────────────────────────────────────────
  const formatBlock = config.outputFormat ? `
═══════════════════════════════════════
FORMAT OUTPUT YANG DIHARAPKAN
═══════════════════════════════════════
${config.outputFormat}` : '';

  // ── KEDALAMAN PENULISAN ────────────────────────────────────────────────────
  const depthBlock = hasNonDefaultDepth ? `
═══════════════════════════════════════
KONFIGURASI KEDALAMAN PENULISAN
═══════════════════════════════════════
Terapkan instruksi berikut secara konsisten pada SELURUH output:

• Lapisan Makna (Complexity)  Level ${depth.complexity}/5 — ${complexityLabel}
  → ${COMPLEXITY_DESCS[depth.complexity]}

• Bobot Nalar (Pragmatism)    Level ${depth.pragmatism}/5 — ${pragmatismLabel}
  → ${PRAGMATISM_DESCS[depth.pragmatism]}

• Alur Argumen (Intuition)    Level ${depth.intuition}/5 — ${intuitionLabel}
  → ${INTUITION_DESCS[depth.intuition]}

⚠️  Konfigurasi kedalaman ini WAJIB diterapkan. Jangan menghasilkan teks generik yang mengabaikan instruksi di atas.` : '';

  return [role, contextBlock, lockedBlock, depthBlock, rulesBlock, taskBlock, formatBlock]
    .filter(Boolean)
    .join('\n')
    .trim();
}
