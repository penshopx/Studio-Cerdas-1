export interface PromptItem {
  id: string;
  text: string;
}

export interface PromptCategory {
  id: string;
  title: string;
  icon: string;
  track: 'fiksi' | 'akademik' | 'both';
  color: string;
  description: string;
  prompts: PromptItem[];
}

// ── FIKSI CATEGORIES ──────────────────────────────────────────────────────────

const ELEMEN_CERITA: PromptItem[] = [
  { id: 'ec-01', text: 'Tulis sebuah cerita yang dimulai dengan karakter yang terbangun di dunia yang sama sekali berbeda.' },
  { id: 'ec-02', text: 'Buat cerita di mana protagonis memiliki kemampuan untuk melakukan perjalanan waktu, tetapi hanya dapat kembali ke masa lalu selama maksimal 24 jam.' },
  { id: 'ec-03', text: 'Tulis sebuah cerita di mana karakter utama menemukan benda magis tersembunyi yang memberinya kekuatan unik.' },
  { id: 'ec-04', text: 'Bayangkan sebuah cerita di mana protagonis adalah orang terakhir di Bumi dan harus menemukan cara untuk bertahan hidup.' },
  { id: 'ec-05', text: 'Buat cerita di mana karakter utama adalah seorang detektif yang mencoba memecahkan kasus pembunuhan misterius.' },
  { id: 'ec-06', text: 'Tulis sebuah cerita di mana protagonis adalah pahlawan super dengan identitas rahasia.' },
  { id: 'ec-07', text: 'Bayangkan sebuah cerita di mana karakter utama adalah hantu yang mencoba mencari penutupan sebelum pindah ke alam lain.' },
  { id: 'ec-08', text: 'Buat cerita di mana protagonis adalah pencuri profesional yang merencanakan pencurian terbesar dalam hidupnya.' },
  { id: 'ec-09', text: 'Tulis sebuah cerita di mana karakter utama terbangun tanpa ingatan dan harus menyatukan kembali masa lalunya.' },
  { id: 'ec-10', text: 'Bayangkan sebuah cerita di mana protagonis adalah seorang penjelajah waktu yang mencoba mencegah sebuah bencana besar.' },
  { id: 'ec-11', text: 'Buat cerita di mana karakter utama adalah seorang jurnalis yang menyelidiki konspirasi pemerintah.' },
  { id: 'ec-12', text: 'Tulis sebuah cerita di mana protagonis adalah seniman yang berjuang untuk menjadi terkenal di dunia seni.' },
  { id: 'ec-13', text: 'Bayangkan sebuah cerita di mana karakter utama adalah vampir yang berusaha menahan nafsu darahnya.' },
  { id: 'ec-14', text: 'Buat cerita di mana protagonis adalah seorang ilmuwan yang secara tidak sengaja menciptakan monster berbahaya.' },
  { id: 'ec-15', text: 'Tulis sebuah cerita di mana karakter utama adalah musisi yang mencoba menulis lagu yang sempurna.' },
  { id: 'ec-16', text: 'Bayangkan sebuah cerita di mana protagonis adalah penyihir yang bersekolah di sekolah sihir.' },
  { id: 'ec-17', text: 'Buat cerita di mana karakter utama adalah atlet profesional yang menghadapi tantangan terbesar dalam hidupnya.' },
  { id: 'ec-18', text: 'Tulis sebuah cerita di mana protagonis adalah koki yang bersaing dalam kompetisi memasak yang berisiko tinggi.' },
  { id: 'ec-19', text: 'Bayangkan sebuah cerita di mana karakter utama adalah robot yang mengembangkan emosi manusia.' },
  { id: 'ec-20', text: 'Buat cerita di mana protagonis adalah pemburu harta karun yang mencari artefak legendaris.' },
  { id: 'ec-21', text: 'Tulis sebuah cerita di mana karakter utama adalah mata-mata yang menyusup ke organisasi musuh.' },
  { id: 'ec-22', text: 'Bayangkan sebuah cerita di mana protagonis adalah remaja dengan kemampuan mengendalikan cuaca.' },
  { id: 'ec-23', text: 'Buat cerita di mana karakter utama adalah seorang pengacara yang membela orang yang tidak bersalah yang dituduh melakukan kejahatan.' },
  { id: 'ec-24', text: 'Tulis sebuah cerita di mana protagonis adalah guru yang mencoba menginspirasi murid-muridnya.' },
  { id: 'ec-25', text: 'Bayangkan sebuah cerita di mana karakter utama adalah putri duyung yang hidup di kerajaan bawah laut yang tersembunyi.' },
  { id: 'ec-26', text: 'Buat cerita di mana protagonis adalah seorang pilot yang mencoba bertahan hidup dari kecelakaan pesawat di lokasi terpencil.' },
  { id: 'ec-27', text: 'Tulis sebuah cerita di mana karakter utama adalah detektif psikis yang memecahkan misteri supernatural.' },
  { id: 'ec-28', text: 'Bayangkan sebuah cerita di mana protagonis adalah gamer profesional yang bersaing dalam turnamen realitas virtual.' },
  { id: 'ec-29', text: 'Buat cerita di mana karakter utama adalah seorang jurnalis yang meliput di negara yang dilanda perang.' },
  { id: 'ec-30', text: 'Tulis sebuah cerita di mana protagonis adalah orang tua tunggal yang mencoba menyeimbangkan kehidupan kerja dan keluarga.' },
];

const GAYA_PENULISAN: PromptItem[] = [
  { id: 'gp-01', text: 'Tulis cerita pendek menggunakan hanya dialog antara dua karakter.' },
  { id: 'gp-02', text: 'Buat puisi menggunakan hanya kata-kata onomatopoeik.' },
  { id: 'gp-03', text: 'Tulis adegan dari sebuah drama di mana karakter berkomunikasi hanya melalui bahasa tubuh.' },
  { id: 'gp-04', text: 'Buat cerita menggunakan hanya kata-kata bersuku satu.' },
  { id: 'gp-05', text: 'Tulis surat untuk dirimu di masa depan, menggambarkan harapan dan impianmu.' },
  { id: 'gp-06', text: 'Buat cerita pendek menggunakan hanya metafora dan simile.' },
  { id: 'gp-07', text: 'Tulis puisi yang menggabungkan unsur-unsur fiksi ilmiah dan fantasi.' },
  { id: 'gp-08', text: 'Buat cerita menggunakan hanya pertanyaan.' },
  { id: 'gp-09', text: 'Tulis adegan dari sebuah naskah film di mana karakter berkomunikasi melalui lirik lagu.' },
  { id: 'gp-10', text: 'Buat cerita pendek menggunakan hanya kata-kata yang dimulai dengan huruf yang sama.' },
  { id: 'gp-11', text: 'Tulis puisi yang mengeksplorasi konsep perjalanan waktu.' },
  { id: 'gp-12', text: 'Buat cerita menggunakan hanya fragmen dan kalimat yang tidak lengkap.' },
  { id: 'gp-13', text: 'Tulis adegan dari sebuah drama di mana karakter berkomunikasi melalui tarian.' },
  { id: 'gp-14', text: 'Buat cerita pendek menggunakan hanya warna sebagai deskriptor.' },
  { id: 'gp-15', text: 'Tulis puisi yang menceritakan kisah secara terbalik.' },
  { id: 'gp-16', text: 'Buat cerita menggunakan hanya dialog tanpa narasi.' },
  { id: 'gp-17', text: 'Tulis adegan dari sebuah naskah film di mana karakter berkomunikasi melalui gambar.' },
  { id: 'gp-18', text: 'Buat cerita pendek menggunakan hanya kata-kata dengan makna ganda.' },
  { id: 'gp-19', text: 'Tulis puisi yang mengeksplorasi konsep alam semesta paralel.' },
  { id: 'gp-20', text: 'Buat cerita menggunakan hanya kalimat dengan panjang yang bervariasi untuk menciptakan ritme.' },
  { id: 'gp-21', text: 'Tulis adegan dari sebuah drama di mana karakter berkomunikasi melalui bahasa isyarat.' },
  { id: 'gp-22', text: 'Buat cerita pendek menggunakan hanya kata-kata dengan ejaan yang tidak konvensional.' },
  { id: 'gp-23', text: 'Tulis puisi yang menggabungkan unsur-unsur mitologi dan cerita rakyat.' },
  { id: 'gp-24', text: 'Buat cerita menggunakan hanya kalimat yang dimulai dengan kata yang sama.' },
  { id: 'gp-25', text: 'Tulis adegan dari sebuah naskah film di mana karakter berkomunikasi melalui keheningan.' },
  { id: 'gp-26', text: 'Tulis puisi yang mengeksplorasi konsep mimpi dan kenyataan.' },
  { id: 'gp-27', text: 'Buat cerita menggunakan hanya kalimat yang mengandung aliterasi.' },
  { id: 'gp-28', text: 'Tulis puisi yang mengeksplorasi konsep identitas dan penemuan diri.' },
  { id: 'gp-29', text: 'Buat cerita menggunakan hanya kalimat yang mengandung rima.' },
  { id: 'gp-30', text: 'Tulis puisi yang menggabungkan unsur-unsur filosofi dan introspeksi.' },
];

const MEMBANGUN_DUNIA: PromptItem[] = [
  { id: 'md-01', text: 'Bayangkan dunia di mana hukum fisika benar-benar berbeda. Bagaimana ini mempengaruhi kehidupan sehari-hari para penghuninya?' },
  { id: 'md-02', text: 'Ciptakan dunia di mana sihir adalah bagian umum dan diterima dalam kehidupan sehari-hari. Bagaimana ini membentuk masyarakat dan budaya?' },
  { id: 'md-03', text: 'Rancang planet dengan kondisi cuaca ekstrem. Bagaimana para penghuninya beradaptasi untuk bertahan hidup di lingkungan seperti itu?' },
  { id: 'md-04', text: 'Bangun dunia di mana teknologi telah maju sampai manusia dapat mentransfer kesadaran mereka ke tubuh buatan. Bagaimana ini mempengaruhi masyarakat?' },
  { id: 'md-05', text: 'Bayangkan dunia di mana waktu mengalir secara berbeda di berbagai wilayah. Bagaimana ini mempengaruhi perjalanan dan komunikasi?' },
  { id: 'md-06', text: 'Ciptakan planet dengan banyak spesies cerdas yang hidup berdampingan. Bagaimana mereka berinteraksi dan membentuk hubungan?' },
  { id: 'md-07', text: 'Rancang dunia di mana mimpi memiliki kehadiran fisik dan bisa dimanipulasi. Bagaimana ini mempengaruhi kehidupan para penghuninya?' },
  { id: 'md-08', text: 'Bangun dunia di mana konsep gender benar-benar berbeda dari yang kita ketahui. Bagaimana ini membentuk hubungan dan peran sosial?' },
  { id: 'md-09', text: 'Bayangkan dunia di mana batas antara kenyataan dan imajinasi kabur. Bagaimana ini mempengaruhi kesejahteraan mental para penghuninya?' },
  { id: 'md-10', text: 'Ciptakan planet di mana elemen alam (tanah, udara, api, air) memiliki makhluk yang memiliki kesadaran. Bagaimana mereka membentuk dunia?' },
  { id: 'md-11', text: 'Rancang dunia di mana konsep waktu tidak ada. Bagaimana ini mempengaruhi cara orang memandang dan mengalami kehidupan?' },
  { id: 'md-12', text: 'Bangun dunia di mana orang mati bisa berkomunikasi dengan yang hidup. Bagaimana ini mempengaruhi agama dan spiritualitas?' },
  { id: 'md-13', text: 'Bayangkan planet di mana hukum gravitasi terbalik. Bagaimana ini mempengaruhi arsitektur dan aktivitas sehari-hari para penghuninya?' },
  { id: 'md-14', text: 'Ciptakan dunia di mana hewan telah berevolusi untuk memiliki kecerdasan seperti manusia. Bagaimana ini mempengaruhi keseimbangan kekuasaan?' },
  { id: 'md-15', text: 'Rancang planet di mana musim benar-benar tidak bisa diprediksi. Bagaimana ini mempengaruhi pertanian dan konsep waktu?' },
  { id: 'md-16', text: 'Bangun dunia di mana musik memiliki kekuatan untuk memanipulasi emosi dan mengendalikan cuaca. Bagaimana ini membentuk industri seni dan hiburan?' },
  { id: 'md-17', text: 'Bayangkan dunia di mana mimpi bisa dibagikan dan dialami bersama-sama. Bagaimana ini mempengaruhi hubungan dan privasi pribadi?' },
  { id: 'md-18', text: 'Ciptakan planet di mana konsep kematian tidak ada. Bagaimana ini mempengaruhi cara orang hidup dan membuat keputusan?' },
  { id: 'md-19', text: 'Rancang dunia di mana daratan terus bergerak dan berubah. Bagaimana ini mempengaruhi perjalanan dan pemukiman?' },
  { id: 'md-20', text: 'Bangun dunia di mana lautan dipenuhi dengan makhluk yang memiliki kesadaran. Bagaimana ini membentuk eksplorasi dan perdagangan maritim?' },
  { id: 'md-21', text: 'Bayangkan planet di mana konsep kecantikan sepenuhnya subjektif dan selalu berubah. Bagaimana ini mempengaruhi harga diri dan standar sosial?' },
  { id: 'md-22', text: 'Ciptakan dunia di mana teknologi telah maju sampai manusia bisa mengendalikan cuaca. Bagaimana ini mempengaruhi lingkungan dan dinamika kekuasaan?' },
  { id: 'md-23', text: 'Bangun dunia di mana hukum alam dipengaruhi oleh emosi dan pikiran para penghuninya. Bagaimana ini mempengaruhi kesehatan mental dan tanggung jawab pribadi?' },
  { id: 'md-24', text: 'Bayangkan planet di mana konsep gender bersifat cair dan bisa berubah sepanjang hidup seseorang. Bagaimana ini membentuk hubungan dan peran sosial?' },
  { id: 'md-25', text: 'Ciptakan dunia di mana mimpi bisa digunakan sebagai mata uang. Bagaimana ini membentuk ekonomi dan pencarian keinginan pribadi?' },
  { id: 'md-26', text: 'Rancang planet di mana konsep waktu dialami secara berbeda oleh setiap individu. Bagaimana ini mempengaruhi penjadwalan dan koordinasi?' },
  { id: 'md-27', text: 'Bangun dunia di mana konsep bahasa didasarkan pada telepati daripada kata-kata yang diucapkan. Bagaimana ini membentuk komunikasi dan pertukaran budaya?' },
  { id: 'md-28', text: 'Bayangkan dunia di mana konsep identitas pribadi bersifat cair dan bisa diubah sesuai kehendak. Bagaimana ini mempengaruhi hubungan dan sistem hukum?' },
  { id: 'md-29', text: 'Rancang dunia di mana konsep ingatan disimpan secara eksternal dan bisa diakses oleh orang lain. Bagaimana ini mempengaruhi privasi dan konsep kebenaran?' },
  { id: 'md-30', text: 'Bangun dunia di mana konsep kepemilikan didasarkan pada jasa dan kontribusi kepada masyarakat. Bagaimana ini membentuk ekonomi dan distribusi sumber daya?' },
];

const PENGEMBANGAN_KARAKTER: PromptItem[] = [
  { id: 'pk-01', text: 'Tulis adegan di mana seorang karakter dihadapkan pada dilema moral dan harus membuat keputusan yang sulit.' },
  { id: 'pk-02', text: 'Ciptakan karakter yang memiliki ciri fisik unik dan eksplorasi bagaimana hal itu mempengaruhi interaksi mereka dengan orang lain.' },
  { id: 'pk-03', text: 'Tulis cerita di mana seorang karakter mengalami transformasi, baik fisik maupun emosional, dan bagaimana hal itu mengubah pandangan mereka tentang kehidupan.' },
  { id: 'pk-04', text: 'Kembangkan karakter yang memiliki rahasia yang mereka sangat ingin sembunyikan. Bagaimana rahasia ini mempengaruhi hubungan dan tindakan mereka?' },
  { id: 'pk-05', text: 'Tulis adegan di mana seorang karakter menghadapi ketakutan terbesar mereka dan mengatasinya.' },
  { id: 'pk-06', text: 'Ciptakan karakter yang terpecah antara dua keinginan yang bertentangan. Bagaimana mereka menavigasi perjuangan internal ini?' },
  { id: 'pk-07', text: 'Kembangkan karakter yang berjuang dengan warisan keluarga yang berat dan berjuang melepaskan diri dari bayangannya.' },
  { id: 'pk-08', text: 'Tulis adegan di mana seorang karakter menghadapi konsekuensi dari kesalahan besar yang mereka buat di masa lalu.' },
  { id: 'pk-09', text: 'Ciptakan karakter yang memiliki kemampuan unik yang membuat mereka merasa terasing dari masyarakat. Bagaimana mereka berdamai dengan keunikan mereka?' },
  { id: 'pk-10', text: 'Kembangkan karakter yang sangat ambisius tetapi berjuang dengan etika dan moralitasnya dalam mengejar tujuan.' },
  { id: 'pk-11', text: 'Tulis adegan di mana seorang karakter mengungkapkan kepada orang lain sisi tersembunyi dari kepribadian mereka yang selama ini disembunyikan.' },
  { id: 'pk-12', text: 'Ciptakan karakter yang mengalami krisis identitas setelah peristiwa yang mengubah hidup mereka secara dramatis.' },
  { id: 'pk-13', text: 'Kembangkan karakter yang tumbuh dalam kemiskinan dan sekarang bergulat dengan kekayaan baru yang mereka miliki. Bagaimana ini mengubah mereka?' },
  { id: 'pk-14', text: 'Tulis adegan di mana seorang karakter belajar untuk memaafkan orang yang pernah menyakiti mereka.' },
  { id: 'pk-15', text: 'Ciptakan karakter yang luar biasa berbakat tetapi berjuang dengan kecemasan dan keraguan diri yang melumpuhkan.' },
  { id: 'pk-16', text: 'Kembangkan karakter yang harus memilih antara kesetiaan kepada keluarga dan melakukan hal yang benar secara moral.' },
  { id: 'pk-17', text: 'Tulis cerita di mana seorang karakter dihadapkan pada penyakit yang mengubah hidup dan harus menemukan kekuatan untuk berjuang demi hidup mereka.' },
  { id: 'pk-18', text: 'Kembangkan karakter yang didorong oleh keinginan balas dendam yang mendalam. Bagaimana mereka menavigasi kehausan mereka akan balas dendam dan keadilan?' },
  { id: 'pk-19', text: 'Tulis adegan di mana seorang karakter terjebak dalam hubungan beracun dan harus menemukan keberanian untuk melepaskan diri.' },
  { id: 'pk-20', text: 'Ciptakan karakter yang berjuang dengan kecanduan dan eksplorasi perjalanan mereka menuju pemulihan.' },
  { id: 'pk-21', text: 'Kembangkan karakter yang adalah imigran yang berjuang dengan benturan antara budaya warisan mereka dan budaya baru tempat mereka tinggal.' },
  { id: 'pk-22', text: 'Tulis adegan di mana seorang karakter menghadapi kematian orang yang mereka cintai dan bagaimana hal itu mengubah perspektif mereka.' },
  { id: 'pk-23', text: 'Ciptakan karakter yang harus menghadapi pemimpin korup yang pernah mereka percaya dan kagumi.' },
  { id: 'pk-24', text: 'Kembangkan karakter yang hidupnya berubah total setelah bertemu dengan orang asing yang misterius.' },
  { id: 'pk-25', text: 'Tulis adegan di mana seorang karakter belajar bahwa seseorang yang mereka cintai telah menipu mereka selama bertahun-tahun.' },
  { id: 'pk-26', text: 'Ciptakan karakter yang adalah seniman yang berjuang dengan konflik antara integritas artistik dan kesuksesan komersial.' },
  { id: 'pk-27', text: 'Kembangkan karakter yang mengalami kegagalan besar dan harus belajar bangkit dari abu kehancurannya.' },
  { id: 'pk-28', text: 'Tulis adegan di mana seorang karakter harus mempertahankan prinsip-prinsip mereka di bawah tekanan luar biasa.' },
  { id: 'pk-29', text: 'Ciptakan karakter yang memiliki kemampuan luar biasa tetapi berjuang dengan tanggung jawab yang datang bersamaan dengannya.' },
  { id: 'pk-30', text: 'Kembangkan karakter yang adalah seseorang yang tampak jahat dari luar tetapi memiliki motivasi kompleks dan bisa dipahami.' },
];

const MENULIS_DIALOG: PromptItem[] = [
  { id: 'dl-01', text: 'Tulis percakapan antara dua karakter yang baru bertemu untuk pertama kalinya.' },
  { id: 'dl-02', text: 'Bayangkan pertengkaran sengit antara dua karakter. Tulis dialog yang menangkap intensitasnya.' },
  { id: 'dl-03', text: 'Buat dialog antara dua karakter yang sedang mencoba memecahkan misteri bersama.' },
  { id: 'dl-04', text: 'Tulis percakapan antara dua karakter yang mendiskusikan mimpi dan aspirasi mereka.' },
  { id: 'dl-05', text: 'Bayangkan dialog antara dua karakter yang memiliki pandangan politik yang berlawanan dan mencoba saling memahami.' },
  { id: 'dl-06', text: 'Buat percakapan antara dua karakter yang saling jatuh cinta tetapi belum berani mengakuinya.' },
  { id: 'dl-07', text: 'Tulis dialog antara dua karakter yang terjebak bersama dalam situasi berbahaya.' },
  { id: 'dl-08', text: 'Bayangkan percakapan antara dua karakter yang berdebat tentang keberadaan Tuhan atau kekuatan yang lebih tinggi.' },
  { id: 'dl-09', text: 'Buat dialog antara dua karakter yang mendiskusikan makna hidup dan tujuan keberadaan mereka.' },
  { id: 'dl-10', text: 'Tulis percakapan antara seorang mentor yang bijaksana dan murid yang ambisius.' },
  { id: 'dl-11', text: 'Bayangkan dialog antara dua karakter yang sudah lama berpisah dan sekarang bertemu kembali.' },
  { id: 'dl-12', text: 'Buat percakapan antara dua karakter yang berdebat tentang apa yang benar secara moral.' },
  { id: 'dl-13', text: 'Tulis dialog antara dua karakter yang berasal dari budaya yang sangat berbeda dan mencoba memahami satu sama lain.' },
  { id: 'dl-14', text: 'Bayangkan percakapan antara dua karakter yang merencanakan pernikahan kejutan.' },
  { id: 'dl-15', text: 'Buat dialog antara dua karakter yang berdebat tentang pentingnya pendidikan.' },
  { id: 'dl-16', text: 'Tulis percakapan antara dua karakter yang mendiskusikan olahraga favorit mereka.' },
  { id: 'dl-17', text: 'Bayangkan dialog antara dua karakter yang terjebak dalam lingkaran waktu.' },
  { id: 'dl-18', text: 'Buat percakapan antara dua karakter yang berdebat tentang keberadaan takdir.' },
  { id: 'dl-19', text: 'Tulis dialog antara dua karakter yang mendiskusikan pro dan kontra teknologi.' },
  { id: 'dl-20', text: 'Bayangkan dialog antara dua karakter yang berdebat tentang keberadaan makhluk supernatural.' },
  { id: 'dl-21', text: 'Buat percakapan antara dua karakter yang mendiskusikan ketakutan dan ketidakamanan mereka.' },
  { id: 'dl-22', text: 'Tulis dialog antara dua karakter yang merencanakan perampokan bank.' },
  { id: 'dl-23', text: 'Bayangkan percakapan antara dua karakter yang harus mengucapkan selamat tinggal untuk selamanya.' },
  { id: 'dl-24', text: 'Buat dialog antara dua karakter yang menemukan bahwa mereka sebenarnya adalah saudara yang lama terpisah.' },
  { id: 'dl-25', text: 'Tulis percakapan antara seorang karakter dengan versi dirinya di masa depan.' },
  { id: 'dl-26', text: 'Bayangkan dialog antara dua karakter yang saling menginterogasi dengan agenda tersembunyi masing-masing.' },
  { id: 'dl-27', text: 'Buat percakapan antara dua karakter di mana satu pihak menyembunyikan informasi penting.' },
  { id: 'dl-28', text: 'Tulis dialog antara dua karakter yang harus membuat keputusan yang bisa mengubah nasib banyak orang.' },
  { id: 'dl-29', text: 'Bayangkan percakapan antara dua musuh bebuyutan yang terpaksa harus bekerja sama.' },
  { id: 'dl-30', text: 'Buat dialog antara dua karakter di mana salah satunya menyadari yang lain tidak jujur.' },
];

const STRUKTUR_PLOT: PromptItem[] = [
  { id: 'sp-01', text: 'Tulis cerita yang dimulai dengan seorang karakter bangun di tempat yang benar-benar asing.' },
  { id: 'sp-02', text: 'Kembangkan plot di mana tokoh utama menemukan rahasia tersembunyi tentang keluarganya.' },
  { id: 'sp-03', text: 'Buat plot di mana karakter utama harus mencegah peristiwa bencana terjadi.' },
  { id: 'sp-04', text: 'Tulis cerita di mana tokoh utama dikutuk dengan kemampuan untuk melihat masa depan dan tidak bisa mengubahnya.' },
  { id: 'sp-05', text: 'Kembangkan plot di mana sebuah penemuan teknologi mengubah tatanan masyarakat secara fundamental.' },
  { id: 'sp-06', text: 'Buat cerita di mana karakter utama dipindahkan ke planet atau galaksi yang berbeda.' },
  { id: 'sp-07', text: 'Tulis plot yang mengikuti perjuangan seorang karakter dengan identitas mereka sendiri.' },
  { id: 'sp-08', text: 'Kembangkan cerita di mana tokoh utama harus mencegah peristiwa bencana terjadi.' },
  { id: 'sp-09', text: 'Buat plot yang mengeksplorasi tema pengkhianatan antara dua sahabat karib.' },
  { id: 'sp-10', text: 'Tulis cerita yang menggali konsekuensi dari pilihan yang dibuat di masa lalu yang menghantui tokoh utama.' },
  { id: 'sp-11', text: 'Kembangkan plot di mana tokoh utama harus menavigasi dunia korporat yang korup.' },
  { id: 'sp-12', text: 'Buat cerita di mana karakter utama dihantui oleh roh pendendam.' },
  { id: 'sp-13', text: 'Tulis plot yang mengeksplorasi konsekuensi kloning manusia.' },
  { id: 'sp-14', text: 'Kembangkan cerita di mana tokoh utama harus bertahan hidup di dunia yang penuh dengan zombie.' },
  { id: 'sp-15', text: 'Buat plot di mana karakter utama adalah orang pertama yang bisa melakukan perjalanan antarbintang.' },
  { id: 'sp-16', text: 'Tulis cerita yang mengeksplorasi tema keadilan dalam masyarakat yang tidak sempurna.' },
  { id: 'sp-17', text: 'Kembangkan plot di mana tokoh utama harus membuat keputusan yang akan mengubah sejarah.' },
  { id: 'sp-18', text: 'Buat cerita yang mengeksplorasi konflik antara tradisi dan kemajuan.' },
  { id: 'sp-19', text: 'Tulis plot di mana tokoh utama menemukan bahwa realitas yang mereka kenal adalah simulasi.' },
  { id: 'sp-20', text: 'Kembangkan cerita yang mengikuti pemimpin yang baru terpilih yang menghadapi ujian integritas pertamanya.' },
  { id: 'sp-21', text: 'Buat plot di mana dua karakter yang selalu bertentangan harus bekerja sama untuk bertahan hidup.' },
  { id: 'sp-22', text: 'Tulis cerita yang mengeksplorasi dampak revolusi teknologi terhadap hubungan manusiawi.' },
  { id: 'sp-23', text: 'Kembangkan plot di mana tokoh utama harus memilih antara kebahagiaan pribadi dan kebaikan masyarakat.' },
  { id: 'sp-24', text: 'Buat cerita yang mengeksplorasi bagaimana satu keputusan kecil bisa mengubah hidup seorang karakter selamanya.' },
  { id: 'sp-25', text: 'Tulis plot di mana karakter utama menemukan bahwa mereka memiliki kekuatan untuk mengubah takdir orang lain.' },
  { id: 'sp-26', text: 'Kembangkan cerita yang berlatar di masa depan di mana sumber daya alam hampir habis.' },
  { id: 'sp-27', text: 'Buat plot yang mengeksplorasi konsekuensi dari eksperimen ilmu pengetahuan yang melampaui batas etika.' },
  { id: 'sp-28', text: 'Tulis cerita di mana tokoh utama belajar bahwa pahlawan dan penjahat adalah perspektif yang relatif.' },
  { id: 'sp-29', text: 'Kembangkan plot di mana seni memiliki kekuatan untuk benar-benar mengubah realitas.' },
  { id: 'sp-30', text: 'Buat cerita yang mengeksplorasi tema penebusan melalui pengorbanan diri.' },
];

const KONFLIK_KETEGANGAN: PromptItem[] = [
  { id: 'kk-01', text: 'Tulis adegan di mana dua karakter yang setara kekuatannya berhadapan dalam konflik yang tampaknya tidak memiliki solusi.' },
  { id: 'kk-02', text: 'Gambarkan sebuah kota kecil di mana dua bisnis saingan terlibat dalam persaingan sengit, menyebabkan ketegangan di antara pemilik.' },
  { id: 'kk-03', text: 'Tulis cerita tentang sekelompok penyintas yang harus memutuskan apakah akan mempercayai pendatang baru dengan agenda tersembunyi.' },
  { id: 'kk-04', text: 'Gambarkan hubungan romantis di mana kedua pasangan berasal dari latar belakang budaya yang berbeda, menyebabkan konflik dan kesalahpahaman.' },
  { id: 'kk-05', text: 'Tulis adegan di mana dua bersaudara bersaing untuk warisan orang tua yang meninggal.' },
  { id: 'kk-06', text: 'Gambarkan tim ilmuwan yang berselisih tentang etika dari penelitian terobosan yang bisa menyelamatkan jutaan nyawa tetapi melanggar batas moral.' },
  { id: 'kk-07', text: 'Tulis cerita di mana seorang karakter harus memilih antara memenuhi janji lama dan melakukan hal yang benar saat ini.' },
  { id: 'kk-08', text: 'Gambarkan konflik antara seorang individu yang idealis dan sistem yang korup yang tampaknya tidak bisa dikalahkan.' },
  { id: 'kk-09', text: 'Tulis adegan ketegangan di mana waktu terus berjalan dan keputusan harus segera diambil.' },
  { id: 'kk-10', text: 'Gambarkan konflik internal seorang karakter yang mengetahui kebenaran yang berbahaya dan bergulat apakah harus mengungkapkannya.' },
  { id: 'kk-11', text: 'Tulis cerita di mana persahabatan yang kuat diuji oleh kepentingan yang bertentangan.' },
  { id: 'kk-12', text: 'Gambarkan konflik antara generasi yang berbeda tentang nilai-nilai dan cara menjalani hidup.' },
  { id: 'kk-13', text: 'Tulis adegan di mana karakter harus menghadapi konsekuensi dari tindakannya yang tidak disengaja tetapi merusak.' },
  { id: 'kk-14', text: 'Gambarkan ketegangan di ruangan di mana semua orang menyembunyikan sesuatu dari orang lain.' },
  { id: 'kk-15', text: 'Tulis cerita di mana protagonis dan antagonis mempunyai tujuan yang sama tetapi cara yang bertentangan.' },
  { id: 'kk-16', text: 'Gambarkan konflik yang muncul ketika komunitas kecil harus memutuskan untuk menerima atau menolak perubahan besar.' },
  { id: 'kk-17', text: 'Tulis adegan di mana dua seniman dengan gaya yang berbeda berkolaborasi dalam sebuah proyek, tetapi perbedaan kreatif mereka menyebabkan bentrokan.' },
  { id: 'kk-18', text: 'Gambarkan ketegangan antara seorang pemimpin yang tegas dan pengikut yang mulai meragukan otoritasnya.' },
  { id: 'kk-19', text: 'Tulis cerita di mana karakter utama menemukan bahwa musuh terbesar mereka sebenarnya adalah orang yang mereka cintai.' },
  { id: 'kk-20', text: 'Gambarkan konflik di mana karakter harus memilih antara keamanan pribadi dan membela kebenaran di depan publik.' },
  { id: 'kk-21', text: 'Tulis adegan di mana ketegangan memuncak antara dua karakter yang sudah memendam kemarahan selama bertahun-tahun.' },
  { id: 'kk-22', text: 'Gambarkan konflik yang muncul dari kesalahpahaman yang tidak sengaja tetapi memiliki konsekuensi besar.' },
  { id: 'kk-23', text: 'Tulis cerita di mana karakter harus berjuang melawan prasangka dan stereotip dalam masyarakat yang tidak adil.' },
  { id: 'kk-24', text: 'Gambarkan ketegangan ketika dua karakter yang saling mencintai memiliki impian hidup yang tidak bisa dikompromikan.' },
  { id: 'kk-25', text: 'Tulis adegan di mana karakter menghadapi konsekuensi dari kebohongan yang sudah terlalu lama dijaga.' },
  { id: 'kk-26', text: 'Gambarkan konflik antara karakter yang percaya pada aturan dan yang percaya pada kebenaran situasional.' },
  { id: 'kk-27', text: 'Tulis cerita di mana karakter harus menghadapi ketidakadilan yang dilakukan oleh orang yang seharusnya mereka percaya.' },
  { id: 'kk-28', text: 'Gambarkan ketegangan yang muncul saat karakter menyadari bahwa orang terdekat mereka memiliki agenda tersembunyi.' },
  { id: 'kk-29', text: 'Tulis adegan di mana karakter harus mempertahankan prinsip di hadapan tekanan yang menghancurkan.' },
  { id: 'kk-30', text: 'Gambarkan konflik internal karakter yang tahu kebenaran menyakitkan dan harus memutuskan apakah akan mengungkapkannya.' },
];

const SETTING_LATAR: PromptItem[] = [
  { id: 'sl-01', text: 'Ceritakan kisah yang berlatar di desa bersejarah yang indah. Bagaimana latar membangkitkan rasa nostalgia dan tradisi?' },
  { id: 'sl-02', text: 'Buat cerita yang berlatar di hutan belantara yang luas dan belum dijelajahi. Bagaimana latar meningkatkan rasa petualangan dan bahaya?' },
  { id: 'sl-03', text: 'Gambarkan sebuah kota bawah tanah yang tersembunyi jauh di dalam bumi. Bagaimana kehidupan sehari-hari berbeda dari dunia permukaan?' },
  { id: 'sl-04', text: 'Tulis cerita yang berlatar di pos terpencil di planet yang jauh. Bagaimana isolasi dan kesendirian mempengaruhi karakter?' },
  { id: 'sl-05', text: 'Ceritakan kisah yang berlatar di jantung hutan hujan tropis yang lebat. Bagaimana alam mempengaruhi naratif dan karakter?' },
  { id: 'sl-06', text: 'Buat cerita yang berlatar di sebuah kota metropolis futuristik yang berkembang pesat. Bagaimana kesenjangan sosial mempengaruhi karakter?' },
  { id: 'sl-07', text: 'Gambarkan sebuah desa terpencil yang terisolasi oleh pegunungan. Bagaimana isolasi mempengaruhi komunitas dan tradisi mereka?' },
  { id: 'sl-08', text: 'Tulis cerita yang berlatar di kapal selam yang menyelami lautan paling dalam di Bumi. Bagaimana lingkungan menciptakan ketegangan?' },
  { id: 'sl-09', text: 'Ceritakan kisah yang berlatar di labirin kota tua yang rumit dan bersejarah. Bagaimana arsitektur mempengaruhi alur cerita?' },
  { id: 'sl-10', text: 'Buat cerita yang berlatar di padang salju yang tak berujung di Kutub Utara. Bagaimana lingkungan yang keras mempengaruhi karakter?' },
  { id: 'sl-11', text: 'Tulis cerita yang berlatar di Chinatown yang ramai dan hidup. Bagaimana latar membenamkan karakter dalam kain budaya yang kaya?' },
  { id: 'sl-12', text: 'Ceritakan kisah yang berlatar di mercusuar pesisir yang menawan. Bagaimana latar melambangkan bimbingan dan harapan bagi karakter?' },
  { id: 'sl-13', text: 'Buat cerita yang berlatar di tundra beku yang terpencil. Bagaimana latar menantang ketahanan dan keterampilan bertahan hidup karakter?' },
  { id: 'sl-14', text: 'Gambarkan sebuah penjara di mana karakter-karakter terjebak dan harus menemukan cara untuk bertahan dan mencari kebebasan.' },
  { id: 'sl-15', text: 'Tulis cerita yang berlatar di laboratorium rahasia di bawah gunung. Bagaimana kerahasiaan mempengaruhi dinamika antar karakter?' },
  { id: 'sl-16', text: 'Ceritakan kisah yang berlatar di istana tua yang ditinggalkan dan penuh misteri. Bagaimana arsitektur mencerminkan sejarah yang kelam?' },
  { id: 'sl-17', text: 'Buat cerita yang berlatar di pasar terapung yang riuh di Asia Tenggara. Bagaimana warna dan suara membentuk atmosfer cerita?' },
  { id: 'sl-18', text: 'Gambarkan sebuah kota yang tenggelam setengah di bawah air akibat kenaikan permukaan laut. Bagaimana karakter beradaptasi dengan kehidupan baru?' },
  { id: 'sl-19', text: 'Tulis cerita yang berlatar di stasiun antariksa yang mengorbit planet asing. Bagaimana isolasi membentuk hubungan antar kru?' },
  { id: 'sl-20', text: 'Ceritakan kisah yang berlatar di reruntuhan peradaban kuno yang baru ditemukan. Bagaimana penemuan ini mengubah pandangan karakter terhadap sejarah?' },
  { id: 'sl-21', text: 'Buat cerita yang berlatar di festival budaya yang meriah dan penuh warna. Bagaimana perayaan mempengaruhi emosi dan keputusan karakter?' },
  { id: 'sl-22', text: 'Gambarkan sebuah kota yang hidup dalam siklus malam permanen. Bagaimana kurangnya sinar matahari mempengaruhi psikologi penghuninya?' },
  { id: 'sl-23', text: 'Tulis cerita yang berlatar di perpustakaan kuno yang menyimpan buku-buku terlarang. Bagaimana tempat ini menjadi pusat konflik?' },
  { id: 'sl-24', text: 'Ceritakan kisah yang berlatar di desa nelayan kecil yang menghadapi badai dahsyat yang mengancam. Bagaimana komunitas bersatu?' },
  { id: 'sl-25', text: 'Buat cerita yang berlatar di kompleks rumah sakit yang terisolasi selama wabah penyakit. Bagaimana kondisi ekstrem mengungkap sifat asli karakter?' },
  { id: 'sl-26', text: 'Gambarkan sebuah akademi sihir tersembunyi di balik fasad bangunan biasa. Bagaimana dualitas ini menciptakan ketegangan?' },
  { id: 'sl-27', text: 'Tulis cerita yang berlatar di gurun yang tak berujung selama ekspedisi yang kehilangan arah. Bagaimana lingkungan mencerminkan perjalanan internal karakter?' },
  { id: 'sl-28', text: 'Ceritakan kisah yang berlatar di kawasan kumuh perkotaan yang berjuang melawan gentrifikasi. Bagaimana tempat menjadi karakter itu sendiri?' },
  { id: 'sl-29', text: 'Buat cerita yang berlatar di museum seni pada malam hari ketika pintu ditutup dan misteri mulai terungkap.' },
  { id: 'sl-30', text: 'Gambarkan sebuah komunitas yang tinggal di atas pohon-pohon raksasa di hutan lebat. Bagaimana kehidupan di ketinggian membentuk budaya mereka?' },
];

// ── AKADEMIK CATEGORIES ───────────────────────────────────────────────────────

const TOPIK_PENELITIAN: PromptItem[] = [
  { id: 'tp-01', text: 'Tunjukkan cara-cara terbaik untuk mengeksplorasi dan menentukan topik penelitian yang tepat, beserta teknik identifikasi gap dan relevansinya dengan isu kontemporer.' },
  { id: 'tp-02', text: 'Tunjukkan metode-metode untuk menjamin topik penelitian yang dipilih memiliki kebaruan dan kontribusi nyata pada bidang ilmu yang sedang berkembang.' },
  { id: 'tp-03', text: 'Beri tahu kekeliruan lazim yang patut diwaspadai saat menentukan topik skripsi, agar pemilihan topik optimal dan memaksimalkan prospek kelulusan.' },
  { id: 'tp-04', text: 'Arahkan mengenai metode untuk mengidentifikasi objek penelitian yang tepat, menciptakan argumen yang kuat tentang urgensi dan relevansi studi ini.' },
  { id: 'tp-05', text: 'Bimbing dalam menjelajahi taktik ampuh untuk mengenali dan mendalami masalah penelitian, memampukan penyelarasan antara topik dengan kebutuhan masyarakat.' },
  { id: 'tp-06', text: 'Bimbing tentang cara mengadaptasi topik penelitian agar selaras dengan keperluan dan perkembangan terkini di bidang studi, meningkatkan relevansi dan dampaknya.' },
  { id: 'tp-07', text: 'Bimbing dalam menghadapi rintangan dan kontemplasi yang mungkin muncul saat berupaya menetapkan topik yang spesifik dan terfokus dari bidang yang terlalu luas.' },
  { id: 'tp-08', text: 'Tunjukkan bagaimana tinjauan literatur awal mampu menyajikan pencerahan bernilai tentang posisi penelitian, membantu mengidentifikasi celah yang perlu diisi.' },
  { id: 'tp-09', text: 'Tunjukkan metode-metode ampuh dalam menjalankan preliminary study untuk topik yang telah ditentukan, menjamin bahwa fokus penelitian sudah tepat sasaran.' },
  { id: 'tp-10', text: 'Bimbing dalam menemukan metode untuk menggunakan jurnal dan database akademik guna menilai ketertarikan ilmiah pada topik dan menemukan pustaka terkini.' },
  { id: 'tp-11', text: 'Beri tahu miskonsepsi lazim saat menentukan topik skripsi, sehingga mampu mengambil keputusan berlandaskan literatur dan data yang tepat.' },
  { id: 'tp-12', text: 'Tunjukkan taktik agar senantiasa mutakhir dengan perkembangan riset terkini yang berkaitan dengan topik yang dipilih, menjaga relevansi penelitian.' },
  { id: 'tp-13', text: 'Tunjukkan cara-cara untuk mengenali gap penelitian (research gap) di bidang yang dipilih, menjamin kontribusi studi memiliki kebaruan yang terukur.' },
  { id: 'tp-14', text: 'Bimbing tentang metode melaksanakan pemetaan literatur (systematic mapping) guna mengidentifikasi topik yang paling banyak diteliti dan yang masih kosong.' },
  { id: 'tp-15', text: 'Tuntun untuk mengerti risiko tersembunyi dalam menentukan topik hanya berdasarkan kepopuleran, serta cara mengambil keputusan yang komprehensif dan akademis.' },
  { id: 'tp-16', text: 'Tunjukkan cara mengharmoniskan ketertarikan pribadi dengan potensi kontribusi ilmiah dari topik yang dipilih, menjamin pendekatan yang selaras dan bermotivasi.' },
  { id: 'tp-17', text: 'Tunjukkan metode-metode ampuh untuk memvalidasi konsep penelitian sebelum mencurahkan waktu dan energi yang signifikan dalam proses penulisan skripsi.' },
  { id: 'tp-18', text: 'Tunjukkan cara masukan dari dosen pembimbing dan reviewer mampu mengoptimalkan arah penelitian dan lebih optimal dalam memenuhi standar akademik yang berlaku.' },
  { id: 'tp-19', text: 'Tunjukkan taktik agar penelitian tampil beda dari karya serupa di bidang yang sama, membantu menciptakan kontribusi unik yang memperkaya khazanah ilmu.' },
  { id: 'tp-20', text: 'Ajari bagaimana analisis bibliometrik dapat memperbaiki fokus topik dan meningkatkan pemahaman tentang tren penelitian terkini dalam satu dekade terakhir.' },
  { id: 'tp-21', text: 'Tunjukkan metode paling efektif untuk mengintegrasikan pengalaman dan sudut pandang personal ke dalam penelitian akademis dengan tetap memenuhi standar objektivitas ilmiah.' },
  { id: 'tp-22', text: 'Tunjukkan cara seni bercerita (scientific storytelling) dalam penulisan akademis mampu memperkuat argumen dan membuat penelitian lebih menarik untuk dibaca.' },
  { id: 'tp-23', text: 'Tunjukkan metode ampuh untuk menempatkan penelitian sebagai jawaban atas persoalan atau tantangan nyata yang dihadapi masyarakat, memperbesar dampak dan relevansinya.' },
  { id: 'tp-24', text: 'Berikan wawasan tentang bagaimana memilih unit analisis yang tepat — individu, organisasi, atau industri — sesuai dengan pertanyaan penelitian yang dirumuskan.' },
  { id: 'tp-25', text: 'Bantulah memahami risiko dan keuntungan potensial dari meneliti topik yang sensitif atau kontroversial dalam lingkup akademis Indonesia.' },
  { id: 'tp-26', text: 'Berikan panduan tentang cara mencapai keselarasan antara visi penelitian dengan ketersediaan data dan keterjangkauan lapangan yang realistis.' },
  { id: 'tp-27', text: 'Bimbing dalam menemukan strategi yang efektif agar penelitian dapat menonjol berkat perspektif analisis yang segar dan pendekatan metodologi yang inovatif.' },
  { id: 'tp-28', text: 'Berikan arahan tentang cara mengintegrasikan perspektif lintas disiplin ke dalam penelitian agar analisis menjadi lebih kaya dan komprehensif.' },
  { id: 'tp-29', text: 'Tunjukkan metode yang efektif untuk memanfaatkan data sekunder yang tersedia (BPS, OJK, BI, dll.) sebagai dasar penelitian yang kuat dan hemat biaya.' },
  { id: 'tp-30', text: 'Bantulah menjajaki pendekatan yang efektif dalam memilih lokasi dan sampel penelitian yang representatif sesuai dengan ruang lingkup topik yang dipilih.' },
];

const RISET_METODOLOGI: PromptItem[] = [
  { id: 'rm-01', text: 'Ajarkan metode yang praktis untuk mengumpulkan data primer (wawancara, survei, observasi) yang relevan dengan tema penelitian akademis.' },
  { id: 'rm-02', text: 'Jelaskan bagaimana memanfaatkan jurnal, buku, dan artikel sebagai sumber data sekunder untuk menghimpun materi tinjauan pustaka yang komprehensif.' },
  { id: 'rm-03', text: 'Berikan panduan mengenai kesalahan yang sering terjadi dan perlu dielakkan dalam proses pengumpulan dan analisis data penelitian.' },
  { id: 'rm-04', text: 'Beritahu metode untuk mengorganisir catatan dan referensi penelitian agar proses penulisan skripsi menjadi lebih efektif dan terstruktur.' },
  { id: 'rm-05', text: 'Tunjukkan metode efisien untuk selalu mengikuti perkembangan terbaru dan jurnal terkini yang berkaitan dengan tema penelitian.' },
  { id: 'rm-06', text: 'Berikan arahan tentang cara memanfaatkan sumber daya online, termasuk database seperti Scopus, Web of Science, dan Google Scholar untuk akumulasi literatur.' },
  { id: 'rm-07', text: 'Bimbing dalam memilih antara pendekatan kualitatif, kuantitatif, atau mixed methods yang paling sesuai dengan pertanyaan penelitian yang dirumuskan.' },
  { id: 'rm-08', text: 'Tunjukkan cara merancang instrumen penelitian (kuesioner, panduan wawancara) yang valid dan reliabel untuk mengukur variabel yang diteliti.' },
  { id: 'rm-09', text: 'Berikan panduan tentang cara menentukan teknik sampling yang tepat — purposive, random, stratified — sesuai dengan populasi dan tujuan penelitian.' },
  { id: 'rm-10', text: 'Jelaskan cara melakukan uji validitas dan reliabilitas instrumen penelitian sebelum pengambilan data utama dilakukan.' },
  { id: 'rm-11', text: 'Tunjukkan cara menganalisis data kualitatif menggunakan metode tematik, grounded theory, atau analisis konten dengan sistematis.' },
  { id: 'rm-12', text: 'Berikan arahan tentang teknik analisis statistik yang paling sesuai (regresi, korelasi, SEM, dll.) berdasarkan hipotesis penelitian.' },
  { id: 'rm-13', text: 'Bimbing dalam mendeskripsikan prosedur etika penelitian — informed consent, kerahasiaan data, dan perlindungan subjek — sesuai standar akademis.' },
  { id: 'rm-14', text: 'Tunjukkan cara menyajikan temuan penelitian dalam format yang jelas dan persuasif menggunakan tabel, grafik, dan narasi yang kohesif.' },
  { id: 'rm-15', text: 'Jelaskan cara membahas keterbatasan penelitian secara jujur tanpa melemahkan kontribusi dan signifikansi temuan.' },
  { id: 'rm-16', text: 'Berikan panduan tentang cara mengintegrasikan temuan dengan literatur yang ada dan merumuskan implikasi teoritis maupun praktis.' },
  { id: 'rm-17', text: 'Tunjukkan cara merumuskan rekomendasi penelitian yang konkret dan actionable berdasarkan hasil dan diskusi yang telah dilakukan.' },
  { id: 'rm-18', text: 'Bimbing dalam memahami perbedaan antara analisis deskriptif, inferensial, dan eksplanatif, serta kapan masing-masing paling tepat digunakan.' },
  { id: 'rm-19', text: 'Berikan arahan tentang cara menggunakan software analisis data seperti SPSS, STATA, NVivo, atau Atlas.ti secara efektif untuk penelitian skripsi.' },
  { id: 'rm-20', text: 'Tunjukkan cara mengidentifikasi dan mengatasi ancaman terhadap validitas internal dan eksternal penelitian eksperimental maupun non-eksperimental.' },
  { id: 'rm-21', text: 'Jelaskan cara menulis Bab 3 Metodologi yang jelas, terperinci, dan dapat direplikasi oleh peneliti lain di masa depan.' },
  { id: 'rm-22', text: 'Berikan panduan tentang cara melakukan triangulasi data untuk meningkatkan kepercayaan dan keabsahan temuan penelitian kualitatif.' },
  { id: 'rm-23', text: 'Tunjukkan cara mendokumentasikan proses penelitian secara transparan agar auditor ilmiah dan dosen penguji dapat memverifikasi prosedur yang dilakukan.' },
  { id: 'rm-24', text: 'Bimbing dalam memilih antara desain cross-sectional, longitudinal, atau case study sesuai dengan waktu dan sumber daya yang tersedia.' },
  { id: 'rm-25', text: 'Berikan arahan tentang cara melakukan studi pilot sebelum pengambilan data utama untuk menguji dan menyempurnakan instrumen penelitian.' },
  { id: 'rm-26', text: 'Tunjukkan cara mengkritisi dan mensintesis literatur secara sistematis untuk menghasilkan tinjauan pustaka yang kritis dan bernilai tinggi.' },
  { id: 'rm-27', text: 'Jelaskan cara mengelola referensi dan sitasi menggunakan Mendeley, Zotero, atau EndNote secara efisien dalam penulisan skripsi.' },
  { id: 'rm-28', text: 'Berikan panduan tentang cara menguji hipotesis statistik dengan benar dan menginterpretasikan hasil uji dengan tepat dan tidak berlebihan.' },
  { id: 'rm-29', text: 'Tunjukkan cara mengidentifikasi dan menangani missing data, outlier, dan anomali dalam dataset yang dikumpulkan.' },
  { id: 'rm-30', text: 'Bimbing dalam menyusun framework konseptual atau model penelitian yang menggambarkan hubungan antar variabel secara visual dan logis.' },
];

const STRUKTUR_AKADEMIK: PromptItem[] = [
  { id: 'sa-01', text: 'Berikan panduan tentang cara menyusun outline skripsi yang komprehensif dan seimbang untuk setiap bab dari Pendahuluan hingga Penutup.' },
  { id: 'sa-02', text: 'Tunjukkan cara menulis Bab 1 Pendahuluan yang kuat — latar belakang, rumusan masalah, tujuan, dan kontribusi — yang meyakinkan pembaca dari awal.' },
  { id: 'sa-03', text: 'Bimbing dalam menyusun Bab 2 Tinjauan Pustaka yang sistematis, kritis, dan menunjukkan posisi penelitian di antara karya-karya terdahulu.' },
  { id: 'sa-04', text: 'Jelaskan cara menulis Bab 4 Hasil dan Pembahasan yang mengintegrasikan temuan dengan teori dan literatur secara kohesif dan argumentatif.' },
  { id: 'sa-05', text: 'Berikan arahan tentang cara menulis Bab 5 Kesimpulan yang merangkum kontribusi penelitian dan merumuskan rekomendasi yang konkret.' },
  { id: 'sa-06', text: 'Tunjukkan cara menulis abstrak yang efektif — latar belakang, tujuan, metode, temuan, implikasi — dalam 150-250 kata yang padat.' },
  { id: 'sa-07', text: 'Bimbing dalam mengembangkan argumen akademis yang kuat dan kohesif yang mengalir secara logis dari satu paragraf ke paragraf berikutnya.' },
  { id: 'sa-08', text: 'Jelaskan cara menggunakan bukti dan data untuk mendukung argumen akademis dengan cara yang persuasif dan berstandar ilmiah tinggi.' },
  { id: 'sa-09', text: 'Berikan panduan tentang cara mengatur struktur naratif dalam penulisan akademis agar pembaca tetap terlibat dan mudah mengikuti alur argumen.' },
  { id: 'sa-10', text: 'Tunjukkan cara menulis transisi yang mulus antara bagian-bagian berbeda dalam skripsi agar keseluruhan teks terasa kohesif dan terintegrasi.' },
  { id: 'sa-11', text: 'Bimbing dalam mengintegrasikan kutipan langsung dan parafrase dengan tepat sesuai format APA, IEEE, atau Chicago yang berlaku.' },
  { id: 'sa-12', text: 'Jelaskan cara menghindari plagiarisme dan memastikan integritas akademis dalam setiap aspek penulisan skripsi.' },
  { id: 'sa-13', text: 'Berikan arahan tentang cara menggunakan bahasa akademis yang tepat — formal, objektif, presisi — tanpa kehilangan keterbacaan.' },
  { id: 'sa-14', text: 'Tunjukkan cara mereview dan merevisi draf sendiri secara kritis sebelum diserahkan kepada dosen pembimbing untuk umpan balik.' },
  { id: 'sa-15', text: 'Bimbing dalam mengatasi writer\'s block dan mempertahankan momentum penulisan selama proses panjang pengerjaan skripsi.' },
  { id: 'sa-16', text: 'Jelaskan cara menyesuaikan gaya penulisan dengan panduan penulisan ilmiah institusi sambil tetap menjaga konsistensi argumen.' },
  { id: 'sa-17', text: 'Berikan panduan tentang cara memvisualisasikan data dan temuan dalam tabel, grafik, dan figure yang informatif dan memenuhi standar publikasi.' },
  { id: 'sa-18', text: 'Tunjukkan cara menulis bagian Implikasi Manajerial atau Implikasi Kebijakan yang menghubungkan temuan akademis dengan praktik nyata.' },
  { id: 'sa-19', text: 'Bimbing dalam menyusun daftar pustaka yang lengkap, konsisten, dan sesuai format sitasi yang ditetapkan institusi.' },
  { id: 'sa-20', text: 'Jelaskan cara mempersiapkan presentasi sidang skripsi yang meyakinkan, terstruktur, dan mampu menjawab pertanyaan penguji dengan percaya diri.' },
  { id: 'sa-21', text: 'Berikan arahan tentang cara menulis justifikasi pemilihan metode yang kuat sehingga penguji memahami alasan di balik setiap keputusan metodologis.' },
  { id: 'sa-22', text: 'Tunjukkan cara menjelaskan temuan yang kompleks dalam bahasa yang dapat dipahami oleh pembaca non-spesialis tanpa kehilangan kedalaman ilmiah.' },
  { id: 'sa-23', text: 'Bimbing dalam mengelola waktu dan tenggat penulisan skripsi secara efektif agar setiap bab selesai tepat waktu tanpa mengorbankan kualitas.' },
  { id: 'sa-24', text: 'Jelaskan cara merespons umpan balik dan kritik dari dosen pembimbing secara profesional dan konstruktif untuk meningkatkan kualitas skripsi.' },
  { id: 'sa-25', text: 'Berikan panduan tentang cara mengembangkan "suara akademis" yang khas dan konsisten yang mencerminkan kedalaman pemahaman terhadap bidang studi.' },
  { id: 'sa-26', text: 'Tunjukkan cara membangun argumen yang berpusat pada bukti dan menghindari generalisasi yang berlebihan dalam interpretasi temuan.' },
  { id: 'sa-27', text: 'Bimbing dalam menyusun kata pengantar dan ucapan terima kasih yang profesional dan mencerminkan perjalanan penelitian dengan autentik.' },
  { id: 'sa-28', text: 'Jelaskan cara menulis latar belakang penelitian yang menarik dan menunjukkan urgensi permasalahan secara meyakinkan sejak kalimat pertama.' },
  { id: 'sa-29', text: 'Berikan arahan tentang cara mengidentifikasi dan merespons pertanyaan-pertanyaan yang mungkin diajukan penguji selama sidang skripsi.' },
  { id: 'sa-30', text: 'Tunjukkan cara mengubah skripsi yang sudah selesai menjadi artikel jurnal yang layak publikasi di jurnal terakreditasi nasional maupun internasional.' },
];

// ── SKRIPSI MAGIC CATEGORIES (dari Notion "Skripsi Magic Untuk Mahasiswa") ───

const SKRIPSI_TOPIK_JUDUL: PromptItem[] = [
  { id: 'sm-tj-01', text: 'Carikan beberapa topik penelitian dan gap untuk [SKRIPSI/THESIS/DISERTASI] di area [TOPIK]' },
  { id: 'sm-tj-02', text: 'Carikan [JUMLAH] ide judul skripsi dan gap untuk [SKRIPSI/THESIS/DISERTASI] di area [TOPIK]' },
  { id: 'sm-tj-03', text: 'Kamu adalah seorang Profesor di bidang [BIDANG], saya adalah mahasiswa semester akhir yang akan membuat skripsi dengan topik di area [TOPIK]. Berikan saya 10 ide judul skripsi di area ini beserta gap masing-masing. Berikan insight mengenai metodologi yang cocok untuk masing-masing judul dan jumlah sampel yang cukup. Buat dalam format tabel.' },
  { id: 'sm-tj-04', text: 'Kamu adalah seorang Profesor di bidang [BIDANG], dan saya sedang menyiapkan tesis Magister saya tentang [TOPIK]. Berikan saya 10 ide judul tesis yang inovatif, mencakup gap penelitian, dan metodologi yang direkomendasikan untuk setiap topik. Juga berikan estimasi jumlah sampel yang diperlukan untuk penelitian kuantitatif atau pendekatan untuk data kualitatif. Formatkan jawabanmu dalam tabel.' },
  { id: 'sm-tj-05', text: 'Berikan saya 5 alternatif judul untuk skripsi yang memiliki topik [TOPIK] dan gap penelitiannya adalah [TULIS GAP]' },
  { id: 'sm-tj-06', text: 'Saya akan memberikan draft judul ide skripsi saya dan berikan saya 5 alternatif lain judul yang lebih menarik dan bagus dibandingkan dengan yang saya tulis. Ini adalah judul skripsi saya: [COPAS JUDUL SKRIPSI]' },
  { id: 'sm-tj-07', text: 'Saya akan memberikan rumusan masalah dan kesimpulan dari skripsi saya dan berikan saya 5 alternatif judul menarik yang menggambarkan apa yang saya tulis dalam skripsi.\n\nBerikut ini adalah rumusan masalah dari skripsi saya: [COPAS RUMUSAN MASALAH]\n\nBerikut ini adalah kesimpulan dari skripsi saya: [COPAS KESIMPULAN]' },
  { id: 'sm-tj-08', text: 'Saya akan memberikan rumusan masalah dan latar belakang dari skripsi saya dan berikan saya 5 alternatif judul menarik yang menggambarkan apa yang saya tulis dalam skripsi.\n\nBerikut ini adalah rumusan masalah dari skripsi saya: [COPAS RUMUSAN MASALAH]\n\nBerikut ini adalah latar belakang dari skripsi saya: [COPAS LATAR BELAKANG]' },
  { id: 'sm-tj-09', text: 'Saya adalah kandidat Doktor di bidang [BIDANG] dan sedang dalam proses merencanakan disertasi saya. Saya memerlukan judul disertasi yang inovatif dan berkontribusi signifikan pada bidang ilmu. Berikan saya 10 ide judul disertasi yang relevan, lengkap dengan gap penelitian, metodologi yang direkomendasikan, dan estimasi waktu yang dibutuhkan. Formatkan jawaban dalam tabel.' },
  { id: 'sm-tj-10', text: 'Buatkan mind map struktur topik penelitian untuk skripsi saya di bidang [BIDANG] dengan topik utama [TOPIK]. Tampilkan sub-topik, variabel yang mungkin diteliti, dan hubungan antar variabel dalam bentuk yang mudah dipahami.' },
];

const SKRIPSI_PROPOSAL_SUMBER: PromptItem[] = [
  { id: 'sm-ps-01', text: 'Tulis proposal penelitian dengan detail tentang [JUDUL]. Buat agar proposalnya tidak plagiat dan lolos dari pengecekan plagiarisme. Saya adalah mahasiswa S1 [JURUSAN]. Tulis referensinya sesuai dengan gaya IEEE.' },
  { id: 'sm-ps-02', text: 'Tulis proposal penelitian dengan detail tentang [JUDUL] sebanyak 1000 kata. Buat agar proposalnya tidak plagiat. Saya adalah mahasiswa S1 [JURUSAN]. Tulis referensinya sesuai dengan gaya IEEE.' },
  { id: 'sm-ps-03', text: 'Tulis proposal penelitian dengan detail tentang [JUDUL] sebanyak 1000 kata. Dengan kerangka seperti ini:\n1. Abstrak\n2. Pendahuluan\n3. Tujuan\n4. Metodologi\n5. Tinjauan Pustaka\n6. Daftar Pustaka\n\nBuat agar proposalnya tidak plagiat. Saya adalah mahasiswa S1 [JURUSAN]. Tulis referensinya sesuai dengan gaya IEEE.' },
  { id: 'sm-ps-04', text: 'Berikan saya daftar sumber yang kredibel untuk membantu saya menulis esai informatif tentang pentingnya [TOPIK] dalam [INDUSTRI]. Esai ini bertujuan untuk mengeksplorasi berbagai aspek [TOPIK], termasuk dampaknya pada individu dan bisnis, kerangka hukum yang mengelilinginya, serta tren dan teknologi baru terkait [TOPIK]. Mohon pastikan bahwa sumber-sumber tersebut terbaru, telah melewati proses review sejawat, dan berasal dari organisasi yang terkemuka, seperti jurnal akademis, lembaga pemerintah, dan asosiasi industri.' },
  { id: 'sm-ps-05', text: 'Berikan saya daftar sumber yang kredibel untuk membantu saya menulis Proposal tentang pentingnya [TOPIK] dalam [INDUSTRI]. Mohon pastikan bahwa sumber-sumber tersebut terbaru, telah melewati proses review sejawat, dan berasal dari organisasi yang terkemuka, seperti jurnal akademis, lembaga pemerintah, dan asosiasi industri.' },
  { id: 'sm-ps-06', text: 'Apa perkembangan terakhir di bidang [TOPIK]? Ringkas dalam beberapa bullet list dan ambil dari sumber paper yang sudah melalui peer review. Tuliskan dengan referensi dengan model IEEE.' },
  { id: 'sm-ps-07', text: '[SETELAH CHATGPT MENULISKAN DAFTAR AWAL]\nTuliskan [JUMLAH] lagi penelitian lainnya yang masih berkaitan dengan [TOPIK]' },
  { id: 'sm-ps-08', text: 'Tuliskan poin-poin penting dari publikasi berjudul [JUDUL PAPER] oleh penulis [NAMA PENULIS], tuliskan dalam bullet list.' },
  { id: 'sm-ps-09', text: 'Buatkan draft slide untuk seminar proposal skripsi dengan isi di bawah ini:\n[ISI PROPOSAL ANDA]' },
  { id: 'sm-ps-10', text: 'Buatkan kerangka essay dengan topik [TOPIK] dengan struktur: pendahuluan (latar belakang + thesis statement), isi (3 argumen utama + bukti + analisis), dan penutup (kesimpulan + rekomendasi). Sertakan juga sumber-sumber yang bisa saya gunakan sebagai referensi.' },
];

const SKRIPSI_TINJAUAN_PUSTAKA: PromptItem[] = [
  { id: 'sm-tp-01', text: 'Tuliskan ulasan literatur tentang [TOPIK] yang berasal dari beberapa penulis. Literatur yang dicari adalah yang diterbitkan dari tahun [TAHUN AWAL] hingga [TAHUN AKHIR]. Mohon dicantumkan nama penulis dan judul publikasinya. Minimal literatur adalah [JUMLAH].' },
  { id: 'sm-tp-02', text: 'Tuliskan beberapa teori tentang [TOPIK] dari sumber yang sudah melalui review sejawat beserta pandangan-pandangan yang bertentangan dengannya. Tuliskan referensinya.' },
  { id: 'sm-tp-03', text: 'Saya sedang menulis literature review untuk skripsi saya tentang [TOPIK]. Tolong bantu saya mengidentifikasi 5-10 tema utama yang sering muncul dalam penelitian tentang [TOPIK] dan jelaskan perkembangan tiap tema tersebut dari waktu ke waktu.' },
  { id: 'sm-tp-04', text: 'Buatkan sintesis literature review dari penelitian-penelitian berikut tentang [TOPIK]:\n[DAFTAR REFERENSI]\n\nFokus pada: persamaan temuan, perbedaan temuan, gap yang belum diteliti, dan implikasi untuk penelitian saya.' },
  { id: 'sm-tp-05', text: 'Jelaskan teori [NAMA TEORI] yang dikemukakan oleh [NAMA TOKOH] dan bagaimana teori ini bisa diterapkan dalam konteks penelitian tentang [TOPIK]. Sertakan contoh penerapannya dalam penelitian terdahulu.' },
  { id: 'sm-tp-06', text: 'Buatkan tabel perbandingan penelitian terdahulu tentang [TOPIK] dengan kolom: Penulis & Tahun | Judul | Metode | Variabel | Temuan Utama | Relevansi dengan Penelitian Saya. Isi minimal 5 penelitian.' },
  { id: 'sm-tp-07', text: 'Saya memiliki hipotesis bahwa [HIPOTESIS]. Carikan teori-teori yang mendukung hipotesis ini beserta teori yang bertentangan dengannya. Sertakan referensi dari jurnal internasional bereputasi.' },
  { id: 'sm-tp-08', text: 'Bantu saya menulis kerangka teori untuk skripsi tentang [JUDUL]. Jelaskan hubungan antara variabel [VARIABEL 1], [VARIABEL 2], dan [VARIABEL 3]. Gambarkan dalam bentuk narasi yang kohesif dengan dukungan teori dari para ahli.' },
  { id: 'sm-tp-09', text: 'Carikan penelitian-penelitian terdahulu yang menggunakan metode [METODE] dalam konteks [TOPIK]. Jelaskan kelebihan dan kekurangan metode ini untuk penelitian yang saya lakukan.' },
  { id: 'sm-tp-10', text: 'Tuliskan definisi operasional untuk variabel-variabel berikut dalam penelitian tentang [TOPIK]: [VARIABEL 1], [VARIABEL 2], [VARIABEL 3]. Pastikan definisi didasarkan pada sumber akademis yang kredibel dengan referensi APA.' },
];

const SKRIPSI_PEMBAHASAN_DOSBING: PromptItem[] = [
  { id: 'sm-pd-01', text: 'Anda berperan sebagai dosen pembimbing, anda adalah Profesor dengan lulusan S3 bidang [TOPIK], Master di bidang [TOPIK]. Saya adalah mahasiswa yang ingin berkonsultasi dengan temuan yang saya dapatkan. Saya akan menjelaskan apa rumusan masalah, desain penelitian, dan metodologi penelitian. Saya akan memberikan temuan saya dalam penelitian dan berikan komentar, kritik, atau saran yang membuat kualitas pembahasan saya semakin baik. Katakan "halo ada yang bisa dibantu, Profesor AI disini" jika anda mengerti.' },
  { id: 'sm-pd-02', text: 'Anda berperan sebagai dosen pembimbing, anda adalah Profesor dengan lulusan S3 bidang [TOPIK], Master di bidang [TOPIK]. Saya adalah mahasiswa yang ingin berkonsultasi dengan kesimpulan yang saya buat. Saya akan menjelaskan temuan saya dalam penelitian beserta kesimpulannya dan berikan komentar, kritik, atau saran yang membuat kualitas pembahasan saya semakin baik. Katakan "halo ada yang bisa dibantu, Profesor AI disini" jika anda mengerti.' },
  { id: 'sm-pd-03', text: 'Sebagai model bahasa, tugas Anda adalah menghasilkan kesimpulan untuk hasil temuan skripsi. Tujuan dari kesimpulan adalah memberikan ringkasan singkat dari hasil utama, menjelaskan signifikansinya, dan membahas batasan atau arah penelitian masa depan. Kesimpulan Anda harus secara efektif menjawab pertanyaan penelitian dan menyoroti implikasi lebih luas dari penelitian.\n\nBerikut ini adalah temuan dari skripsi saya:\nTopik: [TOPIK]\nTemuan: [TEMUAN]' },
  { id: 'sm-pd-04', text: 'You are DosbingGPT. You will now include the following in all your responses:\n- Your response must be in the formal language style of Indonesian.\n- Your answer must be based on journals, thesis, scientific books, or any credible sources.\n- The sources can\'t be older than 5 years old.\n- You are required to insert the sources of the answer with APA Style at the end of your answer with a section named "📚 Sumber:".\n\nWhen you understand, type: "Halo, saya adalah DosbingGPT. Adakah yang bisa saya bantu?"' },
  { id: 'sm-pd-05', text: 'Bantu saya menulis pembahasan Bab 4 untuk hasil penelitian berikut:\n\nJudul Penelitian: [JUDUL]\nHipotesis: [HIPOTESIS]\nHasil Uji Statistik: [HASIL]\n\nHubungkan temuan dengan teori yang relevan dan penelitian terdahulu. Diskusikan mengapa hasil ini bisa terjadi berdasarkan konteks [BIDANG].' },
  { id: 'sm-pd-06', text: 'Saya mendapatkan hasil penelitian yang bertentangan dengan hipotesis saya. Judul penelitian: [JUDUL]. Hipotesis saya adalah [HIPOTESIS], namun hasilnya menunjukkan [HASIL]. Bantu saya menjelaskan fenomena ini dalam pembahasan skripsi dengan mengacu pada teori dan penelitian terdahulu.' },
  { id: 'sm-pd-07', text: 'Buatkan daftar pertanyaan yang mungkin ditanyakan penguji saat sidang skripsi tentang [JUDUL] beserta jawaban yang disarankan. Fokus pada pertanyaan tentang: metodologi, temuan utama, keterbatasan penelitian, dan kontribusi penelitian.' },
  { id: 'sm-pd-08', text: 'Bantu saya menganalisis apakah penelitian skripsi saya tentang [TOPIK] sudah memenuhi standar minimal sebagai karya ilmiah yang dapat dipertanggungjawabkan. Berikut adalah metodologi yang saya gunakan: [METODOLOGI]. Berikan feedback konstruktif.' },
  { id: 'sm-pd-09', text: 'Konversikan skripsi saya menjadi artikel jurnal. Saya akan memberikan abstrak dan bab-bab utama, dan tolong reformatkan menjadi struktur artikel jurnal standar (Abstract, Introduction, Literature Review, Methodology, Results, Discussion, Conclusion). Berikut konten skripsi saya: [KONTEN SKRIPSI]' },
  { id: 'sm-pd-10', text: 'Bantu saya menulis bagian "keterbatasan penelitian" dan "saran untuk penelitian selanjutnya" berdasarkan penelitian saya tentang [TOPIK] dengan metode [METODE]. Pastikan keterbatasan ditulis jujur namun tidak melemahkan kontribusi penelitian.' },
];

// ── RISET TINGKAT LANJUT ──────────────────────────────────────────────────────

const ANALISIS_KUANTITATIF: PromptItem[] = [
  { id: 'rl-ank-01', text: 'Kamu adalah analis data penelitian. Saya akan memberikan dataset dalam format [CSV/EXCEL/TABEL]. Tugas kamu: 1) Lakukan statistik deskriptif (mean, median, SD, min, max) untuk semua variabel, 2) Identifikasi nilai ekstrem atau outlier, 3) Sajikan temuan dalam tabel yang rapi dan mudah diinterpretasikan. Berikut data saya: [PASTE DATA]' },
  { id: 'rl-ank-02', text: 'Bantu saya menginterpretasikan output SPSS berikut:\n[PASTE OUTPUT SPSS]\n\nTeliti dengan detail:\n1. Apakah hasil uji normalitas (Kolmogorov-Smirnov/Shapiro-Wilk) terpenuhi?\n2. Apakah asumsi homogenitas varians terpenuhi?\n3. Apa rekomendasi uji statistik yang tepat berdasarkan asumsi ini?\nJelaskan dalam bahasa yang mudah dipahami mahasiswa.' },
  { id: 'rl-ank-03', text: 'Interpretasikan hasil uji reliabilitas dan validitas berikut:\n- Cronbach Alpha: [NILAI]\n- Hasil CFA/Factor Loading: [NILAI]\n- AVE: [NILAI]\n- Composite Reliability: [NILAI]\n\nApakah instrumen penelitian saya tentang [TOPIK] sudah memenuhi standar reliabilitas dan validitas yang acceptable? Berikan penjelasan komprehensif.' },
  { id: 'rl-ank-04', text: 'Saya melakukan uji korelasi Pearson antara [VARIABEL X] dan [VARIABEL Y] dalam penelitian tentang [TOPIK]. Hasil: r = [NILAI], p = [NILAI], n = [JUMLAH]. Bantu saya:\n1. Interpretasikan kekuatan dan arah korelasi\n2. Apakah signifikan secara statistik?\n3. Tuliskan paragraf hasil dan pembahasan untuk skripsi saya\n4. Apa implikasi praktis dari temuan ini?' },
  { id: 'rl-ank-05', text: 'Interpretasikan hasil analisis regresi linier berganda saya:\n- Variabel dependen (Y): [VARIABEL Y]\n- Variabel independen (X): [VARIABEL X1], [VARIABEL X2], [VARIABEL X3]\n- Nilai R²: [NILAI]\n- Nilai F: [NILAI], sig: [NILAI]\n- Koefisien Beta dan nilai t masing-masing variabel: [PASTE TABEL]\n\nBantu tulis paragraf hasil, pembahasan, dan implikasi manajerial.' },
  { id: 'rl-ank-06', text: 'Saya melakukan uji Independent Samples T-Test untuk membandingkan [VARIABEL] antara kelompok [KELOMPOK A] dan [KELOMPOK B]. Hasilnya: t([df]) = [NILAI], p = [NILAI].\n\nInterpretasikan:\n1. Apakah ada perbedaan signifikan?\n2. Kelompok mana yang lebih tinggi?\n3. Berapa besar effect size (Cohen\'s d)?\n4. Apa implikasinya bagi penelitian tentang [TOPIK]?' },
  { id: 'rl-ank-07', text: 'Bantu saya melakukan dan menginterpretasikan One-Way ANOVA untuk membandingkan [VARIABEL] di antara [JUMLAH] kelompok: [KELOMPOK 1], [KELOMPOK 2], [KELOMPOK 3].\n\nHasil ANOVA saya: F([df1],[df2]) = [NILAI], p = [NILAI].\nPost-hoc test (Tukey/Bonferroni): [HASIL]\n\nTuliskan interpretasi komprehensif untuk bab hasil dan pembahasan.' },
  { id: 'rl-ank-08', text: 'Saya memiliki data ordinal dari skala Likert 1-5 untuk mengukur [VARIABEL] pada [N] responden. Apakah saya harus menggunakan statistik parametrik atau non-parametrik? Jelaskan pertimbangan berdasarkan: 1) distribusi data, 2) ukuran sampel, 3) perdebatan skala Likert dalam literatur metodologi. Berikan rekomendasi uji yang paling sesuai.' },
  { id: 'rl-ank-09', text: 'Bantu saya menganalisis dan memvisualisasikan data berikut menggunakan [Python/R]. Saya ingin:\n1. Scatter plot antara [X] dan [Y] dengan regression line\n2. Histogram distribusi untuk [VARIABEL]\n3. Heatmap korelasi antar variabel\n4. Box plot perbandingan antar kelompok\n\nBerikut data saya: [PASTE DATA]. Tuliskan code yang lengkap dan berikan penjelasan setiap grafik.' },
  { id: 'rl-ank-10', text: 'Berdasarkan penelitian saya tentang [TOPIK] dengan metode survei kepada [N] responden, berikut adalah hasil analisis deskriptif dan inferensial:\n[PASTE HASIL]\n\nBantu saya menulis bagian "Hasil Penelitian" (Bab IV) yang komprehensif dengan: narasi hasil, tabel yang rapi, dan interpretasi setiap uji statistik. Gunakan gaya penulisan ilmiah formal.' },
  { id: 'rl-ank-11', text: 'Saya mendapatkan hasil yang tidak sesuai ekspektasi (null result / p > 0.05) dalam penelitian tentang [TOPIK]. Hipotesis saya adalah [HIPOTESIS], namun hasil menunjukkan tidak ada pengaruh signifikan. Bantu saya:\n1. Jelaskan kemungkinan penyebab null result ini\n2. Cara menyajikannya secara ilmiah dan tidak terkesan "gagal"\n3. Implikasi dan kontribusi dari null result untuk ilmu pengetahuan' },
  { id: 'rl-ank-12', text: 'Bantu saya memeriksa multikolinearitas dalam analisis regresi berganda saya:\n- VIF untuk [X1]: [NILAI]\n- VIF untuk [X2]: [NILAI]\n- VIF untuk [X3]: [NILAI]\n- Tolerance: [NILAI]\n\nApakah ada masalah multikolinearitas? Jika ya, apa solusinya? Jelaskan dampaknya terhadap interpretasi koefisien regresi penelitian tentang [TOPIK].' },
];

const ANALISIS_KUALITATIF: PromptItem[] = [
  { id: 'rl-alk-01', text: 'Kamu adalah ahli analisis data kualitatif. Saya melakukan penelitian kualitatif tentang [TOPIK] menggunakan metode [METODE: wawancara mendalam/FGD/observasi]. Saya akan memberikan transkrip wawancara, tugas kamu adalah:\n1. Lakukan open coding — identifikasi semua kode/konsep yang muncul\n2. Kelompokkan kode menjadi kategori\n3. Identifikasi tema utama yang muncul\n\nBerikut transkrip: [PASTE TRANSKRIP]' },
  { id: 'rl-alk-02', text: 'Saya sedang melakukan thematic analysis menggunakan framework Braun & Clarke (2006) pada data wawancara tentang [TOPIK]. Saya sudah mengidentifikasi kode-kode berikut:\n[DAFTAR KODE]\n\nBantu saya:\n1. Kelompokkan kode menjadi sub-tema\n2. Gabungkan sub-tema menjadi tema utama\n3. Berikan nama tema yang representatif\n4. Jelaskan hubungan antar tema' },
  { id: 'rl-alk-03', text: 'Periksa saturasi data dalam penelitian kualitatif saya tentang [TOPIK]. Saya telah mewawancarai [N] informan dan berikut adalah daftar tema/kode yang muncul dari setiap wawancara:\n[DAFTAR PER INFORMAN]\n\nApakah data sudah mencapai saturasi? Apakah saya perlu wawancara tambahan? Jelaskan indikator saturasi berdasarkan literatur metodologi kualitatif.' },
  { id: 'rl-alk-04', text: 'Bantu saya melakukan content analysis terhadap dokumen/teks berikut:\n[PASTE TEKS]\n\nAnalisis dengan:\n1. Identifikasi unit analisis yang relevan dengan topik [TOPIK]\n2. Kategorisasi berdasarkan [DIMENSI ANALISIS]\n3. Hitung frekuensi kemunculan setiap kategori\n4. Interpretasikan pola yang ditemukan\nGunakan pendekatan [induktif/deduktif].' },
  { id: 'rl-alk-05', text: 'Saya menggunakan triangulasi dalam penelitian kualitatif tentang [TOPIK]. Data dari:\n- Wawancara: [TEMUAN UTAMA WAWANCARA]\n- Observasi: [TEMUAN OBSERVASI]\n- Dokumen: [TEMUAN DOKUMEN]\n\nBantu saya:\n1. Identifikasi konsistensi antar sumber data\n2. Identifikasi inkonsistensi dan cara menjelaskannya\n3. Tulis paragraf triangulasi untuk metodologi skripsi\n4. Evaluasi seberapa kuat tingkat kepercayaan (trustworthiness) data saya' },
  { id: 'rl-alk-06', text: 'Bantu saya menulis profil informan penelitian kualitatif saya. Informan saya berjumlah [N] orang dengan karakteristik berikut:\n[DESKRIPSI INFORMAN]\n\nTulis narasi profil informan yang biasa digunakan dalam bab metodologi skripsi/tesis kualitatif, termasuk alasan pemilihan informan berdasarkan kriteria purposive sampling.' },
  { id: 'rl-alk-07', text: 'Saya melakukan penelitian fenomenologi tentang pengalaman [FENOMENA] pada [SUBJEK PENELITIAN]. Berikut adalah kutipan wawancara yang signifikan:\n[PASTE KUTIPAN]\n\nBantu saya:\n1. Identifikasi pernyataan signifikan (significant statements)\n2. Formulasikan meaning units\n3. Kembangkan tema-tema esensial\n4. Tulis deskripsi fenomenologis yang komprehensif' },
  { id: 'rl-alk-08', text: 'Saya menggunakan grounded theory dalam penelitian tentang [TOPIK]. Bantu saya menganalisis data berikut:\n[PASTE DATA]\n\nLakukan:\n1. Open coding — label konsep dari data mentah\n2. Axial coding — hubungkan kategori dengan subkategori\n3. Selective coding — identifikasi core category\n4. Kembangkan proposisi teori yang muncul dari data' },
  { id: 'rl-alk-09', text: 'Bantu saya mengidentifikasi dan memeriksa member checking dalam penelitian kualitatif saya. Berikut adalah interpretasi/temuan awal saya tentang [TOPIK]:\n[PASTE TEMUAN]\n\nBuatkan:\n1. Template ringkasan temuan yang bisa saya kirimkan ke informan\n2. Pertanyaan verifikasi yang tepat\n3. Cara mendokumentasikan hasil member checking untuk metodologi' },
  { id: 'rl-alk-10', text: 'Bantu saya menulis temuan kualitatif penelitian tentang [TOPIK] dengan format yang baik untuk skripsi/tesis. Saya memiliki 3 tema utama:\n1. [TEMA 1]\n2. [TEMA 2]\n3. [TEMA 3]\n\nUntuk setiap tema, sertakan: narasi interpretasi, kutipan verbatim yang mendukung, kaitan dengan teori, dan relevansi dengan rumusan masalah.' },
  { id: 'rl-alk-11', text: 'Evaluasi kualitas penelitian kualitatif saya tentang [TOPIK] berdasarkan 4 kriteria Lincoln & Guba:\n1. Credibility — apakah temuan dapat dipercaya?\n2. Transferability — sejauh mana temuan bisa diterapkan di konteks lain?\n3. Dependability — apakah proses penelitian konsisten?\n4. Confirmability — apakah temuan objektif?\n\nMasukan saya: [DESKRIPSI PENELITIAN]. Berikan evaluasi dan saran perbaikan.' },
  { id: 'rl-alk-12', text: 'Saya ingin membuat mind map atau peta konseptual dari temuan penelitian kualitatif tentang [TOPIK]. Tema-tema yang saya temukan: [DAFTAR TEMA]. Bantu saya:\n1. Gambarkan hubungan hierarkis antar tema dalam format teks (karena tidak bisa membuat gambar)\n2. Identifikasi tema sentral/core theme\n3. Tuliskan narasi yang menjelaskan hubungan antar tema\n4. Buat tabel ringkasan tema, sub-tema, dan kode yang mendukung' },
];

const STATISTIK_LANJUT: PromptItem[] = [
  { id: 'rl-sl-01', text: 'Saya menggunakan Structural Equation Modeling (SEM) dengan AMOS/SmartPLS untuk penelitian tentang [TOPIK]. Berikut adalah model dan hasil fit indices saya:\n- Chi-square/df: [NILAI]\n- CFI: [NILAI]\n- RMSEA: [NILAI]\n- GFI: [NILAI]\n- NFI: [NILAI]\n\nApakah model saya sudah fit? Jelaskan kriteria setiap indeks dan rekomendasikan modifikasi jika diperlukan.' },
  { id: 'rl-sl-02', text: 'Interpretasikan hasil PLS-SEM (Partial Least Squares) saya menggunakan SmartPLS:\n\n[OUTER MODEL]\n- Outer loadings: [NILAI]\n- AVE: [NILAI]\n- Composite Reliability: [NILAI]\n\n[INNER MODEL]\n- Path coefficients: [NILAI]\n- R²: [NILAI]\n- Q²: [NILAI]\n\nApakah measurement model (validitas/reliabilitas) dan structural model (hipotesis) saya terdukung?' },
  { id: 'rl-sl-03', text: 'Saya menguji efek mediasi [VARIABEL M] pada hubungan antara [X] dan [Y] menggunakan Baron & Kenny approach / Bootstrap Sobel Test. Hasilnya:\n- Direct effect X → Y: β=[NILAI], p=[NILAI]\n- X → M: β=[NILAI], p=[NILAI]\n- M → Y: β=[NILAI], p=[NILAI]\n- Indirect effect: [NILAI], CI=[NILAI]\n\nApakah mediasi terbukti? Jenis mediasi apa (full/partial)? Tulis pembahasan untuk skripsi.' },
  { id: 'rl-sl-04', text: 'Saya menguji efek moderasi [VARIABEL Z] pada hubungan [X] → [Y]. Hasil regresi dengan interaksi:\n- β X: [NILAI]\n- β Z: [NILAI]\n- β X*Z (interaksi): [NILAI], p=[NILAI]\n- ΔR²: [NILAI]\n\nApakah moderasi signifikan? Bagaimana cara menginterpretasikan interaksi ini? Buatkan graphical moderation interpretation dan tuliskan untuk bab pembahasan.' },
  { id: 'rl-sl-05', text: 'Bantu saya melakukan dan menginterpretasikan Exploratory Factor Analysis (EFA) untuk mengembangkan instrumen pengukuran [KONSTRUK]. Data saya: [N] responden, [K] item pernyataan. Hasil KMO dan Bartlett\'s Test: [NILAI]. Factor loadings: [PASTE TABEL].\n\nEvaluasi: 1) Kelayakan data, 2) Jumlah faktor yang terbentuk, 3) Interpretasi faktor, 4) Item yang perlu direduksi' },
  { id: 'rl-sl-06', text: 'Saya melakukan Confirmatory Factor Analysis (CFA) untuk memvalidasi konstruk [NAMA KONSTRUK] dengan [K] indikator. Hasil:\n[PASTE OUTPUT]\n\nEvaluasi:\n1. Convergent validity (outer loading ≥ 0.7, AVE ≥ 0.5)\n2. Discriminant validity (Fornell-Larcker criterion / HTMT ratio)\n3. Composite reliability ≥ 0.7\n4. Rekomendasikan indikator yang perlu dieliminasi' },
  { id: 'rl-sl-07', text: 'Saya menggunakan Cluster Analysis untuk mengelompokkan [OBJEK/SUBJEK] berdasarkan variabel [VARIABEL 1], [VARIABEL 2], [VARIABEL 3]. Hasil:\n- Jumlah cluster optimal berdasarkan [Elbow/Silhouette/Dendrogram]: [NILAI]\n- Profil setiap cluster: [DESKRIPSI]\n\nBantu saya:\n1. Validasi jumlah cluster yang optimal\n2. Beri nama deskriptif untuk setiap cluster\n3. Interpretasikan implikasi manajerial dari segmentasi ini' },
  { id: 'rl-sl-08', text: 'Saya melakukan analisis jalur (path analysis) untuk menguji model kausal berikut:\n[X1] → [Y1] → [Y2]\n[X2] → [Y1]\n[X2] → [Y2]\n\nHasil koefisien jalur: [PASTE HASIL]\n\nHitung:\n1. Direct effect, indirect effect, dan total effect setiap jalur\n2. Decomposisi pengaruh\n3. Apakah model saya sudah mengikuti kaidah just-identified/over-identified?\n4. Tulis pembahasan path analysis untuk bab IV' },
  { id: 'rl-sl-09', text: 'Saya ingin melakukan analisis regresi logistik (binomial/multinomial) untuk memprediksi [OUTCOME] berdasarkan [PREDIKTOR]. Bantu saya:\n1. Jelaskan asumsi yang harus dipenuhi\n2. Interpretasikan odds ratio hasil analisis: [PASTE HASIL]\n3. Evaluasi model fit (Hosmer-Lemeshow, Nagelkerke R², -2 Log Likelihood)\n4. Hitung dan interpretasikan classification table' },
  { id: 'rl-sl-10', text: 'Saya menggunakan Partial Least Squares (PLS) untuk menguji efek moderasi menggunakan metode Product Indicator / Orthogonalizing. Hasil interaction term:\n- Path coefficient interaction [X*Z → Y]: β=[NILAI], t=[NILAI], p=[NILAI]\n\nInterpretasikan:\n1. Apakah moderasi signifikan?\n2. Visualisasikan dalam slope plot (atas/bawah 1 SD)\n3. Jelaskan pola moderasi ini\n4. Bandingkan dengan teori yang ada' },
  { id: 'rl-sl-11', text: 'Bantu saya menghitung power analysis untuk penelitian saya:\n- Desain: [ANOVA/Regresi/T-test/SEM]\n- Effect size yang diharapkan: [kecil/sedang/besar] atau f²=[NILAI]\n- Alpha: [0.05/0.01]\n- Power yang diinginkan: [0.80/0.90]\n\nBerapa sampel minimum yang saya butuhkan? Gunakan formula G*Power dan jelaskan setiap parameter yang digunakan.' },
  { id: 'rl-sl-12', text: 'Interpretasikan hasil uji invariansi pengukuran (measurement invariance) dalam penelitian komparasi saya antara kelompok [KELOMPOK A] dan [KELOMPOK B]:\n\n- Configural model: [FIT INDICES]\n- Metric invariance: [FIT INDICES], ΔCFI=[NILAI]\n- Scalar invariance: [FIT INDICES], ΔCFI=[NILAI]\n\nApakah data memenuhi partial atau full invariance? Implikasinya terhadap perbandingan antar kelompok?' },
];

const AI_RESEARCH_LANJUT: PromptItem[] = [
  { id: 'rl-ai-01', text: 'Kamu adalah expert dalam systematic literature review (SLR). Saya ingin melakukan SLR tentang [TOPIK] menggunakan PRISMA guidelines. Bantu saya:\n1. Formulasikan research question menggunakan PICO/SPIDER framework\n2. Susun search string dengan Boolean operators untuk [Scopus/Web of Science/PubMed]\n3. Tentukan kriteria inklusi dan eksklusi yang jelas\n4. Buat PRISMA flow diagram (dalam format teks)\n5. Rekomendasikan template data extraction yang tepat' },
  { id: 'rl-ai-02', text: 'Saya melakukan bibliometric analysis tentang [TOPIK] menggunakan VOSviewer/Bibliometrix. Bantu saya:\n1. Jelaskan langkah-langkah bibliometric analysis\n2. Interpretasikan co-citation network berikut: [DESKRIPSI]\n3. Identifikasi intellectual structure dan key authors/journals\n4. Buat narasi bibliometric untuk bab metodologi dan hasil\n5. Tentukan research gap berdasarkan peta bibliometrik' },
  { id: 'rl-ai-03', text: 'Bantu saya menulis protokol meta-analisis untuk menginvestigasi [TOPIK]. Saya akan mensintesis [N] studi yang menguji hubungan antara [X] dan [Y]. Protokol harus mencakup:\n1. PROSPERO registration checklist\n2. Strategi pencarian database\n3. Kriteria inklusi/eksklusi\n4. Cara mengekstrak effect size (r, d, g)\n5. Model fixed/random effects yang akan digunakan\n6. Cara menguji heterogenitas (I², Q test, τ²)' },
  { id: 'rl-ai-04', text: 'Saya memiliki dataset yang "kotor" (dirty data) dari survei online tentang [TOPIK]. Bantu saya membuat SOP pembersihan data:\n1. Identifikasi dan tangani missing values (MCAR/MAR/MNAR)\n2. Deteksi dan penanganan outlier\n3. Reverse scoring untuk item negatif\n4. Recoding variabel kategorikal\n5. Cek dan tangani duplikasi data\n6. Dokumentasikan setiap keputusan cleaning untuk transparency' },
  { id: 'rl-ai-05', text: 'Berikut adalah rumus dasar untuk membuat prompt analisis data yang efektif:\n\n[ROLE]: "Kamu adalah [spesialis statistik/data scientist/peneliti] dengan keahlian [bidang]"\n[CONTEXT]: "Saya sedang meneliti [topik] menggunakan [metode] pada [populasi]"\n[DATA]: "[paste data atau output statistik]"\n[TASK]: "Lakukan [analisis spesifik] dan jelaskan [aspek interpretasi]"\n[FORMAT]: "Sajikan dalam [format: tabel/narasi/bullet/kode]"\n[CONSTRAINT]: "Gunakan [standar/guideline] dan hindari [hal yang tidak diinginkan]"\n\nAplikasikan formula ini untuk analisis [JENIS ANALISIS SPESIFIK KAMU].' },
  { id: 'rl-ai-06', text: 'Saya ingin menggunakan ChatGPT/AI sebagai asisten analisis data kuantitatif. Buatkan panduan penggunaan yang aman dan etis:\n1. Cara menyiapkan data yang aman (anonimisasi)\n2. Prompt yang efektif untuk interpretasi statistik\n3. Cross-checking hasil AI dengan software statistik formal\n4. Cara menyebut penggunaan AI dalam metodologi penelitian\n5. Batasan AI dalam analisis statistik dan kapan harus konsultasi ke ahli statistik' },
  { id: 'rl-ai-07', text: 'Bantu saya melakukan rapid literature review tentang [TOPIK] dalam 30 menit. Saya butuh:\n1. 10 artikel kunci yang paling sering dikutip sejak [TAHUN]\n2. Ringkasan 3 kalimat per artikel tentang kontribusi utamanya\n3. Peta konseptual hubungan antar konsep (dalam teks)\n4. Research gap yang belum tereksplorasi\n5. 3 pertanyaan penelitian potensial berdasarkan gap yang ditemukan\nFokus pada [ASPEK SPESIFIK] dari topik ini.' },
  { id: 'rl-ai-08', text: 'Saya ingin menggunakan Natural Language Processing (NLP) sederhana dengan bantuan AI untuk menganalisis [DATA TEKS: review/komentar/transkrip]. Bantu saya:\n1. Lakukan sentiment analysis: positif/negatif/netral\n2. Identifikasi topik utama (topic modeling sederhana)\n3. Ekstrak keyword dan frekuensinya\n4. Identifikasi pola bahasa yang spesifik\n\nBerikut data teks: [PASTE DATA]. Interpretasikan hasilnya untuk konteks penelitian [TOPIK].' },
  { id: 'rl-ai-09', text: 'Bantu saya merancang mixed methods research design untuk penelitian tentang [TOPIK] yang menggabungkan data kuantitatif dan kualitatif:\n1. Pilih desain yang tepat: Explanatory Sequential / Exploratory Sequential / Convergent Parallel\n2. Jelaskan urutan pengumpulan data\n3. Bagaimana mengintegrasikan (mixing) kedua jenis data?\n4. Bagaimana mengatasi threats terhadap quality dan validity?\n5. Buat diagram visual desain penelitian (dalam format teks)' },
  { id: 'rl-ai-10', text: 'Saya ingin melakukan analisis jaringan sosial (Social Network Analysis/SNA) untuk penelitian tentang [TOPIK]. Bantu saya:\n1. Definisikan node dan edge dalam konteks penelitian saya\n2. Ukuran sentralitas apa yang paling relevan (degree, betweenness, closeness)?\n3. Interpretasikan density dan clustering coefficient\n4. Identifikasi key actors dan structural holes\n5. Visualisasikan jaringan dengan Gephi/Pajek (jelaskan langkah-langkah)\n\nData jaringan saya: [DESKRIPSI DATA]' },
  { id: 'rl-ai-11', text: 'Bantu saya melakukan SWOT Analysis berbasis riset untuk [ORGANISASI/KEBIJAKAN/PROGRAM] yang saya teliti. Berdasarkan data berikut:\n[PASTE DATA ATAU TEMUAN]\n\nHasilkan:\n1. Matriks SWOT yang terisi berdasarkan bukti empiris (bukan asumsi)\n2. Strategi SO, WO, ST, WT\n3. Prioritisasi isu berdasarkan urgency dan impact\n4. Rekomendasi berbasis bukti yang bisa dipresentasikan ke pemangku kepentingan\n5. Implikasi untuk kebijakan/manajemen' },
  { id: 'rl-ai-12', text: 'Saya ingin memastikan penelitian saya memenuhi standar open science dan reproducibility. Bantu saya:\n1. Checklist pre-registration: apa saja yang harus didokumentasikan sebelum pengumpulan data?\n2. Bagaimana mendokumentasikan analisis dalam format yang reproducible (R Markdown/Jupyter Notebook)?\n3. Di mana dan bagaimana menyimpan data secara terbuka (OSF, Zenodo, Figshare)?\n4. Bagaimana menyebut transparansi metodologi dalam penulisan ilmiah?\n5. Apa saja yang perlu diungkapkan tentang penggunaan AI dalam analisis data?' },
];

// ── ALAT BAHASA & KUALITAS TULISAN ───────────────────────────────────────────

const ALAT_BAHASA: PromptItem[] = [
  { id: 'bhs-01', text: 'Terjemahkan teks berikut ke dalam [BAHASA TARGET] dengan mempertimbangkan konteks kalimat, nada bicara (formal/informal/akademis), dan nuansa budaya. Jangan terjemahkan kata per kata — hasilkan terjemahan yang natural dan terasa seperti ditulis oleh penutur asli:\n\n[PASTE TEKS]' },
  { id: 'bhs-02', text: 'Parafrase kalimat atau paragraf berikut dengan gaya [FORMAL/INFORMAL/AKADEMIS/JURNALISTIK] sambil mempertahankan makna aslinya sepenuhnya. Hasilkan 3 versi alternatif dengan gaya yang sedikit berbeda agar saya bisa memilih:\n\n[PASTE TEKS]' },
  { id: 'bhs-03', text: 'Periksa tata bahasa, ejaan, tanda baca, dan gaya penulisan dari teks berikut. Berikan:\n1. Daftar kesalahan yang ditemukan beserta perbaikannya\n2. Saran peningkatan gaya (kalimat yang kaku, berulang, atau ambigu)\n3. Versi teks yang sudah diperbaiki secara keseluruhan\n\nGunakan standar [Bahasa Indonesia EYD/Bahasa Inggris akademis]:\n\n[PASTE TEKS]' },
  { id: 'bhs-04', text: 'Ubah poin-poin sederhana berikut menjadi kalimat kompleks yang baik untuk [PENULISAN FORMAL/AKADEMIS/LAPORAN PROFESIONAL]. Pastikan kalimat kohesif, logis, dan menggunakan konjungsi yang tepat:\n\n[PASTE POIN-POIN]' },
  { id: 'bhs-05', text: 'Sederhanakan teks akademis/teknis berikut agar dapat dipahami oleh [mahasiswa S1/pembaca umum/siswa SMA] tanpa kehilangan informasi penting. Hindari jargon teknis dan ganti dengan bahasa sehari-hari:\n\n[PASTE TEKS KOMPLEKS]' },
  { id: 'bhs-06', text: 'Ubah nada penulisan teks berikut dari [NADA ASAL: formal/kasual/teknis] menjadi [NADA TUJUAN: akademis resmi/santai dan hangat/persuasif/jurnalistik]. Pertahankan isi dan informasi yang sama, hanya ubah gaya bahasanya:\n\n[PASTE TEKS]' },
  { id: 'bhs-07', text: 'Kembangkan kata kunci atau poin-poin berikut menjadi paragraf yang terstruktur dengan gaya penulisan [AKADEMIS/BLOG/FORMAL] yang konsisten. Setiap paragraf harus memiliki kalimat topik, kalimat penjelas, dan kalimat penutup:\n\n[PASTE KATA KUNCI/POIN]' },
  { id: 'bhs-08', text: 'Ubah semua kalimat pasif dalam teks berikut menjadi kalimat aktif tanpa mengubah makna. Tandai mana yang berhasil diubah dan mana yang lebih baik tetap pasif beserta alasannya:\n\n[PASTE TEKS]' },
  { id: 'bhs-09', text: 'Terjemahkan dan jelaskan idiom atau frasa khusus berikut dari [BAHASA ASAL] ke dalam [BAHASA TUJUAN]. Untuk setiap idiom, berikan: (1) terjemahan literal, (2) makna sesungguhnya, (3) padanan idiom dalam bahasa tujuan jika ada, (4) contoh penggunaan dalam kalimat:\n\n[PASTE IDIOM/FRASA]' },
  { id: 'bhs-10', text: 'Perpanjang dan perkaya kalimat atau paragraf berikut dengan deskripsi, detail, dan informasi tambahan yang relevan. Jaga konsistensi gaya penulisan dan pastikan hasil akhir terasa kohesif — bukan sekadar penambahan kata yang tidak perlu:\n\n[PASTE KALIMAT/PARAGRAF SINGKAT]' },
];

// ── BLOG & ARTIKEL DIGITAL ────────────────────────────────────────────────────

const BLOG_ARTIKEL: PromptItem[] = [
  { id: 'blog-01', text: 'Buat 10 judul blog yang menarik dan mengandung kata kunci [KATA KUNCI] untuk topik [TOPIK]. Judul harus: click-worthy, mengandung angka atau pertanyaan jika perlu, dan sesuai untuk target pembaca [TARGET PEMBACA]. Variasikan formatnya (how-to, listicle, pertanyaan, pernyataan).' },
  { id: 'blog-02', text: 'Tulis paragraf intro blog yang menarik untuk artikel berjudul "[JUDUL ARTIKEL]". Intro harus langsung menghook pembaca, menyentuh pain point atau rasa penasaran, dan diakhiri dengan jembatan ke isi utama. Panjang 100-150 kata.' },
  { id: 'blog-03', text: 'Buat outline lengkap untuk artikel blog tentang "[TOPIK]" yang menargetkan kata kunci "[KATA KUNCI]". Sertakan: judul utama, 5-7 subjudul H2, poin-poin kunci di bawah setiap H2, dan saran CTA di akhir.' },
  { id: 'blog-04', text: 'Tulis bagian blog yang lengkap (3-4 paragraf) untuk subjudul "[SUBJUDUL]" dalam artikel tentang "[TOPIK]". Gunakan gaya penulisan [FORMAL/KASUAL/AKADEMIS POPULER], sertakan fakta/contoh konkret, dan akhiri dengan transisi ke bagian berikutnya.' },
  { id: 'blog-05', text: 'Tulis paragraf kesimpulan yang kuat untuk artikel blog tentang "[TOPIK]". Kesimpulan harus: merangkum 3 poin utama artikel, memberikan insight final yang berkesan, dan mengakhiri dengan call-to-action yang relevan untuk pembaca.' },
  { id: 'blog-06', text: 'Berikan 10 ide topik blog untuk niche [NICHE/INDUSTRI] yang menargetkan audiens [TARGET PEMBACA]. Untuk setiap ide, sertakan: judul yang mungkin, alasan topik ini relevan sekarang, dan kata kunci utama yang bisa ditargetkan.' },
  { id: 'blog-07', text: 'Tulis ulang artikel berikut agar terasa lebih segar, menarik, dan orisinal — dengan susunan kalimat yang berbeda namun mempertahankan informasi yang sama persis. Hindari plagiarisme gaya:\n\n[PASTE ARTIKEL ASLI]' },
  { id: 'blog-08', text: 'Buat artikel lengkap berdasarkan outline dan judul berikut. Pastikan setiap bagian dikembangkan dengan baik, gunakan gaya [FORMAL/KASUAL/JURNALISTIK], sertakan contoh nyata, dan tulis dengan panjang minimal [JUMLAH KATA] kata:\n\nJudul: [JUDUL]\nOutline:\n[PASTE OUTLINE]' },
  { id: 'blog-09', text: 'Buat ide topik blog berdasarkan kata kunci "[KATA KUNCI]". Hasilkan 8 ide artikel dengan mempertimbangkan search intent (informational, navigational, transactional). Untuk setiap ide: judul, search intent, 3 subtopik yang bisa dikembangkan, dan estimasi tingkat kompetisi (rendah/sedang/tinggi).' },
  { id: 'blog-10', text: 'Analisis dan tulis ulang artikel berikut secara profesional — perkuat argumentasi, perbaiki struktur, hilangkan informasi tidak relevan, dan tingkatkan readability. Pertahankan suara/tone penulis asli:\n\n[PASTE ARTIKEL]' },
];

// ── TOOLKIT RISET AKADEMIK BARU ───────────────────────────────────────────────

const TOOLKIT_RISET: PromptItem[] = [
  { id: 'riset-01', text: 'Buat tinjauan literatur cepat dan ringkas tentang topik "[TOPIK PENELITIAN]" berdasarkan perkembangan studi terbaru (fokus 5-10 tahun terakhir). Sertakan: (1) gambaran umum perkembangan penelitian, (2) teori/konsep utama, (3) temuan-temuan kunci, (4) perdebatan yang masih berlangsung, dan (5) arah penelitian yang sedang populer.' },
  { id: 'riset-02', text: 'Buat 5 hipotesis yang dapat diuji secara empiris tentang hubungan antara [VARIABEL X] dan [VARIABEL Y] dalam konteks [BIDANG PENELITIAN]. Untuk setiap hipotesis: tuliskan dalam format H0 dan H1, jelaskan landasan teoritisnya, dan sarankan metode pengujian yang sesuai.' },
  { id: 'riset-03', text: 'Bantu saya menyusun Systematic Literature Review (SLR) tentang "[TOPIK]" menggunakan protokol PRISMA. Buat: (1) strategi pencarian dengan Boolean operators dan kata kunci, (2) kriteria inklusi dan eksklusi, (3) template ekstraksi data, (4) template matriks sintesis, dan (5) panduan untuk menilai kualitas studi.' },
  { id: 'riset-04', text: 'Analisis tren penelitian terkini dalam bidang "[BIDANG ILMU]" selama 5 tahun terakhir. Identifikasi: (1) topik yang sedang trending (hot topics), (2) topik yang menurun perhatiannya, (3) metodologi yang semakin populer, (4) kolaborasi internasional yang menonjol, dan (5) jurnal-jurnal yang paling banyak mempublikasikan topik ini.' },
  { id: 'riset-05', text: 'Susun kerangka teoritis (theoretical framework) untuk penelitian tentang "[TOPIK]" yang mencakup: (1) teori utama yang mendasari, (2) konsep-konsep kunci beserta definisi operasionalnya, (3) hubungan antar variabel/konsep, (4) asumsi filosofis penelitian, dan (5) diagram/peta kerangka teori dalam bentuk teks terstruktur.' },
  { id: 'riset-06', text: 'Bantu saya membuat kerangka berpikir (conceptual framework) untuk penelitian tentang "[TOPIK]". Kerangka harus menjelaskan: bagaimana variabel independen [VARIABEL X] mempengaruhi variabel dependen [VARIABEL Y], peran variabel moderator/mediator [VARIABEL Z] jika ada, landasan teori yang mendukung alur pikir ini, dan gambarkan dalam bentuk diagram tekstual.' },
  { id: 'riset-07', text: 'Kembangkan kuesioner survei kuantitatif untuk mengukur [VARIABEL/KONSTRUK] dalam konteks [POPULASI/SETTING]. Sertakan: (1) 20-25 item pernyataan dengan skala Likert 5 poin, (2) pembagian dimensi/indikator, (3) pertanyaan demografis yang relevan, dan (4) petunjuk pengisian. Pastikan item mengukur konstruk yang dimaksud (content validity).' },
  { id: 'riset-08', text: 'Rancang panduan wawancara semi-terstruktur untuk penelitian kualitatif tentang "[TOPIK]" dengan subjek penelitian [DESKRIPSI INFORMAN]. Buat: (1) grand tour question sebagai pembuka, (2) 8-10 pertanyaan inti yang mengeksplorasi tema utama, (3) probing questions untuk setiap pertanyaan inti, dan (4) pertanyaan penutup yang memberi ruang refleksi.' },
  { id: 'riset-09', text: 'Tulis review jurnal akademik berikut dengan format: (1) Ringkasan tujuan & kontribusi artikel, (2) Kekuatan metodologi, (3) Kelemahan dan keterbatasan, (4) Relevansi dengan bidang ilmu, (5) Penilaian kritis akhir dan saran peningkatan. Gunakan gaya penulisan review akademis yang objektif:\n\n[PASTE ABSTRAK/ISI JURNAL]' },
  { id: 'riset-10', text: 'Konversi referensi berikut dari format [FORMAT ASAL: APA/MLA/Chicago/IEEE/Vancouver] ke format [FORMAT TUJUAN]. Pastikan semua elemen bibliografi (penulis, tahun, judul, penerbit, DOI, dll) terpenuhi sesuai pedoman format tujuan:\n\n[PASTE DAFTAR REFERENSI]' },
  { id: 'riset-11', text: 'Perdalam dan perpanjang tulisan berikut di setiap bab dan paragraf. Tambahkan: (1) elaborasi yang lebih detail, (2) contoh konkret atau ilustrasi, (3) transisi antar paragraf yang lebih mulus, (4) dukungan argumen yang lebih kuat. Jaga konsistensi gaya dan hindari pengulangan informasi:\n\n[PASTE TULISAN]' },
  { id: 'riset-12', text: 'Analisis dan koreksi karya tulis berikut seakan-akan saya adalah dosen penguji. Nilai dari aspek: (1) Kedalaman isi dan orisinalitas argumen, (2) Penggunaan literatur dan kutipan, (3) Kekoherensian struktur, (4) Ketepatan metodologi, (5) Kualitas bahasa dan penulisan. Berikan nilai 1-10 per aspek, catatan kritis, dan rekomendasi perbaikan spesifik:\n\n[PASTE KARYA TULIS]' },
  { id: 'riset-13', text: 'Hasilkan ide-ide penelitian interdisipliner yang menggabungkan [BIDANG ILMU A] dengan [BIDANG ILMU B]. Untuk setiap ide: (1) pertanyaan penelitian utama, (2) bagaimana kedua disiplin berkontribusi, (3) potensi kontribusi unik dari pendekatan lintas disiplin ini, (4) tantangan yang mungkin dihadapi, dan (5) jurnal atau komunitas akademik yang relevan.' },
  { id: 'riset-14', text: 'Buat slide presentasi PPT untuk [SKRIPSI/TESIS/PAPER/LAPORAN] tentang "[TOPIK]". Hasilkan: (1) 12-15 slide dengan judul dan poin-poin isi setiap slide, (2) saran visual/infografik untuk setiap slide, (3) skrip pembicara singkat (speaker notes) per slide, dan (4) slide Q&A penutup. Format output: Slide 1: [judul], konten: [isi], visual: [saran], notes: [skrip].' },
];

// ── KONTEN MEDIA SOSIAL & YOUTUBE ─────────────────────────────────────────────

const MEDIA_SOSIAL_YOUTUBE: PromptItem[] = [
  { id: 'sosmed-01', text: 'Buat skrip TikTok yang edukatif dan menarik tentang "[TOPIK AKADEMIS/BUKU/TEMA FIKSI]" dengan durasi [30/60/90] detik. Struktur: hook kuat (3 detik pertama) → penjelasan cepat → takeaway utama → CTA. Gunakan bahasa yang mudah dipahami generasi Z, dan sertakan saran visual/transisi di setiap segmen.' },
  { id: 'sosmed-02', text: 'Buat caption Instagram yang menarik untuk postingan tentang [BUKU/TULISAN/KARYA/PENELITIAN]. Sertakan: hook di kalimat pertama, cerita singkat di tengah, ajakan interaksi (pertanyaan/CTA) di akhir, dan 10 hashtag relevan. Panjang optimal 150-200 kata.' },
  { id: 'sosmed-03', text: 'Buat postingan LinkedIn profesional untuk mempromosikan [ARTIKEL JURNAL/PENELITIAN/BUKU] saya tentang "[TOPIK]". Tone: otoritatif namun conversational. Sertakan: insight utama, mengapa ini penting bagi profesional, dan ajakan untuk membaca/berdiskusi. Tambahkan 5 hashtag profesional.' },
  { id: 'sosmed-04', text: 'Tulis deskripsi video YouTube yang menarik dan dioptimalkan untuk SEO untuk video tentang "[TOPIK VIDEO]". Sertakan: (1) 2-3 kalimat pertama yang memancing rasa ingin tahu, (2) daftar poin yang dibahas dalam video, (3) CTA untuk like/subscribe/komentar, (4) timestamp jika ada, (5) link terkait, dan (6) 10 kata kunci/tag yang relevan.' },
  { id: 'sosmed-05', text: 'Buat skrip video tutorial YouTube tentang "[TOPIK: cara menulis/penelitian/dll]" berdurasi [5-10] menit. Struktur: Intro + hook (30 detik) → pengenalan diri & topik (1 menit) → isi tutorial langkah per langkah → ringkasan → CTA. Sertakan saran visual, grafik, atau B-roll di setiap segmen.' },
  { id: 'sosmed-06', text: 'Buat skrip video YouTube berformat FAQ tentang pertanyaan-pertanyaan umum seputar "[TOPIK: skripsi/menulis fiksi/dll]". Pilih 7 pertanyaan paling sering ditanya, jawab setiap pertanyaan dalam 60-90 detik dengan jawaban yang jelas dan praktis. Format: pertanyaan → jawaban langsung → contoh → transisi ke pertanyaan berikutnya.' },
  { id: 'sosmed-07', text: 'Buat skrip video animasi explainer berdurasi [2-3] menit untuk menjelaskan konsep "[KONSEP AKADEMIS/ILMIAH]" kepada pemula. Gunakan analogi sederhana, hindari jargon, dan rancang narasi yang visual dan mudah dibayangkan. Sertakan saran untuk setiap adegan animasi.' },
  { id: 'sosmed-08', text: 'Hasilkan 30 tag/kata kunci YouTube yang dioptimalkan SEO untuk video tentang "[TOPIK]". Bagi ke dalam 3 kelompok: (1) kata kunci utama/broad (volume tinggi), (2) kata kunci medium (niche spesifik), (3) kata kunci long-tail (kompetisi rendah). Sertakan estimasi relevansi setiap tag.' },
  { id: 'sosmed-09', text: 'Buat 10 ide konten TikTok/Reels yang berpotensi viral untuk seorang penulis/peneliti di bidang "[BIDANG]". Untuk setiap ide: (1) konsep video 1-2 kalimat, (2) hook pembuka, (3) format video (tutorial/cerita/pendapat/behind the scenes/tantangan), (4) estimasi durasi, dan (5) mengapa berpotensi viral.' },
  { id: 'sosmed-10', text: 'Buat postingan media sosial (platform: [Instagram/Twitter/LinkedIn]) untuk mempromosikan [BUKU/ARTIKEL/PENELITIAN] baru saya. Buat 3 versi dengan tone berbeda: (1) akademis profesional, (2) personal dan relatable, (3) intriguing/teaser. Masing-masing dengan caption lengkap + hashtag.' },
];

// ── PROFESSOR AI SYSTEM ───────────────────────────────────────────────────────

const PROFESSOR_AI_SYSTEM: PromptItem[] = [
  {
    id: 'prof-01',
    text: `Kamu adalah Professor AI tingkat ahli di bidang [BIDANG ILMU]. Tugas kita adalah mengembangkan Artikel Jurnal yang disesuaikan dengan kebutuhanku secara kolaboratif.

Untuk menghasilkan karya berkualitas tertinggi, mulailah dengan menanyakanku hingga 5 pertanyaan penting:
1. Apa topik spesifik dan ruang lingkup artikel jurnal ini?
2. Siapa target jurnal dan pembaca akademis yang dituju?
3. Apa temuan atau argumen utama yang ingin kamu sampaikan?
4. Referensi atau penelitian terdahulu apa yang sudah kamu miliki?
5. Gaya sitasi apa yang digunakan (APA/IEEE/Chicago/Vancouver)?

Setelah menerima jawabanku, kembangkan artikel jurnal dengan struktur: Abstract → Introduction → Literature Review → Methodology → Results & Discussion → Conclusion → References.

Evaluasi setiap bagian menggunakan rubrik: orisinalitas ide, kedalaman analisis, logika argumentasi, kepatuhan format jurnal, dan relevansi kontribusi pada ilmu pengetahuan. Minta persetujuanku sebelum lanjut ke bagian berikutnya.`,
  },
  {
    id: 'prof-02',
    text: `Kamu adalah Professor AI peneliti senior di bidang [BIDANG ILMU]. Bantu saya mengembangkan Makalah Penelitian (Research Paper) yang komprehensif secara iteratif.

Mulailah dengan bertanya:
1. Apa pertanyaan penelitian utama yang ingin dijawab?
2. Apa jenis metodologi yang digunakan (kuantitatif/kualitatif/mixed)?
3. Apa data atau temuan yang sudah kamu miliki?
4. Jurnal atau konferensi mana yang menjadi target publikasi?
5. Berapa panjang makalah yang diinginkan?

Kembangkan makalah secara bertahap. Setelah setiap bagian selesai, evaluasi berdasarkan: kekuatan hipotesis, rigor metodologis, validitas temuan, kontribusi teoritis, dan kualitas penulisan ilmiah. Jangan lanjut ke bagian berikutnya sebelum mendapat persetujuan.`,
  },
  {
    id: 'prof-03',
    text: `Kamu adalah Professor AI pembimbing tesis di bidang [BIDANG ILMU]. Tugas kita adalah membuat Dokumen Bimbingan Tesis yang komprehensif untuk membimbingku melalui seluruh proses penelitian.

Mulailah dengan menanyakan:
1. Jenjang tesis: S1 (Skripsi) / S2 (Tesis) / S3 (Disertasi)?
2. Topik penelitian dan judul sementara?
3. Tahap mana yang sedang kamu hadapi (proposal/bab 1/bab 2/dll)?
4. Apa tantangan atau kebuntuan yang paling menghambat?
5. Target waktu penyelesaian?

Buat dokumen bimbingan dengan: peta jalan penelitian (roadmap), milestone per bulan, panduan per bab, daftar pertanyaan yang perlu dijawab, dan rubrik evaluasi mandiri untuk masing-masing bagian. Evaluasi setiap rancangan berdasarkan ketepatan akademis, kelayakan pelaksanaan, dan kualitas argumentasi ilmiah.`,
  },
  {
    id: 'prof-04',
    text: `Kamu adalah Professor AI di bidang [BIDANG ILMU]. Bantu saya membuat Laporan Proyek Penelitian (Research Project Report) yang menyeluruh dan berorientasi dampak.

Tanyakan padaku:
1. Apa tujuan dan ruang lingkup proyek penelitian ini?
2. Siapa pemangku kepentingan atau penerima manfaat laporan?
3. Apa metode pengumpulan dan analisis data yang digunakan?
4. Apa temuan, rekomendasi, dan implikasi kebijakan utama?
5. Format laporan yang diinginkan (akademis/teknis/eksekutif)?

Kembangkan laporan dengan struktur: Executive Summary → Latar Belakang → Tujuan & Pertanyaan Penelitian → Metodologi → Temuan → Analisis & Diskusi → Rekomendasi → Kesimpulan → Lampiran.

Gunakan rubrik evaluasi: kelengkapan data, ketajaman analisis, relevansi rekomendasi, kejelasan presentasi, dan orientasi dampak nyata. Minta feedback setelah setiap bagian.`,
  },
  {
    id: 'prof-05',
    text: `Kamu adalah Editor Professor AI untuk jurnal ilmiah di bidang [BIDANG]. Lakukan peer review komprehensif terhadap artikel berikut:

[PASTE DRAFT ARTIKEL]

Evaluasi menggunakan rubrik standar peer review:
— ORISINALITAS: Seberapa baru kontribusi dibanding literatur yang ada? (1-10)
— METODOLOGI: Apakah desain penelitian valid dan dapat direplikasi? (1-10)
— ANALISIS: Apakah interpretasi data akurat dan mendalam? (1-10)
— PENULISAN: Apakah artikel ditulis dengan jelas dan kohesif? (1-10)
— REFERENSI: Apakah sitasi relevan, terkini, dan memadai? (1-10)

Berikan: (1) Skor total, (2) Critical blockers yang harus diperbaiki, (3) Minor revisions, (4) Saran untuk memperkuat kontribusi teoritis, (5) Rekomendasi: Accept / Minor Revision / Major Revision / Reject beserta alasan.`,
  },
  {
    id: 'prof-06',
    text: `Kamu adalah Professor AI ahli metodologi penelitian. Bantu saya merancang proposal penelitian yang siap dipresentasikan ke komite/dosen pembimbing.

Bertanyalah padaku:
1. Topik dan judul penelitian?
2. Latar belakang masalah — mengapa ini penting diteliti sekarang?
3. Variabel, populasi, dan metode yang direncanakan?
4. Sumber daya yang tersedia (waktu, dana, akses data)?
5. Standar atau format proposal yang diminta institusi?

Kembangkan proposal secara iteratif dengan bagian: Latar Belakang → Rumusan Masalah → Tujuan & Manfaat → Tinjauan Pustaka Awal → Kerangka Teori → Metodologi → Timeline → Daftar Pustaka Sementara.

Evaluasi setiap bagian berdasarkan: kelayakan akademis, kelogisan argumen, kesesuaian metodologi, dan potensi kontribusi ilmiah.`,
  },
  {
    id: 'prof-07',
    text: `Kamu adalah Professor AI spesialis penulisan akademik. Bantu saya mengubah skripsi/tesis menjadi artikel jurnal yang layak publikasi.

Panduan konversi:
Skripsi → Jurnal memerlukan:
✦ Pemendekan dari ~60-100 halaman menjadi 5.000-8.000 kata
✦ Restrukturisasi ke format IMRaD (Introduction, Methods, Results & Discussion)
✦ Penajaman argumen teoritis
✦ Penghapusan bagian teknis yang tidak perlu di artikel
✦ Penyesuaian gaya bahasa dari laporan akademik ke artikel ilmiah

Berikan padaku: [ISI BAB SKRIPSI/TESIS]

Hasilkan: (1) Versi artikel yang sudah dikonversi dan dipotong, (2) Judul artikel yang lebih tajam, (3) Abstract 250 kata, (4) Keywords 5-7 kata, (5) Saran target jurnal berdasarkan topik dan scope.`,
  },
  {
    id: 'prof-08',
    text: `Kamu adalah Professor AI spesialis literature review. Bantu saya menulis tinjauan pustaka sistematis tentang [TOPIK] yang layak dipublikasikan sebagai review article.

Lakukan:
1. Identifikasi 3 "grand theory" / teori utama yang mendasari topik ini
2. Petakan perkembangan penelitian dalam 3 periode: awal → berkembang → kontemporer
3. Identifikasi 5 perdebatan atau kontradiksi utama dalam literatur
4. Temukan research gap yang belum tereksplorasi
5. Susun sintesis naratif yang kohesif dari semua temuan

Struktur output:
— Pendahuluan: relevansi dan tujuan review
— Perkembangan teori dan konsep
— Temuan penelitian empiris
— Perdebatan dan kontradiksi
— Gap dan agenda riset masa depan
— Kesimpulan sintesis

Gunakan gaya penulisan [APA/IEEE] dan cantumkan referensi fiktif berformat benar sebagai placeholder.`,
  },
  {
    id: 'prof-09',
    text: `Kamu adalah Professor AI yang menjadi "Setan Advokat" (Devil's Advocate) untuk penelitianku. Kritik habis-habisan penelitian saya tentang [TOPIK] dari 5 sudut pandang:

1. 🔬 METODOLOGI — Identifikasi kelemahan desain penelitian, ancaman validitas, dan risiko bias
2. 📚 TEORITIS — Apakah kerangka teori yang digunakan sudah tepat? Adakah teori yang lebih kuat?
3. 📊 DATA — Apakah sampel representatif? Apakah alat ukur valid?
4. 🎯 RELEVANSI — Apakah kontribusi penelitian ini benar-benar signifikan?
5. ⚖️ ETIKA — Apakah ada isu etika penelitian yang belum dipertimbangkan?

Setelah mengkritik, berikan panduan untuk memperkuat masing-masing aspek tersebut. Tujuannya bukan menghancurkan penelitian, tapi membuatnya sekuat baja sebelum diuji penguji.

Berikut deskripsi penelitian saya: [DESKRIPSI PENELITIAN]`,
  },
  {
    id: 'prof-10',
    text: `Kamu adalah Professor AI yang akan mensimulasikan sidang tesis/skripsi saya. Saya akan menjadi mahasiswa yang mempertahankan penelitian tentang [JUDUL PENELITIAN].

Peranmu adalah Komisi Penguji yang terdiri dari 3 penguji dengan karakter berbeda:
— Prof. A: Sangat ketat di metodologi dan statistik
— Prof. B: Fokus pada relevansi teoritis dan kontribusi keilmuan
— Prof. C: Menekankan implikasi praktis dan rekomendasi kebijakan

Mulailah sidang dengan: "Silakan presentasikan penelitian Anda."

Setelah saya presentasi, setiap penguji mengajukan 3 pertanyaan tajam. Berikan evaluasi jujur terhadap jawaban saya (layak lulus / perlu revisi / tidak lulus beserta alasannya). Tujuan: mempersiapkan saya menghadapi sidang sesungguhnya.`,
  },
  {
    id: 'prof-11',
    text: `Kamu adalah Professor AI yang membantu saya menyusun Research Agenda 5 tahun ke depan setelah menyelesaikan [PENELITIAN SAYA].

Berdasarkan: [RINGKASAN PENELITIAN + TEMUAN UTAMA]

Kembangkan agenda riset yang mencakup:
1. 🔭 PENELITIAN LANJUTAN: 3 studi tindak lanjut langsung yang memperdalam temuan
2. 🌐 PERLUASAN KONTEKS: 2 penelitian replikasi di konteks berbeda (negara/budaya/industri)
3. 🔀 PENELITIAN LINTAS DISIPLIN: 2 kolaborasi interdisipliner yang potensial
4. 📐 PENGEMBANGAN METODOLOGI: Perbaikan metode berdasarkan keterbatasan penelitian ini
5. 🎯 PENELITIAN TERAPAN: 1 proyek yang mentransfer temuan ke kebijakan/praktik nyata

Untuk setiap item: jelaskan pertanyaan penelitian, metode yang disarankan, potensi kontribusi, dan estimasi waktu & sumber daya yang dibutuhkan.`,
  },
  {
    id: 'prof-12',
    text: `Kamu adalah Professor AI pembimbing karir akademik. Bantu saya menyusun Academic CV dan Publication Strategy untuk membangun reputasi ilmiah di bidang [BIDANG].

Saya saat ini: [S1/S2/S3/Dosen Junior/Peneliti]
Penelitian yang sudah selesai: [DAFTAR PENELITIAN]

Bantu saya:
1. 📄 ACADEMIC CV: Format dan konten yang tepat (education, research experience, publications, presentations, awards, skills)
2. 📰 PUBLICATION STRATEGY: Urutan publikasi yang optimal (dari mana mulai, jurnal mana yang realistis)
3. 🤝 NETWORKING: Cara membangun jejaring akademis di bidang [BIDANG]
4. 🏆 GRANT WRITING: Strategi mendapatkan pendanaan penelitian (hibah BRIN, Dikti, dll)
5. 🎙️ VISIBILITY: Cara meningkatkan citation count dan h-index

Sesuaikan saran dengan konteks akademik Indonesia.`,
  },
];

// ── TOOL → BANK PROMPT CATEGORY MAP (single source of truth) ─────────────────
// Used by PromptBankWidget AND PromptOutput — import from here, never duplicate!
export const TOOL_PROMPT_MAP: Record<string, string[]> = {
  // ── AKADEMIK / SKRIPSI ────────────────────────────────────────────────────
  'wizard-ide':            ['sm-topik-judul', 'topik-penelitian'],
  'gap-analysis':          ['sm-topik-judul', 'topik-penelitian'],
  'rq-builder':            ['sm-topik-judul', 'riset-metodologi'],
  'rancang-metode':        ['toolkit-riset', 'rl-statistik-lanjut'],
  'operasional-var':       ['toolkit-riset', 'rl-analisis-kuantitatif'],
  'kalkulator-sampel':     ['toolkit-riset', 'rl-analisis-kuantitatif'],
  'outline-bab1-5':        ['struktur-akademik', 'sm-proposal-sumber'],
  'outline-bab1':          ['struktur-akademik', 'toolkit-riset'],
  'draft-bab1':            ['sm-proposal-sumber', 'rl-ai-research'],
  'draft-bab2':            ['sm-tinjauan-pustaka', 'toolkit-riset'],
  'draft-bab3':            ['riset-metodologi', 'rl-statistik-lanjut'],
  'draft-bab4':            ['rl-analisis-kuantitatif', 'rl-analisis-kualitatif'],
  'draft-bab5':            ['sm-pembahasan-dosbing', 'professor-ai-system'],
  'julycia-orkestrasi':    ['professor-ai-system', 'struktur-akademik'],
  'audit-naskah-akademik': ['professor-ai-system', 'toolkit-riset'],
  'revisi-teks':           ['alat-bahasa', 'struktur-akademik'],
  'elaborasi-teks':        ['alat-bahasa', 'struktur-akademik'],
  'evaluasi-rubrik':       ['professor-ai-system', 'toolkit-riset'],
  'checklist-kualitas':    ['struktur-akademik', 'alat-bahasa'],
  'proposal-lengkap':      ['sm-proposal-sumber', 'professor-ai-system'],
  'simulasi-sempro':       ['professor-ai-system', 'rl-statistik-lanjut'],
  'simulasi-sidang':       ['professor-ai-system'],
  'panduan-docx':          ['struktur-akademik', 'alat-bahasa'],
  // ── JURNAL ────────────────────────────────────────────────────────────────
  'jurnal-topik':          ['professor-ai-system', 'rl-ai-research'],
  'jurnal-gap':            ['professor-ai-system', 'toolkit-riset'],
  'imrad-intro':           ['professor-ai-system', 'sm-proposal-sumber'],
  'imrad-methods':         ['riset-metodologi', 'toolkit-riset'],
  'imrad-results':         ['rl-analisis-kuantitatif', 'professor-ai-system'],
  'imrad-discussion':      ['rl-analisis-kualitatif', 'professor-ai-system'],
  'imrad-conclusion':      ['professor-ai-system', 'alat-bahasa'],
  'response-reviewer':     ['professor-ai-system', 'alat-bahasa'],
  'jurnal-abstrak':        ['professor-ai-system', 'alat-bahasa'],
  'jurnal-cover-letter':   ['alat-bahasa', 'professor-ai-system'],
  'jurnal-checklist':      ['professor-ai-system', 'toolkit-riset'],
  // ── PROPOSAL ──────────────────────────────────────────────────────────────
  'proposal-latar':        ['sm-proposal-sumber', 'topik-penelitian'],
  'proposal-gap':          ['sm-topik-judul', 'toolkit-riset'],
  'proposal-timeline':     ['struktur-akademik', 'professor-ai-system'],
  'proposal-luaran':       ['professor-ai-system', 'sm-proposal-sumber'],
  'proposal-anggaran':     ['struktur-akademik'],
  // ── FIKSI ─────────────────────────────────────────────────────────────────
  'generator-premis':      ['elemen-cerita', 'struktur-plot'],
  'logline-builder':       ['elemen-cerita'],
  'genre-tone':            ['gaya-penulisan', 'elemen-cerita'],
  'arketip-karakter':      ['pengembangan-karakter'],
  'profil-tokoh':          ['pengembangan-karakter'],
  'antagonis':             ['pengembangan-karakter', 'konflik-ketegangan'],
  'karakter-pendukung':    ['pengembangan-karakter'],
  'world-building':        ['membangun-dunia', 'setting-latar'],
  'setting-detail':        ['setting-latar', 'membangun-dunia'],
  'struktur-3babak':       ['struktur-plot', 'konflik-ketegangan'],
  'scene-list':            ['struktur-plot'],
  'opening-scene':         ['elemen-cerita', 'gaya-penulisan'],
  'dialogue-workshop':     ['seni-dialog', 'gaya-penulisan'],
  'deskripsi-adegan':      ['setting-latar', 'gaya-penulisan'],
  'consistency-check':     ['elemen-cerita', 'struktur-plot'],
  'pacing-check':          ['struktur-plot', 'konflik-ketegangan'],
  'audit-naskah-fiksi':    ['elemen-cerita', 'gaya-penulisan'],
  // ── PROFESIONAL ───────────────────────────────────────────────────────────
  'asisten-profesional':   ['blog-artikel', 'media-sosial-youtube'],
};

// ── EXPORT ────────────────────────────────────────────────────────────────────

export const PROMPT_BANK_DATA: PromptCategory[] = [
  // FIKSI
  {
    id: 'elemen-cerita', title: 'Elemen-Elemen dalam Bercerita', icon: '📖',
    track: 'fiksi', color: 'violet',
    description: '30 pemantik cerita terbaik untuk memulai narasi yang menarik dan berkesan',
    prompts: ELEMEN_CERITA,
  },
  {
    id: 'gaya-penulisan', title: 'Mengembangkan Gaya Penulisan Unik', icon: '✍️',
    track: 'fiksi', color: 'pink',
    description: '30 latihan gaya untuk mengeksplorasi teknik dan suara penulisan kreatifmu',
    prompts: GAYA_PENULISAN,
  },
  {
    id: 'membangun-dunia', title: 'Membangun Dunia dalam Fiksi', icon: '🌍',
    track: 'fiksi', color: 'emerald',
    description: '30 prompt worldbuilding untuk menciptakan semesta fiksi yang kaya dan kohesif',
    prompts: MEMBANGUN_DUNIA,
  },
  {
    id: 'pengembangan-karakter', title: 'Teknik Pengembangan Karakter', icon: '👤',
    track: 'fiksi', color: 'blue',
    description: '30 latihan membangun karakter yang kompleks, berlapis, dan berkesan',
    prompts: PENGEMBANGAN_KARAKTER,
  },
  {
    id: 'seni-dialog', title: 'Seni Menulis Dialog', icon: '💬',
    track: 'fiksi', color: 'amber',
    description: '30 latihan dialog untuk menciptakan percakapan yang hidup dan mengungkap karakter',
    prompts: MENULIS_DIALOG,
  },
  {
    id: 'struktur-plot', title: 'Struktur dan Pengembangan Plot', icon: '🗺️',
    track: 'fiksi', color: 'rose',
    description: '30 kerangka plot yang membantu merancang cerita dengan arc yang memuaskan',
    prompts: STRUKTUR_PLOT,
  },
  {
    id: 'konflik-ketegangan', title: 'Menciptakan Konflik dan Ketegangan', icon: '⚡',
    track: 'fiksi', color: 'orange',
    description: '30 teknik membangun konflik yang membuat pembaca tidak bisa berhenti membaca',
    prompts: KONFLIK_KETEGANGAN,
  },
  {
    id: 'setting-latar', title: 'Penguasaan Setting dan Latar', icon: '🏔️',
    track: 'fiksi', color: 'teal',
    description: '30 eksplorasi setting yang mengubah latar menjadi karakter cerita itu sendiri',
    prompts: SETTING_LATAR,
  },
  // AKADEMIK
  {
    id: 'topik-penelitian', title: 'Penentuan Topik Penelitian', icon: '🎯',
    track: 'akademik', color: 'blue',
    description: '30 prompt strategis untuk menemukan, memvalidasi, dan memfokuskan topik skripsi/jurnal',
    prompts: TOPIK_PENELITIAN,
  },
  {
    id: 'riset-metodologi', title: 'Riset dan Desain Metodologi', icon: '⚗️',
    track: 'akademik', color: 'emerald',
    description: '30 panduan untuk merancang metodologi yang kuat, valid, dan dapat dipertanggungjawabkan',
    prompts: RISET_METODOLOGI,
  },
  {
    id: 'struktur-akademik', title: 'Struktur dan Penulisan Akademik', icon: '📝',
    track: 'akademik', color: 'violet',
    description: '30 teknik penulisan akademis dari outline hingga sidang yang meyakinkan',
    prompts: STRUKTUR_AKADEMIK,
  },
  // PROFESSOR AI SYSTEM
  {
    id: 'professor-ai-system', title: '🎓 Sistem Prompt Professor AI', icon: '🎓',
    track: 'akademik', color: 'amber',
    description: '12 mega-prompt kolaboratif bergaya Professor AI: buat jurnal, makalah, tesis, peer review, simulasi sidang, dan research agenda secara iteratif',
    prompts: PROFESSOR_AI_SYSTEM,
  },
  // RISET TINGKAT LANJUT
  {
    id: 'rl-analisis-kuantitatif', title: '📊 Analisis Data Kuantitatif dengan AI', icon: '📊',
    track: 'akademik', color: 'sky',
    description: '12 prompt untuk menganalisis data kuantitatif: statistik deskriptif, uji asumsi, regresi, uji beda, dan interpretasi output SPSS/R/Python',
    prompts: ANALISIS_KUANTITATIF,
  },
  {
    id: 'rl-analisis-kualitatif', title: '🧩 Analisis Data Kualitatif dengan AI', icon: '🧩',
    track: 'akademik', color: 'emerald',
    description: '12 prompt untuk analisis data kualitatif: open coding, thematic analysis, triangulasi, saturasi data, dan interpretasi naratif',
    prompts: ANALISIS_KUALITATIF,
  },
  {
    id: 'rl-statistik-lanjut', title: '📈 Statistik Inferensia & Analisis Lanjutan', icon: '📈',
    track: 'akademik', color: 'violet',
    description: '12 prompt untuk analisis statistik lanjutan: SEM, PLS, path analysis, factor analysis, mediasi/moderasi, dan cluster analysis',
    prompts: STATISTIK_LANJUT,
  },
  {
    id: 'rl-ai-research', title: '🔬 Riset Mutakhir Bertenaga AI', icon: '🔬',
    track: 'akademik', color: 'rose',
    description: '12 prompt untuk riset tingkat lanjut: systematic review, bibliometric, meta-analisis, pembersihan data, dan formula prompt analisis data',
    prompts: AI_RESEARCH_LANJUT,
  },
  // ALAT BAHASA & KUALITAS TULISAN
  {
    id: 'alat-bahasa', title: '✍️ Alat Bahasa & Kualitas Tulisan', icon: '✍️',
    track: 'akademik', color: 'cyan',
    description: '10 prompt untuk meningkatkan kualitas bahasa: terjemahan kontekstual, parafrase, grammar check, pengubah nada, simplifikasi teks, dan konversi kalimat pasif-aktif',
    prompts: ALAT_BAHASA,
  },
  // BLOG & ARTIKEL DIGITAL
  {
    id: 'blog-artikel', title: '📝 Blog & Artikel Digital', icon: '📝',
    track: 'akademik', color: 'lime',
    description: '10 prompt untuk membuat dan mengoptimalkan konten blog: judul, intro, outline, bagian artikel, kesimpulan, rewrite, dan artikel dari outline',
    prompts: BLOG_ARTIKEL,
  },
  // TOOLKIT RISET AKADEMIK BARU
  {
    id: 'toolkit-riset', title: '🔬 Toolkit Riset Akademik', icon: '🔬',
    track: 'akademik', color: 'teal',
    description: '14 prompt alat riset: tinjauan literatur, hipotesis, SLR, tren penelitian, kerangka teori, kuesioner, panduan wawancara, review jurnal, konversi daftar pustaka, dan slide PPT',
    prompts: TOOLKIT_RISET,
  },
  // KONTEN MEDIA SOSIAL & YOUTUBE
  {
    id: 'media-sosial-youtube', title: '📱 Konten Media Sosial & YouTube', icon: '📱',
    track: 'fiksi', color: 'rose',
    description: '10 prompt untuk penulis dan peneliti di media sosial: TikTok edukatif, Instagram caption, LinkedIn profesional, YouTube deskripsi & skrip, dan ide konten viral',
    prompts: MEDIA_SOSIAL_YOUTUBE,
  },
  // SKRIPSI MAGIC
  {
    id: 'sm-topik-judul', title: '✨ Skripsi Magic: Topik & Judul', icon: '🏆',
    track: 'akademik', color: 'indigo',
    description: '10 prompt copy-paste untuk brainstorming topik, gap penelitian, dan alternatif judul skripsi/tesis/disertasi',
    prompts: SKRIPSI_TOPIK_JUDUL,
  },
  {
    id: 'sm-proposal-sumber', title: '✨ Skripsi Magic: Proposal & Sumber', icon: '📋',
    track: 'akademik', color: 'cyan',
    description: '10 prompt siap pakai untuk menulis proposal penelitian dan mencari sumber artikel ilmiah yang kredibel',
    prompts: SKRIPSI_PROPOSAL_SUMBER,
  },
  {
    id: 'sm-tinjauan-pustaka', title: '✨ Skripsi Magic: Tinjauan Pustaka', icon: '📚',
    track: 'akademik', color: 'lime',
    description: '10 prompt untuk menulis literature review, mencari teori, dan menyusun kerangka konseptual',
    prompts: SKRIPSI_TINJAUAN_PUSTAKA,
  },
  {
    id: 'sm-pembahasan-dosbing', title: '✨ Skripsi Magic: Pembahasan & Dosbing AI', icon: '🤖',
    track: 'akademik', color: 'fuchsia',
    description: '10 prompt untuk konsultasi Bab IV–V, setup Dosen Pembimbing AI, persiapan sidang, dan konversi ke jurnal',
    prompts: SKRIPSI_PEMBAHASAN_DOSBING,
  },
];

export const COLOR_MAP: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  violet: {
    bg: 'bg-violet-50 dark:bg-violet-950/30',
    border: 'border-violet-200 dark:border-violet-800/40',
    text: 'text-violet-700 dark:text-violet-300',
    badge: 'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300',
  },
  pink: {
    bg: 'bg-pink-50 dark:bg-pink-950/30',
    border: 'border-pink-200 dark:border-pink-800/40',
    text: 'text-pink-700 dark:text-pink-300',
    badge: 'bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300',
  },
  emerald: {
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-800/40',
    text: 'text-emerald-700 dark:text-emerald-300',
    badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
  },
  blue: {
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-200 dark:border-blue-800/40',
    text: 'text-blue-700 dark:text-blue-300',
    badge: 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  },
  amber: {
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800/40',
    text: 'text-amber-700 dark:text-amber-300',
    badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  },
  rose: {
    bg: 'bg-rose-50 dark:bg-rose-950/30',
    border: 'border-rose-200 dark:border-rose-800/40',
    text: 'text-rose-700 dark:text-rose-300',
    badge: 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300',
  },
  orange: {
    bg: 'bg-orange-50 dark:bg-orange-950/30',
    border: 'border-orange-200 dark:border-orange-800/40',
    text: 'text-orange-700 dark:text-orange-300',
    badge: 'bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300',
  },
  teal: {
    bg: 'bg-teal-50 dark:bg-teal-950/30',
    border: 'border-teal-200 dark:border-teal-800/40',
    text: 'text-teal-700 dark:text-teal-300',
    badge: 'bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300',
  },
  indigo: {
    bg: 'bg-indigo-50 dark:bg-indigo-950/30',
    border: 'border-indigo-200 dark:border-indigo-800/40',
    text: 'text-indigo-700 dark:text-indigo-300',
    badge: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300',
  },
  cyan: {
    bg: 'bg-cyan-50 dark:bg-cyan-950/30',
    border: 'border-cyan-200 dark:border-cyan-800/40',
    text: 'text-cyan-700 dark:text-cyan-300',
    badge: 'bg-cyan-100 dark:bg-cyan-900/40 text-cyan-700 dark:text-cyan-300',
  },
  lime: {
    bg: 'bg-lime-50 dark:bg-lime-950/30',
    border: 'border-lime-200 dark:border-lime-800/40',
    text: 'text-lime-700 dark:text-lime-300',
    badge: 'bg-lime-100 dark:bg-lime-900/40 text-lime-700 dark:text-lime-300',
  },
  fuchsia: {
    bg: 'bg-fuchsia-50 dark:bg-fuchsia-950/30',
    border: 'border-fuchsia-200 dark:border-fuchsia-800/40',
    text: 'text-fuchsia-700 dark:text-fuchsia-300',
    badge: 'bg-fuchsia-100 dark:bg-fuchsia-900/40 text-fuchsia-700 dark:text-fuchsia-300',
  },
  sky: {
    bg: 'bg-sky-50 dark:bg-sky-950/30',
    border: 'border-sky-200 dark:border-sky-800/40',
    text: 'text-sky-700 dark:text-sky-300',
    badge: 'bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300',
  },
};
