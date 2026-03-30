import React from "react";
import { GenericGenerator } from "./GenericGenerator";
import { WizardIde } from "./WizardIde";
import { EvaluasiRubrik } from "./EvaluasiRubrik";
import { ArketipKarakter } from "./ArketipKarakter";
import { JulyciaOrkestrasi } from "./JulyciaOrkestrasi";
import { AuditNaskahFiksi } from "./AuditNaskahFiksi";
import { AuditNaskahAkademik } from "./AuditNaskahAkademik";
import { StudioProfesional } from "./StudioProfesional";
import { Sparkles, BookOpen, Scissors, Layers } from "lucide-react";

// ─── Helper ──────────────────────────────────────────────────────────────────
function t(s: string) { return s.trim(); }

// ─── Main Registry ────────────────────────────────────────────────────────────
export function renderTool(toolId: string, nextStep?: { title: string; href: string }) {
  const el = renderToolInner(toolId);
  if (!el || !nextStep) return el;
  return React.cloneElement(el as React.ReactElement<any>, { nextStep });
}

function renderToolInner(toolId: string) {
  switch (toolId) {

    // ── WIZARD (custom step component) ──────────────────────────────────────
    case 'wizard-ide':
      return <WizardIde toolId={toolId} />;

    case 'evaluasi-rubrik':
      return <EvaluasiRubrik toolId={toolId} />;

    // ── IDE & PREMIS ─────────────────────────────────────────────────────────
    case 'gap-analysis':
      return <GenericGenerator
        toolId={toolId}
        title="Problem & Gap Analysis"
        description="Rumuskan masalah penelitian berdasarkan kesenjangan antara teori/harapan dan realita lapangan."
        badge="Penting"
        tips={[
          "Das Sollen = kondisi ideal (norma, undang-undang, teori, harapan).",
          "Das Sein = kondisi nyata di lapangan yang berbeda dari ideal.",
          "Kesenjangan antara keduanya inilah yang menjadi rumusan masalah."
        ]}
        fields={[
          {
            id: 'harapan', label: 'Kondisi Ideal / Das Sollen',
            placeholder: 'Contoh: Berdasarkan UU No. X dan teori Y, seharusnya perilaku Z terjadi karena...',
            isTextarea: true,
            hint: 'Apa yang seharusnya terjadi menurut teori, peraturan, atau standar?'
          },
          {
            id: 'kenyataan', label: 'Kondisi Realita / Das Sein',
            placeholder: 'Contoh: Namun pada praktiknya, data menunjukkan bahwa masyarakat/lembaga/individu justru...',
            isTextarea: true,
            hint: 'Apa yang benar-benar terjadi di lapangan?'
          },
          {
            id: 'dampak', label: 'Dampak Kesenjangan (opsional)',
            placeholder: 'Contoh: Hal ini mengakibatkan rendahnya produktivitas, kerugian ekonomi X miliar, dll.',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Bantu saya merumuskan "Research Problem" atau "Latar Belakang Masalah" yang kuat dari data berikut:

KONDISI IDEAL (Das Sollen): ${i.harapan || '—'}
KONDISI REALITA (Das Sein): ${i.kenyataan || '—'}
DAMPAK: ${i.dampak || 'belum disebutkan'}

Tugas:
1. Tuliskan paragraf Latar Belakang Masalah (3–4 paragraf) yang menggambarkan kesenjangan ini secara naratif dari luas ke spesifik (funnel approach).
2. Rumuskan 1 rumusan masalah utama dalam kalimat tanya yang tajam dan terukur.
3. Berikan 2–3 justifikasi mengapa penelitian ini penting dilakukan saat ini.`)}
        outputFormat={t(`1. LATAR BELAKANG MASALAH (3–4 paragraf naratif)
2. RUMUSAN MASALAH UTAMA (1 kalimat tanya)
3. JUSTIFIKASI PENELITIAN (poin-poin singkat)`)}
      />;

    case 'rq-builder':
      return <GenericGenerator
        toolId={toolId}
        title="Research Question Builder"
        description="Susun pertanyaan penelitian yang spesifik, terukur, dan dapat dijawab melalui penelitian."
        tips={[
          "RQ yang baik: spesifik, tidak terlalu luas, memiliki jawaban empiris.",
          "Untuk kuantitatif: mulai dengan 'Seberapa besar…', 'Apakah terdapat pengaruh…'",
          "Untuk kualitatif: mulai dengan 'Bagaimana…', 'Mengapa…', 'Apa makna…'"
        ]}
        fields={[
          {
            id: 'topik', label: 'Topik Penelitian',
            placeholder: 'Contoh: Pengaruh media sosial terhadap prestasi akademik mahasiswa',
          },
          {
            id: 'metode', label: 'Pendekatan Penelitian',
            type: 'radio',
            placeholder: '',
            options: [
              { value: 'Kuantitatif', label: 'Kuantitatif' },
              { value: 'Kualitatif', label: 'Kualitatif' },
              { value: 'Mixed Method', label: 'Mixed Method' },
            ]
          },
          {
            id: 'variabel', label: 'Variabel / Konsep Utama',
            placeholder: 'Contoh: X = intensitas penggunaan Instagram, Y = IPK mahasiswa',
          },
          {
            id: 'konteks', label: 'Konteks / Lokus Penelitian',
            placeholder: 'Contoh: Mahasiswa S1 Universitas X semester 3–6, tahun 2024',
          }
        ]}
        taskTemplate={i => t(`Saya sedang merancang penelitian dengan detail berikut:
Topik: ${i.topik || '—'}
Pendekatan: ${i.metode || 'belum ditentukan'}
Variabel/Konsep: ${i.variabel || '—'}
Konteks/Lokus: ${i.konteks || '—'}

Bantu saya menyusun:
1. PERTANYAAN PENELITIAN UTAMA (1 RQ) — tajam, spesifik, dan sesuai pendekatan ${i.metode || 'yang dipilih'}
2. PERTANYAAN PENELITIAN PENDUKUNG (2–3 sub-RQ) yang memperinci RQ utama
3. TUJUAN PENELITIAN yang menjawab RQ tersebut (formulasi kalimat "Penelitian ini bertujuan untuk…")
4. HIPOTESIS AWAL (jika kuantitatif) atau PROPOSISI (jika kualitatif)`)}
        outputFormat={t(`1. PERTANYAAN PENELITIAN UTAMA
2. SUB-PERTANYAAN PENDUKUNG (2–3 poin)
3. TUJUAN PENELITIAN
4. HIPOTESIS / PROPOSISI`)}
      />;

    // ── METODOLOGI ───────────────────────────────────────────────────────────
    case 'rancang-metode': {
      return <GenericGenerator
        toolId="rancang-metode"
        title="Perancangan Metodologi Penelitian"
        description="Rancang metodologi yang koheren dan defensible secara akademik — dari positioning paradigma hingga teknik analisis. Lengkap dengan justifikasi ilmiah, matriks validitas, dan strategi mitigasi ancaman metodologis."
        badge="Diperdalam"
        fields={[
          {
            id: 'topik_penelitian', label: 'Topik / Masalah Penelitian', type: 'text', required: true,
            placeholder: 'Contoh: Pengaruh budaya organisasi dan kepemimpinan servant terhadap komitmen pegawai negeri...'
          },
          {
            id: 'paradigma', label: 'Paradigma / Worldview Penelitian', type: 'select', required: true,
            options: [
              { value: 'Positivisme (Post-Positivisme)', label: 'Positivisme / Post-Positivisme — kebenaran objektif, pengujian hipotesis' },
              { value: 'Interpretivisme (Konstruktivisme)', label: 'Interpretivisme / Konstruktivisme — makna subjektif, pemahaman mendalam' },
              { value: 'Pragmatisme', label: 'Pragmatisme — apa yang bekerja; Mixed Methods' },
              { value: 'Transformatif (Critical Theory)', label: 'Transformatif / Critical Theory — perubahan sosial, keadilan' },
              { value: 'Belum yakin / minta saran', label: 'Belum yakin — minta rekomendasi berdasarkan topik' }
            ]
          },
          {
            id: 'pendekatan', label: 'Pendekatan Penelitian', type: 'radio', required: true,
            options: [
              { value: 'Kuantitatif', label: 'Kuantitatif' },
              { value: 'Kualitatif', label: 'Kualitatif' },
              { value: 'Mixed Methods', label: 'Mixed Methods' },
              { value: 'R&D / Pengembangan', label: 'R&D / Pengembangan' }
            ]
          },
          {
            id: 'desain', label: 'Desain Penelitian Spesifik', type: 'select', required: true,
            options: [
              { value: 'Survei Deskriptif-Korelasional', label: 'Survei Deskriptif-Korelasional' },
              { value: 'Survei Eksplanatif (uji hipotesis)', label: 'Survei Eksplanatif (uji hipotesis kausalitas)' },
              { value: 'Eksperimen Murni (True Experiment)', label: 'Eksperimen Murni (True Experiment)' },
              { value: 'Quasi-Eksperimen (Non-equivalent groups)', label: 'Quasi-Eksperimen (Non-equivalent groups)' },
              { value: 'Studi Kasus (Yin)', label: 'Studi Kasus — Yin (single/multiple case)' },
              { value: 'Fenomenologi Transendental (Husserl)', label: 'Fenomenologi Transendental — Husserl' },
              { value: 'Fenomenologi Hermeneutik (Heidegger)', label: 'Fenomenologi Hermeneutik — Heidegger' },
              { value: 'Grounded Theory (Strauss & Corbin)', label: 'Grounded Theory — Strauss & Corbin' },
              { value: 'Etnografi', label: 'Etnografi' },
              { value: 'Naratif', label: 'Narasi / Biografi' },
              { value: 'Sequential Explanatory', label: 'Mixed: Sequential Explanatory (Kuant → Kual)' },
              { value: 'Sequential Exploratory', label: 'Mixed: Sequential Exploratory (Kual → Kuant)' },
              { value: 'Concurrent Triangulation', label: 'Mixed: Concurrent Triangulation (bersamaan)' },
              { value: 'R&D ADDIE', label: 'R&D — Model ADDIE' },
              { value: 'R&D 4D (Thiagarajan)', label: 'R&D — Model 4D (Thiagarajan)' }
            ]
          },
          {
            id: 'populasi_sampel', label: 'Populasi & Rencana Sampling', type: 'textarea', required: true, rows: 3,
            placeholder: 'Contoh: Populasi = seluruh karyawan PT X (N=520), tersebar di 4 divisi, heterogen. Rencana: proportionate stratified random sampling, target n=200 (Slovin e=5%).'
          },
          {
            id: 'instrumen_analisis', label: 'Instrumen & Teknik Analisis', type: 'textarea', required: true, rows: 3,
            placeholder: 'Contoh: Instrumen: Kuesioner Likert 5-skala (3 variabel, 45 item). Analisis: SEM-PLS SmartPLS 3.0 (outer model: loading >0.7, AVE>0.5, CR>0.7; inner model: path coefficient, R², effect size f²).'
          },
          {
            id: 'tantangan', label: 'Tantangan / Keterbatasan yang Diantisipasi (opsional)', type: 'textarea', required: false, rows: 2,
            placeholder: 'Contoh: Akses data terbatas, sampling bias karena convenience sampling, single-source data (CMB risk)...'
          }
        ]}
        taskTemplate={({ topik_penelitian, paradigma, pendekatan, desain, populasi_sampel, instrumen_analisis, tantangan }) =>
          `Anda adalah metodolog penelitian senior berpengalaman yang membantu peneliti merancang metodologi yang koheren, defensible, dan rigor secara akademik. Rancangkan metodologi penelitian komprehensif untuk:

TOPIK PENELITIAN: ${topik_penelitian}
PARADIGMA/WORLDVIEW: ${paradigma}
PENDEKATAN: ${pendekatan}
DESAIN PENELITIAN: ${desain}
POPULASI & SAMPLING: ${populasi_sampel}
INSTRUMEN & ANALISIS: ${instrumen_analisis}
TANTANGAN YANG DIANTISIPASI: ${tantangan || 'Tidak disebutkan — identifikasi sendiri'}

Buat rancangan metodologi komprehensif dengan format berikut:`
        }
        outputFormat={`**RANCANGAN METODOLOGI PENELITIAN**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## I. POSITIONING PARADIGMA

**Matriks Paradigma Penelitian:**

| Dimensi | Posisi Penelitian Ini |
|---------|----------------------|
| **Ontologi** (hakekat realitas) | [Realisme/Relativisme/Pragmatis] — [penjelasan] |
| **Epistemologi** (hubungan peneliti–objek) | [Objektif/Subjektif/Intersubjektif] — [penjelasan] |
| **Aksiologi** (peran nilai peneliti) | [Bebas nilai/Sarat nilai] — [penjelasan] |
| **Metodologi** (proses pencarian) | [Deduktif/Induktif/Abduktif] — [penjelasan] |

**Justifikasi Paradigma:**
[Paragraf 1–2 narasi mengapa paradigma ini paling sesuai dengan tujuan dan sifat permasalahan penelitian]

---

## II. JUSTIFIKASI DESAIN PENELITIAN

**Alasan Pemilihan Desain "[Desain]":**
1. [Alasan kesesuaian 1 — dikaitkan dengan tujuan/RQ]
2. [Alasan kesesuaian 2 — dikaitkan dengan sifat variabel/fenomena]
3. [Keunggulan desain ini vs alternatif yang mungkin]

**Kelemahan Desain & Strategi Mitigasi:**
| Kelemahan Inheren | Strategi Mitigasi |
|------------------|-------------------|
| [Kelemahan 1] | [Cara mengatasinya] |
| [Kelemahan 2] | [Cara mengatasinya] |

---

## III. DRAFT BAB 3 — METODOLOGI PENELITIAN

### 3.1 Jenis dan Pendekatan Penelitian

[Paragraf 1: Deklarasi jenis penelitian + definisi dari ahli (minimal 2 kutipan dengan tahun)]

[Paragraf 2: Justifikasi mengapa pendekatan ini tepat untuk menjawab rumusan masalah penelitian ini]

[Paragraf 3 jika Mixed/R&D: Penjelasan tahapan dan integrasi antara komponen]

### 3.2 Lokasi dan Waktu Penelitian

Penelitian ini dilaksanakan di [NAMA LEMBAGA/LOKASI — sesuaikan]. Pemilihan lokasi didasarkan pada [ALASAN — akses, relevansi, keunikan kasus]. Waktu penelitian direncanakan selama [DURASI], mulai dari tahap persiapan hingga pelaporan, yakni [BULAN–BULAN, TAHUN].

### 3.3 Populasi, Sampel, dan Teknik Sampling

**Populasi:**
[Definisi populasi + karakteristik + jumlah jika diketahui, dikutip dari sumber resmi]

**Teknik Sampling:**
[Nama teknik + definisi dari ahli + justifikasi pemilihan teknik ini]

**Perhitungan Ukuran Sampel:**

*[Tampilkan rumus yang relevan — Slovin/Hair et al./Green/Tabachnick & Fidell/saturasi]*

\`\`\`
[Langkah 1]: [Formula]
[Langkah 2]: [Substitusi angka]
[Hasil]: n = [X] responden/informan
\`\`\`

*Ketentuan tambahan: [margin of error, confidence level, antisipasi drop-out rate]*

**Kriteria Inklusi & Eksklusi:**
- Inklusi: [Kriteria 1], [Kriteria 2]
- Eksklusi: [Kriteria 1], [Kriteria 2]

### 3.4 Teknik Pengumpulan Data dan Instrumen

**[Instrumen Utama]:**
[Deskripsi instrumen — jenis, jumlah item, format respons, skala]

**Prosedur Pengumpulan:**
1. [Langkah 1]
2. [Langkah 2]
3. [Langkah 3]

**Etika Penelitian:**
[Informed consent, kerahasiaan data, anonymity, right to withdraw]

### 3.5 Uji Validitas dan Reliabilitas

**[Untuk Kuantitatif — CBF/SEM/PLS:]**

| Kriteria Uji | Benchmark | Teknik |
|-------------|-----------|--------|
| Validitas Konten | CVR > 0.70 (Lawshe) | Expert judgment panel |
| Validitas Konstruk — Konvergen | Loading ≥ 0.70; AVE ≥ 0.50 | Confirmatory Factor Analysis |
| Validitas Konstruk — Diskriminan | HTMT < 0.85 atau √AVE > korelasi inter-konstruk | CFA / SmartPLS |
| Reliabilitas | Cronbach's α ≥ 0.70; Composite Reliability ≥ 0.70 | SPSS / SmartPLS |

*[Atau untuk Kualitatif:]*

| Kriteria Trustworthiness | Strategi | Cara Implementasi |
|------------------------|----------|------------------|
| Credibility | Member checking | Konfirmasi temuan ke informan |
| Transferability | Thick description | Deskripsi konteks mendalam |
| Dependability | Audit trail | Dokumentasi seluruh proses |
| Confirmability | Refleksivitas | Jurnal reflektif peneliti |

### 3.6 Teknik Analisis Data

**[Untuk Kuantitatif:]**
Tahap 1 — Analisis Deskriptif: [distribusi frekuensi, mean, SD, kategori]
Tahap 2 — Uji Asumsi Klasik: [normalitas, multikolinearitas, heteroskedastisitas, autokorelasi — sesuaikan]
Tahap 3 — Uji Pengukuran (Outer Model): [validitas & reliabilitas konstruk]
Tahap 4 — Uji Struktural (Inner Model): [koefisien jalur, R², Q², f², effect size]
Tahap 5 — Pengujian Hipotesis: [kriteria penerimaan/penolakan H]

*[Atau untuk Kualitatif:]*
Tahap 1 — Transkripsi & Pengelolaan Data
Tahap 2 — Koding (Open → Axial → Selective / atau Thematic Analysis Braun & Clarke 6 fase)
Tahap 3 — Kategorisasi & Tema
Tahap 4 — Penyajian Data (display: matriks, pohon kategori)
Tahap 5 — Penarikan Kesimpulan & Verifikasi

---

## IV. MATRIKS KOHERENSI METODOLOGI

| Komponen | Pilihan | Konsistensi Internal |
|----------|---------|---------------------|
| Paradigma | [paradigma] | ✅/⚠️ [komentar] |
| Tujuan Penelitian | [eksploratif/deskriptif/eksplanatif/evaluatif] | ✅/⚠️ |
| Pertanyaan Penelitian | [tipe RQ] | ✅/⚠️ |
| Desain | [desain] | ✅/⚠️ |
| Sampling | [teknik] | ✅/⚠️ |
| Instrumen | [instrumen] | ✅/⚠️ |
| Analisis | [teknik analisis] | ✅/⚠️ |

**Temuan Inkonsistensi (jika ada):**
[Identifikasi dan saran perbaikan jika ada ketidaksesuaian antar komponen]

---

## V. ANCAMAN VALIDITAS & STRATEGI MITIGASI

**[Untuk Kuantitatif — Ancaman Validitas:]**

| Tipe Ancaman | Contoh dalam Penelitian Ini | Strategi Mitigasi |
|-------------|----------------------------|------------------|
| Common Method Bias (CMB) | Single-source kuesioner | Harman's single factor test; procedural remedies: time-lag, anonymity |
| Selection Bias | Convenience sampling | [strategi] |
| Non-response Bias | Response rate rendah | Bandingkan early vs late responders |
| Social Desirability | Isu sensitif | Jaminan anonymity, skala termodifikasi |

**[Untuk Kualitatif — Ancaman Kredibilitas:]**
[Daftar potensi bias peneliti + cara refleksivitas]

---

## VI. CHECKLIST RIGOR METODOLOGI

**Sebelum Pengumpulan Data:**
- [ ] Ethical clearance / izin lembaga diperoleh
- [ ] Pilot test instrumen dilakukan (n min. 30 untuk kuantitatif)
- [ ] Uji validitas konten oleh expert panel selesai
- [ ] Protokol wawancara diuji coba (kualitatif)

**Saat Pengumpulan Data:**
- [ ] Informed consent didapatkan dari semua partisipan
- [ ] Response rate minimal 60% (survei online) atau saturasi tercapai (kualitatif)
- [ ] Missing data < 5% per item

**Saat Analisis:**
- [ ] Semua asumsi analisis dipenuhi sebelum inferensi
- [ ] Ukuran efek (effect size) dilaporkan, bukan hanya signifikansi
- [ ] Keterbatasan metodologis didiskusikan secara jujur`}
      />;
    }

    case 'operasional-var': {
      return <GenericGenerator
        toolId="operasional-var"
        title="Operasionalisasi Variabel & Konstruk"
        description="Jabarkan variabel/konstruk ke dalam dimensi, indikator, dan item kuesioner yang terukur — siap CFA, SEM-PLS, atau analisis kualitatif. Dilengkapi benchmarks validitas & reliabilitas, panduan reverse-scoring, dan narasi sub-bab siap pakai."
        badge="Diperdalam"
        fields={[
          {
            id: 'variabel_penelitian', label: 'Daftar Variabel / Konstruk Penelitian', type: 'textarea', required: true, rows: 4,
            placeholder: `Tuliskan semua variabel dengan perannya:\n- X1: Kepemimpinan Transformasional (Independen)\n- X2: Budaya Organisasi (Independen)\n- Z: Motivasi Kerja (Mediasi)\n- Y: Kinerja Pegawai (Dependen)`
          },
          {
            id: 'teori_referensi', label: 'Teori / Ahli / Instrumen yang Dijadikan Acuan', type: 'textarea', required: true, rows: 3,
            placeholder: 'Contoh:\n- Kepemimpinan Transformasional: Bass & Avolio (1994) — 4 dimensi (Idealized Influence, Inspirational Motivation, Intellectual Stimulation, Individualized Consideration)\n- Kinerja: Mangkunegara (2017)\n- Motivasi: McClelland (1987) — n-Ach, n-Aff, n-Pow'
          },
          {
            id: 'jenis_pengukuran', label: 'Jenis Analisis / Pengukuran', type: 'select', required: true,
            options: [
              { value: 'SEM-PLS (SmartPLS) — Reflektif', label: 'SEM-PLS SmartPLS — Konstruk Reflektif' },
              { value: 'SEM-PLS (SmartPLS) — Formatif', label: 'SEM-PLS SmartPLS — Konstruk Formatif' },
              { value: 'SEM-CB (AMOS/LISREL)', label: 'SEM Covariance-Based — AMOS/LISREL' },
              { value: 'CFA + Regresi Berganda (SPSS)', label: 'CFA + Regresi Berganda — SPSS' },
              { value: 'Analisis Faktor Eksploratori (EFA)', label: 'Exploratory Factor Analysis (EFA)' },
              { value: 'Skala Likert biasa (SPSS dasar)', label: 'Likert biasa — SPSS dasar (korelasi/regresi sederhana)' },
              { value: 'Kualitatif (kategori/tema)', label: 'Kualitatif — kategori/tema dari koding' }
            ]
          },
          {
            id: 'skala', label: 'Skala Respons Kuesioner', type: 'radio', required: true,
            options: [
              { value: 'Likert 5 poin (1=STS, 5=SS)', label: 'Likert 5 poin' },
              { value: 'Likert 4 poin (1=STS, 4=SS)', label: 'Likert 4 poin (tanpa netral)' },
              { value: 'Likert 6 poin', label: 'Likert 6 poin' },
              { value: 'Semantik Diferensial (1–7)', label: 'Semantik Diferensial 1–7' }
            ]
          },
          {
            id: 'item_per_indikator', label: 'Jumlah Item per Indikator', type: 'select', required: false,
            options: [
              { value: '1 item per indikator (efisien)', label: '1 item (minimal — untuk replikasi singkat)' },
              { value: '2–3 item per indikator (standar)', label: '2–3 item (standar SEM — rekomendasi)' },
              { value: '3–5 item per indikator (komprehensif)', label: '3–5 item (komprehensif)' }
            ]
          },
          {
            id: 'catatan', label: 'Catatan Khusus (opsional)', type: 'textarea', required: false, rows: 2,
            placeholder: 'Contoh: Tambahkan item reverse-scoring untuk variabel X2. Gunakan bahasa Indonesia formal. Sesuaikan konteks untuk sektor publik/ASN.'
          }
        ]}
        taskTemplate={({ variabel_penelitian, teori_referensi, jenis_pengukuran, skala, item_per_indikator, catatan }) =>
          `Anda adalah pakar pengukuran psikometri dan konstruksi instrumen penelitian. Buat OPERASIONALISASI VARIABEL & KONSTRUK yang komprehensif dan siap digunakan untuk analisis ${jenis_pengukuran}.

VARIABEL/KONSTRUK:
${variabel_penelitian}

TEORI & REFERENSI ACUAN:
${teori_referensi}

JENIS ANALISIS: ${jenis_pengukuran}
SKALA RESPONS: ${skala}
JUMLAH ITEM: ${item_per_indikator || '2–3 item per indikator (standar)'}
CATATAN KHUSUS: ${catatan || 'Tidak ada'}

Buat operasionalisasi komprehensif dengan format berikut:`
        }
        outputFormat={`**OPERASIONALISASI VARIABEL & KONSTRUK**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## BAGIAN 1: DEFINISI KONSEPTUAL & OPERASIONAL

*Untuk setiap variabel/konstruk:*

### [Nama Variabel 1] — [Peran: Independen/Dependen/Mediasi/Moderasi]

**Definisi Konseptual:**
[Variabel 1] adalah [definisi komprehensif dari ahli — kutip minimal 2 ahli dengan tahun]. Menurut [Ahli 1, Tahun], [variabel] didefinisikan sebagai... Sementara [Ahli 2, Tahun] mendefinisikannya sebagai... Dalam konteks penelitian ini, definisi [Ahli ?] dipilih karena [alasan kesesuaian].

**Definisi Operasional:**
Dalam penelitian ini, [variabel 1] diukur menggunakan [jumlah] indikator yang diadaptasi dari [sumber instrumen]. Pengukuran menggunakan skala [nama skala], di mana skor lebih tinggi menunjukkan [interpretasi arah].

**Dimensi yang Digunakan:**
1. [Dimensi 1] — [definisi singkat] — dikutip dari [Ahli, Tahun]
2. [Dimensi 2] — [definisi singkat]
3. [Dimensi 3] — [definisi singkat]

---

## BAGIAN 2: TABEL OPERASIONALISASI LENGKAP

| No | Variabel | Dimensi | Indikator | Item Pernyataan | Kode | Arah |
|----|---------|---------|-----------|----------------|------|------|
| 1 | [Var X1] | [Dimensi 1] | [Indikator 1.1] | [Pernyataan kuesioner 1] | X1.1 | + |
| 2 | | | [Indikator 1.2] | [Pernyataan kuesioner 2] | X1.2 | + |
| 3 | | | [Indikator 1.3] | [Pernyataan kuesioner 3] | X1.3 | - (reverse) |
| 4 | | [Dimensi 2] | [Indikator 2.1] | [Pernyataan kuesioner 4] | X1.4 | + |
| ... | | | | | | |

*Keterangan Arah: (+) = favorable/searah konstruk; (-) = reverse-scored/berlawanan*

---

## BAGIAN 3: PANDUAN REVERSE SCORING

*Item yang perlu di-reverse score:*

| Kode Item | Pernyataan | Alasan Reverse | Cara Hitung |
|-----------|-----------|---------------|-------------|
| [X1.3] | [Teks item] | [Alasan mengapa item ini berlawanan arah] | Skala 5: skor asli 1→5, 2→4, 3→3, 4→2, 5→1 |

*Jika tidak ada reverse-scored item:* [Jelaskan bahwa semua item searah dan potensi social desirability bias]

---

## BAGIAN 4: BENCHMARKS VALIDITAS & RELIABILITAS

*Standar yang harus dipenuhi sebelum analisis utama:*

**Untuk SEM-PLS / CFA Reflektif:**

| Kriteria | Benchmark Minimum | Keterangan |
|---------|------------------|------------|
| Factor Loading (λ) | ≥ 0.70 (ideal ≥ 0.708) | Hair et al. (2019) |
| Average Variance Extracted (AVE) | ≥ 0.50 | Fornell & Larcker (1981) |
| Composite Reliability (CR) | ≥ 0.70 | Hair et al. (2019) |
| Cronbach's Alpha (α) | ≥ 0.70 | Nunnally (1978) |
| HTMT (Heterotrait-Monotrait) | < 0.85 (diskriminan) | Henseler et al. (2015) |
| VIF (multikolinearitas) | < 3.3 (inner model) | Hair et al. (2019) |

**Interpretasi Loading:**
- λ ≥ 0.70 → Retain (dipertahankan)
- 0.40 ≤ λ < 0.70 → Evaluasi (lihat dampak AVE)
- λ < 0.40 → Drop (hapus item)

**Untuk Regresi Biasa (SPSS) — Pilot Test (n min. 30):**

| Kriteria | Benchmark | Keputusan |
|---------|-----------|-----------|
| r hitung (CITC) | > r tabel atau > 0.30 | Valid jika CITC > 0.30 |
| Cronbach's Alpha | ≥ 0.70 | Reliabel |

---

## BAGIAN 5: NARASI SUBBAB OPERASIONALISASI (Siap Pakai)

*Tempel di subbab 3.4 atau 2.3 dokumen Anda:*

> Pengukuran variabel dalam penelitian ini menggunakan instrumen kuesioner dengan skala [nama skala]. Variabel [X1] diukur menggunakan [n] item yang diadaptasi dari [sumber], meliputi dimensi [D1], [D2], dan [D3]. Variabel [X2] diukur menggunakan [n] item berdasarkan [teori/sumber]. Variabel [Y] diukur menggunakan [n] item yang mengacu pada [Ahli, Tahun]. Seluruh item telah melalui uji validitas dan reliabilitas pada tahap pilot study (n = [X]) sebelum digunakan dalam pengumpulan data utama.

---

## BAGIAN 6: POTENSI MASALAH PENGUKURAN & SOLUSI

| Risiko | Variabel Terdampak | Strategi Pencegahan |
|--------|------------------|---------------------|
| Common Method Bias (CMV) | Semua variabel (single-source) | Harman's single factor; prosedural: anonymity, time lag |
| Social Desirability Bias | [variabel sensitif] | Item tersamar, jaminan kerahasiaan |
| Acquiescence Bias | Semua Likert | Reverse-scored items (20–30% total item) |
| Halo Effect | Penilaian atasan | Anonimitas, sumber data ganda |
| Item Ambiguity | Item dengan kata ganda | Uji keterbacaan (readability pilot) |`}
      />;
    }

    case 'kalkulator-sampel':
      return <GenericGenerator
        toolId={toolId}
        title="Panduan Teknik Sampling"
        description="Tentukan ukuran sampel yang valid dan teknik pengambilan sampel yang tepat untuk penelitian Anda."
        fields={[
          {
            id: 'populasi_total', label: 'Ukuran Populasi (N)',
            placeholder: 'Contoh: 500, atau "tidak terbatas / tidak diketahui"',
          },
          {
            id: 'jenis_penelitian', label: 'Jenis Penelitian',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Kuantitatif Survei', label: 'Kuantitatif' },
              { value: 'Kualitatif', label: 'Kualitatif' },
              { value: 'Eksperimen', label: 'Eksperimen' },
            ]
          },
          {
            id: 'karakteristik', label: 'Karakteristik Populasi',
            placeholder: 'Contoh: Heterogen berdasarkan divisi kerja, atau homogen—semua mahasiswa tingkat 3',
          }
        ]}
        taskTemplate={i => t(`Bantu saya menentukan teknik dan ukuran sampel yang tepat:
Ukuran Populasi: ${i.populasi_total || '—'}
Jenis Penelitian: ${i.jenis_penelitian || '—'}
Karakteristik Populasi: ${i.karakteristik || '—'}

Berikan:
1. REKOMENDASI TEKNIK SAMPLING beserta alasan ilmiah kenapa teknik ini tepat
2. PERHITUNGAN UKURAN SAMPEL: gunakan rumus Slovin (kuantitatif), atau prinsip saturasi data (kualitatif). Tunjukkan langkah perhitungan.
3. PROSEDUR PENGAMBILAN SAMPEL: langkah operasional yang bisa langsung saya ikuti
4. POTENSI BIAS SAMPLING dan cara mengatasinya`)}
      />;

    // ── OUTLINE ──────────────────────────────────────────────────────────────
    case 'outline-bab1-5':
      return <GenericGenerator
        toolId={toolId}
        title="Outline Skripsi Lengkap (Bab 1–5)"
        description="Buat kerangka daftar isi komprehensif dari Bab 1 Pendahuluan hingga Bab 5 Penutup."
        tips={[
          "Outline ini akan jadi 'peta jalan' penulisan skripsi Anda.",
          "Semakin detail judul dan fokus yang Anda berikan, semakin presisi outlinenya.",
        ]}
        fields={[
          {
            id: 'fokus', label: 'Fokus / Pendekatan Utama',
            placeholder: 'Contoh: Studi komparatif kinerja karyawan remote vs WFO menggunakan survei',
          },
          {
            id: 'metode', label: 'Metode Penelitian',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Kuantitatif', label: 'Kuantitatif' },
              { value: 'Kualitatif', label: 'Kualitatif' },
              { value: 'Mixed Method', label: 'Mixed Method' },
            ]
          }
        ]}
        taskTemplate={i => t(`Buatkan outline lengkap skripsi dengan:
Fokus: ${i.fokus || '—'}
Metode: ${i.metode || '—'}

Buat daftar isi hingga level sub-subbab (1.1.1) untuk setiap bab:
BAB 1 PENDAHULUAN
BAB 2 TINJAUAN PUSTAKA DAN KERANGKA TEORI
BAB 3 METODE PENELITIAN
BAB 4 HASIL DAN PEMBAHASAN
BAB 5 PENUTUP
DAFTAR PUSTAKA
LAMPIRAN

Setiap bab harus memiliki minimal 4 sub-bab yang relevan.`)}
        outputFormat="Format: Nomor + Judul Sub-bab (misal: 1.1 Latar Belakang Masalah / 1.1.1 Gambaran Umum...)"
      />;

    case 'outline-bab1':
      return <GenericGenerator
        toolId={toolId}
        title="Outline Bab 1 — Per Paragraf"
        description="Rancang setiap paragraf Latar Belakang (P1–P10) secara strategis menggunakan funnel approach."
        tips={[
          "Paragraf awal: gambar besar/isu global.",
          "Paragraf tengah: perkecil ke isu nasional, lalu lokal/objek penelitian.",
          "Paragraf akhir: rumuskan masalah dan justifikasi penelitian ini."
        ]}
        fields={[
          {
            id: 'topik', label: 'Topik / Judul Penelitian',
            placeholder: 'Contoh: Pengaruh Employee Wellbeing terhadap Turnover Intention',
          },
          {
            id: 'fakta_kunci', label: 'Fakta / Data Kunci yang Ingin Dimasukkan',
            placeholder: 'Contoh: Data BPS 2023 tentang angka pengangguran, Laporan WHO tentang burnout, studi Gallup...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Buatkan "Paragraph Blueprint" untuk Bab 1 (Latar Belakang) skripsi saya:
Topik: ${i.topik || '—'}
Data/fakta yang ingin dimasukkan: ${i.fakta_kunci || 'belum ada'}

Buat rencana 8–10 paragraf dengan format:
P[nomor]: [FUNGSI PARAGRAF] — [Ide Pokok] — [Data/Referensi yang Dibutuhkan]

Pastikan alur funnel: isu global → isu nasional → isu lokal/objek → masalah penelitian → urgensi → tujuan penelitian.`)}
        outputFormat="Format per baris: P1: [Fungsi] — [Ide Pokok] — [Data yang Perlu Dicari]"
      />;

    // ── DRAFTING ─────────────────────────────────────────────────────────────
    case 'draft-bab1':
      return <GenericGenerator
        toolId={toolId}
        title="Drafting Bab 1 — Pendahuluan"
        description="Hasilkan draf Latar Belakang, Rumusan Masalah, Tujuan, Manfaat, dan Sistematika Penulisan."
        tips={[
          "Isi Project Settings terlebih dahulu agar prompt mengandung konteks judul dan metode.",
          "Pilih mode output: kerangka dulu (lebih aman) atau langsung draf paragraf.",
        ]}
        fields={[
          {
            id: 'mode_output', label: 'Mode Output',
            type: 'radio', placeholder: '',
            options: [
              { value: 'kerangka_paragraf', label: 'Kerangka Paragraf Dulu (Rekomendasi)' },
              { value: 'draft_langsung', label: 'Langsung Draf Paragraf' },
            ]
          },
          {
            id: 'isu_utama', label: 'Isu Utama dan Konteks Masalah',
            placeholder: 'Contoh: Tingginya angka dropout mahasiswa vokasi dikaitkan dengan rendahnya kesiapan kerja...',
            isTextarea: true,
          },
          {
            id: 'data_pendukung', label: 'Data/Fakta Pendukung (yang sudah Anda punya)',
            placeholder: 'Contoh: Data Kemendikbud 2023: 30% mahasiswa tidak bekerja sesuai bidang studi...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => {
          const isKerangka = !i.mode_output || i.mode_output === 'kerangka_paragraf';
          return t(`Bantu saya membuat ${isKerangka ? 'KERANGKA PARAGRAF (paragraph blueprint)' : 'DRAF LENGKAP'} untuk BAB 1 PENDAHULUAN skripsi:

Isu Utama: ${i.isu_utama || '—'}
Data Pendukung: ${i.data_pendukung || 'belum ada, sertakan placeholder [DATA]'}

${isKerangka
  ? `Tugas: Buat kerangka per paragraf (P1–P10) dengan format:
P[n]: [Fungsi] — [Ide pokok kalimat topik] — [Referensi/data yang dibutuhkan]
Sertakan juga draf kalimat topik (topic sentence) untuk setiap paragraf.`
  : `Tugas: Tulis draf penuh 5–7 paragraf Latar Belakang yang mengalir, lalu tambahkan:
1.1 Latar Belakang Masalah
1.2 Rumusan Masalah (dalam kalimat tanya)
1.3 Tujuan Penelitian
1.4 Manfaat Penelitian (teoretis dan praktis)
1.5 Sistematika Penulisan`}`);
        }}
        outputFormat="Format BAB bernomor dengan heading jelas. Paragraph blueprint: P1, P2, P3... dst."
      />;

    case 'draft-bab2':
      return <GenericGenerator
        toolId={toolId}
        title="Drafting Bab 2 — Tinjauan Pustaka"
        description="Susun kerangka kajian teori, penelitian terdahulu, dan kerangka pemikiran."
        tips={[
          "Tinjauan pustaka bukan sekadar rangkuman—tunjukkan bagaimana teori relevan dengan penelitian Anda.",
          "Penelitian terdahulu: cari setidaknya 5 penelitian serupa (3–5 tahun terakhir).",
        ]}
        fields={[
          {
            id: 'variabel_utama', label: 'Variabel / Konsep Utama yang Perlu Dikaji',
            placeholder: 'Contoh: Kepemimpinan Transformasional, Kepuasan Kerja, Kinerja Karyawan',
          },
          {
            id: 'teori_dasar', label: 'Teori Utama yang Digunakan',
            placeholder: 'Contoh: Teori Motivasi Herzberg, Social Learning Theory Bandura, dll.',
          },
          {
            id: 'penelitian_terdahulu', label: 'Penelitian Terdahulu (jika sudah ada)',
            placeholder: 'Contoh: Santoso (2021) menemukan X. Pratiwi & Ahmad (2022) menunjukkan Y...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya menyusun Bab 2 Tinjauan Pustaka untuk:
Variabel/Konsep: ${i.variabel_utama || '—'}
Teori Dasar: ${i.teori_dasar || '—'}
Penelitian Terdahulu: ${i.penelitian_terdahulu || 'belum ada, buat contoh placeholder'}

Tulis draf berikut:
2.1 Kajian Teori (untuk setiap variabel: definisi dari minimal 3 ahli, dimensi/indikator, dan relevansi dengan penelitian ini)
2.2 Kajian Penelitian Terdahulu (tabel + narasi perbandingan: penulis, tahun, judul, metode, hasil, persamaan/perbedaan)
2.3 Kerangka Teori / Model Konseptual (narasi hubungan antar variabel, sertakan penjelasan gambar/diagram kerangka)
2.4 Hipotesis Penelitian (jika kuantitatif) / Proposisi (jika kualitatif)`)}
        outputFormat="Format subbab 2.1–2.4 dengan heading bernomor. Tabel penelitian terdahulu dengan 6 kolom."
      />;

    case 'draft-bab3':
      return <GenericGenerator
        toolId={toolId}
        title="Drafting Bab 3 — Metodologi"
        description="Tulis bab metodologi lengkap dengan detail prosedur yang bisa langsung diikuti."
        fields={[
          {
            id: 'jenis', label: 'Jenis Penelitian',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Kuantitatif Survei Eksplanatif', label: 'Kuantitatif' },
              { value: 'Kualitatif Studi Kasus', label: 'Kualitatif' },
              { value: 'Mixed Method Sequential', label: 'Mixed Method' },
            ]
          },
          {
            id: 'detail_populasi', label: 'Populasi & Sampel',
            placeholder: 'Contoh: 200 karyawan PT X, teknik proportionate stratified random sampling, n=133 (Slovin)',
          },
          {
            id: 'pengumpulan', label: 'Instrumen & Pengumpulan Data',
            placeholder: 'Contoh: Kuesioner Google Form, 40 item Likert 5 skala, diuji validitas konstruk CFA',
          },
          {
            id: 'analisis', label: 'Teknik Analisis',
            placeholder: 'Contoh: Regresi linier berganda, uji asumsi klasik (normalitas, heteroskedastisitas)',
          }
        ]}
        taskTemplate={i => t(`Tuliskan Bab 3 Metode Penelitian secara lengkap:
Jenis: ${i.jenis || '—'}
Populasi/Sampel: ${i.detail_populasi || '—'}
Instrumen/Pengumpulan: ${i.pengumpulan || '—'}
Teknik Analisis: ${i.analisis || '—'}

Susun setiap subbab berikut secara naratif (masing-masing 2–3 paragraf):
3.1 Jenis dan Pendekatan Penelitian
3.2 Lokasi dan Waktu Penelitian [buat template yang bisa saya isi]
3.3 Populasi, Sampel, dan Teknik Sampling (lengkap dengan rumus)
3.4 Teknik Pengumpulan Data dan Instrumen
3.5 Uji Validitas dan Reliabilitas (prosedur detail)
3.6 Teknik Analisis Data (tahapan operasional)`)}
        outputFormat="Format subbab bernomor 3.1–3.6, masing-masing minimal 2 paragraf substantif."
      />;

    case 'draft-bab4':
      return <GenericGenerator
        toolId={toolId}
        title="Drafting Bab 4 — Hasil & Pembahasan"
        description="Sajikan dan interpretasikan temuan penelitian berdasarkan teori."
        tips={[
          "Hasil = faktual/deskriptif: apa yang ditemukan.",
          "Pembahasan = interpretatif: mengapa demikian, kaitannya dengan teori/hipotesis.",
        ]}
        fields={[
          {
            id: 'temuan_utama', label: 'Temuan / Hasil Utama Penelitian',
            placeholder: 'Contoh: Variabel X berpengaruh signifikan terhadap Y (β=0.45, p<0.05). Informan menyatakan bahwa...',
            isTextarea: true,
          },
          {
            id: 'hipotesis_awal', label: 'Hipotesis / Proposisi yang Diuji',
            placeholder: 'Contoh: H1: X berpengaruh positif terhadap Y; H2: Moderasi Z...',
            isTextarea: false,
          },
          {
            id: 'teori_pembanding', label: 'Teori / Penelitian untuk Komparasi',
            placeholder: 'Contoh: Sejalan dengan teori X (Bandura, 1997). Berbeda dengan temuan Santoso (2021)...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya menulis Bab 4 Hasil dan Pembahasan:
Temuan Utama: ${i.temuan_utama || '—'}
Hipotesis/Proposisi: ${i.hipotesis_awal || '—'}
Teori/Penelitian Pembanding: ${i.teori_pembanding || '—'}

Tulis:
4.1 Gambaran Umum Objek/Lokasi Penelitian [template singkat]
4.2 Deskripsi Responden / Profil Informan [template tabel/narasi]
4.3 Hasil Uji Instrumen (validitas & reliabilitas) [template naratif]
4.4 Hasil Analisis Data Utama (sajikan temuan secara sistematis)
4.5 Pembahasan (interpretasi tiap temuan, kaitkan dengan teori, jelaskan persamaan/perbedaan dengan penelitian terdahulu)

Untuk setiap poin pembahasan gunakan pola: TEMUAN → INTERPRETASI → DASAR TEORI → KOMPARASI → IMPLIKASI`)}
        outputFormat="Format subbab 4.1–4.5 dengan heading bernomor. Setiap poin pembahasan mengikuti pola TIDKI."
      />;

    case 'draft-bab5':
      return <GenericGenerator
        toolId={toolId}
        title="Drafting Bab 5 — Penutup"
        description="Tulis kesimpulan, implikasi, keterbatasan, dan saran penelitian yang kuat."
        tips={[
          "Kesimpulan bukan ringkasan—harus langsung menjawab rumusan masalah.",
          "Saran harus konkret dan actionable, bukan klise.",
        ]}
        fields={[
          {
            id: 'rumusan_masalah', label: 'Rumusan Masalah yang Dijawab',
            placeholder: 'Contoh: Apakah intensitas X berpengaruh signifikan terhadap Y pada populasi Z?',
            isTextarea: true,
          },
          {
            id: 'temuan_ringkas', label: 'Ringkasan Temuan Utama',
            placeholder: 'Contoh: Hasil menunjukkan X berpengaruh positif dan signifikan (β=0.45) terhadap Y...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Tuliskan Bab 5 Penutup berdasarkan:
Rumusan Masalah: ${i.rumusan_masalah || '—'}
Temuan Utama: ${i.temuan_ringkas || '—'}

Susun:
5.1 Kesimpulan — jawab setiap rumusan masalah secara langsung dan tegas, dalam paragraf berstruktur
5.2 Implikasi Penelitian (implikasi teoretis: kontribusi terhadap ilmu; implikasi praktis: rekomendasi bagi pihak terkait)
5.3 Keterbatasan Penelitian (minimal 3 keterbatasan yang diakui secara jujur)
5.4 Saran untuk Penelitian Selanjutnya (minimal 3 saran yang spesifik dan konkret)`)}
        outputFormat="Format subbab 5.1–5.4 dengan heading bernomor. Kesimpulan menjawab langsung setiap RQ."
      />;

    // ── EDITOR & REVIEWER ────────────────────────────────────────────────────
    case 'elaborasi-teks':
      return <GenericGenerator
        toolId={toolId}
        title="Elaborasi & Perkaya Teks"
        badge="Baru"
        description="Panjangkan draft yang terlalu singkat tanpa mengubah substansi — elaborasi analitis, jembatan logika, dan pendalaman konteks teoritis sesuai bagian skripsi."
        tips={[
          "Tool ini MEMPERPANJANG, bukan sekadar memperbaiki. Semua argumen aslimu dipertahankan — hanya diperdalam, diperkaya, dan disambungkan dengan lebih baik.",
          "Pilih 'Bagian Skripsi' dengan tepat — AI menggunakan pola elaborasi yang berbeda untuk setiap bagian (Latar Belakang ≠ Tinjauan Pustaka ≠ Pembahasan).",
          "Hasil terbaik: paste minimal 3–5 kalimat (bukan 1 kalimat). Semakin banyak bahan yang ada, semakin kaya elaborasinya.",
          "Gaya Elaborasi 'Argumentatif' cocok untuk Bab 4 Pembahasan. 'Deduktif' cocok untuk Latar Belakang dan Tinjauan Pustaka.",
        ]}
        fields={[
          {
            id: 'bagian_skripsi', label: 'Bagian Skripsi / Bagian Tulisan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'latar_belakang', label: 'Latar Belakang (Bab 1)' },
              { value: 'tinjauan_pustaka', label: 'Tinjauan Pustaka / Kajian Teori (Bab 2)' },
              { value: 'metodologi', label: 'Metodologi Penelitian (Bab 3)' },
              { value: 'pembahasan', label: 'Hasil & Pembahasan (Bab 4)' },
              { value: 'kesimpulan', label: 'Kesimpulan & Saran (Bab 5)' },
              { value: 'lainnya', label: 'Lainnya / Umum' },
            ]
          },
          {
            id: 'target_panjang', label: 'Target Panjang Elaborasi',
            type: 'radio', placeholder: '',
            options: [
              { value: '1.5x', label: '1.5× (poles & tambahkan detail)' },
              { value: '2x', label: '2× (elaborasi menyeluruh)' },
              { value: '3x', label: '3× (pengembangan penuh)' },
              { value: 'maksimal', label: 'Semaksimal mungkin (tidak dibatasi)' },
            ]
          },
          {
            id: 'gaya_elaborasi', label: 'Gaya / Alur Elaborasi',
            type: 'radio', placeholder: '',
            options: [
              { value: 'deduktif', label: 'Deduktif — Umum → Khusus (cocok untuk Bab 1 & 2)' },
              { value: 'induktif', label: 'Induktif — Khusus → Umum (cocok untuk Bab 4)' },
              { value: 'argumentatif', label: 'Argumentatif — Klaim → Bukti → Implikasi (cocok Pembahasan)' },
              { value: 'naratif', label: 'Naratif Akademis — Mengalir & Bercerita' },
            ]
          },
          {
            id: 'standar_target', label: 'Standar Penulisan Target',
            type: 'radio', placeholder: '',
            options: [
              { value: 's1', label: 'Skripsi S1 (lugas, terstruktur, formal)' },
              { value: 's2', label: 'Tesis S2 (mendalam, kritis, analitis)' },
              { value: 'jurnal', label: 'Siap Publikasi Jurnal (padat, presisi, internasional)' },
            ]
          },
          {
            id: 'teks_draft', label: 'Teks Draft yang Ingin Diperkaya',
            placeholder: 'Paste paragraf atau bagian teks di sini. Minimal 3–5 kalimat untuk hasil terbaik...',
            isTextarea: true,
          },
          {
            id: 'konteks_penelitian', label: 'Konteks Penelitian',
            placeholder: 'Contoh: Skripsi Manajemen SDM — pengaruh beban kerja (X) terhadap burnout karyawan generasi Z (Y) di startup teknologi Jakarta...',
          },
          {
            id: 'instruksi_khusus', label: 'Instruksi Tambahan (opsional)',
            placeholder: 'Contoh: Setiap paragraf harus diakhiri dengan kalimat penutup yang menjembatani ke paragraf berikutnya. Atau: Tidak perlu tambahkan referensi baru.',
          },
        ]}
        taskTemplate={i => {
          const bagianInstructions: Record<string, string> = {
            latar_belakang: `
TEKNIK ELABORASI SPESIFIK — LATAR BELAKANG:
Gunakan pola argumentasi: Kondisi Ideal (Das Sollen) → Kondisi Realita (Das Sein) → Dampak Kesenjangan → Research Gap → Urgensi Penelitian.
- Setiap pernyataan masalah harus diikuti data/fakta empiris pendukung (meskipun placeholder)
- Tambahkan transisi logis antar paragraf yang menunjukkan eskalasi urgensi
- Akhiri setiap paragraf dengan kalimat yang mengarahkan ke paragraf berikutnya
- Tambahkan kutipan/pendapat ahli atau lembaga resmi sebagai penguat
- Perkuat dengan statistik, persentase, atau temuan survei yang relevan
- Bangun argumentasi dari makro (global/nasional) → meso (industri/sektor) → mikro (objek penelitian)`,

            tinjauan_pustaka: `
TEKNIK ELABORASI SPESIFIK — TINJAUAN PUSTAKA / KAJIAN TEORI:
Gunakan pola: Definisi Konsep → Komparasi Perspektif Ahli → Sintesis Pandangan → Indikator/Dimensi → Relevansi dengan Penelitian.
- Setiap definisi harus diperkaya dengan perspektif minimal 2 ahli berbeda
- Tambahkan evolusi konsep: bagaimana pemahaman tentang konsep ini berkembang dari waktu ke waktu
- Setelah komparasi, tambahkan sintesis: "Dari berbagai pandangan di atas, dapat disimpulkan bahwa..."
- Untuk setiap variabel, jelaskan dimensi/indikator yang relevan dengan penelitian ini
- Tambahkan kalimat penutup yang menghubungkan teori dengan konteks penelitian
- Pastikan ada jembatan logis antara satu sub-bab dengan sub-bab berikutnya`,

            metodologi: `
TEKNIK ELABORASI SPESIFIK — METODOLOGI PENELITIAN:
Gunakan pola: Pilihan Metode → Justifikasi → Perbandingan Alternatif → Prosedur Rinci → Validitas & Reliabilitas.
- Setiap pilihan metodologis harus disertai justifikasi ilmiah yang kuat ("Pendekatan ini dipilih karena...")
- Tambahkan perbandingan dengan metode alternatif dan alasan metode lain tidak dipilih
- Perjelas prosedur operasional: langkah-langkah konkret dalam pengumpulan data
- Tambahkan sub-bagian tentang uji validitas dan reliabilitas instrumen
- Jelaskan limitasi metodologis yang disadari dan cara mengatasinya
- Perkuat dengan referensi pakar metodologi yang mendukung pilihan desain`,

            pembahasan: `
TEKNIK ELABORASI SPESIFIK — HASIL & PEMBAHASAN:
Gunakan pola: Deskripsi Temuan → Konfirmasi/Kontradiksi Teori → Perbandingan dengan Penelitian Terdahulu → Implikasi → Limitasi.
- Setiap temuan harus dikonfrontasikan dengan teori di Bab 2: apakah mendukung atau bertentangan?
- Jika mendukung: "Temuan ini sejalan dengan teori [X] yang menyatakan bahwa..."
- Jika bertentangan: "Temuan ini berbeda dari penelitian [X] karena faktor kontekstual..."
- Tambahkan perbandingan dengan minimal 2 penelitian terdahulu yang relevan
- Setiap poin pembahasan diakhiri dengan implikasi praktis dan/atau teoretis
- Tambahkan narasi yang menghubungkan antar variabel untuk menunjukkan keterkaitan`,

            kesimpulan: `
TEKNIK ELABORASI SPESIFIK — KESIMPULAN & SARAN:
Gunakan pola: Jawaban per RQ → Konfirmasi Hipotesis → Kontribusi Teoritis → Kontribusi Praktis → Limitasi → Saran Future Research.
- Setiap kesimpulan harus menjawab secara eksplisit rumusan masalah yang diajukan di Bab 1
- Tambahkan penjelasan "seberapa besar" dampak atau hubungan yang ditemukan
- Bedakan kontribusi teoritis (bagi pengembangan ilmu) dan kontribusi praktis (bagi stakeholder)
- Saran harus spesifik, terukur, dan actionable — bukan saran umum
- Perluas bagian keterbatasan penelitian dengan implikasi bagi generalisasi temuan
- Saran untuk penelitian selanjutnya harus menyebutkan variabel, metode, atau populasi yang belum diteliti`,

            lainnya: `
TEKNIK ELABORASI UMUM:
- Uraikan setiap pernyataan menjadi penjelasan deskriptif dan kritis yang lebih mendalam
- Tambahkan jembatan logis (bridging sentences) antar gagasan
- Perkuat dengan konteks, implikasi, atau relevansi teoretis/praktis
- Gunakan diksi ilmiah formal yang berwibawa`,
          };

          const gayaDesc: Record<string, string> = {
            deduktif: 'Deduktif (mulai dari pernyataan umum/teori, lalu turun ke kasus khusus/empiris)',
            induktif: 'Induktif (mulai dari fakta/kasus spesifik, lalu naik ke generalisasi/kesimpulan)',
            argumentatif: 'Argumentatif (Klaim → Bukti/Data → Analisis → Implikasi — setiap paragraf mengikuti pola ini)',
            naratif: 'Naratif Akademis (alur mengalir dan bercerita, namun tetap ilmiah dan formal)',
          };

          const standarDesc: Record<string, string> = {
            s1: 'Skripsi S1: bahasa lugas, terstruktur, formal — sesuai standar sidang sarjana',
            s2: 'Tesis S2: mendalam, kritis, analitis — menunjukkan penguasaan metodologi dan teori yang kuat',
            jurnal: 'Artikel Jurnal: padat, presisi, efisien — setiap kalimat harus berkontribusi; siap dikirim ke jurnal SINTA/Scopus',
          };

          const bagian = i.bagian_skripsi || 'lainnya';
          return t(`Bertindaklah sebagai Editor Akademis Senior sekaligus Konsultan Penulisan Ilmiah yang berspesialisasi dalam mengembangkan naskah akademis tanpa mengubah substansi atau posisi argumentatif aslinya.

═══════════════════════════════════════════════
IDENTITAS TUGAS
═══════════════════════════════════════════════
Bagian yang Digarap : ${i.bagian_skripsi?.replace(/_/g, ' ').toUpperCase() || 'UMUM'}
Target Panjang      : ${i.target_panjang || '2x'} dari panjang asli
Gaya Elaborasi      : ${gayaDesc[i.gaya_elaborasi || 'deduktif'] || i.gaya_elaborasi}
Standar Penulisan   : ${standarDesc[i.standar_target || 's1'] || i.standar_target}
Konteks Penelitian  : ${i.konteks_penelitian || 'Penelitian akademis (konteks umum)'}
${i.instruksi_khusus ? `Instruksi Tambahan  : ${i.instruksi_khusus}` : ''}

═══════════════════════════════════════════════
TEKS DRAFT ASLI (JANGAN DIUBAH SUBSTANSINYA)
═══════════════════════════════════════════════
"""
${i.teks_draft || '[Teks belum diisi]'}
"""

═══════════════════════════════════════════════
PANDUAN ELABORASI UNIVERSAL (wajib terapkan)
═══════════════════════════════════════════════
A. ELABORASI KALIMAT
   → Setiap kalimat padat: uraikan menjadi 2–4 kalimat yang lebih deskriptif dan analitis
   → Hindari penggandaan makna — kembangkan dari sudut pandang yang berbeda atau lebih dalam
   → Buka dan tutup setiap paragraf dengan kalimat topik dan kalimat penutup yang kuat

B. JEMBATAN LOGIKA
   → Tambahkan bridging sentences antara gagasan agar alur argumentasi mengalir koheren
   → Gunakan frasa transisi yang tepat: "Kondisi ini mengindikasikan bahwa...", "Berdasarkan hal tersebut...", "Lebih jauh lagi...", "Implikasi dari temuan ini adalah..."
   → Pastikan setiap paragraf terhubung secara logis ke paragraf berikutnya

C. PENDALAMAN KONTEKS
   → Setiap pernyataan umum harus diikuti konteks spesifik, implikasi, atau relevansi
   → Tambahkan: "Hal ini bermakna bahwa...", "Dalam konteks [penelitian ini]...", "Secara praktis, kondisi ini berdampak pada..."
   → Perkuat dengan perspektif multi-dimensi: teoretis, empiris, dan praktis

D. KUALITAS DIKSI
   → Gunakan diksi ilmiah formal dan berwibawa — hindari bahasa sehari-hari
   → Variasikan struktur kalimat (kalimat tunggal, majemuk setara, majemuk bertingkat)
   → Gunakan kalimat pasif ilmiah secara selektif untuk memperkuat objektivitas${bagianInstructions[bagian] || bagianInstructions['lainnya']}

═══════════════════════════════════════════════
LARANGAN MUTLAK
═══════════════════════════════════════════════
✗ Jangan ubah argumen inti, klaim utama, atau posisi penulis
✗ Jangan hapus, ubah, atau parafrase data/angka/statistik yang sudah ada
✗ Jangan ganti nama teori, tokoh, atau referensi yang sudah disebutkan
✗ Jangan tambahkan pernyataan yang bertentangan dengan teks asli
✗ Jangan "menggembungkan" teks dengan pengulangan — setiap kalimat harus menambah nilai`);
        }}
        outputFormat={`═══════════════════════════════════════════
TEKS TERELABORASI
═══════════════════════════════════════════
[Versi penuh yang sudah dikembangkan — langsung bisa dipaste ke dokumen Word/Google Docs]

─────────────────────────────────────────
CATATAN EDITORIAL
─────────────────────────────────────────
Ringkasan 4–6 poin yang menjelaskan:
• Apa yang ditambahkan di setiap bagian
• Mengapa penambahan tersebut memperkuat teks
• Teknik elaborasi yang digunakan (jembatan logika, pendalaman konteks, dll.)

─────────────────────────────────────────
SARAN MANDIRI UNTUK PENULIS
─────────────────────────────────────────
Informasi, data, atau kutipan yang sebaiknya ditambahkan sendiri oleh penulis — karena AI tidak bisa mengaksesnya (data lapangan, kutipan terbaru, wawancara, dll.)`}
      />;

    case 'ringkas-teks':
      return <GenericGenerator
        toolId={toolId}
        title="Ringkas & Padat Teks Akademis"
        badge="Baru"
        description="Kompres teks panjang menjadi abstrak, executive summary, ringkasan bab, atau catatan belajar — tanpa kehilangan argumen utama dan poin kunci."
        tips={[
          "Berbeda dari Parafrase: tool ini MEMPERSINGKAT, bukan mengganti kata-kata. Argumen utama dipertahankan, hanya dikompres.",
          "Cocok untuk: meringkas bab Tinjauan Pustaka menjadi abstrak, mengkompres pembahasan panjang, atau membuat catatan belajar dari bab skripsi.",
          "Pilih 'Abstrak Jurnal' untuk hasil yang sangat padat (150–250 kata). Pilih 'Ringkasan Bab' untuk versi lebih detail yang tetap manageable.",
          "Sertakan 'Aspek Prioritas' jika ada poin tertentu yang wajib muncul dalam ringkasan.",
        ]}
        fields={[
          {
            id: 'tujuan_output', label: 'Tujuan Ringkasan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'abstrak_jurnal', label: 'Abstrak Jurnal / Skripsi (150–250 kata, format IMRAD)' },
              { value: 'executive_summary', label: 'Executive Summary / Ringkasan Eksekutif Proposal' },
              { value: 'ringkasan_bab', label: 'Ringkasan Bab (simpan poin penting, kurangi 50–70%)' },
              { value: 'catatan_belajar', label: 'Catatan Belajar / Flashcard Konsep' },
              { value: 'poster_presentasi', label: 'Poin Poster / Slide Presentasi' },
            ]
          },
          {
            id: 'target_panjang', label: 'Target Panjang Hasil',
            type: 'radio', placeholder: '',
            options: [
              { value: 'sangat_singkat', label: 'Sangat Singkat (100–200 kata)' },
              { value: 'sedang', label: 'Sedang (250–400 kata)' },
              { value: 'mendetail', label: 'Mendetail (500–700 kata)' },
            ]
          },
          {
            id: 'gaya_bahasa', label: 'Gaya Bahasa Output',
            type: 'radio', placeholder: '',
            options: [
              { value: 'formal_akademis', label: 'Formal Akademis (untuk abstrak, laporan, proposal)' },
              { value: 'ringkas_poin', label: 'Ringkas Poin-Poin (untuk catatan, slide, poster)' },
              { value: 'naratif_mengalir', label: 'Naratif Mengalir (untuk executive summary)' },
            ]
          },
          {
            id: 'teks_sumber', label: 'Teks yang Ingin Diringkas',
            placeholder: 'Paste teks panjang di sini. Bisa berupa bab, bagian jurnal, paragraf beruntun, atau artikel...',
            isTextarea: true,
          },
          {
            id: 'aspek_prioritas', label: 'Aspek / Argumen yang Wajib Muncul (opsional)',
            placeholder: 'Contoh: Pastikan temuan utama (nilai koefisien regresi 0,78) dan implikasi praktis tetap ada dalam ringkasan.',
          },
          {
            id: 'konteks_dokumen', label: 'Konteks Dokumen (opsional)',
            placeholder: 'Contoh: Ini adalah Bab 4 skripsi Manajemen — Hasil & Pembahasan. Topik: pengaruh kepemimpinan terhadap kinerja karyawan.',
          },
        ]}
        taskTemplate={i => {
          const tujuanDesc: Record<string, string> = {
            abstrak_jurnal: 'ABSTRAK JURNAL/SKRIPSI: Format IMRAD — Background singkat (1–2 kalimat), Tujuan, Metode, Hasil utama, Kesimpulan/Implikasi. Target: 150–250 kata, satu paragraf padat tanpa subjudul.',
            executive_summary: 'EXECUTIVE SUMMARY: Ringkasan eksekutif yang mencakup latar belakang masalah, pendekatan/solusi, hasil utama, dan rekomendasi. Untuk pembaca non-teknis yang perlu keputusan cepat.',
            ringkasan_bab: 'RINGKASAN BAB: Pertahankan semua argumen utama, definisi kunci, dan temuan penting. Hilangkan elaborasi panjang, pengulangan, dan contoh redundan. Struktur tetap mengikuti alur asli.',
            catatan_belajar: 'CATATAN BELAJAR: Format terstruktur dengan heading per subtopik, poin-poin bullet untuk konsep kunci, definisi singkat, dan contoh esensial. Cocok untuk review dan persiapan ujian.',
            poster_presentasi: 'POIN POSTER/SLIDE: Pecah menjadi poin-poin singkat (3–7 kata per poin) yang bisa langsung masuk ke slide atau poster. Setiap poin harus standalone dan mudah dipahami.',
          };
          const panjangDesc: Record<string, string> = {
            sangat_singkat: '100–200 kata',
            sedang: '250–400 kata',
            mendetail: '500–700 kata',
          };
          return t(`Bertindaklah sebagai Editor Akademis Senior yang ahli dalam kompres dan ekstraksi informasi dari teks ilmiah.

═══════════════════════════════════════════════
IDENTITAS TUGAS
═══════════════════════════════════════════════
Format Output    : ${tujuanDesc[i.tujuan_output || 'ringkasan_bab'] || 'Ringkasan umum'}
Target Panjang   : ${panjangDesc[i.target_panjang || 'sedang'] || i.target_panjang}
Gaya Bahasa      : ${i.gaya_bahasa || 'formal_akademis'}
${i.konteks_dokumen ? `Konteks Dokumen  : ${i.konteks_dokumen}` : ''}
${i.aspek_prioritas ? `Aspek Wajib Muncul: ${i.aspek_prioritas}` : ''}

═══════════════════════════════════════════════
TEKS SUMBER
═══════════════════════════════════════════════
"""
${i.teks_sumber || '[Teks belum diisi]'}
"""

═══════════════════════════════════════════════
PANDUAN MERINGKAS (wajib ikuti semua)
═══════════════════════════════════════════════
A. IDENTIFIKASI DULU:
   → Tentukan argumen utama (main claim) dan sub-argumen pendukungnya
   → Identifikasi data/angka/temuan yang tidak boleh hilang
   → Tandai bagian mana yang elaborasi/pengulangan (bisa dihilangkan)
   → Tentukan struktur logis: apa yang harus disampaikan pertama, kedua, dst.

B. PRINSIP KOMPRES:
   → Gabungkan kalimat yang memiliki makna serupa → 1 kalimat padat
   → Hilangkan frase pembuka panjang dan elaborasi berlebihan
   → Pertahankan terminologi kunci (jangan ganti dengan sinonim umum)
   → Setiap kalimat dalam ringkasan harus menambah nilai baru

C. KUALITAS:
   → Ringkasan harus bisa berdiri sendiri — pembaca tanpa teks asli harus paham
   → Urutan logis harus terjaga: sebab → akibat → implikasi
   → Gunakan kata transisi yang efisien: "Temuan menunjukkan...", "Implikasinya...", "Kesimpulannya..."
   → Hindari copy-paste kalimat asli — reformulasi dengan lebih ringkas

D. LARANGAN:
   ✗ Jangan tambahkan informasi yang tidak ada di teks asli
   ✗ Jangan ubah makna, posisi, atau temuan asli
   ✗ Jangan menghilangkan data numerik penting`);
        }}
        outputFormat={`═══════════════════════════════════════════
HASIL RINGKASAN
═══════════════════════════════════════════
[Versi ringkas yang sudah dioptimasi — langsung bisa digunakan]

─────────────────────────────────────────
CATATAN PENYUNTINGAN
─────────────────────────────────────────
• Apa yang dipertahankan dari teks asli (dan mengapa penting)
• Apa yang dihilangkan (elaborasi/pengulangan)
• Jumlah kata: [X kata] → [Y kata] (efisiensi: Z%)

─────────────────────────────────────────
VERSI ALTERNATIF (opsional)
─────────────────────────────────────────
Jika ada variasi gaya atau panjang yang mungkin lebih sesuai, sajikan sebagai opsi tambahan.`}
      />;

    case 'revisi-teks':
      return <GenericGenerator
        toolId={toolId}
        title="Revisi & Perbaikan Teks Akademis"
        description="Tingkatkan kualitas tulisan dari segi tata bahasa, kohesi, dan keilmiahan."
        tips={[
          "Paste teks asli Anda, pilih fokus revisi, lalu dapatkan versi yang diperbaiki.",
          "Gunakan 'Perbaikan Total' jika teks masih kasar. Gunakan 'Poles Bahasa' jika sudah cukup baik."
        ]}
        fields={[
          {
            id: 'fokus_revisi', label: 'Fokus Revisi',
            type: 'radio', placeholder: '',
            options: [
              { value: 'perbaikan_total', label: 'Perbaikan Total' },
              { value: 'poles_bahasa', label: 'Poles & Perhalus Bahasa' },
              { value: 'koherensi', label: 'Koherensi & Transisi' },
              { value: 'sitasi', label: 'Tambah Placeholder Sitasi' },
            ]
          },
          {
            id: 'teks_asli', label: 'Teks yang Ingin Direvisi',
            placeholder: 'Paste paragraf atau bagian teks yang ingin diperbaiki di sini...',
            isTextarea: true,
          },
          {
            id: 'konteks_tambahan', label: 'Konteks Tambahan (opsional)',
            placeholder: 'Contoh: Ini adalah paragraf latar belakang Bab 1, untuk skripsi ilmu komunikasi...',
          }
        ]}
        taskTemplate={i => t(`Lakukan REVISI teks akademis berikut dengan fokus: ${i.fokus_revisi || 'perbaikan total'}.
Konteks: ${i.konteks_tambahan || 'teks akademis umum'}

TEKS ASLI:
"""
${i.teks_asli || '[teks belum diisi]'}
"""

Tugas:
1. TEKS REVISI — berikan versi teks yang sudah diperbaiki (jangan potong/hilangkan konten inti)
2. CATATAN PERUBAHAN — jelaskan maksimal 5 perubahan signifikan yang dilakukan dan mengapa
3. SARAN TAMBAHAN — apakah ada informasi yang perlu ditambahkan agar teks lebih kuat?`)}
        outputFormat={`1. TEKS REVISI (full paragraf)
2. CATATAN PERUBAHAN (poin-poin singkat)
3. SARAN TAMBAHAN`}
      />;

    case 'checklist-kualitas':
      return <GenericGenerator
        toolId={toolId}
        title="Checklist Kualitas Skripsi"
        description="Verifikasi kelengkapan, konsistensi, dan standar akademis skripsi sebelum diserahkan."
        fields={[
          {
            id: 'tahap', label: 'Tahap yang Ingin Dicek',
            type: 'radio', placeholder: '',
            options: [
              { value: 'proposal_sempro', label: 'Proposal Sempro (Bab 1–3)' },
              { value: 'draft_skripsi', label: 'Draft Skripsi (Bab 1–5)' },
              { value: 'sebelum_sidang', label: 'Sebelum Sidang Akhir' },
            ]
          },
          {
            id: 'kondisi_saat_ini', label: 'Kondisi Skripsi Saat Ini',
            placeholder: 'Contoh: Bab 1-3 sudah selesai, belum ada daftar pustaka, lampiran kuesioner sudah ada...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Buatkan CHECKLIST KUALITAS skripsi untuk tahap: ${i.tahap || 'draft skripsi'}.
Kondisi saat ini: ${i.kondisi_saat_ini || '—'}

Berikan:
1. CHECKLIST KOMPONEN WAJIB — daftar komponen yang harus ada (centang ✅ atau ❌)
2. CHECKLIST KUALITAS KONTEN — kriteria kualitas per bagian (skala: Terpenuhi / Perlu Diperkuat / Belum Ada)
3. CHECKLIST FORMAT — margin, font, spasi, nomor halaman, daftar isi, dll.
4. RED FLAGS — kesalahan umum yang sering menyebabkan revisi dari pembimbing
5. PRIORITAS PERBAIKAN — urutkan dari yang paling penting diperbaiki`)}
      />;

    // ── FINALISASI ───────────────────────────────────────────────────────────
    case 'proposal-lengkap':
      return <GenericGenerator
        toolId={toolId}
        title="Kompilasi Proposal Sempro"
        description="Susun proposal komprehensif (Bab 1–3) yang siap dipresentasikan di seminar proposal."
        fields={[
          {
            id: 'ringkasan_bab1', label: 'Ringkasan Bab 1 (poin-poin utama)',
            placeholder: 'Contoh: Topik: X, Masalah: Y, Tujuan: Z, Manfaat: W',
            isTextarea: true,
          },
          {
            id: 'ringkasan_bab2', label: 'Ringkasan Bab 2 (teori yang digunakan)',
            placeholder: 'Contoh: Teori X (Bandura), Teori Y (Rogers), 8 penelitian terdahulu',
          },
          {
            id: 'ringkasan_bab3', label: 'Ringkasan Bab 3 (metode)',
            placeholder: 'Contoh: Kuantitatif survei, 183 sampel, kuesioner Likert, regresi berganda',
          }
        ]}
        taskTemplate={i => t(`Buatkan EXECUTIVE SUMMARY PROPOSAL PENELITIAN yang komprehensif dan siap dipresentasikan:
Inti Bab 1: ${i.ringkasan_bab1 || '—'}
Inti Bab 2: ${i.ringkasan_bab2 || '—'}
Inti Bab 3: ${i.ringkasan_bab3 || '—'}

Hasilkan:
1. JUDUL LENGKAP (berikan 3 alternatif judul yang baik sesuai kaidah)
2. ABSTRAK PROPOSAL (250 kata: latar belakang + masalah + tujuan + metode + manfaat)
3. RANGKUMAN EKSEKUTIF (1 halaman: isu, gap, tujuan, metode, kontribusi)
4. SLIDE DECK OUTLINE (8–10 slide: judul setiap slide + poin utama)`)}
        outputFormat="1. Judul (3 alternatif) 2. Abstrak 3. Rangkuman Eksekutif 4. Outline Slide Presentasi"
      />;

    case 'simulasi-sempro':
      return <GenericGenerator
        toolId={toolId}
        title="Simulasi Pertanyaan Sempro"
        description="Prediksi pertanyaan penguji seminar proposal dan strategi menjawab secara kompeten."
        badge="Populer"
        tips={[
          "Penguji sempro fokus pada: kelayakan masalah, kualitas teori, dan feasibility metode.",
          "Siapkan jawaban untuk 'Mengapa tidak menggunakan metode X?' dan 'Apa novelty penelitian ini?'"
        ]}
        fields={[
          {
            id: 'judul_penelitian', label: 'Judul / Topik Penelitian',
            placeholder: 'Contoh: Pengaruh Work-Life Balance terhadap Burnout pada Karyawan Milenial',
          },
          {
            id: 'metode_singkat', label: 'Metode Singkat',
            placeholder: 'Contoh: Kuantitatif, survei 150 responden, regresi berganda SPSS',
          },
          {
            id: 'kelemahan', label: 'Kelemahan / Keterbatasan yang Anda Khawatirkan',
            placeholder: 'Contoh: Sampel terlalu sempit, instrumen belum diuji, teori masih satu perspektif',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Simulasikan seminar proposal dengan judul:
"${i.judul_penelitian || 'Judul belum diisi'}"
Metode: ${i.metode_singkat || '—'}
Kelemahan yang saya khawatirkan: ${i.kelemahan || '—'}

Berikan 10 pertanyaan penguji sempro yang paling mungkin ditanyakan, meliputi:
- Pertanyaan tentang urgensi dan novelty
- Pertanyaan kritis tentang teori/kajian pustaka
- Pertanyaan tentang kelayakan metode
- Pertanyaan tentang keterbatasan
- Pertanyaan "jebakan" tentang definisi dan konsep

Untuk setiap pertanyaan:
PERTANYAAN: [teks pertanyaan]
TIPE: [Klarifikasi / Tantangan / Eksplorasi]
STRATEGI JAWABAN: [cara menjawab agar terkesan kompeten, termasuk frasa pembuka yang baik]`)}
        outputFormat="10 pertanyaan masing-masing dengan: Pertanyaan | Tipe | Strategi Jawaban"
      />;

    case 'simulasi-sidang':
      return <GenericGenerator
        toolId={toolId}
        title="Simulasi Sidang Akhir"
        description="Persiapan komprehensif untuk sidang skripsi: pertanyaan sulit, strategi defensi, dan manajemen tekanan."
        fields={[
          {
            id: 'judul', label: 'Judul Skripsi',
            placeholder: 'Contoh: Analisis Pengaruh X, Y, Z terhadap W pada Perusahaan...',
          },
          {
            id: 'temuan_kontroversial', label: 'Temuan yang Mungkin Diperdebatkan',
            placeholder: 'Contoh: H2 ditolak, sampel tidak representatif, ada outlier yang tidak dijelaskan',
            isTextarea: true,
          },
          {
            id: 'tipe_sidang', label: 'Tipe Sidang',
            type: 'radio', placeholder: '',
            options: [
              { value: 'sidang_skripsi_s1', label: 'Sidang Skripsi S1' },
              { value: 'sidang_tesis_s2', label: 'Sidang Tesis S2' },
              { value: 'ujian_komprehensif', label: 'Ujian Komprehensif' },
            ]
          }
        ]}
        taskTemplate={i => t(`Bantu saya mempersiapkan ${i.tipe_sidang || 'sidang skripsi'} untuk judul:
"${i.judul || '—'}"
Temuan yang mungkin diperdebatkan: ${i.temuan_kontroversial || '—'}

Berikan:
1. 12 PERTANYAAN SIDANG PALING SULIT (termasuk 3 "pertanyaan jebakan" tentang metodologi)
   Format: [Pertanyaan] + [Mengapa Penguji Menanyakan Ini] + [Strategi Jawaban Ideal]
2. TEMPLATE PEMBUKAAN PRESENTASI SINGKAT (2 menit, menarik dan percaya diri)
3. KALIMAT STANDAR untuk situasi tidak tahu jawaban: cara merespons jujur tapi tetap profesional
4. TIPS MANAJEMEN TEKANAN: 5 strategi mental untuk tetap tenang saat sidang`)}
        outputFormat="Bagian 1: 12 pertanyaan + strategi. Bagian 2: Template pembukaan. Bagian 3-4: Kalimat & tips."
      />;

    case 'panduan-docx':
      return <GenericGenerator
        toolId={toolId}
        title="Panduan Format DOCX Skripsi"
        description="Prompt untuk memformat naskah sesuai standar A4, TNR 12, margin 4/3/3/3, spasi 1.5."
        fields={[
          {
            id: 'bagian_format', label: 'Bagian yang Perlu Diformat',
            type: 'radio', placeholder: '',
            options: [
              { value: 'seluruh_dokumen', label: 'Seluruh Dokumen' },
              { value: 'heading_saja', label: 'Heading & Hierarki' },
              { value: 'daftar_pustaka', label: 'Daftar Pustaka' },
              { value: 'tabel_gambar', label: 'Tabel & Gambar' },
            ]
          },
          {
            id: 'kebutuhan_khusus', label: 'Kebutuhan / Catatan Khusus',
            placeholder: 'Contoh: Kampus saya menggunakan margin 4/3/3/3, spasi 1.5 untuk body, 1.0 untuk kutipan panjang',
          }
        ]}
        taskTemplate={i => t(`Berikan panduan lengkap dan prompt AI untuk memformat ${i.bagian_format || 'seluruh dokumen'} skripsi ke standar akademis Indonesia:
Kebutuhan khusus: ${i.kebutuhan_khusus || 'standar umum'}

Berikan:
1. SPESIFIKASI FORMAT LENGKAP:
   - Kertas: A4, orientasi Portrait
   - Margin: Kiri 4cm, Kanan 3cm, Atas 3cm, Bawah 3cm
   - Font Body: Times New Roman 12pt
   - Spasi Body: 1,5 baris | Spasi Kutipan Panjang: 1,0 baris
   - Heading BAB: TNR 14pt, Bold, Kapital, Tengah
   - Sub-bab 1.1: TNR 12pt, Bold, kiri
   - Sub-subbab 1.1.1: TNR 12pt, Bold, Italic, kiri
   - Penomoran halaman: awal romawi kecil, isi angka Arab
2. INSTRUKSI WORD STEP-BY-STEP untuk menerapkan format ini
3. PROMPT AI untuk minta AI merapikan satu bagian dokumen sesuai format ini`)}
      />;

    // ── JURNAL TOOLS ─────────────────────────────────────────────────────────
    case 'jurnal-topik':
      return <GenericGenerator
        toolId={toolId}
        title="Pencarian Topik Jurnal dengan Novelty"
        description="Temukan topik artikel jurnal yang memiliki kebaruan dan kontribusi yang jelas."
        badge="Mulai di sini"
        fields={[
          {
            id: 'bidang', label: 'Bidang / Sub-bidang Ilmu',
            placeholder: 'Contoh: Manajemen SDM, Pendidikan STEM, Kesehatan Masyarakat',
          },
          {
            id: 'keahlian', label: 'Data / Keahlian yang Anda Miliki',
            placeholder: 'Contoh: Akses ke data perusahaan startup, pengalaman mengajar 3 tahun, data survey 200 responden',
            isTextarea: true,
          },
          {
            id: 'target_jurnal', label: 'Target Jurnal (opsional)',
            placeholder: 'Contoh: Jurnal Sinta 2 Indonesia, Scopus Q3 bidang education',
          }
        ]}
        taskTemplate={i => t(`Bantu saya menemukan topik artikel jurnal yang memiliki novelty tinggi:
Bidang: ${i.bidang || '—'}
Aset/Keahlian saya: ${i.keahlian || '—'}
Target jurnal: ${i.target_jurnal || 'jurnal terindeks nasional'}

Berikan:
1. 5 IDE TOPIK dengan tingkat novelty berbeda (dari incremental sampai disruptive)
   Format: [Judul Draft] | [Novelty/Kontribusi] | [Tingkat Kesulitan] | [Estimasi Waktu Penelitian]
2. Untuk topik terbaik: OUTLINE SINGKAT struktur IMRaD
3. STRATEGI PENCARIAN LITERATUR: 5 keyword Boolean untuk database Scopus/WoS`)}
      />;

    case 'jurnal-gap':
      return <GenericGenerator
        toolId={toolId}
        title="Literature Gap Analysis untuk Jurnal"
        description="Identifikasi celah dari literatur yang ada untuk membangun justifikasi penelitian."
        fields={[
          {
            id: 'topik', label: 'Topik Penelitian',
            placeholder: 'Contoh: Dampak AI terhadap pekerjaan kreatif',
          },
          {
            id: 'literatur_yang_ada', label: 'Ringkasan Literatur yang Sudah Anda Baca',
            placeholder: 'Contoh: Smith (2022) fokus di negara maju. Zhang (2023) hanya lihat desainer grafis. Belum ada yang...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya mengidentifikasi literature gap untuk:
Topik: ${i.topik || '—'}
Literatur yang sudah ada: ${i.literatur_yang_ada || '—'}

Berikan:
1. PETA LITERATUR: kluster penelitian yang sudah ada (oleh siapa, fokus apa)
2. IDENTIFIKASI GAP: 3–4 celah spesifik (metodologis, kontekstual, konseptual, atau temporal)
3. POSISI PENELITIAN ANDA: kalimat "The present study aims to fill the gap by…"
4. PARAGRAF JUSTIFIKASI NOVELTY yang bisa langsung dimasukkan di Introduction`)}
      />;

    case 'imrad-intro':
      return <GenericGenerator
        toolId={toolId}
        title="Introduction — IMRaD"
        description="Tulis Introduction jurnal: background, research gap, tujuan, dan kontribusi penelitian."
        fields={[
          {
            id: 'topik_singkat', label: 'Topik & Konteks Penelitian',
            placeholder: 'Contoh: Efektivitas pembelajaran berbasis game untuk meningkatkan literasi sains siswa SMP',
          },
          {
            id: 'gap_singkat', label: 'Research Gap Utama',
            placeholder: 'Contoh: Penelitian sebelumnya belum menguji efek jangka panjang dan konteks Indonesia',
          },
          {
            id: 'tujuan', label: 'Tujuan / Research Objective',
            placeholder: 'Contoh: Menguji efektivitas X terhadap Y dalam konteks Z',
          }
        ]}
        taskTemplate={i => t(`Tuliskan bagian INTRODUCTION artikel jurnal ilmiah:
Topik: ${i.topik_singkat || '—'}
Research Gap: ${i.gap_singkat || '—'}
Tujuan: ${i.tujuan || '—'}

Gunakan struktur funnel (CARS model - Swales):
1. Move 1 — Establishing Territory: gambar kondisi global/area penelitian (2 paragraf)
2. Move 2 — Establishing Niche: tunjukkan gap/masalah yang belum terselesaikan (1–2 paragraf)
3. Move 3 — Occupying the Niche: state tujuan, kontribusi, dan struktur artikel ini (1 paragraf)

Total: 400–600 kata. Sertakan placeholder sitasi [Author, Year].`)}
        outputFormat="Struktur 3-Move Introduction, total 400–600 kata, dengan placeholder sitasi."
      />;

    case 'imrad-methods':
      return <GenericGenerator
        toolId={toolId}
        title="Methods — IMRaD"
        description="Tulis bagian Methods yang reproducible, detail, dan sesuai standar jurnal internasional."
        fields={[
          {
            id: 'desain', label: 'Research Design',
            placeholder: 'Contoh: Quasi-experimental, pre-post test with control group',
          },
          {
            id: 'partisipan', label: 'Participants / Sample',
            placeholder: 'Contoh: 60 undergraduate students, purposive sampling, inclusion criteria: ...',
          },
          {
            id: 'instrumen', label: 'Instruments & Measures',
            placeholder: 'Contoh: Validated 20-item Likert scale (α=0.87), adapted from Smith (2019)',
          },
          {
            id: 'prosedur_analisis', label: 'Procedure & Analysis',
            placeholder: 'Contoh: 8-week intervention, ANOVA with post-hoc Tukey, SPSS v.26',
          }
        ]}
        taskTemplate={i => t(`Write the METHODS section of a journal article:
Design: ${i.desain || '—'}
Participants: ${i.partisipan || '—'}
Instruments: ${i.instrumen || '—'}
Procedure & Analysis: ${i.prosedur_analisis || '—'}

Write subsections:
2.1 Research Design and Setting
2.2 Participants / Data Sources
2.3 Instruments and Measures (include reliability info if provided)
2.4 Procedure / Data Collection
2.5 Data Analysis

Each subsection: 2–3 sentences minimum. Use passive voice where appropriate for objectivity. Total: 300–500 words.`)}
      />;

    case 'imrad-results':
      return <GenericGenerator
        toolId={toolId}
        title="Results — IMRaD"
        description="Sajikan temuan secara objektif, terstruktur, dan informatif."
        fields={[
          {
            id: 'temuan_data', label: 'Ringkasan Data / Temuan',
            placeholder: 'Contoh: Group A mean=78.5 (SD=6.2), Group B mean=65.3 (SD=7.1), F(1,58)=42.3, p<.001, η²=.42',
            isTextarea: true,
          },
          {
            id: 'hipotesis_teruji', label: 'Hipotesis yang Diuji',
            placeholder: 'Contoh: H1: Game-based learning meningkatkan skor sains (supported). H2: tidak ada efek jender (not supported)',
            isTextarea: false,
          }
        ]}
        taskTemplate={i => t(`Write the RESULTS section for a journal article:
Data/Findings: ${i.temuan_data || '—'}
Hypotheses tested: ${i.hipotesis_teruji || '—'}

Present results with:
1. Brief description of sample characteristics
2. Main findings organized by research questions/hypotheses
3. Statistical values in APA format: F(df1,df2)=X, p=.XXX, effect size
4. Mention tables/figures as needed: "As shown in Table 1…"
5. NO interpretation (save for Discussion)

Total: 300–400 words.`)}
      />;

    case 'imrad-discussion':
      return <GenericGenerator
        toolId={toolId}
        title="Discussion — IMRaD"
        description="Interpretasikan, bandingkan, dan implikasikan temuan penelitian."
        fields={[
          {
            id: 'temuan_kunci', label: 'Temuan Kunci yang Perlu Diinterpretasikan',
            placeholder: 'Contoh: Intervensi berhasil meningkatkan skor (effect size besar), perbedaan jender tidak signifikan',
            isTextarea: true,
          },
          {
            id: 'literatur_komparasi', label: 'Penelitian Sebelumnya untuk Dibandingkan',
            placeholder: 'Contoh: Sejalan dengan Smith (2022). Berbeda dengan Zhang (2021) yang menemukan...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Write the DISCUSSION section for a journal article:
Key findings: ${i.temuan_kunci || '—'}
Comparison literature: ${i.literatur_komparasi || '—'}

Follow this structure:
1. Restate most important finding (1 sentence — no new data)
2. Interpretation — WHY did these results occur? (theoretical explanation)
3. Comparison with prior literature (align & contrast, using [Author, Year])
4. Theoretical contribution — what does this add to the field?
5. Practical implications (2–3 actionable recommendations)
6. Limitations (2–3 honest limitations)
7. Future research directions (2–3 suggestions)

Total: 500–700 words.`)}
      />;

    case 'imrad-conclusion':
      return <GenericGenerator
        toolId={toolId}
        title="Conclusion & Abstract — IMRaD"
        description="Tulis kesimpulan yang kuat dan abstrak bilingual siap submit."
        fields={[
          {
            id: 'tujuan_awal', label: 'Tujuan Penelitian (dari Introduction)',
            placeholder: 'Contoh: This study aimed to examine the effectiveness of X on Y in context Z',
          },
          {
            id: 'temuan_kunci', label: 'Temuan Kunci (1–3 poin)',
            placeholder: 'Contoh: (1) X significantly improved Y. (2) No gender difference. (3) Effect size was large.',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Write CONCLUSION and ABSTRACT for a journal article:
Objective: ${i.tujuan_awal || '—'}
Key findings: ${i.temuan_kunci || '—'}

1. CONCLUSION (150–200 words):
   - What was studied
   - Main findings (answer the research objectives)
   - Contribution and implications
   - Closing sentence about significance

2. ABSTRACT IN ENGLISH (200–250 words):
   Background | Objective | Methods | Results | Conclusion | Keywords (5)

3. ABSTRAK DALAM BAHASA INDONESIA (200–250 kata):
   Latar Belakang | Tujuan | Metode | Hasil | Kesimpulan | Kata Kunci (5)`)}
        outputFormat="1. Conclusion 2. Abstract (English) 3. Abstrak (Indonesian)"
      />;

    case 'response-reviewer':
      return <GenericGenerator
        toolId={toolId}
        title="Response to Reviewer"
        description="Balas komentar reviewer secara profesional, sistematis, dan persuasif."
        badge="Penting"
        tips={[
          "Selalu berterima kasih kepada reviewer meski kritiknya keras.",
          "Untuk setiap komentar: Acknowledge → Explain → Show change → Point to manuscript.",
        ]}
        fields={[
          {
            id: 'komentar_reviewer', label: 'Komentar Reviewer (paste di sini)',
            placeholder: 'Reviewer 1, Comment 1: The sample size seems insufficient...\nReviewer 1, Comment 2: The theoretical framework...',
            isTextarea: true,
          },
          {
            id: 'keputusan_editor', label: 'Keputusan Editor',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Major Revision', label: 'Major Revision' },
              { value: 'Minor Revision', label: 'Minor Revision' },
              { value: 'Revise & Resubmit', label: 'Revise & Resubmit' },
            ]
          }
        ]}
        taskTemplate={i => t(`Help me write a professional "Response to Reviewers" letter for a ${i.keputusan_editor || 'Major Revision'}.

REVIEWER COMMENTS:
${i.komentar_reviewer || '[reviewer comments not provided]'}

For each comment, provide:
COMMENT [number]: [quote the comment]
RESPONSE: [3–4 sentence response: thank the reviewer, explain your decision to accept/reject the suggestion, describe what change was made, cite manuscript location]
MANUSCRIPT CHANGE: [exact change made or "No change — explanation"]

Start with a professional cover letter paragraph thanking the editors and reviewers.`)}
      />;

    case 'jurnal-abstrak':
      return <GenericGenerator
        toolId={toolId}
        title="Poles Abstrak Jurnal"
        description="Perbaiki abstrak agar memenuhi standar kualitas jurnal terindeks Scopus/Sinta."
        fields={[
          {
            id: 'abstrak_asli', label: 'Abstrak Asli',
            placeholder: 'Paste abstrak jurnal Anda di sini...',
            isTextarea: true,
          },
          {
            id: 'target_jurnal', label: 'Target Jurnal',
            placeholder: 'Contoh: International Journal of Education, Scopus Q2',
          }
        ]}
        taskTemplate={i => t(`Perbaiki abstrak jurnal berikut untuk memenuhi standar ${i.target_jurnal || 'jurnal internasional terindeks'}:

ABSTRAK ASLI:
"${i.abstrak_asli || '[abstrak belum diisi]'}"

Berikan:
1. ANALISIS ABSTRAK ASLI: identifikasi kekurangan (komponen yang hilang, kalimat yang tidak jelas)
2. ABSTRAK YANG DIPERBAIKI (200–250 kata): harus mengandung Background, Gap, Objective, Method, Results, Conclusion, Keywords
3. VERSI BAHASA INDONESIA (jika abstrak asli dalam bahasa Inggris, atau sebaliknya)`)}
      />;

    case 'jurnal-cover-letter':
      return <GenericGenerator
        toolId={toolId}
        title="Cover Letter ke Editor Jurnal"
        description="Tulis cover letter profesional yang meningkatkan peluang artikel diterima."
        fields={[
          {
            id: 'judul_artikel', label: 'Judul Artikel',
            placeholder: 'Contoh: The Effect of Game-Based Learning on Science Literacy...',
          },
          {
            id: 'nama_jurnal', label: 'Nama Jurnal Tujuan',
            placeholder: 'Contoh: Journal of Science Education and Technology',
          },
          {
            id: 'novelty_singkat', label: 'Novelty / Kontribusi Utama (2–3 kalimat)',
            placeholder: 'Contoh: This study is the first to examine X in the context of Y...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Write a professional cover letter for manuscript submission:
Article: "${i.judul_artikel || '—'}"
Journal: ${i.nama_jurnal || '—'}
Novelty: ${i.novelty_singkat || '—'}

Include:
1. Opening: why this journal is appropriate for the manuscript
2. Brief abstract-like summary (3–4 sentences)
3. Statement of novelty and contribution to the field
4. Confirmation of ethical compliance (no plagiarism, not under review elsewhere)
5. Professional closing

Tone: Formal, confident, concise (300–400 words)`)}
      />;

    case 'jurnal-checklist':
      return <GenericGenerator
        toolId={toolId}
        title="Submission Checklist Jurnal"
        description="Verifikasi semua persyaratan sebelum submit ke jurnal agar tidak ditolak tanpa review."
        fields={[
          {
            id: 'jurnal_target', label: 'Jurnal Target',
            placeholder: 'Contoh: Jurnal Pendidikan Indonesia (Sinta 2), atau nama jurnal Scopus',
          },
          {
            id: 'status_naskah', label: 'Status Naskah Saat Ini',
            placeholder: 'Contoh: IMRaD lengkap, belum ada supplementary, referensi belum dicek ulang',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Buatkan submission checklist komprehensif untuk ${i.jurnal_target || 'jurnal ilmiah'}:
Status naskah: ${i.status_naskah || '—'}

Berikan checklist mencakup:
1. FORMAT NASKAH (font, margin, spasi, word count, heading style)
2. KONTEN WAJIB (abstrak, kata kunci, acknowledgment, conflict of interest, ethical statement)
3. REFERENSI (jumlah, gaya sitasi, kemutakhiran)
4. FILE SUBMISSION (file naskah, cover letter, supplementary, author info)
5. PLAGIARISM (batas toleransi, software yang disarankan)
6. RED FLAGS UMUM yang menyebabkan desk rejection`)}
      />;

    // ── PROPOSAL TOOLS ───────────────────────────────────────────────────────
    case 'proposal-latar':
      return <GenericGenerator
        toolId={toolId}
        title="Latar Belakang Urgensi Proposal"
        description="Bangun argumen mengapa penelitian ini penting dan perlu didanai sekarang."
        badge="Mulai di sini"
        fields={[
          {
            id: 'masalah', label: 'Masalah yang Ditangani',
            placeholder: 'Contoh: Tingginya angka stunting di daerah terpencil akibat kurangnya akses informasi gizi',
            isTextarea: true,
          },
          {
            id: 'urgensi', label: 'Mengapa Harus Sekarang?',
            placeholder: 'Contoh: Target SDGs 2030, program pemerintah X, data terbaru menunjukkan peningkatan masalah',
          },
          {
            id: 'target_funder', label: 'Lembaga Pemberi Dana (Target)',
            placeholder: 'Contoh: Kemdikbud (Hibah Riset), BRIN, Kemenkes, LSM Internasional',
          }
        ]}
        taskTemplate={i => t(`Tuliskan Latar Belakang Proposal Penelitian dengan fokus URGENSI:
Masalah: ${i.masalah || '—'}
Urgensi waktu: ${i.urgensi || '—'}
Target funder: ${i.target_funder || 'lembaga akademis/pemerintah'}

Tulis 4–5 paragraf yang:
1. Gambarkan skala masalah (data kuantitatif global → nasional → lokal)
2. Tunjukkan dampak negatif jika masalah tidak ditangani
3. Jelaskan mengapa solusi yang ada belum cukup (gap intervensi)
4. Tunjukkan mengapa tim peneliti ini yang tepat untuk menanganinya
5. Tegaskan urgensi waktu dan relevansi dengan prioritas funder`)}
      />;

    case 'proposal-gap':
      return <GenericGenerator
        toolId={toolId}
        title="Research Gap & Novelty Proposal"
        description="Tunjukkan kebaruan penelitian dan celah yang belum diisi oleh penelitian sebelumnya."
        fields={[
          {
            id: 'topik', label: 'Topik Penelitian',
            placeholder: 'Contoh: Intervensi berbasis komunitas untuk mengurangi stunting',
          },
          {
            id: 'penelitian_ada', label: 'Penelitian yang Sudah Ada',
            placeholder: 'Contoh: Penelitian terdahulu hanya fokus pada program pemerintah, belum ada yang menguji pendekatan komunitas organik',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya memformulasikan Research Gap dan Novelty untuk proposal:
Topik: ${i.topik || '—'}
Penelitian yang ada: ${i.penelitian_ada || '—'}

Berikan:
1. ANALISIS GAP: 3 jenis gap (metodologis / kontekstual / konseptual) yang membuka ruang penelitian ini
2. PERNYATAAN NOVELTY (2–3 kalimat tajam): apa yang belum pernah dilakukan sebelumnya
3. KONTRIBUSI PENELITIAN: dampak ilmiah (terhadap teori) dan praktis (terhadap kebijakan/masyarakat)
4. PARAGRAF "STATE OF THE ART" siap pakai untuk dimasukkan di proposal`)}
      />;

    case 'proposal-timeline':
      return <GenericGenerator
        toolId={toolId}
        title="Timeline Penelitian"
        description="Buat jadwal penelitian yang realistis dan detail sesuai durasi yang ditetapkan funder."
        fields={[
          {
            id: 'durasi', label: 'Durasi Penelitian',
            type: 'radio', placeholder: '',
            options: [
              { value: '6 bulan', label: '6 Bulan' },
              { value: '1 tahun', label: '1 Tahun' },
              { value: '2 tahun', label: '2 Tahun' },
              { value: '3 tahun', label: '3 Tahun' },
            ]
          },
          {
            id: 'metode_penelitian', label: 'Metode Penelitian',
            placeholder: 'Contoh: Survei + analisis statistik, atau Eksperimen lapangan + FGD',
          }
        ]}
        taskTemplate={i => t(`Buatkan timeline penelitian ${i.durasi || '1 tahun'} untuk:
Metode: ${i.metode_penelitian || '—'}

Format tabel Gantt chart dengan kolom:
Kegiatan | Bulan 1 | Bulan 2 | ... dst

Kegiatan harus mencakup:
- Persiapan (studi literatur, perizinan, instrumen)
- Pengumpulan data
- Analisis data
- Penulisan laporan
- Diseminasi (seminar, publikasi)
- Luaran spesifik per tahap

Juga berikan narasi justifikasi timeline.`)}
        outputFormat="Tabel Gantt + Narasi Justifikasi Timeline"
      />;

    case 'proposal-luaran':
      return <GenericGenerator
        toolId={toolId}
        title="Target Luaran Penelitian"
        description="Definisikan luaran wajib dan tambahan yang realistis sesuai ekspektasi funder."
        fields={[
          {
            id: 'jenis_hibah', label: 'Jenis Hibah / Skema',
            placeholder: 'Contoh: Penelitian Dasar Unggulan (PDU), Hibah Brin, Penelitian Terapan',
          },
          {
            id: 'resources', label: 'Kapasitas Tim',
            placeholder: 'Contoh: 2 dosen, 3 mahasiswa S2, akses laboratorium, jaringan industri',
          }
        ]}
        taskTemplate={i => t(`Bantu saya merancang Target Luaran Penelitian untuk ${i.jenis_hibah || 'hibah penelitian'}:
Kapasitas tim: ${i.resources || '—'}

Susun:
1. LUARAN WAJIB sesuai skema hibah (artikel jurnal, laporan, prototipe, dll)
2. LUARAN TAMBAHAN (HKI, buku, modul, kebijakan rekomendasi)
3. INDIKATOR KEBERHASILAN per luaran (terukur dan spesifik)
4. TARGET JURNAL untuk publikasi (nama jurnal, level Sinta/Scopus)
5. STRATEGI DISEMINASI (seminar, workshop, media)`)}
      />;

    case 'proposal-anggaran':
      return <GenericGenerator
        toolId={toolId}
        title="Justifikasi Anggaran Penelitian"
        description="Buat rincian anggaran yang logis, terperinci, dan mudah disetujui reviewer."
        fields={[
          {
            id: 'total_anggaran', label: 'Total Anggaran yang Diajukan',
            placeholder: 'Contoh: Rp 50.000.000 atau Rp 200.000.000',
          },
          {
            id: 'komponen', label: 'Komponen Biaya Utama',
            placeholder: 'Contoh: Survey lapangan ke 3 kota, uji lab, honorarium RA, pembelian bahan habis pakai',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya menyusun justifikasi anggaran penelitian:
Total Anggaran: ${i.total_anggaran || '—'}
Komponen Utama: ${i.komponen || '—'}

Berikan:
1. TABEL RINCIAN ANGGARAN dengan kolom: No | Komponen | Volume | Satuan | Harga Satuan | Total
   Kategorikan ke: (a) Personalia, (b) Bahan Habis Pakai, (c) Perjalanan, (d) Sewa/Jasa
2. JUSTIFIKASI NARATIF per kategori: mengapa biaya ini diperlukan dan wajar
3. PROPORSI YANG DISARANKAN (% per kategori sesuai standar umum hibah)
4. TIPS agar anggaran lebih mudah disetujui reviewer`)}
      />;

    // ── FIKSI TOOLS ──────────────────────────────────────────────────────────
    case 'generator-premis':
      return <GenericGenerator
        toolId={toolId}
        title="Generator Premis Cerita"
        description="Temukan ide cerita unik dengan konflik sentral yang kuat dan relevan."
        badge="Mulai di sini"
        fields={[
          {
            id: 'genre', label: 'Genre Utama',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Thriller Psikologis', label: 'Thriller' },
              { value: 'Romansa Kontemporer', label: 'Romansa' },
              { value: 'Fantasi', label: 'Fantasi' },
              { value: 'Fiksi Ilmiah', label: 'Sci-Fi' },
              { value: 'Horor', label: 'Horor' },
              { value: 'Slice of Life', label: 'Slice of Life' },
            ]
          },
          {
            id: 'tema', label: 'Tema / Isu yang Ingin Dieksplorasi',
            placeholder: 'Contoh: identitas, pengkhianatan, keluarga disfungsional, teknologi vs humanitas',
          },
          {
            id: 'inspirasi', label: 'Inspirasi / Elemen Khusus (opsional)',
            placeholder: 'Contoh: Setting Indonesia 2040, karakter perempuan usia 30-an, unsur folklore Jawa',
          }
        ]}
        taskTemplate={i => t(`Berikan 5 PREMIS CERITA ${i.genre || 'fiksi'} yang unik dan powerful:
Tema yang ingin dieksplorasi: ${i.tema || 'bebas'}
Elemen khusus: ${i.inspirasi || 'tidak ada'}

Untuk setiap premis:
PREMIS [n]: [1–2 kalimat deskripsi inti cerita]
KONFLIK SENTRAL: [kalimat 1: apa yang dipertaruhkan?]
HOOK: [mengapa pembaca tidak bisa berhenti baca?]
POTENSI TEMA: [apa makna atau pesan yang bisa digali?]
TINGKAT KESULITAN PENULISAN: [Pemula / Menengah / Mahir]

Setelah 5 premis, rekomendasikan premis terbaik untuk saya beserta alasannya.`)}
      />;

    case 'logline-builder':
      return <GenericGenerator
        toolId={toolId}
        title="Logline Builder"
        description="Rangkum seluruh cerita dalam 1–2 kalimat yang langsung membuat orang ingin membaca."
        tips={[
          "Logline terbaik mengandung: Protagonis + Tujuan + Antagonis/Hambatan + Taruhan.",
          "Hindari nama karakter—gunakan identitas: 'seorang detektif tua', 'mahasiswi ambisius'.",
        ]}
        fields={[
          {
            id: 'premis', label: 'Premis / Sinopsis Singkat',
            placeholder: 'Ceritakan ide cerita Anda secara bebas...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya membuat LOGLINE dari cerita ini:
"${i.premis || '[premis belum diisi]'}"

Berikan:
1. 3 VERSI LOGLINE (masing-masing 1–2 kalimat, berbeda pendekatan: emosional, aksi, misteri)
2. Analisis KEKUATAN dan KELEMAHAN masing-masing logline
3. LOGLINE TERBAIK dengan penjelasan mengapa paling efektif
4. ELEVATOR PITCH (30 detik verbal version): cara cerita cerita ini ke orang yang baru kenal`)}
      />;

    case 'genre-tone':
      return <GenericGenerator
        toolId={toolId}
        title="Tone, Genre & Target Pembaca"
        description="Tentukan DNA cerita Anda: suasana, gaya bahasa, dan siapa yang ingin Anda jangkau."
        fields={[
          {
            id: 'cerita_singkat', label: 'Cerita / Premis Singkat',
            placeholder: 'Contoh: Kisah tentang seorang ahli kriptografi yang menemukan pesan tersembunyi di balik lukisan modern',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Analisis dan rekomendasikan DNA cerita berikut:
"${i.cerita_singkat || '—'}"

Berikan:
1. REKOMENDASI GENRE UTAMA + SUB-GENRE (contoh: Literary Fiction / Psychological Thriller)
2. TONE & MOOD SPECTRUM: dari gelap-terang, serius-ringan, intim-epik — posisikan cerita ini di mana
3. TARGET PEMBACA PRIMER: demografi, minat, preferensi baca
4. COMPARATIVE TITLES: 3 novel/film yang mirip ("Jika kamu suka X, kamu akan suka cerita ini")
5. GAYA BAHASA yang disarankan: POV, tense, sentence rhythm, level vocabulary`)}
      />;

    case 'arketip-karakter':
      return <ArketipKarakter />;

    case 'profil-tokoh':
      return <GenericGenerator
        toolId={toolId}
        title="Profil Tokoh Utama (Protagonis)"
        description="Gali karakter yang multidimensional—motivasi, luka batin, kelemahan, dan arc transformasi."
        tips={[
          "Karakter terbaik punya Want (tujuan eksternal) vs Need (kebutuhan internal yang berlawanan).",
          "Kelemahan protagonis harus langsung relevan dengan konflik utama cerita.",
        ]}
        fields={[
          {
            id: 'nama_karakter', label: 'Nama & Identitas Dasar',
            placeholder: 'Contoh: Arya, 28 tahun, analis keuangan, Jakarta',
          },
          {
            id: 'peran', label: 'Peran dalam Cerita',
            placeholder: 'Contoh: Protagonis utama yang harus mengungkap konspirasi sambil menyelamatkan ayahnya',
          },
          {
            id: 'backstory', label: 'Latar Belakang / Trauma (opsional)',
            placeholder: 'Contoh: Ditinggal ibu saat usia 7 tahun, selalu merasa tidak cukup baik',
          }
        ]}
        taskTemplate={i => t(`Bantu saya mengembangkan karakter:
Identitas: ${i.nama_karakter || '—'}
Peran: ${i.peran || '—'}
Backstory: ${i.backstory || 'belum ada'}

Buatkan profil karakter komprehensif:
1. DIMENSI FISIK: penampilan, cara bicara, gesture khas
2. DIMENSI PSIKOLOGIS:
   - WANT: apa yang secara sadar mereka kejar
   - NEED: apa yang sebenarnya mereka butuhkan (sering berlawanan dengan want)
   - FEAR: ketakutan terdalam
   - FLAW: kelemahan karakter yang menjadi hambatan
   - WOUND: luka masa lalu yang membentuk mereka
3. DIMENSI SOSIAL: relasi dengan keluarga, teman, musuh
4. ARC TRANSFORMASI: perubahan apa yang akan dialami dari awal ke akhir cerita?
5. VOICE SAMPLE: contoh 3 dialog khas yang mencerminkan suara unik karakter ini`)}
      />;

    case 'antagonis':
      return <GenericGenerator
        toolId={toolId}
        title="Antagonis & Desain Konflik"
        description="Rancang penentang yang kuat, believable, dan membuat protagonis benar-benar terancam."
        tips={[
          "Antagonis terbaik percaya mereka adalah pahlawan dalam cerita mereka sendiri.",
          "Antagonis yang kuat = protagonis yang kesulitan. Jangan buat antagonis yang terlalu mudah dikalahkan.",
        ]}
        fields={[
          {
            id: 'jenis_antagonis', label: 'Jenis Antagonis',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Antagonis Personal (karakter manusia)', label: 'Karakter Manusia' },
              { value: 'Antagonis Sistem/Institusi', label: 'Sistem/Institusi' },
              { value: 'Antagonis Internal (diri sendiri)', label: 'Internal/Diri Sendiri' },
              { value: 'Antagonis Alam/Supernatural', label: 'Alam/Supernatural' },
            ]
          },
          {
            id: 'konteks_konflik', label: 'Konteks Konflik dengan Protagonis',
            placeholder: 'Contoh: Keduanya menginginkan hal yang sama tapi memiliki nilai berbeda. Atau: antagonis adalah cermin gelap protagonis',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya merancang antagonis ${i.jenis_antagonis || 'karakter manusia'} yang kuat:
Konteks konflik: ${i.konteks_konflik || '—'}

Kembangkan:
1. MOTIVASI ANTAGONIS: mengapa mereka melakukan ini (dari sudut pandang mereka sendiri, logis dan simpatetik)
2. WORLDVIEW: bagaimana mereka melihat dunia berbeda dari protagonis
3. KEKUATAN yang membuat mereka benar-benar mengancam
4. KELEMAHAN tersembunyi (yang bisa dieksploitasi tapi tidak klise)
5. HUBUNGAN dengan protagonis: apa yang mengikat dan apa yang memisahkan mereka?
6. POLA ESKALASI KONFLIK: bagaimana antagonis memperburuk situasi di Act 1, 2, dan 3
7. QUOTE ICONIC: 2–3 kalimat khas yang mencerminkan worldview mereka`)}
      />;

    case 'karakter-pendukung':
      return <GenericGenerator
        toolId={toolId}
        title="Karakter Pendukung & Dinamika Relasi"
        description="Rancang karakter sekunder yang memperkaya dunia cerita dan mempengaruhi protagonist."
        fields={[
          {
            id: 'peran_pendukung', label: 'Peran yang Dibutuhkan',
            placeholder: 'Contoh: Sahabat yang jadi mentor, mentor yang ternyata punya agenda, rival yang akhirnya jadi sekutu',
          },
          {
            id: 'dinamika_utama', label: 'Dinamika dengan Protagonis',
            placeholder: 'Contoh: Teman masa kecil yang kini berbeda jalan, bos yang misterius, adik yang menjadi beban',
          }
        ]}
        taskTemplate={i => t(`Bantu saya merancang karakter pendukung:
Peran: ${i.peran_pendukung || '—'}
Dinamika dengan protagonis: ${i.dinamika_utama || '—'}

Berikan:
1. PROFIL SINGKAT: nama, identitas, peran fungsional dalam plot
2. FUNGSI NARATIF: apa yang mereka "lakukan" untuk cerita (foil, mentor, comic relief, dll)
3. DINAMIKA RELASI: bagaimana relasi ini berkembang dari awal ke akhir
4. ARC SENDIRI: apakah karakter ini punya perubahan sendiri, atau statis?
5. SCENE KUNCI: 2–3 momen penting karakter ini dengan protagonis`)}
      />;

    case 'world-building':
      return <GenericGenerator
        toolId={toolId}
        title="World Building"
        description="Bangun dunia cerita yang konsisten, imajinatif, dan penuh dengan detail yang hidup."
        fields={[
          {
            id: 'setting_dasar', label: 'Setting Dasar',
            type: 'radio', placeholder: '',
            options: [
              { value: 'Dunia Nyata Kontemporer', label: 'Dunia Nyata' },
              { value: 'Dunia Fantasi Sekunder', label: 'Fantasi' },
              { value: 'Fiksi Ilmiah (masa depan)', label: 'Sci-Fi Masa Depan' },
              { value: 'Alternate History', label: 'Sejarah Alternatif' },
              { value: 'Dunia Pasca-Apokalips', label: 'Post-Apokalips' },
            ]
          },
          {
            id: 'elemen_unik', label: 'Elemen Unik / Premis Dunia',
            placeholder: 'Contoh: Dunia di mana kenangan bisa dijual. Atau: Nusantara 2150, laut naik 10 meter',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya membangun dunia untuk cerita ${i.setting_dasar || 'fiksi'}:
Premis unik: ${i.elemen_unik || '—'}

Kembangkan dunia ini dalam aspek-aspek berikut:
1. GEOGRAFI & FISIKA DUNIA: peta konseptual, iklim, batas-batas penting
2. SISTEM KEKUASAAN: pemerintahan, hierarki sosial, konflik antar kekuatan
3. EKONOMI & KEHIDUPAN SEHARI-HARI: bagaimana orang hidup, bekerja, bertahan
4. BUDAYA & TRADISI: kepercayaan, seni, ritual, bahasa/slang unik
5. RULES OF THE WORLD: apa yang bisa dan tidak bisa dilakukan (terutama untuk elemen fantasi/sci-fi)
6. TENSIONS & CONFLICTS: konflik struktural yang built-in dalam dunia ini
7. DETAIL SENSORI: suara, bau, rasa khas dunia ini untuk membuat setting terasa nyata`)}
      />;

    case 'setting-detail':
      return <GenericGenerator
        toolId={toolId}
        title="Detail Setting Adegan"
        description="Rancang latar tempat dan waktu yang imersif untuk satu adegan spesifik."
        fields={[
          {
            id: 'lokasi', label: 'Lokasi Adegan',
            placeholder: 'Contoh: Pasar malam di kota pelabuhan kuno, atau lab penelitian bawah tanah',
          },
          {
            id: 'mood_adegan', label: 'Mood / Atmosfer yang Diinginkan',
            placeholder: 'Contoh: Menegangkan dan klaustrofobik, atau magis dan nostalgis',
          },
          {
            id: 'karakter_hadir', label: 'Karakter yang Ada di Adegan',
            placeholder: 'Contoh: Protagonis baru pertama kali ke sana, merasa asing dan waspada',
          }
        ]}
        taskTemplate={i => t(`Bantu saya menulis DESKRIPSI SETTING yang imersif untuk adegan di:
Lokasi: ${i.lokasi || '—'}
Mood: ${i.mood_adegan || '—'}
Karakter: ${i.karakter_hadir || '—'}

Tulis:
1. DESKRIPSI SETTING (2 paragraf, POV karakter): gunakan sensory details (visual, suara, bau, tekstur, suhu)
2. DETAIL UNIK yang membuat setting ini tak terlupakan (1–2 elemen "worldbuilding")
3. CARA MENGINTEGRASIKAN karakter dengan setting (bukan hanya latar pasif—setting harus bereaksi/mempengaruhi karakter)
4. FORESHADOWING OPTION: elemen setting yang bisa digunakan sebagai simbol atau foreshadowing`)}
      />;

    case 'struktur-3babak':
      return <GenericGenerator
        toolId={toolId}
        title="Struktur 3 Babak"
        description="Rancang kerangka cerita: Setup, Confrontation, Resolution dengan plot points kunci."
        tips={[
          "Act 1 (~25%): perkenalkan dunia dan karakter, akhiri dengan Inciting Incident.",
          "Act 2 (~50%): protagonis berjuang, gagal, belajar, akhiri dengan Dark Night of the Soul.",
          "Act 3 (~25%): klimaks, resolusi, dan new normal.",
        ]}
        fields={[
          {
            id: 'premis', label: 'Premis / Logline Cerita',
            placeholder: 'Contoh: Seorang dokter yang kehilangan ingatannya harus menemukan siapa yang meracuninya sebelum ia mati',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Bantu saya merancang STRUKTUR 3 BABAK untuk:
"${i.premis || '[premis belum diisi]'}"

Breakdown setiap babak:
ACT 1 — SETUP:
- Opening Image & Hook
- Ordinary World
- Inciting Incident
- Debate / Refusal of Call
- Break into Act 2 (Plot Point 1)

ACT 2 — CONFRONTATION:
- Fun & Games / Rising Stakes
- Midpoint (False Victory / False Defeat)
- Bad Guys Close In
- All Is Lost
- Dark Night of the Soul
- Break into Act 3 (Plot Point 2)

ACT 3 — RESOLUTION:
- Climax
- Climactic Moment
- Resolution / Denouement
- Final Image

Untuk setiap beat: [Beat Name]: [Apa yang terjadi — 2–3 kalimat konkret]`)}
      />;

    case 'scene-list':
      return <GenericGenerator
        toolId={toolId}
        title="Scene List"
        description="Buat daftar adegan utama dengan tujuan plot yang jelas untuk setiap adegan."
        fields={[
          {
            id: 'ringkasan_cerita', label: 'Ringkasan Cerita / Outline Kasar',
            placeholder: 'Ceritakan garis besar alur cerita Anda...',
            isTextarea: true,
          },
          {
            id: 'jumlah_bab', label: 'Estimasi Jumlah Bab/Adegan',
            placeholder: 'Contoh: 20 bab, atau novel pendek ~15 adegan',
          }
        ]}
        taskTemplate={i => t(`Buat SCENE LIST untuk:
Ringkasan cerita: ${i.ringkasan_cerita || '—'}
Target: ${i.jumlah_bab || '~20 adegan'}

Untuk setiap adegan gunakan format:
ADEGAN [n]: [Judul Singkat]
LOKASI & WAKTU: [di mana dan kapan]
KARAKTER: [siapa yang hadir]
TUJUAN PLOT: [apa yang harus terjadi secara naratif]
TUJUAN KARAKTER: [apa yang karakter inginkan dalam adegan ini]
KONFLIK: [apa hambatan/ketegangan adegan ini]
ENDING ADEGAN: [bagaimana adegan berakhir — berhasil/gagal/twist]
KONEKSI KE TEMA: [opsional]`)}
      />;

    case 'opening-scene':
      return <GenericGenerator
        toolId={toolId}
        title="Opening Scene"
        description="Tulis adegan pembuka yang langsung menarik perhatian dan memperkenalkan dunia cerita."
        badge="Penting"
        tips={[
          "In medias res: mulai di tengah aksi, bukan di latar belakang.",
          "5 baris pertama menentukan apakah pembaca lanjut atau tidak.",
          "Perkenalkan protagonist, suara/tone, dan stakes dalam 3 halaman pertama.",
        ]}
        fields={[
          {
            id: 'premis', label: 'Premis / Konteks Cerita',
            placeholder: 'Contoh: Thriller tentang jurnalis yang menemukan konspirasi di balik perusahaan farmasi terbesar Indonesia',
          },
          {
            id: 'opening_type', label: 'Tipe Opening yang Diinginkan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'In Medias Res (langsung di aksi)', label: 'In Medias Res' },
              { value: 'Character Intro (perkenalan karakter kuat)', label: 'Character Intro' },
              { value: 'World Building (perkenalan dunia)', label: 'World Building' },
              { value: 'Mystery Hook (pertanyaan langsung)', label: 'Mystery Hook' },
            ]
          },
          {
            id: 'tone', label: 'Tone / Suasana',
            placeholder: 'Contoh: Gelap dan menegangkan, atau hangat tapi dengan undertone melankolis',
          }
        ]}
        taskTemplate={i => t(`Tulis OPENING SCENE (500–800 kata) untuk:
Cerita: ${i.premis || '—'}
Tipe opening: ${i.opening_type || 'In Medias Res'}
Tone: ${i.tone || '—'}

Opening yang kuat harus:
- Mulai dengan kalimat pertama yang menghantam
- Segera perkenalkan protagonis dalam aksi (bukan deskripsi pasif)
- Establish tone dan voice cerita
- Plant sebuah pertanyaan yang membuat pembaca penasaran
- Akhiri adegan pertama dengan hook yang kuat

Setelah menulis opening, berikan:
ANALISIS: 3 pilihan kalimat pertama alternatif dengan efek yang berbeda`)}
      />;

    case 'dialogue-workshop':
      return <GenericGenerator
        toolId={toolId}
        title="Dialogue Workshop"
        description="Tulis dialog natural, penuh subtext, dan mencerminkan kepribadian unik setiap karakter."
        tips={[
          "Dialog terbaik melakukan dua hal sekaligus: maju-plot dan reveal-character.",
          "Orang jarang berkata langsung apa yang mereka maksud—gunakan subtext.",
          "Setiap karakter harus punya 'suara' berbeda yang bisa dikenali tanpa nama.",
        ]}
        fields={[
          {
            id: 'situasi', label: 'Situasi / Konteks Adegan',
            placeholder: 'Contoh: Dua bersaudara yang lama tidak bertemu, bertemu di rumah sakit menjaga ayah yang sekarat',
            isTextarea: true,
          },
          {
            id: 'tujuan_dialog', label: 'Apa yang Harus Dicapai Dialog Ini',
            placeholder: 'Contoh: Kakak mencoba meminta maaf tanpa langsung berkata maaf. Adik belum siap memaafkan tapi juga ingin rujuk.',
          }
        ]}
        taskTemplate={i => t(`Tulis DIALOG untuk adegan:
Situasi: ${i.situasi || '—'}
Tujuan: ${i.tujuan_dialog || '—'}

Tulis dialog 300–500 kata dengan:
- Setiap karakter bicara BERBEDA (ritme, kosakata, cara menghindari topik)
- SUBTEXT kuat — apa yang tidak diucapkan sama pentingnya dengan yang diucapkan
- Stage direction minimal (hindari: "kata A dengan marah", lebih ke dialog itu sendiri yang menunjukkan emosi)
- Natural gaps: interupsi, kalimat tidak selesai, perubahan topik mendadak

Setelah dialog, berikan:
ANALISIS SUBTEXT: apa yang sebenarnya dikatakan vs dipikirkan setiap karakter`)}
      />;

    case 'deskripsi-adegan':
      return <GenericGenerator
        toolId={toolId}
        title="Deskripsi Naratif & Sensory Detail"
        description="Tulis narasi yang imersif dengan detail sensoris yang kaya—bukan sekadar visual."
        fields={[
          {
            id: 'adegan', label: 'Adegan yang Ingin Ditulis',
            placeholder: 'Contoh: Karakter memasuki pasar malam pertama kalinya setelah bertahun-tahun pergi dari kampung halaman',
          },
          {
            id: 'emosi_karakter', label: 'Keadaan Emosi Karakter',
            placeholder: 'Contoh: Nostalgia bercampur kecemasan, takut menemukan sesuatu yang sudah berubah',
          }
        ]}
        taskTemplate={i => t(`Tulis DESKRIPSI NARATIF yang imersif untuk:
Adegan: ${i.adegan || '—'}
Emosi karakter: ${i.emosi_karakter || '—'}

Tulis 2–3 paragraf dengan:
- SEMUA 5 INDERA: visual (warna/gerakan), suara (spesifik, bukan "ramai"), bau (konkret), sentuhan/tekstur, rasa (jika relevan)
- FILTER PERSEPSI karakter: detail apa yang mereka perhatikan dan apa yang mereka abaikan (sesuai emosi mereka)
- INTERNAL MONOLOGUE yang muncul organik dari deskripsi
- Satu METAFORA atau IMAGE yang memorable

Hindari: purple prose, deskripsi yang menghentikan alur, kata sifat berlebihan.`)}
      />;

    case 'consistency-check':
      return <GenericGenerator
        toolId={toolId}
        title="Consistency Check"
        description="Identifikasi inkonsistensi plot, karakter, dan dunia cerita yang perlu diperbaiki."
        fields={[
          {
            id: 'sinopsis', label: 'Sinopsis / Ringkasan Cerita',
            placeholder: 'Ceritakan plot secara kronologis, termasuk detail yang mungkin bertentangan...',
            isTextarea: true,
          },
          {
            id: 'kekhawatiran', label: 'Kekhawatiran / Inkonsistensi yang Sudah Anda Curigai',
            placeholder: 'Contoh: Di bab 3 karakter X belum tahu tentang Y, tapi di bab 7 dia bertindak seolah tahu',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`Lakukan CONSISTENCY CHECK untuk cerita:
Sinopsis: ${i.sinopsis || '—'}
Kekhawatiran: ${i.kekhawatiran || '—'}

Periksa dan laporkan:
1. PLOT HOLES: kejadian yang tidak logis atau tidak memiliki setup yang cukup
2. CHARACTER INCONSISTENCIES: perilaku atau pengetahuan karakter yang bertentangan
3. WORLD-BUILDING INCONSISTENCIES: aturan dunia yang dilanggar
4. TIMELINE ISSUES: kejadian yang tidak cocok secara kronologis
5. CONTINUITY ERRORS: detail kecil yang berubah tanpa penjelasan

Untuk setiap masalah: [Bab/Adegan] + [Masalah] + [Solusi yang Disarankan]`)}
      />;

    case 'pacing-check':
      return <GenericGenerator
        toolId={toolId}
        title="Pacing & Tempo Check"
        description="Evaluasi ritme cerita—bagian mana yang terlalu lambat dan mana yang terlalu terburu-buru."
        fields={[
          {
            id: 'scene_list', label: 'Daftar Adegan / Bab',
            placeholder: 'Tuliskan judul/ringkasan tiap bab secara berurutan...',
            isTextarea: true,
          },
          {
            id: 'masalah_pacing', label: 'Masalah Pacing yang Sudah Anda Rasakan',
            placeholder: 'Contoh: Bab 5–8 terasa sangat lambat, klimaks di bab 20 terlalu terburu-buru',
          }
        ]}
        taskTemplate={i => t(`Evaluasi PACING cerita berdasarkan:
Struktur adegan: ${i.scene_list || '—'}
Masalah yang dirasakan: ${i.masalah_pacing || '—'}

Berikan analisis:
1. PACING DIAGRAM: identifikasi ritme tiap segmen (lambat/sedang/cepat)
2. TENSION ARC: apakah ketegangan naik secara konsisten menuju klimaks?
3. BAGIAN TERLALU LAMBAT: identifikasi dan berikan solusi (potong, kompres, atau tambah konflik)
4. BAGIAN TERLALU CEPAT: identifikasi dan berikan solusi (perlambat, tambah scene transisi)
5. BREATHING ROOM: apakah ada cukup momen tenang di antara momen intens?
6. REKOMENDASI STRUKTURAL: saran konkret untuk meningkatkan pacing secara keseluruhan`)}
      />;

    case 'audit-naskah-fiksi':
      return <AuditNaskahFiksi />;

    case 'audit-naskah-akademik':
      return <AuditNaskahAkademik />;

    case 'julycia-orkestrasi':
      return <JulyciaOrkestrasi />;

    // ── BRAIN DUMP → OUTLINE PENELITIAN ───────────────────────────────────────
    case 'brain-dump':
      return <GenericGenerator
        toolId={toolId}
        title="Brain Dump → Outline Penelitian"
        description="Tuang semua pikiran, catatan kasar, transkripsi diskusi, atau voice note — AI akan mengubahnya menjadi komponen penelitian yang terstruktur dan siap dikerjakan."
        tips={[
          "Terinspirasi dari Notis.ai: buang semua 'busywork' ke AI. Tidak perlu rapi — tulis saja apa yang ada di kepala.",
          "Cocok untuk: transkripsi diskusi dengan dosen, catatan saat baca jurnal, coret-coretan mind map, atau voice note yang sudah ditranskrip.",
          "AI akan mengidentifikasi: topik, gap, RQ, metode, variabel, dan langkah berikutnya — semuanya dari catatan mentah Anda."
        ]}
        fields={[
          {
            id: 'catatan_mentah', label: 'Catatan Mentah / Brain Dump',
            placeholder: `Tulis atau paste apapun — format bebas, tidak perlu rapi!

Contoh:
- jadi aku mau neliti soal burnout di startup, kayaknya banyak yang stress banget apalagi post-pandemi
- baca paper Chen 2022 kayaknya ada gap soal konteks Asia Tenggara belum banyak diteliti
- dosen bilang mending fokus ke startup tahap early stage dulu
- variabel: beban kerja, dukungan atasan, burnout, mungkin moderasi sama usia/gender?
- metode kayaknya survei aja, kalau bisa 100-150 orang
- deadline sempro bulan depan, udah kepikiran judul tapi belum pasti`,
            isTextarea: true,
          },
          {
            id: 'jenis_output', label: 'Apa yang Paling Kamu Butuhkan Sekarang?',
            type: 'radio', placeholder: '',
            options: [
              { value: 'outline_lengkap', label: 'Outline penelitian lengkap (judul, gap, RQ, metode, variabel)' },
              { value: 'langkah_berikutnya', label: 'Langkah konkret yang harus dilakukan selanjutnya' },
              { value: 'pertanyaan_dosen', label: 'Pertanyaan yang perlu ditanyakan ke dosen pembimbing' },
              { value: 'semua', label: 'Semua di atas — ringkasan + outline + langkah + pertanyaan' },
            ]
          },
          {
            id: 'konteks', label: 'Konteks Tambahan (opsional)',
            placeholder: 'Contoh: S1 manajemen, semester 6, target jurnal SINTA 2, pembimbing ketat soal metode kuantitatif',
          }
        ]}
        taskTemplate={i => t(`TUGAS: Ubah catatan mentah / brain dump berikut menjadi outline penelitian yang terstruktur dan actionable.

CATATAN MENTAH:
"""
${i.catatan_mentah || '[catatan belum diisi]'}
"""

Kebutuhan utama: ${i.jenis_output || 'semua'}
Konteks: ${i.konteks || 'tidak ada'}

Instruksi pemrosesan:
1. EKSTRAKSI INFORMASI — Identifikasi semua informasi yang tersembunyi dalam catatan mentah ini:
   - Topik/bidang yang diminati
   - Masalah atau gap yang diidentifikasi
   - Pertanyaan penelitian yang tersirat
   - Variabel/konsep yang disebutkan
   - Metode yang dipertimbangkan
   - Kendala atau batasan yang ada

2. OUTPUT sesuai kebutuhan (${i.jenis_output || 'semua'}):

   A. OUTLINE PENELITIAN TERSTRUKTUR:
      - Judul sementara (2-3 opsi, dari yang paling konservatif ke paling ambisius)
      - Topik & bidang ilmu
      - Latar belakang masalah (3 poin utama)
      - Research gap yang teridentifikasi
      - Rumusan masalah (dalam bentuk pertanyaan)
      - Tujuan penelitian
      - Variabel penelitian (dependen, independen, moderasi jika ada)
      - Pendekatan metodologi yang disarankan
      - Populasi & sampel (estimasi)

   B. LANGKAH BERIKUTNYA (to-do list prioritas):
      - 5-7 langkah konkret yang harus dilakukan, urut dari yang paling mendesak
      - Estimasi waktu per langkah

   C. PERTANYAAN UNTUK DOSEN:
      - 5 pertanyaan terpenting yang perlu dikonfirmasi ke pembimbing

   D. CATATAN PENTING — hal yang perlu diperhatikan / risiko yang teridentifikasi dari catatan ini`)}
        outputFormat={`A. OUTLINE PENELITIAN TERSTRUKTUR
B. LANGKAH BERIKUTNYA (prioritas)
C. PERTANYAAN UNTUK DOSEN
D. CATATAN PENTING & RISIKO`}
      />;

    // ── DEVIL'S ADVOCATE ───────────────────────────────────────────────────────
    case 'devil-advocate':
      return <GenericGenerator
        toolId={toolId}
        title="Devil's Advocate — Tantang Penelitianku"
        description="AI bermain sebagai kritikus keras dan menantang seluruh rencana penelitian Anda dari 5 sudut pandang berbeda — persiapan terbaik sebelum sempro dan sidang."
        tips={[
          "Terinspirasi dari Notis.ai: 'Play devil's advocate on my idea.' Bukan untuk mematahkan semangat — tapi agar penelitian Anda jauh lebih defensible.",
          "Semakin lengkap informasi yang Anda berikan, semakin tajam dan relevan kritik yang akan dihasilkan.",
          "Gunakan hasil ini untuk memperkuat Bab 1 (latar belakang), Bab 3 (metodologi), dan persiapan jawaban sidang."
        ]}
        fields={[
          {
            id: 'judul', label: 'Judul Penelitian',
            placeholder: 'Contoh: Pengaruh Kepemimpinan Transformasional terhadap Kinerja Karyawan dengan Motivasi sebagai Variabel Intervening pada Startup di Jakarta',
          },
          {
            id: 'latar', label: 'Latar Belakang & Masalah (singkat)',
            placeholder: 'Jelaskan: mengapa topik ini penting? Apa masalah yang ingin dipecahkan? Apa research gap yang diisi?',
            isTextarea: true,
          },
          {
            id: 'metode', label: 'Metode & Desain Penelitian',
            placeholder: 'Contoh: Kuantitatif, survei, 150 karyawan startup, purposive sampling, analisis SEM-PLS, instrumen kuesioner Likert',
          },
          {
            id: 'fokus_kritik', label: 'Area yang Paling Ingin Dikritik',
            type: 'radio', placeholder: '',
            options: [
              { value: 'semua', label: 'Semua aspek — kritik menyeluruh' },
              { value: 'relevansi', label: 'Relevansi & urgensi topik' },
              { value: 'metodologi', label: 'Kelemahan metodologi & sampling' },
              { value: 'novelty', label: 'Novelty & kontribusi ilmiah' },
              { value: 'defensibility', label: 'Defensibility saat sidang' },
            ]
          }
        ]}
        taskTemplate={i => t(`TUGAS: Bermain sebagai Devil's Advocate — kritik penelitian berikut dari berbagai sudut pandang yang ketat.

PENELITIAN YANG DIKRITIK:
Judul: ${i.judul || '[judul belum diisi]'}
Latar Belakang: ${i.latar || '[belum ada]'}
Metode: ${i.metode || '[belum ada]'}
Fokus kritik: ${i.fokus_kritik || 'semua'}

INSTRUKSI: Berikan kritik yang konstruktif tapi tajam dari 5 persona berbeda:

---
👨‍⚖️ PERSONA 1 — PENGUJI SIDANG PALING KRITIS
(Dosen senior 20+ tahun pengalaman, paling ketat soal metodologi)
Pertanyaan dan sanggahan terkuat yang akan ia lontarkan (minimal 5):
- [pertanyaan + mengapa itu bermasalah]
Kelemahan fatal yang paling mungkin ia temukan:

---
📚 PERSONA 2 — REVIEWER JURNAL INTERNASIONAL
(Journal reviewer yang skeptis dan standar tinggi)
Alasan ia akan REJECT penelitian ini:
- [poin-poin penolakan]
Apa yang harus diperbaiki agar lolos review:

---
👩‍🏫 PERSONA 3 — DOSEN PEMBIMBING YANG PERFEKSIONIS
(Pembimbing yang selalu meminta revisi, sangat detail)
Revisi yang pasti akan diminta sebelum ACC sempro:
- [list revisi prioritas]

---
🏭 PERSONA 4 — PRAKTISI / PROFESIONAL DI BIDANG INI
(Orang yang bekerja langsung di bidang yang diteliti)
Keberatan dari sudut pandang realitas lapangan:
- [gap antara teori dan praktik nyata]
Pertanyaan tentang relevansi praktis:

---
🔬 PERSONA 5 — METODOLOG / STATISTISI
(Pakar metode penelitian dan analisis data)
Kelemahan methodologis yang serius:
- [issue sampling, validitas, reliabilitas, analisis]
Saran perbaikan metodologi yang spesifik:

---
🛡️ REKOMENDASI FINAL — CARA MEMPERTAHANKAN PENELITIAN INI
Setelah semua kritik di atas, berikan:
1. Argumentasi terkuat untuk menjawab masing-masing persona
2. 3 perubahan paling kritis yang harus dilakukan sekarang
3. Kalimat pembuka sempro yang langsung menangkal kritik utama`)}
        outputFormat={`5 PERSONA KRITIKUS + REKOMENDASI FINAL`}
      />;

    // ── TABEL SINTESIS LITERATUR ───────────────────────────────────────────────
    case 'tabel-sintesis':
      return <GenericGenerator
        toolId={toolId}
        title="Tabel Sintesis Literatur — Penelitian Terdahulu"
        description="Buat tabel perbandingan penelitian terdahulu (seperti tabel di Bab 2) secara otomatis — lengkap dengan kolom metode, sampel, temuan, dan relevansi."
        tips={[
          "Masukkan daftar penelitian yang Anda temukan (minimal 5 penelitian). Bisa dari Google Scholar, SINTA, atau referensi lain.",
          "Semakin detail info yang Anda masukkan (nama penulis, tahun, judul, metode, temuan singkat), semakin akurat tabel yang dihasilkan.",
          "Hasil tabel siap langsung ditempel ke Bab 2 Tinjauan Pustaka atau dapat dijadikan dasar narasi penelitian terdahulu."
        ]}
        fields={[
          {
            id: 'topik', label: 'Topik / Variabel Penelitian Anda',
            placeholder: 'Contoh: Pengaruh Work From Home terhadap Produktivitas Karyawan pada Sektor Perbankan',
          },
          {
            id: 'daftar_studi', label: 'Daftar Penelitian Terdahulu',
            placeholder: `Masukkan info penelitian yang Anda temukan. Format bebas, contoh:
1. Santoso (2021) - WFH dan produktivitas di BUMN, kuantitatif, 120 responden, menemukan WFH meningkatkan produktivitas 23%
2. Pratiwi & Ahmad (2022) - Dampak remote work pada kinerja, mixed method, 80 karyawan + 10 wawancara, WFH efektif dengan syarat infrastruktur memadai
3. Chen et al. (2020) - WFH during COVID, survei 500 workers, produktivitas turun di awal adaptasi, meningkat setelah 3 bulan
...dst (bisa juga cukup judul/penulis/tahun jika belum punya detailnya)`,
            isTextarea: true,
          },
          {
            id: 'kolom_tambahan', label: 'Kolom Tambahan yang Diinginkan (opsional)',
            placeholder: 'Default: No, Penulis & Tahun, Judul, Metode, Sampel, Temuan Utama, Relevansi. Tambahkan jika perlu kolom lain seperti: Jurnal/Sumber, Keterbatasan, Rekomendasi',
          }
        ]}
        taskTemplate={i => t(`TUGAS: Buat Tabel Sintesis Literatur / Tabel Penelitian Terdahulu untuk Bab 2 Tinjauan Pustaka.

Topik penelitian saya: ${i.topik || '—'}

Daftar penelitian terdahulu yang saya temukan:
"""
${i.daftar_studi || '[daftar belum diisi]'}
"""

${i.kolom_tambahan ? `Kolom tambahan yang diminta: ${i.kolom_tambahan}` : ''}

INSTRUKSI:
1. Buat tabel dengan kolom: No | Penulis & Tahun | Judul Singkat | Metode Penelitian | Sampel/Subjek | Temuan Utama | Persamaan dengan Penelitian Saya | Perbedaan / Kebaruan Penelitian Saya
2. Jika informasi tidak tersedia dari daftar yang diberikan, buat estimasi yang masuk akal berdasarkan konteks yang ada dan tandai dengan *(perlu diverifikasi)*
3. Setelah tabel, tambahkan:
   - POLA & KESENJANGAN: Pola umum temuan dari semua penelitian + research gap yang terlihat
   - POSISI PENELITIAN SAYA: Bagaimana penelitian saya mengisi gap tersebut (2-3 kalimat)
   - TIPS BAB 2: 3 saran konkret untuk memperkuat Tinjauan Pustaka berdasarkan tabel ini`)}
        outputFormat={`1. TABEL PENELITIAN TERDAHULU (format tabel lengkap)
2. POLA & KESENJANGAN LITERATUR
3. POSISI PENELITIAN SAYA
4. TIPS PENGUATAN BAB 2`}
      />;

    // ── EVALUASI KEKUATAN KLAIM ────────────────────────────────────────────────
    case 'evaluasi-klaim':
      return <GenericGenerator
        toolId={toolId}
        title="Evaluasi Kekuatan Klaim & Hipotesis"
        description="Analisis seberapa kuat klaim atau hipotesis penelitian Anda — apakah didukung literatur ilmiah, masih diperdebatkan, atau justru menjadi novelty?"
        tips={[
          "Terinspirasi dari scite.ai — evaluasi kekuatan empiris sebuah klaim sebelum menjadikannya hipotesis.",
          "Gunakan tool ini untuk memvalidasi hipotesis sebelum menulis Bab 3, atau untuk memperkuat argumen di Bab 1 & Bab 2.",
          "Hasil bisa langsung digunakan untuk merumuskan research gap yang lebih tajam dan hipotesis yang lebih defensible."
        ]}
        fields={[
          {
            id: 'klaim', label: 'Klaim atau Hipotesis yang Ingin Dievaluasi',
            placeholder: 'Contoh: "Work from home meningkatkan produktivitas karyawan di sektor perbankan Indonesia" atau "Kepemimpinan transformasional berpengaruh positif terhadap komitmen organisasi"',
            isTextarea: true,
          },
          {
            id: 'bidang', label: 'Bidang / Disiplin Ilmu',
            placeholder: 'Contoh: Manajemen SDM, Psikologi Organisasi, Pendidikan Matematika, Komunikasi Digital, dll.',
          },
          {
            id: 'konteks', label: 'Konteks Spesifik (opsional)',
            placeholder: 'Contoh: Konteks Indonesia post-pandemi, sektor UMKM, mahasiswa S1, dll.',
          },
          {
            id: 'tujuan', label: 'Tujuan Evaluasi',
            type: 'radio', placeholder: '',
            options: [
              { value: 'validasi_hipotesis', label: 'Validasi hipotesis sebelum penelitian' },
              { value: 'perkuat_latar', label: 'Perkuat argumen di latar belakang' },
              { value: 'cari_gap', label: 'Identifikasi research gap & novelty' },
              { value: 'siap_sidang', label: 'Siapkan jawaban pertanyaan sidang' },
            ]
          }
        ]}
        taskTemplate={i => t(`TUGAS: Evaluasi kekuatan ilmiah dan empiris dari klaim/hipotesis berikut.

KLAIM/HIPOTESIS: "${i.klaim || '[klaim belum diisi]'}"
BIDANG ILMU: ${i.bidang || 'umum'}
KONTEKS: ${i.konteks || 'tidak spesifik'}
TUJUAN EVALUASI: ${i.tujuan || 'validasi_hipotesis'}

Lakukan analisis mendalam meliputi:

1. VERDICT KEKUATAN KLAIM
   - Status: [KUAT ✅ / MODERAT ⚠️ / LEMAH / DIPERDEBATKAN 🔄 / NOVELTY TINGGI 🌟]
   - Skor kepercayaan: X/10
   - Penjelasan singkat (2-3 kalimat)

2. BUKTI PENDUKUNG (dari literatur ilmiah yang diketahui)
   - Studi/penelitian yang mendukung klaim ini (nama peneliti, tahun, temuan singkat)
   - Teori utama yang melandasi klaim ini
   - Seberapa konsisten temuan di berbagai konteks

3. BUKTI YANG BERTENTANGAN / KONTROVERSI
   - Penelitian atau perspektif yang menantang klaim ini
   - Kondisi atau moderator yang dapat membalik temuan
   - Batasan yang sering ditemukan

4. KESENJANGAN & PELUANG NOVELTY
   - Aspek yang belum diteliti dengan baik
   - Konteks spesifik yang masih langka diteliti (terutama Indonesia)
   - Potensi kontribusi penelitian Anda

5. REKOMENDASI UNTUK PENELITIAN ANDA
   - Cara memposisikan hipotesis ini agar lebih defensible
   - Rumusan hipotesis yang disarankan (H1, H2 jika relevan)
   - 3 referensi teoritis yang wajib dikutip untuk memperkuat klaim ini
   - Pertanyaan penguji sidang yang mungkin muncul + saran jawaban`)}
        outputFormat={`1. VERDICT KEKUATAN KLAIM (status + skor)
2. BUKTI PENDUKUNG
3. BUKTI BERTENTANGAN / KONTROVERSI  
4. KESENJANGAN & PELUANG NOVELTY
5. REKOMENDASI UNTUK PENELITIAN ANDA`}
      />;

    // ── AI TO HUMAN ───────────────────────────────────────────────────────────
    case 'ai-to-human':
      return <GenericGenerator
        toolId={toolId}
        title="AI to Human — Humanizer Teks"
        description="Ubah teks hasil AI agar terasa lebih alami, ekspresif, dan berkarakter seperti ditulis manusia — kurangi deteksi AI tanpa mengubah makna."
        tips={[
          "Paste teks hasil AI (dari ChatGPT, Gemini, Claude, dll.) dan pilih gaya yang Anda inginkan.",
          "Mode 'Akademis Alami' cocok untuk skripsi/jurnal. Mode 'Ekspresif' cocok untuk esai & tulisan fiksi."
        ]}
        fields={[
          {
            id: 'gaya', label: 'Gaya Penulisan Target',
            type: 'radio', placeholder: '',
            options: [
              { value: 'akademis_alami', label: 'Akademis Alami (skripsi/jurnal)' },
              { value: 'ekspresif', label: 'Ekspresif & Berkarakter (esai/blog)' },
              { value: 'formal_profesional', label: 'Formal Profesional (laporan/proposal)' },
              { value: 'naratif_fiksi', label: 'Naratif & Fiksi (cerita/novel)' },
            ]
          },
          {
            id: 'intensitas', label: 'Intensitas Humanisasi',
            type: 'radio', placeholder: '',
            options: [
              { value: 'ringan', label: 'Ringan — poles halus, struktur asli dipertahankan' },
              { value: 'sedang', label: 'Sedang — variasi kalimat & kosa kata lebih natural' },
              { value: 'total', label: 'Total — tulis ulang penuh dengan suara manusiawi' },
            ]
          },
          {
            id: 'teks_ai', label: 'Teks Hasil AI yang Ingin Dihumanisasi',
            placeholder: 'Paste teks hasil AI di sini...',
            isTextarea: true,
          },
          {
            id: 'catatan', label: 'Catatan Gaya / Konteks (opsional)',
            placeholder: 'Contoh: Ini bagian latar belakang skripsi ekonomi, jaga terminologi teknis tapi buat kalimatnya mengalir...',
          }
        ]}
        taskTemplate={i => t(`TUGAS: Humanisasi teks AI berikut dengan gaya "${i.gaya || 'akademis_alami'}" dan intensitas "${i.intensitas || 'sedang'}".
${i.catatan ? `Catatan gaya: ${i.catatan}` : ''}

TEKS AI ASLI:
"""
${i.teks_ai || '[teks belum diisi]'}
"""

Panduan humanisasi:
- Gunakan variasi panjang kalimat (campurkan kalimat pendek dan panjang)
- Hindari pola kalimat repetitif atau template AI (misalnya "Penting untuk diperhatikan bahwa...", "Hal ini menunjukkan bahwa...")
- Tambahkan transisi alami dan nuansa manusiawi
- Jaga makna, fakta, dan terminologi teknis tetap akurat
- Jangan menambahkan informasi baru yang tidak ada di teks asli
- Jika gaya akademis: jaga formalitas tetapi hilangkan kekakuan robotik

OUTPUT:
1. TEKS TERHUMANISASI — versi final yang natural dan manusiawi
2. PERUBAHAN UTAMA — 3-5 teknik yang digunakan untuk humanisasi
3. TIPS TAMBAHAN — saran untuk memperkuat tulisan ini lebih lanjut`)}
        outputFormat={`1. TEKS TERHUMANISASI (full, siap digunakan)
2. PERUBAHAN UTAMA (teknik yang diterapkan)
3. TIPS TAMBAHAN`}
      />;

    // ── PARAFRASE PARAGRAF ─────────────────────────────────────────────────────
    case 'parafrase':
      return <GenericGenerator
        toolId={toolId}
        title="Parafrase Paragraf"
        description="Ubah paragraf menjadi versi berbeda dengan makna tetap sama — efektif untuk menghindari plagiarisme dan menyegarkan tulisan."
        tips={[
          "Paste paragraf asli dan pilih level parafrase. Level tinggi = perubahan struktur lebih besar.",
          "Cocok untuk menghindari self-plagiarism, menyesuaikan teks dari sumber referensi, atau menyegarkan tulisan lama."
        ]}
        fields={[
          {
            id: 'level', label: 'Level Parafrase',
            type: 'radio', placeholder: '',
            options: [
              { value: 'ringan', label: 'Ringan — ganti beberapa kata & frasa sinonim' },
              { value: 'sedang', label: 'Sedang — ubah struktur kalimat + kosa kata' },
              { value: 'total', label: 'Total — tulis ulang sepenuhnya, makna tetap sama' },
            ]
          },
          {
            id: 'konteks', label: 'Konteks Tulisan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'akademis', label: 'Akademis (skripsi/jurnal/tesis)' },
              { value: 'umum', label: 'Umum / Semi-formal' },
              { value: 'fiksi', label: 'Fiksi / Kreatif' },
            ]
          },
          {
            id: 'teks_asli', label: 'Teks yang Ingin Diparafrase',
            placeholder: 'Paste paragraf atau kalimat yang ingin diparafrase di sini...',
            isTextarea: true,
          },
          {
            id: 'kata_kunci', label: 'Kata Kunci yang Tidak Boleh Diubah (opsional)',
            placeholder: 'Contoh: produktivitas kerja, work from home, generasi Z — istilah teknis ini harus dipertahankan',
          }
        ]}
        taskTemplate={i => t(`TUGAS: Parafrase teks berikut dengan level "${i.level || 'sedang'}" untuk konteks "${i.konteks || 'akademis'}".
${i.kata_kunci ? `Kata/frasa yang tidak boleh diubah: ${i.kata_kunci}` : ''}

TEKS ASLI:
"""
${i.teks_asli || '[teks belum diisi]'}
"""

Ketentuan:
- Makna, fakta, dan argumentasi harus identik dengan teks asli
- Jangan menambah atau menghilangkan informasi
- Hindari plagiarisme struktural (bukan hanya ganti kata satu-satu)
- Hasil harus terasa natural dan enak dibaca
- Pertahankan gaya bahasa formal jika konteks akademis

OUTPUT:
1. TEKS HASIL PARAFRASE — versi baru yang berbeda strukturnya
2. TINGKAT PERUBAHAN — estimasi persentase perubahan dari aslinya (misalnya ~70%)
3. CATATAN — hal penting yang perlu diperhatikan dalam penggunaan hasil ini`)}
        outputFormat={`1. TEKS HASIL PARAFRASE (full paragraf)
2. TINGKAT PERUBAHAN (estimasi %)
3. CATATAN PENTING`}
      />;

    // ── TRANSLATE KARYA TULIS AKADEMIK ────────────────────────────────────────
    case 'translate-akademik':
      return <GenericGenerator
        toolId={toolId}
        title="Translate Karya Tulis Akademik"
        description="Terjemahkan bagian skripsi, jurnal, atau proposal ke Bahasa Inggris (atau sebaliknya) dengan mempertahankan gaya akademik, terminologi bidang studi, tenses yang tepat, dan struktur argumen ilmiah."
        tips={[
          "Untuk submit jurnal Sinta/Scopus: pilih ID → EN + varian American English + gaya formal jurnal.",
          "Selalu isi 'Bidang Studi' — AI akan menggunakan terminologi teknis yang tepat untuk disiplin ilmu Anda (ekonomi, hukum, teknik, dll.).",
          "Paste istilah teknis kunci di kolom 'Glosarium' agar terjemahan konsisten di seluruh dokumen.",
          "Setelah terjemahan diterima, gunakan tool 'Parafrase' atau 'Humanizer' untuk penyesuaian gaya akhir."
        ]}
        fields={[
          {
            id: 'arah', label: 'Arah Terjemahan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'id_to_en', label: 'Indonesia → Inggris (submit jurnal internasional / Sinta / Scopus)' },
              { value: 'en_to_id', label: 'Inggris → Indonesia (review literatur asing / terjemah referensi)' },
            ]
          },
          {
            id: 'varian_bahasa', label: 'Varian Bahasa Inggris Target',
            type: 'radio', placeholder: '',
            options: [
              { value: 'american', label: 'American English — APA, IEEE, Taylor & Francis, Springer' },
              { value: 'british', label: 'British English — Emerald, Oxford, Cambridge, UK journals' },
            ]
          },
          {
            id: 'jenis_teks', label: 'Bagian / Jenis Teks',
            type: 'radio', placeholder: '',
            options: [
              { value: 'abstrak', label: 'Abstrak / Abstract (250 kata, structured atau unstructured)' },
              { value: 'pendahuluan', label: 'Pendahuluan / Introduction (latar belakang + gap + tujuan)' },
              { value: 'tinjauan', label: 'Tinjauan Pustaka / Literature Review (sintesis teori & konsep)' },
              { value: 'metodologi', label: 'Metodologi / Methods (prosedur, sampling, instrumen, analisis)' },
              { value: 'hasil', label: 'Hasil / Results (penyajian temuan objektif)' },
              { value: 'pembahasan', label: 'Pembahasan / Discussion (interpretasi & komparasi temuan)' },
              { value: 'kesimpulan', label: 'Kesimpulan / Conclusion & Implications' },
              { value: 'cover_letter', label: 'Cover Letter to Editor (surat pengantar ke jurnal)' },
              { value: 'umum', label: 'Teks Umum / Bagian Lain' },
            ]
          },
          {
            id: 'bidang', label: 'Bidang Studi / Disiplin Ilmu',
            placeholder: 'Contoh: Manajemen Sumber Daya Manusia, Teknik Informatika, Pendidikan Matematika, Hukum Perdata, Psikologi Klinis, Ilmu Komunikasi...',
          },
          {
            id: 'nama_jurnal', label: 'Target Jurnal / Konferensi (opsional)',
            placeholder: 'Contoh: Journal of Business Research, Cogent Education, Sinta-2 Jurnal Ekonomi, IEEE Access...',
            hint: 'Jika diisi, AI akan menyesuaikan gaya sesuai konvensi jurnal tersebut',
          },
          {
            id: 'teks_sumber', label: 'Teks yang Ingin Diterjemahkan',
            placeholder: 'Paste teks sumber di sini — boleh panjang, per-paragraf atau per-bagian...',
            isTextarea: true,
          },
          {
            id: 'glosarium', label: 'Glosarium Istilah Teknis (opsional tapi sangat disarankan)',
            placeholder: 'Satu baris per istilah. Contoh:\nkepemimpinan transformasional = transformational leadership\nkinerja karyawan = employee performance\ntata kelola perusahaan = corporate governance\npengembangan kapasitas = capacity building',
            isTextarea: true,
          },
          {
            id: 'instruksi_khusus', label: 'Instruksi / Catatan Khusus (opsional)',
            placeholder: 'Contoh: Jangan terjemahkan nama lembaga pemerintah Indonesia, pertahankan istilah "gotong royong" dalam italik, gunakan passive voice untuk bagian Methods...',
          }
        ]}
        taskTemplate={i => t(`TUGAS: Terjemahkan teks akademik berikut dari ${i.arah === 'id_to_en' ? 'Bahasa Indonesia ke Bahasa Inggris' : 'Bahasa Inggris ke Bahasa Indonesia'} dengan kualitas setara native academic writer.

═══════════════════════════════════════
KONTEKS TERJEMAHAN
═══════════════════════════════════════
Arah: ${i.arah === 'id_to_en' ? 'Indonesia → English' : 'English → Indonesia'}
Varian bahasa: ${i.varian_bahasa === 'british' ? 'British English' : 'American English'}
Bagian dokumen: ${i.jenis_teks || 'Teks Umum'}
Bidang studi: ${i.bidang || 'Akademik umum'}
${i.nama_jurnal ? `Target jurnal/konferensi: ${i.nama_jurnal}` : ''}
${i.instruksi_khusus ? `\nInstruksi khusus dari penulis: ${i.instruksi_khusus}` : ''}

${i.glosarium ? `═══════════════════════════════════════\nGLOSARIUM WAJIB DIGUNAKAN\n═══════════════════════════════════════\n${i.glosarium}\n\nSeluruh istilah dalam glosarium di atas HARUS diterjemahkan secara konsisten sesuai padanan yang diberikan.` : ''}

═══════════════════════════════════════
TEKS SUMBER
═══════════════════════════════════════
${i.teks_sumber || '[teks belum diisi]'}

═══════════════════════════════════════
PANDUAN TERJEMAHAN AKADEMIK DETAIL
═══════════════════════════════════════
${i.arah === 'id_to_en' ? `ATURAN BAHASA INGGRIS AKADEMIK:
✦ Register: Formal academic register — hindari kata sehari-hari atau semi-formal
✦ Tenses per bagian:
  - Abstract: past tense untuk metodologi & hasil; present tense untuk implikasi umum
  - Introduction: present tense untuk teori umum; past tense untuk penelitian terdahulu
  - Methods: past tense (we investigated, we collected, participants were)
  - Results: past tense (the results showed, analysis revealed)
  - Discussion: mix — present untuk generalisasi, past untuk temuan spesifik
  - Conclusion: present tense (this study demonstrates, findings suggest)
✦ Voice: Methods & Results lebih sering passive voice; Discussion bisa active
✦ Hedging: Gunakan hedging akademik yang tepat (may, might, suggest, indicate, appear to)
✦ Connectives: Gunakan academic discourse markers (Furthermore, Nevertheless, In contrast, Notably, Critically)
✦ Sentence variety: Campurkan kalimat panjang-pendek; hindari kalimat majemuk berlebihan
✦ Jangan terjemahkan: nama orang, nama kota/negara Indonesia, nama institusi, singkatan baku (SPSS, APA, PLS, dll.)
✦ Italicize: Istilah bahasa Indonesia yang dipertahankan ditulis dalam [italik]` : 
`ATURAN TERJEMAHAN KE BAHASA INDONESIA:
✦ Register: Formal akademis sesuai standar jurnal nasional Indonesia (EYD / PUEBI)
✦ Terminologi: Gunakan istilah baku Bahasa Indonesia jika ada; pertahankan istilah asing dalam kurung jika belum ada padanan resmi
✦ Kalimat: Struktur kalimat Indonesia yang baku — hindari calque (terjemahan harfiah struktur Inggris)
✦ Passive voice: Bentuk pasif Indonesia (di- prefix) bukan langsung dari struktur pasif Inggris
✦ Kata penghubung: Gunakan konjungsi akademis yang tepat (Selain itu, Namun demikian, Oleh karena itu, Dengan demikian)
✦ Sitasi: Pertahankan format sitasi asli (nama, tahun); jangan terjemahkan kutipan dalam sitasi`}

${i.jenis_teks === 'abstrak' ? `\nKHUSUS ABSTRAK:\n- Pastikan mencakup 5 elemen: latar belakang/tujuan, metode, hasil utama, kesimpulan, implikasi\n- Panjang: 150-250 kata (atau sesuai ketentuan jurnal)\n- Tambahkan Keywords jika ada di teks sumber` : ''}
${i.jenis_teks === 'cover_letter' ? `\nKHUSUS COVER LETTER:\n- Nada: profesional dan persuasif\n- Struktur: Pembuka (nama jurnal + judul artikel), Kontribusi & Novelty (2-3 paragraf), Pernyataan tidak ada konflik kepentingan, Penutup formal\n- Panjang: maksimal 1 halaman` : ''}

═══════════════════════════════════════
FORMAT OUTPUT YANG DIHARAPKAN
═══════════════════════════════════════
Sajikan dalam format berikut:

## 1. TERJEMAHAN FINAL
[Teks terjemahan lengkap — siap copy-paste, per-paragraf mengikuti struktur asli]

## 2. GLOSARIUM YANG DIGUNAKAN
[Tabel: Istilah Sumber | Terjemahan | Catatan — minimum 8-10 istilah teknis terpenting]

## 3. KEPUTUSAN TERJEMAHAN
[3-5 keputusan terjemahan yang perlu diketahui penulis: mengapa X diterjemahkan jadi Y, bukan Z]

## 4. FLAGGING — PERLU VERIFIKASI PENULIS
[Frasa/istilah yang ambigu atau bisa diterjemahkan lebih dari satu cara — minta konfirmasi penulis]

## 5. SARAN PERBAIKAN GAYA (jika ada)
[Jika teks sumber memiliki masalah struktur/gaya yang ikut terbawa dalam terjemahan, sebutkan di sini]`)}
        outputFormat={`1. TERJEMAHAN FINAL (lengkap, per paragraf)
2. GLOSARIUM (tabel istilah ↔ padanan)
3. KEPUTUSAN TERJEMAHAN (reasoning translator)
4. FLAGGING (perlu verifikasi penulis)
5. SARAN PERBAIKAN GAYA`}
      />;

    // ── ANALISIS DATA PENELITIAN ───────────────────────────────────────────────
    case 'analisis-data':
      return <GenericGenerator
        toolId={toolId}
        title="Analisis Data Penelitian"
        description="Interpretasikan output data kuantitatif (SPSS, SmartPLS, SEM, AMOS) atau kualitatif (NVivo, ATLAS.ti, coding manual) dan bantu tulis narasi pembahasan Bab 4 yang akademis, lengkap dengan verifikasi hipotesis dan koneksi teori."
        tips={[
          "Kuantitatif SPSS: paste output tabel Coefficients, Model Summary, ANOVA Table — termasuk nilai R², F, β, t, dan Sig.",
          "Kuantitatif SmartPLS/SEM: paste path coefficients, t-statistics, p-values, AVE, CR, VIF, R², Q², dan f².",
          "Kualitatif: paste daftar tema/kode, matriks coding, atau kutipan kunci dari transkrip informan.",
          "Isi hipotesis selengkap mungkin (H1, H2, dst.) agar AI bisa membuat tabel Ringkasan Uji Hipotesis yang siap pakai.",
          "Untuk mediasi: sebutkan variabel mediasi dan metode yang digunakan (Baron & Kenny / bootstrapping Preacher-Hayes)."
        ]}
        fields={[
          {
            id: 'jenis_analisis', label: 'Jenis / Metode Analisis',
            type: 'radio', placeholder: '',
            options: [
              { value: 'spss_regresi', label: 'Regresi Linier Berganda — SPSS (β, t, Sig., R², F)' },
              { value: 'spss_mediasi', label: 'Analisis Mediasi — SPSS / PROCESS Hayes (Baron & Kenny / Bootstrapping)' },
              { value: 'spss_anova', label: 'Uji Beda — t-test / ANOVA / MANOVA + Post-Hoc (SPSS)' },
              { value: 'smartpls_sem', label: 'SEM / PLS-SEM — SmartPLS / AMOS (path coef., AVE, CR, VIF, f², Q²)' },
              { value: 'deskriptif', label: 'Statistik Deskriptif — Mean, Median, SD, Frekuensi, Distribusi' },
              { value: 'kualitatif_tematik', label: 'Kualitatif — Analisis Tematik / Grounded Theory / Coding (NVivo/manual)' },
              { value: 'kualitatif_fenomenologi', label: 'Kualitatif — Fenomenologi / Studi Kasus / Narasi' },
              { value: 'mixed', label: 'Mixed Method — Sequential / Concurrent / Triangulasi' },
            ]
          },
          {
            id: 'topik', label: 'Judul / Topik Penelitian',
            placeholder: 'Contoh: Pengaruh Kepemimpinan Transformasional dan Budaya Organisasi terhadap Kinerja Karyawan dengan Motivasi Kerja sebagai Variabel Mediasi (Studi pada PT XYZ)',
          },
          {
            id: 'variabel', label: 'Daftar Variabel + Perannya',
            placeholder: 'Contoh:\nX1 = Kepemimpinan Transformasional (independen)\nX2 = Budaya Organisasi (independen)\nZ = Motivasi Kerja (mediasi)\nY = Kinerja Karyawan (dependen)',
            isTextarea: true,
          },
          {
            id: 'hipotesis', label: 'Hipotesis Penelitian (H1, H2, dst.)',
            placeholder: 'H1: Kepemimpinan Transformasional berpengaruh positif dan signifikan terhadap Kinerja Karyawan\nH2: Budaya Organisasi berpengaruh positif dan signifikan terhadap Kinerja Karyawan\nH3: Motivasi Kerja memediasi pengaruh Kepemimpinan Transformasional terhadap Kinerja Karyawan\nH4: ...',
            isTextarea: true,
          },
          {
            id: 'teori_utama', label: 'Teori / Konsep Utama yang Digunakan',
            placeholder: 'Contoh: Teori Bass & Riggio (2006) tentang kepemimpinan transformasional, Teori Herzberg tentang motivasi, Konsep Balanced Scorecard Kaplan & Norton...',
          },
          {
            id: 'data_output', label: 'Output Data Mentah / Hasil Analisis',
            placeholder: `Paste output analisis di sini. Contoh yang bisa di-paste:

▸ SPSS Regresi: Tabel Coefficients (B, Std Error, Beta, t, Sig.), Model Summary (R, R², Adj R², Std Error), ANOVA Table (F, Sig.)
▸ SmartPLS: Path Coefficients, T-Statistics, P-Values, R², AVE, CR, Outer Loadings, VIF, HTMT
▸ Mediasi: Direct effect, Indirect effect, Confidence Interval bootstrapping
▸ ANOVA: F-value, df, Sig., Effect Size (η²), Post-Hoc LSD/Tukey
▸ Kualitatif: Tema + jumlah referensi/node, kutipan kunci per tema, matriks triangulasi`,
            isTextarea: true,
          },
          {
            id: 'referensi_pembanding', label: 'Penelitian Terdahulu / Referensi Pembanding (opsional)',
            placeholder: 'Contoh: Menurut Susanto (2022) yang juga meneliti pengaruh kepemimpinan transformasional, hasilnya signifikan positif (β=0.43, p<0.05). Sementara Nguyen et al. (2021) menemukan hasil berbeda pada konteks ASEAN...',
            isTextarea: true,
          },
          {
            id: 'output_yang_diinginkan', label: 'Format Output yang Diinginkan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'narasi_lengkap', label: 'Narasi Bab 4 Lengkap — siap copy-paste ke laporan (per sub-pembahasan)' },
              { value: 'interpretasi_ringkas', label: 'Interpretasi Ringkas — penjelasan tiap angka/temuan + insight kunci' },
              { value: 'uji_hipotesis', label: 'Fokus Verifikasi Hipotesis — tabel H1-Hn diterima/ditolak + penjelasan' },
              { value: 'pembahasan_teori', label: 'Pembahasan Teoritis — koneksi temuan dengan teori & penelitian terdahulu' },
            ]
          }
        ]}
        taskTemplate={i => t(`TUGAS: Analisis dan interpretasikan data penelitian berikut secara mendalam, lalu hasilkan output sesuai format yang diminta.

═══════════════════════════════════════
KONTEKS PENELITIAN
═══════════════════════════════════════
Metode analisis: ${i.jenis_analisis || 'spss_regresi'}
Judul penelitian: ${i.topik || '[judul belum diisi]'}
Format output: ${i.output_yang_diinginkan || 'narasi_lengkap'}

VARIABEL:
${i.variabel || '[variabel belum diisi]'}

${i.teori_utama ? `TEORI UTAMA:\n${i.teori_utama}\n` : ''}

${i.hipotesis ? `HIPOTESIS:\n${i.hipotesis}\n` : ''}

${i.referensi_pembanding ? `PENELITIAN TERDAHULU / REFERENSI PEMBANDING:\n${i.referensi_pembanding}\n` : ''}

═══════════════════════════════════════
OUTPUT DATA MENTAH
═══════════════════════════════════════
${i.data_output || '[data belum diisi]'}

═══════════════════════════════════════
PANDUAN INTERPRETASI SPESIFIK
═══════════════════════════════════════
${i.jenis_analisis === 'spss_regresi' ? `INTERPRETASI REGRESI LINIER BERGANDA:
✦ R² (Koefisien Determinasi): Jelaskan berapa % variasi Y dijelaskan oleh variabel X secara bersama
✦ Adj R²: Gunakan ini sebagai acara utama jika lebih dari 2 prediktor
✦ F-hitung & Sig.F: Uji simultan — apakah seluruh variabel X secara bersama berpengaruh signifikan terhadap Y?
✦ Tiap variabel X: β (arah & magnitude), t-hitung, Sig. → tentukan signifikansi parsial dengan threshold p < 0.05
✦ Multikolinieritas: Jika ada VIF > 10 atau Tolerance < 0.1, sebutkan masalah multikolinieritas
✦ Standardized vs Unstandardized Beta: Gunakan Standardized Beta untuk membandingkan kontribusi relatif antar variabel X` :

i.jenis_analisis === 'spss_mediasi' ? `INTERPRETASI ANALISIS MEDIASI:
✦ Metode Baron & Kenny: 4 kondisi (X→Y, X→M, M→Y, pengurangan X→Y setelah masukkan M)
✦ Jenis mediasi: Full mediation (X→Y tidak signifikan saat M dimasukkan) vs Partial mediation (X→Y masih signifikan tapi berkurang)
✦ Bootstrapping (PROCESS Hayes): Lihat confidence interval indirect effect — jika tidak mencakup angka 0, mediasi signifikan
✦ Direct effect vs Indirect effect: Bandingkan besarnya dan artinya bagi penelitian
✦ Sobel test z-value: |z| > 1.96 = mediasi signifikan pada α=0.05` :

i.jenis_analisis === 'spss_anova' ? `INTERPRETASI ANOVA / UJI BEDA:
✦ F-hitung & Sig.: Apakah ada perbedaan mean yang signifikan antar kelompok?
✦ Effect size (η²): Small = 0.01, Medium = 0.06, Large = 0.14 — interpretasikan praktisnya
✦ Post-Hoc Test: Kelompok mana saja yang berbeda signifikan satu sama lain?
✦ Homogenitas varians: Levene's Test — jika Sig. < 0.05, varians tidak homogen → gunakan Welch atau Games-Howell
✦ Untuk t-test: independent vs paired, satu arah vs dua arah, effect size Cohen's d` :

i.jenis_analisis === 'smartpls_sem' ? `INTERPRETASI SEM / PLS-SEM (SmartPLS):
MEASUREMENT MODEL (Outer Model):
✦ Outer Loadings: > 0.70 = diterima; 0.40-0.70 = pertimbangkan hapus jika AVE dan CR terpenuhi
✦ AVE (Average Variance Extracted): > 0.50 = convergent validity terpenuhi
✦ CR (Composite Reliability): > 0.70 = baik; > 0.90 = sangat baik
✦ Cronbach's Alpha: > 0.70 = reliabel
✦ Discriminant Validity: HTMT < 0.85 (conservative) atau < 0.90 (liberal)
✦ VIF (inner model): < 5 = tidak ada masalah multikolinieritas
STRUCTURAL MODEL (Inner Model):
✦ Path Coefficients (β): Arah dan kekuatan hubungan antar konstruk
✦ t-Statistics: > 1.96 = signifikan (p < 0.05); > 2.576 = signifikan (p < 0.01)
✦ R² (Coefficient of Determination): > 0.75 = substansial; 0.50 = moderate; 0.25 = lemah
✦ f² (Effect Size): 0.02 = kecil; 0.15 = sedang; 0.35 = besar
✦ Q² (Predictive Relevance / Stone-Geisser): > 0 = model memiliki predictive relevance` :

i.jenis_analisis === 'deskriptif' ? `INTERPRETASI STATISTIK DESKRIPTIF:
✦ Mean: Jelaskan makna rata-rata dalam konteks variabel (bukan hanya angka, tapi apa artinya?)
✦ Standar Deviasi: Tinggi = data tersebar luas (heterogen); Rendah = data terkonsentrasi (homogen)
✦ Distribusi frekuensi: Identifikasi modus, kategori dominan, dan pola distribusi
✦ Skewness & Kurtosis: Apakah data mendekati distribusi normal?
✦ Bandingkan antar kelompok atau antar variabel untuk menemukan pola yang menarik` :

i.jenis_analisis === 'kualitatif_tematik' ? `PANDUAN ANALISIS TEMATIK:
✦ Susun temuan per tema besar — setiap tema harus menjawab satu aspek dari rumusan masalah
✦ Per tema: (1) Definisi tema, (2) Jumlah referensi/frekuensi, (3) Kutipan representatif dari informan, (4) Interpretasi makna
✦ Koneksi antar tema: Tunjukkan bagaimana tema-tema saling berkaitan (bisa dalam format diagram naratif)
✦ Triangulasi: Apakah temuan dari sumber/metode berbeda konsisten atau kontradiktif? Jelaskan
✦ Member checking: Sebutkan jika sudah dilakukan validasi ke informan
✦ Saturation: Kapan data jenuh — apakah tema sudah mencapai saturasi?` :

i.jenis_analisis === 'kualitatif_fenomenologi' ? `PANDUAN FENOMENOLOGI / STUDI KASUS:
✦ Horizonalization: Identifikasi pernyataan-pernyataan bermakna dari setiap partisipan
✦ Clusters of meaning: Kelompokkan pernyataan bermakna menjadi tema/unit makna
✦ Textural description: Deskripsi "apa" yang dialami partisipan (what)
✦ Structural description: Deskripsi "bagaimana" pengalaman itu terjadi (how)
✦ Composite description: Gabungkan menjadi esensi pengalaman bersama
✦ Untuk studi kasus: within-case analysis → cross-case analysis → pattern matching` :

`PANDUAN MIXED METHOD:
✦ Sequential Explanatory: Kuantitatif dulu → Kualitatif untuk menjelaskan temuan kuantitatif
✦ Sequential Exploratory: Kualitatif dulu → Kuantitatif untuk mengukur/memvalidasi
✦ Concurrent Triangulation: Kualitatif dan kuantitatif berjalan bersamaan → dibandingkan hasilnya
✦ Integration point: Di mana dan bagaimana data dari dua metode diintegrasikan?
✦ Convergence/Divergence: Apakah temuan kualitatif mendukung atau mengkontradiksi temuan kuantitatif?`}

═══════════════════════════════════════
FORMAT OUTPUT YANG DIMINTA
═══════════════════════════════════════
${i.output_yang_diinginkan === 'interpretasi_ringkas' ?
`## 1. INTERPRETASI DATA MENTAH
[Jelaskan setiap nilai/angka/tema secara terperinci — apa artinya, apa implikasinya]

## 2. TABEL RINGKASAN HASIL
[Tabel terformat: variabel / hipotesis | nilai uji | threshold | keputusan]

## 3. INSIGHT KUNCI (5 Poin)
[Lima temuan terpenting dari data ini yang harus ditonjolkan dalam laporan]

## 4. CATATAN METODOLOGIS
[Keterbatasan, asumsi yang harus disebutkan, dan hal yang perlu diverifikasi ulang]` :

i.output_yang_diinginkan === 'uji_hipotesis' ?
`## 1. TABEL RINGKASAN PENGUJIAN HIPOTESIS
| Hipotesis | Nilai Uji | Threshold | Sig./p-value | Keputusan | Keterangan |
[Isi semua hipotesis H1 sampai Hn]

## 2. PENJELASAN PER HIPOTESIS
[Untuk tiap hipotesis: narasi 2-3 kalimat menjelaskan mengapa hipotesis diterima/ditolak, apa maknanya]

## 3. DISKUSI TEMUAN TAK TERDUGA
[Jika ada hipotesis yang tidak sesuai prediksi, analisis mengapa itu bisa terjadi]

## 4. IMPLIKASI TEORITIS & PRAKTIS
[Apa yang bisa disimpulkan dari pola pengujian hipotesis ini bagi teori dan praktik?]` :

i.output_yang_diinginkan === 'pembahasan_teori' ?
`## 1. KONEKSI TEMUAN DENGAN TEORI UTAMA
[Per temuan utama: hubungkan secara eksplisit dengan teori/konsep yang disebutkan penulis]

## 2. PERBANDINGAN DENGAN PENELITIAN TERDAHULU
[Apakah temuan ini sejalan, memperkuat, atau mengkontradiksi penelitian sebelumnya? Jelaskan mengapa]

## 3. KONTRIBUSI TEORETIS (Theoretical Contribution)
[Apa yang penelitian ini tambahkan pada body of knowledge yang sudah ada?]

## 4. IMPLIKASI PRAKTIS (Managerial/Policy Implications)
[Rekomendasi konkret bagi praktisi, pengambil kebijakan, atau institusi berdasarkan temuan]

## 5. KETERBATASAN & AGENDA PENELITIAN MASA DEPAN
[Keterbatasan metodologis & tematis + arah penelitian lanjutan yang disarankan]` :

`## 1. NARASI PEMBAHASAN BAB 4
[Teks akademis lengkap — per sub-pembahasan sesuai urutan hipotesis/tema. Gaya: formal, koheren, mengalir, siap masuk laporan]

## 2. TABEL RINGKASAN HASIL PENGUJIAN
[Tabel terformat lengkap: H1-Hn dengan nilai uji, threshold, keputusan, dan keterangan singkat]

## 3. KONEKSI TEORI & LITERATUR
[Bagian khusus yang menghubungkan temuan dengan teori utama dan penelitian terdahulu]

## 4. IMPLIKASI PENELITIAN
[Implikasi teoritis (kontribusi pada ilmu) + implikasi praktis (rekomendasi nyata)]

## 5. KETERBATASAN & SARAN PENELITIAN LANJUTAN
[Keterbatasan penelitian ini + 2-3 arah riset berikutnya yang relevan]`}`)}
        outputFormat={`1. NARASI BAB 4 (per sub-pembahasan, siap pakai)
2. TABEL RINGKASAN HIPOTESIS (diterima/ditolak)
3. KONEKSI TEORI & LITERATUR
4. IMPLIKASI (teoritis + praktis)
5. KETERBATASAN & AGENDA RISET`}
      />;

    // ── AKADEMISASI KEHIDUPAN ─────────────────────────────────────────────────
    case 'akademisasi-kehidupan':
      return <GenericGenerator
        toolId={toolId}
        title="Akademisasi Kehidupan"
        description="Ubah kejadian sehari-hari — sekecil apapun — menjadi abstrak jurnal ilmiah yang terstruktur, berbobot, dan siap dipublikasikan. Terinspirasi dari Arxivify (GPAI Labs)."
        tips={[
          "Semakin absurd kejadiannya, semakin lucu hasilnya — tapi tetap ditulis dengan gaya akademis yang serius.",
          "Cocok untuk konten media sosial, caption Twitter/X, atau sekadar hiburan di tengah stres skripsi.",
          "Coba input: 'Tidur jam 3 pagi karena scroll TikTok', 'Revisian ke-17 dosen pembimbing', atau 'Alasan tidak hadir kuliah pagi'."
        ]}
        fields={[
          {
            id: 'kejadian', label: 'Kejadian / Pengalaman Sehari-hari',
            placeholder: 'Tulis apa saja yang baru terjadi atau sering dialami. Contoh:\n- Buka HP mau cari sesuatu, tapi lupa mau cari apa\n- Bilang "sebentar lagi" ke dosen pembimbing sudah 3 minggu\n- Rebahan dulu sebelum belajar, bangun jam 11 malam\n- Revisi bab 1 sudah 12 kali, masih salah semua\n- Sarapan kerupuk karena uang kiriman belum cair',
            isTextarea: true,
          },
          {
            id: 'bidang', label: 'Bidang Ilmu yang Digunakan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'random', label: 'Acak / Pilihkan yang paling cocok (rekomendasi!)' },
              { value: 'psikologi', label: 'Psikologi & Perilaku Manusia' },
              { value: 'manajemen', label: 'Manajemen & Organisasi' },
              { value: 'sosiologi', label: 'Sosiologi & Antropologi' },
              { value: 'teknologi', label: 'Ilmu Komputer & Teknologi' },
              { value: 'kesehatan', label: 'Ilmu Kesehatan & Kedokteran' },
              { value: 'pendidikan', label: 'Ilmu Pendidikan & Pedagogik' },
              { value: 'ekonomi', label: 'Ekonomi & Keuangan Perilaku' },
              { value: 'fisika', label: 'Fisika Kuantum / Astrofisika (paling absurd!)' },
            ]
          },
          {
            id: 'level_serius', label: 'Level Keseriusan Abstrak',
            type: 'radio', placeholder: '',
            options: [
              { value: 'sangat_serius', label: 'Sangat Serius — seperti Nature atau Science, tidak ada yang lucu sama sekali' },
              { value: 'serius_tapi_absurd', label: 'Serius tapi Absurd — judul kaku, isi mulai mencurigakan' },
              { value: 'total_chaos', label: 'Total Chaos — terminologi benar, konteksnya ngawur parah' },
            ]
          },
          {
            id: 'bahasa', label: 'Bahasa Output',
            type: 'radio', placeholder: '',
            options: [
              { value: 'indonesia', label: 'Bahasa Indonesia (cocok untuk meme lokal)' },
              { value: 'inggris', label: 'English (cocok untuk Twitter/X internasional)' },
              { value: 'dua_duanya', label: 'Keduanya — bilingual (paling lengkap!)' },
            ]
          },
          {
            id: 'nama_penulis', label: 'Nama Penulis (opsional — untuk kesan lebih resmi)',
            placeholder: 'Contoh: Budi Santoso¹, Siti Rahayu², ¹Universitas Tidur Siang, ²Institut Prokrastinasi Internasional',
          }
        ]}
        taskTemplate={i => t(`TUGAS: Ubah kejadian sehari-hari berikut menjadi abstrak jurnal ilmiah yang terstruktur sempurna — gaya akademis 100%, konteks absurd.

KEJADIAN / PENGALAMAN:
"""
${i.kejadian || '[kejadian belum diisi]'}
"""

Bidang ilmu: ${i.bidang === 'random' ? 'Pilih sendiri bidang ilmu yang paling cocok dan paling lucu untuk fenomena ini' : i.bidang}
Level keseriusan: ${i.level_serius || 'serius_tapi_absurd'}
Bahasa output: ${i.bahasa || 'indonesia'}
${i.nama_penulis ? `Nama penulis: ${i.nama_penulis}` : ''}

═══════════════════════════════════════
PANDUAN PENULISAN
═══════════════════════════════════════
Gaya penulisan: SERIUS TOTAL seperti jurnal Q1 Scopus. Jangan ada nada bercanda eksplisit — kelucuan hanya berasal dari kontrasnya kejadian absurd vs bahasa ilmiah yang sangat formal.

Struktur abstrak yang harus dipenuhi (sesuai standar jurnal akademik):
1. BACKGROUND/LATAR BELAKANG — kontekstualisasi fenomena dalam literatur akademik (buat terdengar kritis dan penting)
2. OBJECTIVE/TUJUAN — rumusan masalah & tujuan penelitian yang sangat spesifik
3. METHODS/METODE — desain penelitian, subjek, instrumen, dan prosedur yang digunakan (bisa mixed method, longitudinal, dll.)
4. RESULTS/HASIL — temuan utama dengan angka/statistik fiktif yang spesifik (p < 0.05, β = 0.73, n = 247, dll.)
5. CONCLUSION/KESIMPULAN — implikasi teoritis dan rekomendasi praktis yang serius
6. KEYWORDS — 5-7 kata kunci akademis

Format judul: Sangat panjang, formal, dan menggunakan kolon (Contoh: "Analisis Faktor-Faktor yang Mempengaruhi Perilaku X pada Populasi Y: Sebuah Kajian Longitudinal Berbasis Pendekatan Z")

${i.nama_penulis ? `Cantumkan afiliasi penulis di bawah judul.` : 'Buat nama penulis & afiliasi fiktif yang terdengar meyakinkan.'}

${i.bahasa === 'dua_duanya' ? `Output: Tulis dua versi — pertama dalam Bahasa Indonesia (untuk jurnal nasional), lalu dalam English (untuk jurnal internasional). Keduanya harus berdiri sendiri sebagai abstrak yang lengkap.` : `Output dalam: ${i.bahasa === 'inggris' ? 'English only' : 'Bahasa Indonesia'}`}

BONUS (jika memungkinkan): Tambahkan "Catatan Editor" 1 kalimat di bagian paling bawah yang sedikit memecah suasana (misal: "Artikel ini telah melalui proses peer review oleh 3 reviewer yang semuanya relate dengan penelitian ini.")`)}
        outputFormat={`JUDUL ARTIKEL (formal & panjang)
NAMA PENULIS & AFILIASI
ABSTRAK (Background → Objective → Methods → Results → Conclusion)
KEYWORDS (5-7 kata kunci)
CATATAN EDITOR (bonus)`}
      />;

    // ── JELASKAN KONSEP & TEORI ───────────────────────────────────────────────
    case 'jelaskan-konsep':
      return <GenericGenerator
        toolId={toolId}
        title="Jelaskan Konsep & Teori Ini"
        description="Pilih kedalaman penjelasan yang Anda butuhkan — dari pemahaman dasar hingga analisis ahli yang siap dikutip di Bab 2. Terinspirasi dari Deep Explain (GPAI)."
        tips={[
          "Gunakan level 'Deep Dive' untuk membuat Tinjauan Pustaka yang kuat dan siap dikutip.",
          "Level 'Intisari Cepat' cocok untuk cek pemahaman sebelum presentasi atau sidang.",
          "Tambahkan nama peneliti/tahun jika ada teori spesifik yang ingin dijelaskan (misal: 'Theory of Planned Behavior Ajzen, 1991')."
        ]}
        fields={[
          {
            id: 'konsep', label: 'Nama Konsep / Teori / Istilah',
            placeholder: 'Contoh:\n- Kepemimpinan Transformasional (Bass & Riggio, 2006)\n- Structural Equation Modeling (SEM)\n- Teori Motivasi Herzberg\n- Social Capital (Putnam)\n- Human Capital Theory\n- Expectancy Theory (Vroom)\n- TAM (Technology Acceptance Model)\n- Triangulasi data dalam penelitian kualitatif',
            isTextarea: true,
          },
          {
            id: 'bidang', label: 'Bidang Studi / Konteks Penelitian',
            placeholder: 'Contoh: Manajemen SDM untuk skripsi S1 Ekonomi Bisnis tentang pengaruh gaya kepemimpinan terhadap produktivitas...',
          },
          {
            id: 'level', label: 'Level Kedalaman Penjelasan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'mudah', label: 'Mudah — ELI5 (Explain Like I\'m 5): konsep inti dalam bahasa sederhana, tanpa jargon' },
              { value: 'intisari', label: 'Intisari Cepat — core concept + poin utama + 1 analogi: untuk review kilat sebelum sidang' },
              { value: 'deep_dive', label: 'Deep Dive Akademis — definisi lengkap + dimensi/indikator + tokoh kunci + implikasi penelitian (untuk Bab 2)' },
              { value: 'expert', label: 'Expert Mode — kritik & debat teori + posisi berbagai aliran + celah/gap yang bisa dijadikan novelty' },
            ]
          },
          {
            id: 'tujuan', label: 'Tujuan Penggunaan Penjelasan Ini',
            type: 'radio', placeholder: '',
            options: [
              { value: 'bab2', label: 'Menulis Bab 2 / Tinjauan Pustaka — butuh definisi formal + dimensi + indikator' },
              { value: 'sidang', label: 'Persiapan Sempro / Sidang — butuh penjelasan yang bisa disampaikan lisan' },
              { value: 'pemahaman', label: 'Pemahaman Pribadi — baru dengar istilah ini, mau pahami dulu' },
              { value: 'operasional', label: 'Operasionalisasi Variabel — butuh dimensi & indikator yang bisa jadi kuesioner' },
            ]
          },
          {
            id: 'pertanyaan_spesifik', label: 'Pertanyaan Spesifik (opsional)',
            placeholder: 'Contoh: Apa perbedaan kepemimpinan transformasional dan transaksional? Bagaimana cara mengukurnya? Teori mana yang paling banyak digunakan di jurnal Indonesia?',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => t(`TUGAS: Jelaskan konsep/teori berikut dengan kedalaman yang diminta.

KONSEP / TEORI:
${i.konsep || '[konsep belum diisi]'}

Bidang studi: ${i.bidang || 'umum'}
Level kedalaman: ${i.level || 'deep_dive'}
Tujuan: ${i.tujuan || 'bab2'}
${i.pertanyaan_spesifik ? `\nPertanyaan spesifik dari penulis:\n${i.pertanyaan_spesifik}` : ''}

═══════════════════════════════════════
PANDUAN PER LEVEL
═══════════════════════════════════════
${i.level === 'mudah' ? `LEVEL MUDAH — ELI5:
- Jelaskan seolah berbicara kepada seseorang yang sama sekali tidak punya latar belakang akademis
- Gunakan analogi sehari-hari yang relevan dengan kehidupan mahasiswa Indonesia
- Maksimal 200 kata, tanpa jargon teknis (atau jika terpaksa pakai jargon, langsung jelaskan)
- Tutup dengan "Intinya:" — satu kalimat yang paling mudah diingat` :

i.level === 'intisari' ? `LEVEL INTISARI CEPAT:
- Definisi inti dalam 1-2 kalimat (yang bisa langsung dihafalkan)
- 3-5 poin utama yang harus diketahui
- 1 analogi kuat yang memperjelas
- Siapa yang mengembangkan teori ini dan kapan
- 1 contoh nyata penerapannya dalam penelitian` :

i.level === 'deep_dive' ? `LEVEL DEEP DIVE AKADEMIS:
- Definisi formal dari minimal 3 sumber/ahli berbeda (beserta tahun)
- Latar belakang pengembangan teori (konteks historis)
- Dimensi/aspek/komponen utama teori (bisa dibuat tabel)
- Indikator yang biasa digunakan untuk mengukurnya (jika bisa dikuantifikasi)
- Tokoh kunci dan kontribusinya masing-masing
- Bagaimana teori ini biasa digunakan dalam penelitian akademik Indonesia
- Contoh penggunaan dalam skripsi/jurnal
- Format kutipan APA 7 yang siap digunakan` :

`LEVEL EXPERT MODE:
- Sintesis dari berbagai aliran pemikiran tentang konsep ini
- Perdebatan dan kritik akademis terhadap teori ini
- Keterbatasan dan asumsi yang sering dikritik
- Perkembangan teori ini dari waktu ke waktu (versi awal vs revisi terbaru)
- Gap/celah yang masih ada dalam literatur (potensi novelty penelitian)
- Teori alternatif atau komplementer yang perlu diketahui
- Rekomendasi: kapan sebaiknya menggunakan vs menghindari teori ini`}

${i.tujuan === 'bab2' ? `\nKHUSUS UNTUK BAB 2:\nAkhiri dengan format siap kutip:\n"[Nama Teori] dapat didefinisikan sebagai [definisi] (Nama Ahli, Tahun). Menurut [Ahli lain] ([tahun]), [penjelasan tambahan]. Dalam penelitian ini, [nama teori] dioperasionalisasikan melalui [dimensi/indikator]..."` : ''}

${i.tujuan === 'operasional' ? `\nKHUSUS OPERASIONALISASI:\nSajikan tabel operasionalisasi:\n| Variabel | Dimensi | Indikator | Skala Pengukuran | Sumber |\n— minimal 3-5 dimensi dengan 2-4 indikator per dimensi` : ''}

${i.tujuan === 'sidang' ? `\nKHUSUS PERSIAPAN SIDANG:\n- Tambahkan "Cara menjelaskan ke penguji dalam 60 detik" di bagian akhir\n- Antisipasi 2-3 pertanyaan penguji tentang teori ini + jawaban yang tepat` : ''}`)}
        outputFormat={`1. DEFINISI & PENJELASAN (sesuai level yang dipilih)
2. DIMENSI / KOMPONEN KUNCI
3. CARA MENGUTIP & MENGGUNAKAN DI SKRIPSI/JURNAL
4. PERTANYAAN YANG MUNGKIN DITANYAKAN PENGUJI`}
      />;

    // ── RINGKASAN & FLASHCARD ─────────────────────────────────────────────────
    case 'ringkasan-flashcard':
      return <GenericGenerator
        toolId={toolId}
        title="Ringkasan & Flashcard Akademik"
        description="Ubah bab skripsi, materi kuliah, atau catatan penelitian menjadi ringkasan terstruktur, flashcard Q&A, dan simulasi pertanyaan sidang — persiapan terbaik sebelum sempro atau sidang akhir."
        tips={[
          "Paste seluruh teks Bab 1–5 atau bagian tertentu — semakin lengkap input, semakin tajam flashcard yang dihasilkan.",
          "Mode 'Persiapan Sidang' menghasilkan pertanyaan yang kemungkinan besar akan muncul dari penguji.",
          "Flashcard bisa di-copy dan dimasukkan ke Anki atau Quizlet untuk belajar spaced repetition."
        ]}
        fields={[
          {
            id: 'tujuan', label: 'Tujuan Penggunaan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'sidang', label: 'Persiapan Sidang / Sempro — flashcard + simulasi pertanyaan penguji paling tajam' },
              { value: 'ujian', label: 'Persiapan Ujian Mata Kuliah — ringkasan konsep + kuis pilihan' },
              { value: 'review', label: 'Review Cepat Skripsi Sendiri — rekap semua poin penting per bab' },
              { value: 'presentasi', label: 'Persiapan Presentasi — poin kunci + Q&A yang mungkin ditanya audiens' },
            ]
          },
          {
            id: 'teks_materi', label: 'Teks / Materi yang Ingin Diringkas',
            placeholder: 'Paste di sini:\n- Seluruh bab skripsi (Bab 1, 2, 3, 4, atau 5)\n- Catatan kuliah atau slide presentasi\n- Materi penelitian atau review literatur\n- Bisa juga paste rangkuman yang sudah ada untuk diperhalus...',
            isTextarea: true,
          },
          {
            id: 'konteks', label: 'Konteks Materi',
            placeholder: 'Contoh: Bab 3 skripsi manajemen SDM tentang pengaruh kepemimpinan transformasional terhadap kinerja karyawan, menggunakan metode regresi berganda, sampel 120 karyawan PT XYZ...',
          },
          {
            id: 'jumlah_flashcard', label: 'Jumlah Flashcard yang Diinginkan',
            type: 'radio', placeholder: '',
            options: [
              { value: '10', label: '10 flashcard — ringkas, hanya yang paling krusial' },
              { value: '20', label: '20 flashcard — standar, cukup untuk review 30 menit' },
              { value: '30', label: '30 flashcard — komprehensif, untuk persiapan mendalam' },
              { value: 'semua', label: 'Sebanyak mungkin — ekstrak semua poin penting dari materi' },
            ]
          },
          {
            id: 'level_kesulitan', label: 'Level Kesulitan Pertanyaan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'pemula', label: 'Dasar — pertanyaan konsep & definisi (cocok untuk review awal)' },
              { value: 'menengah', label: 'Menengah — pertanyaan analisis & hubungan antar konsep' },
              { value: 'penguji', label: 'Level Penguji — pertanyaan kritis & sanggahan yang kemungkinan keluar saat sidang' },
              { value: 'campuran', label: 'Campuran — mix dari dasar sampai level penguji' },
            ]
          },
          {
            id: 'format_tambahan', label: 'Output Tambahan yang Diinginkan',
            type: 'radio', placeholder: '',
            options: [
              { value: 'ringkasan_saja', label: 'Ringkasan + Flashcard saja' },
              { value: 'dengan_simulasi', label: 'Ringkasan + Flashcard + Simulasi Pertanyaan Penguji (dengan jawaban ideal)' },
              { value: 'dengan_mindmap', label: 'Ringkasan + Flashcard + Struktur Mind Map (dalam teks)' },
              { value: 'lengkap', label: 'Semua: Ringkasan + Flashcard + Simulasi Penguji + Mind Map + Checklist' },
            ]
          }
        ]}
        taskTemplate={i => t(`TUGAS: Proses materi berikut menjadi alat belajar akademis yang efektif.

Tujuan: ${i.tujuan || 'sidang'}
Konteks: ${i.konteks || '[tidak disebutkan]'}
Jumlah flashcard: ${i.jumlah_flashcard || '20'}
Level kesulitan: ${i.level_kesulitan || 'campuran'}
Output tambahan: ${i.format_tambahan || 'dengan_simulasi'}

═══════════════════════════════════════
MATERI SUMBER
═══════════════════════════════════════
${i.teks_materi || '[materi belum diisi]'}

═══════════════════════════════════════
PANDUAN PEMBUATAN
═══════════════════════════════════════

## BAGIAN 1: RINGKASAN EKSEKUTIF
Buat ringkasan terstruktur dari materi di atas:
- Poin kunci per bagian (bullet points)
- Konsep utama yang harus dikuasai (bold)
- Hubungan antar konsep (jika ada)
- Angka/data/statistik penting yang harus diingat
Panjang ringkasan: padat, tidak lebih dari 30% dari teks asli

## BAGIAN 2: FLASHCARD Q&A
Buat ${i.jumlah_flashcard || '20'} flashcard dengan format:
**Kartu [N]**
❓ PERTANYAAN: [pertanyaan yang menguji pemahaman]
✅ JAWABAN: [jawaban lengkap dan tepat]
💡 TIPS INGAT: [mnemonic, analogi, atau cara mudah mengingat — opsional]

Level pertanyaan: ${i.level_kesulitan === 'pemula' ? 'Fokus pada definisi, konsep dasar, dan hafalan — pertanyaan dimulai dengan "Apa itu...", "Sebutkan...", "Jelaskan..."' :
i.level_kesulitan === 'menengah' ? 'Fokus pada analisis dan hubungan — pertanyaan dimulai dengan "Mengapa...", "Bagaimana...", "Apa perbedaan antara...", "Jelaskan hubungan antara..."' :
i.level_kesulitan === 'penguji' ? 'Pertanyaan kritis dan sanggahan yang kemungkinan ditanyakan penguji sidang/sempro: "Mengapa Anda memilih teori X bukan Y?", "Apa kelemahan metodologi Anda?", "Bagaimana jika...?", "Apa kontribusi unik penelitian ini?"' :
'Campuran: 30% definisi dasar, 40% analisis dan hubungan, 30% pertanyaan kritis level penguji'}

${i.format_tambahan?.includes('simulasi') || i.format_tambahan === 'lengkap' ? `
## BAGIAN 3: SIMULASI PERTANYAAN PENGUJI
Buat 10 pertanyaan paling tajam yang kemungkinan ditanyakan penguji/dosen, beserta:
- Pertanyaan (formulasi persis seperti penguji biasanya bertanya)
- Jawaban ideal (bagaimana sebaiknya menjawab — singkat, tepat, tidak defensif)
- Jebakan yang harus dihindari (kesalahan umum dalam menjawab pertanyaan ini)

Format: 
🎤 PENGUJI: "..."
✅ JAWABAN IDEAL: "..."
⚠️ JANGAN: "..."` : ''}

${i.format_tambahan?.includes('mindmap') || i.format_tambahan === 'lengkap' ? `
## BAGIAN 4: STRUKTUR MIND MAP (Format Teks)
Sajikan struktur hierarki konsep dalam format outline yang bisa dijadikan mind map:
TOPIK UTAMA
├── Subtopik 1
│   ├── Poin A
│   ├── Poin B
│   └── Poin C
├── Subtopik 2
...` : ''}

${i.format_tambahan === 'lengkap' ? `
## BAGIAN 5: CHECKLIST PERSIAPAN
Buat checklist "Apa yang harus saya kuasai sebelum sidang/ujian":
☐ [item 1]
☐ [item 2]
... dst.` : ''}`)}
        outputFormat={`1. RINGKASAN EKSEKUTIF (poin kunci terstruktur)
2. FLASHCARD Q&A (siap dicetak/di-copy ke Anki)
3. SIMULASI PENGUJI (pertanyaan + jawaban ideal)
4. MIND MAP (struktur hierarki konsep)
5. CHECKLIST PERSIAPAN`}
      />;

    // ── FEEDBACK DOSEN PEMBIMBING ─────────────────────────────────────────────
    case 'feedback-dosen': {
      return <GenericGenerator
        toolId={toolId}
        title="Simulasi Feedback Dosen Pembimbing"
        description="Paste draft bab atau paragraf — AI berperan sebagai dosen pembimbing yang memberikan feedback berlapis: skor per dimensi, kelemahan kritis dengan kutipan langsung, prioritas revisi terurut, dan prediksi pertanyaan bimbingan yang spesifik."
        tip="Semakin detail draft dan konteks penelitianmu (topik, metode, jurusan), semakin akurat simulasinya. Cocok untuk 'test' sebelum bimbingan resmi — perlakukan seperti bimbingan bayangan."
        fields={[
          {
            id: 'bab', label: 'Bab / Bagian yang Di-review',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'Bab 1 — Latar Belakang & Rumusan Masalah', label: 'Bab 1 — Latar Belakang & Rumusan Masalah' },
              { value: 'Bab 2 — Kajian Pustaka / Tinjauan Teori & Kerangka Konseptual', label: 'Bab 2 — Kajian Pustaka & Kerangka Konseptual' },
              { value: 'Bab 3 — Metodologi Penelitian (desain, populasi, instrumen, analisis)', label: 'Bab 3 — Metodologi Penelitian' },
              { value: 'Bab 4 — Hasil Penelitian & Pembahasan', label: 'Bab 4 — Hasil & Pembahasan' },
              { value: 'Bab 5 — Kesimpulan, Implikasi & Saran', label: 'Bab 5 — Kesimpulan & Saran' },
              { value: 'Abstrak (Skripsi/Tesis/Jurnal)', label: 'Abstrak' },
              { value: 'Proposal Penelitian Lengkap (Bab 1–3)', label: 'Proposal Penelitian (Bab 1–3)' },
              { value: 'Draft Jurnal Ilmiah — format IMRAD', label: 'Draft Jurnal Ilmiah (IMRAD)' },
              { value: 'Tinjauan Pustaka / Literature Review mandiri', label: 'Tinjauan Pustaka / Lit. Review' },
            ]
          },
          {
            id: 'draft', label: 'Draft / Teks yang Ingin Di-review',
            placeholder: 'Paste bagian draft skripsi, tesis, atau jurnal di sini. Bisa satu paragraf, satu sub-bab, atau keseluruhan bab...',
            isTextarea: true,
          },
          {
            id: 'konteks', label: 'Konteks Penelitian (judul/topik/metode)',
            placeholder: 'Contoh: "Skripsi S1 Manajemen, topik: pengaruh disiplin kerja terhadap kinerja karyawan BUMN, metode: kuantitatif survey, 120 responden, regresi linear berganda"',
          },
          {
            id: 'rigor', label: 'Persona Dosen Pembimbing',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Pembimbing Supportif: nada positif dan membangun, fokus progress bertahap, tidak terlalu kritis pada detail kecil', label: '🤝 Supportif' },
              { value: 'Pembimbing Standar: seimbang antara apresiasi dan kritik konstruktif, realistis, standar kampus pada umumnya', label: '⚖️ Standar' },
              { value: 'Pembimbing Ketat: sangat detail dan kritis, tidak ada yang lolos, standar jurnal internasional, tidak sabar dengan kualitas biasa-biasa saja', label: '🔬 Ketat & Perfeksionis' },
              { value: 'Penguji Sidang: mode adversarial penuh, cari semua kelemahan dari sudut metodologi, teori, dan logika argumen sebelum mahasiswa maju sidang', label: '⚔️ Penguji Sidang' },
            ]
          },
          {
            id: 'fokus', label: 'Aspek yang Ingin Difokuskan (opsional)',
            placeholder: 'Contoh: "Fokus ke kekuatan argumentasi latar belakang", "Cek apakah variabel sudah terdefinisi operasional dengan baik", "Nilai koherensi antar paragraf"...',
          },
        ]}
        taskTemplate={i => `Kamu adalah dosen pembimbing akademik berpengalaman (20+ tahun membimbing skripsi/tesis) dengan persona: **${i.rigor || 'Pembimbing Standar'}**.

Mahasiswa datang membawa draft untuk bimbingan. Berikan feedback yang sangat komprehensif, spesifik, dan terstruktur — kutip langsung dari teks jika ada masalah.

**BAGIAN YANG DIBAWA:** ${i.bab || 'Belum ditentukan'}
**KONTEKS PENELITIAN:** ${i.konteks || 'Tidak disebutkan — inferensikan dari draft'}
${i.fokus ? `**PERMINTAAN KHUSUS MAHASISWA:** ${i.fokus}` : ''}

**DRAFT YANG DIBAWA MAHASISWA:**
---
${i.draft || '—'}
---

PANDUAN FEEDBACK BERBASIS BAB:
- Bab 1: Periksa urgency argumen (Das Sollen vs Das Sein), ketajaman rumusan masalah, kejelasan tujuan dan manfaat penelitian
- Bab 2: Periksa kedalaman sintesis (bukan sekadar meringkas), relevansi teori, kerangka konseptual yang logis, keterkaitan hipotesis dengan teori
- Bab 3: Periksa justifikasi desain penelitian, validitas & reliabilitas instrumen, ketepatan teknik analisis dengan tujuan penelitian
- Bab 4: Periksa konsistensi hasil dengan RQ, kedalaman interpretasi (bukan sekadar deskripsi angka), keterhubungan dengan teori di Bab 2
- Bab 5: Periksa keselarasan kesimpulan dengan tujuan penelitian, implikasi yang konkret, saran yang actionable (bukan generik)
- Abstrak: Periksa 5 elemen standar (latar, tujuan, metode, hasil, kesimpulan), word count, ketiadaan sitasi
- Jurnal IMRAD: Periksa novelty, contribution statement, kekuatan discussion section, alignment dengan scope jurnal target

Berikan skor per dimensi (1–10), kutip langsung teks yang bermasalah, dan tunjukkan versi perbaikan yang konkret.`}
        outputFormat={`## 📋 LAPORAN BIMBINGAN — [BAB/BAGIAN]

---

### 🎯 SKOR KESIAPAN KESELURUHAN
**[X/10]** — [STATUS: BELUM LAYAK / PERLU REVISI MAYOR / PERLU REVISI MINOR / SIAP LANJUT]

---

### 📊 SKOR PER DIMENSI
| Dimensi | Skor | Keterangan Singkat |
|---------|------|-------------------|
| Kejelasan Argumen / Logika | /10 | |
| Kedalaman Konten / Analisis | /10 | |
| Ketepatan Metodologi / Teori | /10 | |
| Koherensi & Alur Tulisan | /10 | |
| Penggunaan Referensi / Sitasi | /10 | |
| Kesesuaian Format & Bahasa | /10 | |

---

### ✅ YANG SUDAH BAIK (Pertahankan)
1. [Poin kuat spesifik — kutip dari teks jika relevan]
2. [Poin kuat spesifik]
3. [Poin kuat spesifik]

---

### ❌ KELEMAHAN KRITIS (Wajib Direvisi)

**[1] [Nama Masalah]** 🔴 KRITIS
> Kutipan teks bermasalah: *"..."*
- **Masalah:** [penjelasan spesifik mengapa ini bermasalah]
- **Saran perbaikan:** [instruksi konkret apa yang harus dilakukan]
- **Contoh revisi:** [berikan versi yang diperbaiki jika memungkinkan]

**[2] [Nama Masalah]** 🟡 PENTING
> [Kutipan jika ada]
- **Masalah:** ...
- **Saran perbaikan:** ...

**[3] [Nama Masalah]** 🟢 MINOR
[dst.]

---

### 📋 ROADMAP REVISI (Urutan Prioritas)
| # | Tugas Revisi | Estimasi Waktu | Urgensi |
|---|--------------|----------------|---------|
| 1 | | | 🔴 Wajib sebelum bimbingan berikut |
| 2 | | | 🟡 Selesaikan minggu ini |
| 3 | | | 🟢 Bisa paralel |

---

### ❓ PREDIKSI PERTANYAAN SAAT BIMBINGAN
1. [Pertanyaan spesifik yang kemungkinan besar akan muncul — berdasarkan kelemahan yang teridentifikasi]
2. [Pertanyaan tentang teori atau referensi]
3. [Pertanyaan metodologis]
4. [Pertanyaan tentang relevansi/kontribusi]
5. [Pertanyaan yang menjebak / devil's advocate]

---

### 💡 CATATAN AKHIR DOSEN
[Komentar penutup realistis sesuai persona — apakah mahasiswa ini bisa maju ke bab berikutnya, atau perlu revisi total]`}
      />;
    }

    // ── CEK PLAGIARISME & ORIGINALITAS ───────────────────────────────────────
    case 'cek-plagiarisme': {
      return <GenericGenerator
        toolId={toolId}
        title="Cek Plagiarisme & Strategi Originalitas"
        description="Analisis mendalam pola teks yang berisiko plagiarisme: kalimat generik, terjemahan literal, parafrase buruk, self-plagiarism. Hasilkan estimasi risiko per kalimat, kategori masalah (bukan hanya 'berisiko'), dan versi yang diperbaiki menggunakan teknik parafrase akademis yang tepat."
        tip="Tool ini tidak menggantikan Turnitin — tapi menyelamatkan Anda dari similarity tinggi sebelum terlambat. Semakin detail teks dan konteksnya, semakin tajam diagnosisnya."
        fields={[
          {
            id: 'teks', label: 'Teks / Paragraf yang Ingin Dicek',
            placeholder: 'Paste satu atau beberapa paragraf yang ingin dianalisis. Bisa dari Bab 2 Tinjauan Pustaka, Bab 1 Latar Belakang, atau bagian mana saja...',
            isTextarea: true,
          },
          {
            id: 'konteks', label: 'Konteks & Asal Teks',
            placeholder: 'Contoh: "Ini parafrase dari jurnal Smith et al. (2022) tentang motivasi kerja" atau "Ini terjemahan dari buku berbahasa Inggris" atau "Ini tulisan saya sendiri, khawatir terlalu klise"',
          },
          {
            id: 'jenis', label: 'Jenis Risiko yang Dikuatirkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Plagiarisme verbatim / copy-paste: kalimat terlalu mirip sumber asli', label: '📋 Verbatim / Copy-paste' },
              { value: 'Plagiarisme terjemahan: terjemahan terlalu literal dari sumber asing', label: '🌐 Terjemahan Literal' },
              { value: 'Parafrase dangkal: kata diganti tapi struktur kalimat sama persis', label: '♻️ Parafrase Dangkal' },
              { value: 'Self-plagiarism: teks diambil dari karya sendiri yang sudah pernah dipublikasi', label: '🔄 Self-Plagiarism' },
              { value: 'Analisis menyeluruh: cek semua jenis risiko di atas sekaligus', label: '🔍 Analisis Menyeluruh' },
            ]
          },
          {
            id: 'output', label: 'Mode Output',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Diagnosis lengkap per kalimat + versi yang diperbaiki dengan teknik parafrase yang dijelaskan', label: 'Diagnosis Lengkap + Perbaikan' },
              { value: 'Hanya diagnosis dan estimasi risiko — tanpa perbaikan', label: 'Hanya Diagnosis' },
              { value: 'Langsung tulis ulang semua teks menjadi versi yang lebih original', label: 'Tulis Ulang Langsung' },
            ]
          },
          {
            id: 'target_similarity', label: 'Target Similarity (opsional)',
            placeholder: 'Contoh: "Kampus kami batas Turnitin 20%", "Target di bawah 15%", "Untuk jurnal Scopus, target < 10%"',
          },
        ]}
        taskTemplate={i => `Kamu adalah pakar deteksi plagiarisme akademik dan konsultan penulisan ilmiah dengan pemahaman mendalam tentang standar Turnitin, iThenticate, dan pola bahasa akademis.

**TEKS YANG DIANALISIS:**
---
${i.teks || '—'}
---

**KONTEKS / ASAL TEKS:** ${i.konteks || 'Tidak disebutkan'}
**JENIS RISIKO YANG DIKUATIRKAN:** ${i.jenis || 'Analisis menyeluruh'}
**MODE OUTPUT:** ${i.output || 'Diagnosis lengkap per kalimat + versi yang diperbaiki'}
${i.target_similarity ? `**TARGET SIMILARITY:** ${i.target_similarity}` : ''}

PANDUAN ANALISIS:
1. Periksa setiap kalimat atau kelompok kalimat untuk pola berisiko
2. Kategorikan: [VERBATIM] [TERJEMAHAN LITERAL] [PARAFRASE DANGKAL] [KALIMAT GENERIK/KLISE] [AMAN]
3. Untuk yang berisiko: jelaskan MENGAPA berisiko dan gunakan teknik parafrase yang tepat (restrukturisasi kalimat, sinonim akademis, synthesizing, paraphrase + cite, summarizing)
4. Berikan estimasi persentase similarity per segmen teks
5. Hasilkan versi yang diperbaiki dengan penjelasan teknik yang digunakan`}
        outputFormat={`## 🔍 LAPORAN DETEKSI PLAGIARISME

---

### 📊 RINGKASAN RISIKO
**Estimasi Similarity Keseluruhan:** ~[X]% (sebelum perbaikan)
**Target Setelah Perbaikan:** ~[X]% (proyeksi)

| Kategori Risiko | Jumlah Kalimat | Tingkat Urgensi |
|-----------------|----------------|-----------------|
| 🔴 VERBATIM / Copy-paste | | Wajib Tulis Ulang |
| 🟠 Terjemahan Literal | | Perlu Restrukturisasi |
| 🟡 Parafrase Dangkal | | Perlu Sinonim + Restruktur |
| 🟢 Kalimat Generik/Klise | | Opsional — Perkaya |
| ✅ Aman | | Pertahankan |

---

### 🔬 ANALISIS PER KALIMAT / SEGMEN

**[Kalimat/Segmen 1]:**
> *"[kutip teks asli]"*
- **Kategori:** [VERBATIM / TERJEMAHAN / PARAFRASE DANGKAL / GENERIK / AMAN]
- **Masalah:** [jelaskan spesifik mengapa berisiko]
- **Teknik Perbaikan:** [nama teknik: restrukturisasi / sinonim akademis / synthesizing / dll.]
- **Versi Diperbaiki:** *"[teks yang sudah diperbaiki]"*

[Ulangi untuk setiap kalimat/segmen berisiko]

---

### ✏️ VERSI TEKS LENGKAP YANG SUDAH DIPERBAIKI
[Seluruh teks, ditulis ulang dengan semua perbaikan terintegrasi — siap copy-paste]

---

### 💡 TEKNIK PARAFRASE YANG DIGUNAKAN
| Teknik | Contoh Penerapan di Teks Ini |
|--------|------------------------------|

---

### 🎯 REKOMENDASI LANJUTAN
[Saran konkret untuk menurunkan similarity lebih lanjut + tips untuk bab/bagian lain yang biasanya berisiko tinggi]`}
      />;
    }

    // ── JOURNAL FINDER ───────────────────────────────────────────────────────
    case 'journal-finder': {
      return <GenericGenerator
        toolId={toolId}
        title="Journal Finder — Rekomendasi Jurnal Target"
        description="Masukkan abstrak + bidang + metode → AI rekomendasikan 3 jurnal utama + tabel alternatif, lengkap dengan Impact Factor, CiteScore, Acceptance Rate, APC, review time, sistem submit, scope match, dan strategi submit yang disesuaikan dengan naskahmu."
        tip="Terinspirasi dari Journal Finder AI Bedah Jurnal. Sertakan kata kunci penelitian dan metode yang digunakan — ini menentukan kecocokan scope jurnal. Waspada terhadap jurnal predator: AI akan memperingatkan jika ada nama jurnal yang mencurigakan."
        fields={[
          {
            id: 'abstrak', label: 'Abstrak / Ringkasan Penelitian',
            placeholder: 'Paste abstrak jurnal Anda di sini — atau tuliskan ringkasan topik, metode penelitian, temuan utama, dan kontribusi penelitian...',
            isTextarea: true,
          },
          {
            id: 'bidang', label: 'Bidang / Sub-Disiplin Ilmu',
            placeholder: 'Contoh: "Psikologi Organisasi — motivasi dan kinerja karyawan sektor publik", "Computer Science — federated learning untuk mobile IoT devices", "Hukum Bisnis — perlindungan konsumen e-commerce di ASEAN"',
          },
          {
            id: 'metode', label: 'Metode Penelitian',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'Kuantitatif — survei / kuesioner / pengujian hipotesis statistik', label: 'Kuantitatif (survei/hipotesis)' },
              { value: 'Kuantitatif — eksperimen / quasi-eksperimen', label: 'Kuantitatif (eksperimen)' },
              { value: 'Kualitatif — wawancara / observasi / studi kasus / grounded theory', label: 'Kualitatif' },
              { value: 'Mixed Methods — kombinasi kuantitatif dan kualitatif', label: 'Mixed Methods' },
              { value: 'Systematic Literature Review / Meta-Analysis / Bibliometric', label: 'SLR / Meta-Analysis / Bibliometric' },
              { value: 'Pengembangan model / framework / algoritma / sistem', label: 'Model / Framework / Algoritma' },
              { value: 'Studi kasus tunggal atau multipel', label: 'Studi Kasus' },
              { value: 'Penelitian hukum normatif / doktrinal', label: 'Hukum Normatif' },
            ]
          },
          {
            id: 'target', label: 'Target Indeksasi',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Scopus Q1 atau Q2 — jurnal internasional bereputasi tinggi, IF > 2.0', label: 'Scopus Q1/Q2' },
              { value: 'Scopus Q3 atau Q4 — jurnal internasional terindeks, IF < 2.0', label: 'Scopus Q3/Q4' },
              { value: 'WoS (Web of Science) / ESCI / SSCI / SCI — high-impact', label: 'WoS / ESCI' },
              { value: 'Sinta 1 atau Sinta 2 — jurnal nasional terakreditasi Dikti', label: 'Sinta 1/2' },
              { value: 'Sinta 3 sampai Sinta 6 — jurnal nasional terindeks', label: 'Sinta 3–6' },
              { value: 'Semua opsi — dari nasional Sinta hingga internasional Scopus Q1', label: 'Semua (nasional + internasional)' },
            ]
          },
          {
            id: 'syarat', label: 'Preferensi & Syarat Khusus (opsional)',
            placeholder: 'Contoh: "Harus open access / diamond OA", "APC < USD 500 atau gratis", "Review time < 3 bulan", "Penerbit bereputasi (Elsevier/Springer/Taylor&Francis)", "Bukan hybrid journal", "Ada waiver untuk negara berkembang"',
          },
          {
            id: 'keywords', label: 'Kata Kunci Penelitian (opsional)',
            placeholder: 'Contoh: "digital literacy, self-regulated learning, higher education, Indonesia" atau "deep learning, object detection, YOLO, embedded systems"',
          },
        ]}
        taskTemplate={i => `Kamu adalah pakar bibliometrik, akademisi dengan pengalaman publikasi di 50+ jurnal internasional, dan konsultan strategi publikasi yang memahami lanskap Scopus, WoS, Sinta, dan DOAJ secara mendalam.

Bantu peneliti menemukan jurnal target yang paling strategis berdasarkan:

**ABSTRAK / RINGKASAN:**
${i.abstrak || '—'}

**BIDANG / SUB-DISIPLIN:** ${i.bidang || 'Belum disebutkan'}
**METODE PENELITIAN:** ${i.metode || 'Belum disebutkan'}
**TARGET INDEKSASI:** ${i.target || 'Semua opsi'}
${i.keywords ? `**KATA KUNCI:** ${i.keywords}` : ''}
${i.syarat ? `**SYARAT KHUSUS:** ${i.syarat}` : ''}

PANDUAN:
1. Rekomendasikan hanya jurnal yang SUNGGUH-SUNGGUH ada dan terindeks — jangan mengarang
2. Berikan estimasi IF/SJR/CiteScore terbaru yang Anda ketahui (tandai jika tidak yakin)
3. Periksa apakah ada indikasi jurnal predator (tanpa peer-review ketat, fee tidak transparan) — beri peringatan
4. Sesuaikan scope match dengan metode penelitian dan sub-bidang yang spesifik
5. Berikan strategi submit yang berbeda untuk setiap jurnal berdasarkan karakteristiknya`}
        outputFormat={`## 🎯 REKOMENDASI JURNAL TARGET

---

### 🥇 PILIHAN UTAMA — Paling Strategis
**Nama Jurnal:** [Nama lengkap resmi]
**Penerbit:** [Nama penerbit] | **ISSN:** [p-ISSN / e-ISSN]
**Indeksasi:** [Scopus Qx / WoS / Sinta-x] | **CiteScore:** [angka] | **SJR:** [angka]
**Impact Factor (JIF):** [angka, tahun] | **h-index:** [angka]
**Acceptance Rate:** ~[X]% | **Review Time:** ~[X] minggu
**APC:** [Gratis / USD/EUR xxx] | **Open Access:** [Ya/Tidak/Hybrid]
**Sistem Submit:** [OJS / ScholarOne / Editorial Manager / Email]
**Scope Match:** ⭐⭐⭐⭐⭐ — [Penjelasan mengapa topik ini sangat cocok dengan scope jurnal]
**Strategi Spesifik:** [Tips untuk jurnal ini — apa yang editor suka, bagian yang perlu diperkuat]
**⚠️ Perhatian:** [Hal kritis yang harus disiapkan sebelum submit ke jurnal ini]
🔗 **Link:** [URL halaman Author Guidelines / Submit]

---

### 🥈 CADANGAN 1 — Alternatif Realistis
[Format yang sama persis — lengkap dengan semua field di atas]

---

### 🥉 CADANGAN 2 — Opsi Lebih Mudah / Cepat
[Format yang sama persis]

---

### 📋 JURNAL ALTERNATIF LAINNYA
| Jurnal | Penerbit | Indeksasi | IF/SJR | Accept Rate | APC | Scope Match |
|--------|----------|-----------|--------|-------------|-----|-------------|
| | | | | | | ⭐⭐⭐ |

---

### ⚠️ PERINGATAN JURNAL PREDATOR (jika relevan)
[Nama jurnal yang mencurigakan + alasan mengapa harus dihindari]

---

### 📈 ROADMAP SUBMIT STRATEGIS
| Urutan | Jurnal | Alasan Urutan | Estimasi Keputusan |
|--------|--------|---------------|-------------------|
| 1 | | | |
| 2 (jika ditolak) | | | |
| 3 (fallback) | | | |

---

### 🛠️ CHECKLIST PERSIAPAN SEBELUM SUBMIT
- [ ] [Item spesifik berdasarkan persyaratan jurnal yang direkomendasikan]
- [ ] [Kesesuaian format — jumlah kata, gambar, referensi minimum]
- [ ] [Cover letter — poin yang harus ada]
- [ ] [Hal teknis: DOI, ORCID, ethics statement, data availability]`}
      />;
    }

    // ── ELEVATOR BAHASA INGGRIS AKADEMIS ─────────────────────────────────────
    case 'english-elevator': {
      return <GenericGenerator
        toolId={toolId}
        title="Elevator Bahasa Inggris Akademis"
        description="Upgrade teks bahasa Inggris per kalimat ke level native academic — dari terjemahan kaku menjadi prosa ilmiah yang presisi, elegan, dan sophisticated. Hasilkan tabel perubahan annotated (sebelum–sesudah–alasan) dan evaluasi bahasa dengan skor progres."
        tip="Terinspirasi dari 'Academic Tone Elevator' AI Bedah Jurnal. Berbeda dari Humanizer — tool ini MENINGKATKAN KUALITAS akademis, bukan menyamarkan AI. Sebutkan bidang ilmu agar terminologi teknis tetap akurat."
        fields={[
          {
            id: 'teks', label: 'Teks Bahasa Inggris yang Ingin Di-upgrade',
            placeholder: 'Paste teks di sini — boleh hasil Google Translate, DeepL, atau tulisan sendiri yang masih terasa kaku. Bisa 1 kalimat sampai beberapa paragraf...',
            isTextarea: true,
          },
          {
            id: 'bagian', label: 'Bagian Naskah (untuk konteks tone & style)',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'Abstract — ringkas, informatif, mengikuti struktur IMRAD mini, tanpa sitasi', label: 'Abstract' },
              { value: 'Introduction / Background — argumentatif, membangun case untuk penelitian, novelty statement', label: 'Introduction / Background' },
              { value: 'Literature Review — sintesis kritis, bukan summary, menunjukkan gap pengetahuan', label: 'Literature Review' },
              { value: 'Methodology — presisi teknis, reproducible, passive/active voice sesuai disiplin', label: 'Methodology' },
              { value: 'Results / Findings — faktual, objektif, tidak interpretif, data-driven', label: 'Results / Findings' },
              { value: 'Discussion — interpretatif, komparatif dengan literatur, implikasi teoritis', label: 'Discussion' },
              { value: 'Conclusion & Implications — meringkas kontribusi, limitation, future research', label: 'Conclusion & Implications' },
              { value: 'Cover Letter ke Editor Jurnal — profesional, persuasif, concise', label: 'Cover Letter' },
              { value: 'Response to Reviewer / Rebuttal Letter — diplomatik, defensible, systematic', label: 'Rebuttal / Response to Reviewer' },
              { value: 'Keywords — relevan, terindeks, sesuai standar jurnal target', label: 'Keywords' },
            ]
          },
          {
            id: 'bidang', label: 'Bidang Keilmuan (untuk terminologi teknis)',
            placeholder: 'Contoh: "Social Sciences / Education", "Engineering / Computer Science", "Medical / Health Sciences", "Law / Humanities", "Natural Sciences / Biology"',
          },
          {
            id: 'target', label: 'Target Standar Bahasa',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Academic English — level Scopus Q3/Q4: grammar benar, formal, clear, tidak ada error kritis', label: '📗 Scopus Q3/Q4 (Acceptable)' },
              { value: 'High-Impact Academic English — level Scopus Q1/Q2: presisi tinggi, vocabulary sophisticated, argumentation sharp', label: '📘 Scopus Q1/Q2 (High Standard)' },
              { value: 'Native-Level Academic English — level WoS/Nature/Science/Elsevier flagship: nuanced, concise, elegant, publishable as-is', label: '📕 WoS / Top-tier Journal (Native)' },
            ]
          },
          {
            id: 'instruksi', label: 'Instruksi Khusus (opsional)',
            placeholder: 'Contoh: "Jangan ubah angka dan nama proper", "Pertahankan active voice", "Buat lebih concise — maks 150 kata", "Hindari kata-kata yang sangat formal/archaic", "Cocokkan dengan style APA 7"',
          },
        ]}
        taskTemplate={i => `Kamu adalah native English academic editor dan peer reviewer berpengalaman di jurnal ${i.target?.includes('WoS') ? 'WoS/Nature/Elsevier flagship' : i.target?.includes('Q1') ? 'Scopus Q1/Q2' : 'Scopus Q3/Q4'} dengan spesialisasi di bidang ${i.bidang || 'academic writing'}.

Tugasmu: upgrade teks bahasa Inggris akademis berikut ke standar: **${i.target || 'Scopus Q1/Q2 Ready'}**

**BAGIAN NASKAH:** ${i.bagian || 'Academic paper'}
**BIDANG KEILMUAN:** ${i.bidang || 'General academic'}
${i.instruksi ? `**INSTRUKSI KHUSUS:** ${i.instruksi}` : ''}

**TEKS ASLI:**
---
${i.teks || '—'}
---

PANDUAN UPGRADE PER BAGIAN:
- Abstract: pastikan 5 elemen ada (background, gap, objective, method, result/conclusion), tidak ada "In this study we" berulang, gunakan present tense untuk hasil
- Introduction: perkuat "research gap" statement, hindari "However, limited studies have...", gunakan transisi yang lebih sophisticated
- Literature Review: ganti summary menjadi synthesis, hindari "Many researchers said", gunakan hedging language yang tepat
- Methodology: passive voice untuk mendeskripsikan prosedur, presisi dalam naming teknik statistik/analisis
- Results: hindari interpretasi prematur, buat kalimat topik yang informatif
- Discussion: perkuat "This finding aligns with / contradicts / extends..." pattern
- Conclusion: hindari "In conclusion, this study concludes...", langsung ke kontribusi

Berikan output yang sangat terstruktur — annotated changes dengan penjelasan linguistik yang spesifik.`}
        outputFormat={`## ✏️ TEKS HASIL UPGRADE
> [Teks lengkap yang sudah di-upgrade — siap copy-paste langsung ke naskah]

---

## 📊 EVALUASI BAHASA

| Aspek | Sebelum | Sesudah | Keterangan |
|-------|---------|---------|------------|
| Grammar & Syntax | /10 | /10 | |
| Vocabulary & Tone | /10 | /10 | |
| Conciseness | /10 | /10 | |
| Academic Sophistication | /10 | /10 | |
| Section-Specific Conventions | /10 | /10 | |
| **Total** | **/50** | **/50** | |

**Level Teks Sebelum:** [Setara Scopus Q? / Level apa]
**Level Teks Sesudah:** [Setara Scopus Q? / Level apa]

---

## 🔍 ANNOTATED CHANGES (Perubahan Kalimat per Kalimat)

| # | Kalimat Asli | Kalimat Diperbaiki | Kategori Masalah | Penjelasan Linguistik |
|---|-------------|-------------------|-----------------|----------------------|
| 1 | *"..."* | *"..."* | [Grammar/Vocabulary/Conciseness/Tone/Convention] | [Penjelasan spesifik mengapa versi baru lebih kuat] |

---

## 💡 POLA MASALAH YANG DITEMUKAN
[3–5 pola berulang dalam tulisan ini yang perlu diperhatikan untuk bagian lain naskah — dengan contoh dan solusi]

## 🎯 SARAN UNTUK BAGIAN LAIN
[Tips spesifik untuk meningkatkan bagian lain naskah berdasarkan pola yang ditemukan]`}
      />;
    }

    // ── CEK & FORMAT REFERENSI ───────────────────────────────────────────────
    case 'cek-referensi': {
      return <GenericGenerator
        toolId={toolId}
        title="Cek & Format Referensi / Daftar Pustaka"
        description="Paste daftar pustaka — AI identifikasi tipe setiap sumber (jurnal/buku/book chapter/website/thesis/laporan), validasi kelengkapan elemen per tipe, deteksi kesalahan format spesifik, dan hasilkan versi yang benar sesuai gaya sitasi. Termasuk cek DOI format, author name inversion, dan konsistensi."
        tip="Terinspirasi dari fitur 'Cek Referensi' AI Bedah Jurnal. Satu baris referensi yang salah bisa jadi alasan minor revision. Untuk hasil terbaik, tempelkan setiap referensi di baris terpisah."
        fields={[
          {
            id: 'referensi', label: 'Daftar Referensi / Daftar Pustaka',
            placeholder: 'Paste daftar pustaka di sini — satu referensi per baris. Bisa dalam format apapun (belum diformat, campuran, atau sudah diformat tapi ingin dicek)...',
            isTextarea: true,
          },
          {
            id: 'gaya', label: 'Gaya Sitasi Target',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'APA 7th Edition (American Psychological Association, edisi terbaru)', label: 'APA 7th Edition — paling umum' },
              { value: 'APA 6th Edition (American Psychological Association, edisi lama)', label: 'APA 6th Edition' },
              { value: 'IEEE (Institute of Electrical and Electronics Engineers — teknik, sains)', label: 'IEEE — teknik & sains' },
              { value: 'Chicago Author-Date (author-year dalam teks)', label: 'Chicago Author-Date' },
              { value: 'Chicago Notes & Bibliography (footnote/endnote)', label: 'Chicago Notes & Bibliography' },
              { value: 'Vancouver (numerical, kedokteran & kesehatan)', label: 'Vancouver — kedokteran' },
              { value: 'Harvard (author-date, varian UK)', label: 'Harvard' },
              { value: 'MLA 9th Edition (Modern Language Association — sastra & humaniora)', label: 'MLA 9th Edition — humaniora' },
              { value: 'Turabian 9th Edition (simplified Chicago untuk mahasiswa)', label: 'Turabian 9th Edition' },
            ]
          },
          {
            id: 'tipe', label: 'Mode Operasi',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Validasi + perbaikan lengkap: identifikasi tipe sumber, deteksi semua kesalahan, dan hasilkan versi yang benar sesuai gaya sitasi target', label: 'Validasi + Perbaikan Lengkap' },
              { value: 'Hanya diagnosis: daftar semua kesalahan dan elemen yang hilang, tanpa menulis ulang', label: 'Hanya Diagnosis Masalah' },
              { value: 'Konversi format: ubah dari gaya sitasi saat ini ke gaya sitasi target', label: 'Konversi Gaya Sitasi' },
              { value: 'Cek DOI & URL: validasi semua DOI dan URL apakah formatnya benar dan lengkap', label: 'Fokus Cek DOI & URL' },
            ]
          },
          {
            id: 'info_tambahan', label: 'Informasi Tambahan (opsional)',
            placeholder: 'Contoh: "Campuran referensi jurnal, buku, dan website", "Beberapa referensi Indonesia tanpa DOI", "Sudah diformat APA tapi tidak yakin benar", "Ada referensi dari proceedings dan conference"',
          },
          {
            id: 'prioritas_cek', label: 'Prioritas Pemeriksaan (opsional)',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Cek semua elemen secara menyeluruh', label: 'Cek Semua Elemen' },
              { value: 'Prioritaskan kesalahan yang paling sering menyebabkan penolakan reviewer', label: 'Prioritas Masalah Kritis' },
              { value: 'Cek alfabet dan urutan daftar pustaka', label: 'Cek Urutan Alfabetis' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah pakar format sitasi akademik dengan keahlian mendalam di gaya **${i.gaya || 'APA 7th Edition'}** dan semua gaya sitasi akademis internasional. Kamu memahami perbedaan format per tipe sumber secara detail.

**MODE:** ${i.tipe || 'Validasi + perbaikan lengkap'}
**GAYA SITASI TARGET:** ${i.gaya || 'APA 7th Edition'}
${i.info_tambahan ? `**INFORMASI TAMBAHAN:** ${i.info_tambahan}` : ''}
${i.prioritas_cek ? `**PRIORITAS CEK:** ${i.prioritas_cek}` : ''}

**DAFTAR REFERENSI:**
---
${i.referensi || '—'}
---

PANDUAN VALIDASI PER TIPE SUMBER:
- **Jurnal Artikel**: Author(s), Tahun, Judul artikel (sentence case), Nama Jurnal (italic, title case), Volume, Issue/Number, Halaman, DOI (format: https://doi.org/xxx)
- **Buku**: Author(s)/Editor, Tahun, Judul Buku (italic, sentence case), Edisi (jika ada), Kota: Penerbit
- **Book Chapter**: Author(s) chapter, Tahun, Judul chapter, In Editor (Ed./Eds.), Judul Buku (italic), halaman chapter, Penerbit
- **Thesis/Disertasi**: Author, Tahun, Judul (italic), [Jenis: Skripsi/Tesis/Disertasi, Nama Institusi]
- **Website/Online**: Author/Organisasi, Tahun, Judul halaman, Nama website, URL, Tanggal akses
- **Proceedings/Conference**: Author(s), Tahun, Judul paper, Nama Conference/Proceedings, Halaman/Article ID

Untuk setiap referensi: (1) identifikasi tipe sumber, (2) deteksi elemen yang salah/hilang, (3) hasilkan versi yang benar.`}
        outputFormat={`## 📚 LAPORAN CEK REFERENSI — [GAYA SITASI]

---

### 📊 RINGKASAN STATISTIK
**Total Referensi:** [n]
**Referensi Bermasalah:** [n] ([x]%)
**Referensi Sudah Benar:** [n] ([x]%)

| Jenis Sumber | Jumlah | Bermasalah |
|--------------|--------|------------|
| Artikel Jurnal | | |
| Buku | | |
| Book Chapter | | |
| Website / Online | | |
| Thesis / Disertasi | | |
| Proceedings | | |
| Lainnya | | |

---

### ⚠️ JENIS KESALAHAN YANG DITEMUKAN
| Jenis Kesalahan | Frekuensi | Tingkat Kritis |
|-----------------|-----------|----------------|
| DOI hilang atau format salah | | 🔴 Kritis |
| Nama penulis tidak diinversi | | 🟡 Penting |
| Judul tidak sentence case (APA) | | 🟡 Penting |
| Volume/issue/halaman hilang | | 🔴 Kritis |
| Tahun tidak ada atau salah posisi | | 🔴 Kritis |
| Italic tidak tepat | | 🟢 Minor |

---

### ✅ DAFTAR REFERENSI YANG SUDAH DIPERBAIKI

[Daftar lengkap — satu per baris, sudah diformat benar sesuai gaya sitasi, diurutkan alfabetis jika diperlukan]

---

### 🔍 DETAIL KESALAHAN PER REFERENSI

| # | Referensi Asli (ringkas) | Tipe Sumber | Kesalahan Spesifik | Versi Benar |
|---|--------------------------|-------------|-------------------|-------------|

---

### 💡 ATURAN PALING SERING DILANGGAR — [GAYA SITASI]
1. [Aturan + contoh salah vs benar]
2. [Aturan + contoh]
3. [Aturan + contoh]
4. [Aturan + contoh]
5. [Aturan + contoh]`}
      />;
    }

    // ── RPP & MODUL AJAR PER PERTEMUAN ───────────────────────────────────────
    case 'rpp-modul':
      return <GenericGenerator
        toolId={toolId}
        title="RPP & Modul Ajar per Pertemuan"
        badge="Baru"
        description="Buat Rencana Pelaksanaan Pembelajaran (RPP) atau Modul Ajar detail untuk satu sesi pertemuan — tujuan, materi, aktivitas (pendahuluan/inti/penutup), penilaian, dan media. Sesuai Kurikulum Merdeka & OBE."
        tips={[
          "Berbeda dari RPS: tool ini membuat rencana untuk SATU pertemuan secara detail, bukan keseluruhan semester.",
          "Sertakan CPMK atau Sub-CPMK yang ingin dicapai — AI akan menyelaraskan seluruh aktivitas ke kompetensi tersebut.",
          "Metode pembelajaran memengaruhi seluruh struktur: PBL menghasilkan skenario problem, PjBL menghasilkan tahapan proyek, Flipped Classroom menghasilkan tugas pre-class.",
          "Hasil RPP ini siap diprint, diunggah ke SPADA/SiAkad, atau digunakan langsung di kelas.",
        ]}
        fields={[
          {
            id: 'matkul', label: 'Nama Mata Kuliah & Kode',
            placeholder: 'Contoh: Metodologi Penelitian (MK-301) / Kalkulus Lanjut / Hukum Perdata / Pemrograman Web',
          },
          {
            id: 'pertemuan_ke', label: 'Pertemuan ke- / Sesi',
            placeholder: 'Contoh: Pertemuan ke-7 dari 16 pertemuan. Atau: Sesi 3 dari 8 sesi workshop.',
          },
          {
            id: 'topik_sesi', label: 'Topik / Sub-Topik Sesi Ini',
            placeholder: 'Contoh: Uji Validitas & Reliabilitas Instrumen Kuesioner Likert / Integral Parsial / Hak Tanggungan / REST API & JSON',
          },
          {
            id: 'cpmk_sesi', label: 'CPMK / Sub-CPMK yang Akan Dicapai',
            placeholder: 'Contoh: Mahasiswa mampu melakukan uji validitas konstruk menggunakan CFA dan menghitung Cronbach Alpha menggunakan SPSS...',
            isTextarea: true,
          },
          {
            id: 'metode_pembelajaran', label: 'Metode Pembelajaran',
            type: 'radio', placeholder: '',
            options: [
              { value: 'ceramah_diskusi', label: 'Ceramah + Diskusi Interaktif (Direct Instruction)' },
              { value: 'pbl', label: 'Problem-Based Learning (PBL) — kasus nyata + pemecahan masalah' },
              { value: 'pjbl', label: 'Project-Based Learning (PjBL) — mahasiswa kerjakan proyek' },
              { value: 'flipped', label: 'Flipped Classroom — belajar mandiri pre-class + diskusi di kelas' },
              { value: 'discovery', label: 'Discovery/Inquiry Learning — mahasiswa eksplorasi mandiri' },
            ]
          },
          {
            id: 'durasi', label: 'Durasi Pertemuan',
            type: 'radio', placeholder: '',
            options: [
              { value: '50menit', label: '50 menit (1 SKS)' },
              { value: '100menit', label: '100 menit (2 SKS)' },
              { value: '150menit', label: '150 menit (3 SKS)' },
              { value: '3jam', label: '3–4 jam (Workshop / Laboratorium)' },
            ]
          },
          {
            id: 'tingkat_mahasiswa', label: 'Tingkat / Semester Mahasiswa',
            type: 'radio', placeholder: '',
            options: [
              { value: 'dasar', label: 'Semester 1–2 (Dasar — butuh scaffolding dan contoh konkret)' },
              { value: 'menengah', label: 'Semester 3–4 (Menengah — bisa analisis sederhana)' },
              { value: 'lanjut', label: 'Semester 5–6 (Lanjut — bisa berpikir kritis & mandiri)' },
              { value: 'mahir', label: 'Semester 7+ / Pascasarjana (Mahir — siap penelitian & publikasi)' },
            ]
          },
          {
            id: 'media_tersedia', label: 'Media & Fasilitas Tersedia (opsional)',
            placeholder: 'Contoh: LMS SPADA, LCD proyektor, laptop mahasiswa, akses internet, software SPSS, Zoom untuk hybrid...',
          },
        ]}
        taskTemplate={i => {
          const metodeDesc: Record<string, string> = {
            ceramah_diskusi: `METODE: Ceramah + Diskusi Interaktif.
Struktur aktivitas:
- Pendahuluan: Apersepsi, konteks relevansi topik, preview tujuan (10–15% waktu)
- Inti: Penyampaian konsep → Tanya jawab terarah → Demonstrasi → Latihan terbimbing (70–75% waktu)
- Penutup: Refleksi, sintesis, tindak lanjut, preview pertemuan berikut (10–15% waktu)`,
            pbl: `METODE: Problem-Based Learning (PBL).
Struktur aktivitas:
- Orientasi Masalah: Sajikan skenario/kasus nyata yang relevan dengan CPMK (10% waktu)
- Organisasi: Bentuk kelompok, identifikasi apa yang sudah dan belum diketahui (10% waktu)
- Investigasi Mandiri/Kelompok: Mahasiswa mencari solusi dengan panduan pertanyaan kunci (40% waktu)
- Presentasi & Diskusi: Kelompok presentasi solusi, kritik, dan alternatif (30% waktu)
- Refleksi: Sintesis pembelajaran, gap masih ada, dan takeaway (10% waktu)`,
            pjbl: `METODE: Project-Based Learning (PjBL).
Struktur aktivitas:
- Pengantar Proyek: Jelaskan tujuan, deliverable, dan kriteria sukses (10% waktu)
- Perencanaan: Mahasiswa merancang pendekatan dan membagi peran (15% waktu)
- Eksekusi Proyek: Mahasiswa mengerjakan dengan monitoring dan coaching dosen (50% waktu)
- Presentasi/Pameran: Review, feedback, dan diskusi antar kelompok (15% waktu)
- Evaluasi & Refleksi: Penilaian diri, peer assessment, lesson learned (10% waktu)`,
            flipped: `METODE: Flipped Classroom.
Struktur aktivitas:
- Pre-Class (di luar kelas): Mahasiswa menonton video/membaca materi + mengerjakan quiz pre-class
- Pembukaan Kelas: Review pemahaman awal, identifikasi miskonsepsi dari quiz (15% waktu)
- Aktivitas Aktif: Problem set, studi kasus, diskusi, atau simulasi berdasarkan materi pre-class (60% waktu)
- Debriefing: Klarifikasi konsep sulit, tanya jawab mendalam (15% waktu)
- Penutup: Konsolidasi, preview tugas post-class (10% waktu)`,
            discovery: `METODE: Discovery/Inquiry Learning.
Struktur aktivitas:
- Stimulasi: Berikan fenomena/pertanyaan pemicu tanpa jawaban langsung (10% waktu)
- Problem Statement: Mahasiswa merumuskan pertanyaan/hipotesis sendiri (15% waktu)
- Pengumpulan Data: Eksplorasi, observasi, atau eksperimen terbimbing (35% waktu)
- Pengolahan & Analisis: Interpretasi data dan penarikan kesimpulan (25% waktu)
- Generalisasi & Presentasi: Formulasi prinsip umum dan berbagi dengan kelas (15% waktu)`,
          };
          return t(`Bertindaklah sebagai Konsultan Pendidikan Tinggi yang ahli dalam desain instruksional berbasis OBE (Outcome-Based Education) dan Kurikulum Merdeka.

═══════════════════════════════════════════════
IDENTITAS DOKUMEN
═══════════════════════════════════════════════
Jenis Dokumen    : RPP / Modul Ajar per Pertemuan
Mata Kuliah      : ${i.matkul || 'Tidak disebutkan'}
Pertemuan        : ${i.pertemuan_ke || 'Tidak disebutkan'}
Topik Sesi       : ${i.topik_sesi || 'Tidak disebutkan'}
Durasi           : ${i.durasi || '100menit'}
Tingkat Mahasiswa: ${i.tingkat_mahasiswa || 'menengah'}
${i.media_tersedia ? `Media Tersedia   : ${i.media_tersedia}` : ''}

CPMK / SUB-CPMK YANG DICAPAI:
${i.cpmk_sesi || 'Tidak disebutkan'}

${metodeDesc[i.metode_pembelajaran || 'ceramah_diskusi'] || ''}

═══════════════════════════════════════════════
INSTRUKSI DESAIN RPP
═══════════════════════════════════════════════
1. TUJUAN PEMBELAJARAN SPESIFIK — ABCD Format:
   → Audience (siapa), Behavior (perilaku terukur), Condition (kondisi), Degree (standar keberhasilan)
   → Gunakan kata kerja Bloom's yang sesuai dengan level CPMK
   → Minimal 3 tujuan spesifik yang measurable

2. MATERI ESENSIAL:
   → Identifikasi 3–5 konsep/keterampilan inti yang wajib dikuasai
   → Bedakan: prior knowledge yang diasumsikan sudah ada vs materi baru
   → Sertakan misconception umum yang perlu diantisipasi

3. SKENARIO PEMBELAJARAN LENGKAP:
   → Buat timeline menit per menit atau blok per blok
   → Setiap aktivitas: nama aktivitas, instruksi detail untuk dosen, instruksi untuk mahasiswa, estimasi waktu
   → Sertakan pertanyaan-pertanyaan pemantik (trigger questions) yang spesifik

4. ASESMEN & PENILAIAN:
   → Asesmen formatif dalam pertemuan (cek pemahaman real-time)
   → Exit ticket atau refleksi penutup yang terukur
   → Rubrik penilaian sederhana jika ada tugas/aktivitas yang dinilai

5. DIFERENSIASI & INKLUSIVITAS:
   → Strategi untuk mahasiswa yang lebih cepat paham (enrichment)
   → Strategi untuk mahasiswa yang mengalami kesulitan (scaffolding)
   → Pertimbangan aksesibilitas jika relevan

6. TUGAS TINDAK LANJUT:
   → Tugas mandiri yang spesifik dan terhubung ke CPMK
   → Preview materi pertemuan berikutnya`);
        }}
        outputFormat={`═══════════════════════════════════════════
RENCANA PELAKSANAAN PEMBELAJARAN (RPP)
Mata Kuliah: [Nama] | Pertemuan ke-[X] | [Tanggal]
═══════════════════════════════════════════

A. IDENTITAS & KOMPETENSI
   • Mata Kuliah, SKS, Program Studi
   • CPMK/Sub-CPMK yang dicapai
   • Indikator keberhasilan (measurable)

B. TUJUAN PEMBELAJARAN (format ABCD)
   1. Tujuan spesifik 1
   2. Tujuan spesifik 2
   3. Tujuan spesifik 3

C. MATERI ESENSIAL
   • Konsep/keterampilan inti (3–5 poin)
   • Prior knowledge yang diasumsikan
   • Misconception yang perlu diantisipasi

D. SKENARIO PEMBELAJARAN
   ┌─ PENDAHULUAN (X menit)
   │  [Aktivitas + instruksi + waktu]
   ├─ KEGIATAN INTI (X menit)
   │  [Aktivitas + instruksi + waktu — blok per blok]
   └─ PENUTUP (X menit)
      [Refleksi + exit ticket + tindak lanjut]

E. ASESMEN & PENILAIAN
   • Formatif dalam kelas: [metode]
   • Rubrik singkat (jika ada aktivitas dinilai)

F. SUMBER & MEDIA
   • Bahan ajar, referensi, tools digital

G. TUGAS TINDAK LANJUT
   • Instruksi tugas mandiri yang spesifik`}
      />;

    // ── GENERATOR SOAL UJIAN & KUNCI JAWABAN ────────────────────────────────
    case 'generator-soal':
      return <GenericGenerator
        toolId={toolId}
        title="Generator Soal Ujian & Kunci Jawaban"
        badge="Baru"
        description="Buat soal ujian (PG, essay, studi kasus, atau campuran) beserta kunci jawaban lengkap dan rubrik penilaian dari CPMK yang ditetapkan — distribusi Bloom's Taxonomy otomatis."
        tips={[
          "Sertakan CPMK dan cakupan materi secara detail — semakin spesifik, semakin kontekstual soal yang dihasilkan.",
          "Pilih 'HOTS (C5-C6)' untuk UAS atau ujian komprehensif. Pilih 'C3-C4' untuk UTS atau kuis tengah semester.",
          "Soal 'Campuran' menghasilkan distribusi Bloom's yang seimbang — cocok untuk ujian akhir komprehensif.",
          "Hasil soal ini dilengkapi kunci jawaban + rubrik penilaian, siap langsung digunakan atau dimodifikasi.",
        ]}
        fields={[
          {
            id: 'matkul', label: 'Nama Mata Kuliah',
            placeholder: 'Contoh: Metodologi Penelitian / Akuntansi Biaya / Pemrograman Berorientasi Objek / Hukum Pidana',
          },
          {
            id: 'cpmk_diuji', label: 'CPMK / Materi yang Diujikan',
            placeholder: 'Contoh: Sub-CPMK 3.1 — Mahasiswa mampu memilih desain penelitian yang tepat (eksperimen, survey, studi kasus) dan memberikan justifikasi ilmiah. Cakupan: Bab 3 Desain Penelitian dan Bab 4 Instrumen...',
            isTextarea: true,
          },
          {
            id: 'jenis_soal', label: 'Jenis / Format Soal',
            type: 'radio', placeholder: '',
            options: [
              { value: 'pg', label: 'Pilihan Ganda (PG) — 4 opsi A/B/C/D + kunci' },
              { value: 'essay', label: 'Essay / Uraian — jawaban terbuka + rubrik analitik' },
              { value: 'studi_kasus', label: 'Studi Kasus — analisis situasi nyata + panduan jawaban' },
              { value: 'campuran', label: 'Campuran (50% PG + 50% Essay/Kasus)' },
            ]
          },
          {
            id: 'tingkat_bloom', label: 'Tingkat Kognitif Bloom\'s Taxonomy',
            type: 'radio', placeholder: '',
            options: [
              { value: 'lower', label: 'C1–C2: Ingat & Paham (kuis, pre-test, review materi)' },
              { value: 'middle', label: 'C3–C4: Aplikasi & Analisis (UTS, tugas terstruktur)' },
              { value: 'hots', label: 'C5–C6: Evaluasi & Kreasi — HOTS (UAS, ujian komprehensif)' },
              { value: 'campuran', label: 'Campuran semua level (distribusi C1–C6 proporsional)' },
            ]
          },
          {
            id: 'jumlah_soal', label: 'Jumlah Soal',
            type: 'radio', placeholder: '',
            options: [
              { value: '5', label: '5 soal (kuis singkat / pre-test)' },
              { value: '10', label: '10 soal (UTS / kuis terstruktur)' },
              { value: '20', label: '20 soal (UAS / ujian akhir)' },
              { value: '40', label: '40 soal (Soal PG komprehensif)' },
            ]
          },
          {
            id: 'kelengkapan', label: 'Kelengkapan Output',
            type: 'radio', placeholder: '',
            options: [
              { value: 'soal_saja', label: 'Soal saja (untuk persiapan awal)' },
              { value: 'soal_kunci', label: 'Soal + Kunci Jawaban' },
              { value: 'soal_kunci_rubrik', label: 'Soal + Kunci Jawaban + Rubrik Penilaian Lengkap' },
            ]
          },
          {
            id: 'semester_mahasiswa', label: 'Semester / Tingkat Mahasiswa (opsional)',
            placeholder: 'Contoh: Semester 5 (S1 Manajemen) / Semester 3 (D3 Akuntansi) / Semester 1 Pascasarjana',
          },
          {
            id: 'instruksi_khusus', label: 'Instruksi Tambahan (opsional)',
            placeholder: 'Contoh: Soal harus kontekstual dengan industri FMCG. Atau: Hindari soal tentang teori XYZ karena belum dibahas. Atau: Satu soal studi kasus menggunakan data perusahaan lokal.',
          },
        ]}
        taskTemplate={i => {
          const jenisDesc: Record<string, string> = {
            pg: 'PILIHAN GANDA: Setiap soal memiliki stem (pertanyaan/pernyataan), 4 opsi jawaban (A/B/C/D), satu jawaban benar, dan satu pengecoh (distractor) yang plausible untuk menghindari tebakan acak.',
            essay: 'ESSAY/URAIAN: Setiap soal berupa pertanyaan terbuka yang membutuhkan analisis, penjelasan, atau argumentasi. Dilengkapi rubrik analitik (kriteria + deskriptor + bobot).',
            studi_kasus: 'STUDI KASUS: Sajikan skenario/situasi nyata (150–200 kata) yang relevan dengan konteks, lalu ajukan 3–5 pertanyaan analisis berbasis kasus tersebut. Sertakan panduan jawaban kunci.',
            campuran: 'CAMPURAN: 50% soal Pilihan Ganda (level C1–C4) + 50% Essay/Uraian (level C4–C6). PG untuk mengecek pemahaman konsep dasar, Essay untuk mengukur kemampuan analisis dan sintesis.',
          };
          const bloomDesc: Record<string, string> = {
            lower: 'Level C1 (Ingat): recall definisi, fakta, dan konsep. Level C2 (Paham): jelaskan, klasifikasikan, bandingkan secara sederhana.',
            middle: 'Level C3 (Aplikasi): terapkan konsep ke situasi baru, hitung, demonstrasikan. Level C4 (Analisis): uraikan, bedakan, identifikasi pola dan hubungan antar konsep.',
            hots: 'Level C5 (Evaluasi): nilai, kritisi, justifikasi keputusan berdasarkan kriteria. Level C6 (Kreasi): rancang, konstruksikan, formulasikan solusi baru yang orisinal.',
            campuran: 'Distribusi proporsional: 20% C1–C2 (recall & paham) + 40% C3–C4 (aplikasi & analisis) + 40% C5–C6 (evaluasi & kreasi). Susun dari level rendah ke tinggi.',
          };
          return t(`Bertindaklah sebagai Spesialis Asesmen Pendidikan Tinggi yang ahli dalam penyusunan soal ujian berbasis kompetensi (OBE) dan Taksonomi Bloom.

═══════════════════════════════════════════════
IDENTITAS SOAL
═══════════════════════════════════════════════
Mata Kuliah      : ${i.matkul || 'Tidak disebutkan'}
Format Soal      : ${jenisDesc[i.jenis_soal || 'campuran']}
Jumlah Soal      : ${i.jumlah_soal || '10'} soal
Tingkat Bloom's  : ${bloomDesc[i.tingkat_bloom || 'middle']}
Kelengkapan      : ${i.kelengkapan || 'soal_kunci_rubrik'}
${i.semester_mahasiswa ? `Tingkat Mahasiswa : ${i.semester_mahasiswa}` : ''}
${i.instruksi_khusus ? `Instruksi Khusus  : ${i.instruksi_khusus}` : ''}

CPMK / MATERI YANG DIUJIKAN:
${i.cpmk_diuji || 'Tidak disebutkan'}

═══════════════════════════════════════════════
PANDUAN PENYUSUNAN SOAL (wajib ikuti)
═══════════════════════════════════════════════
1. VALIDITAS KONSTRUK:
   → Setiap soal harus secara eksplisit mengukur CPMK yang disebutkan
   → Gunakan kata kerja operasional sesuai level Bloom's (sebutkan level di setiap soal)
   → Konteks soal harus relevan dengan bidang/profesi mahasiswa

2. KUALITAS SOAL:
   → Stem soal harus jelas, tidak ambigu, dan mengandung satu pertanyaan utama
   → Untuk PG: semua distraktor harus plausible (bukan jelas-jelas salah)
   → Untuk Essay: kriteria penilaian harus observable dan measurable
   → Hindari "jawaban semua benar" atau "bukan salah satu di atas" dalam PG

3. KOMPLEKSITAS & DIFERENSIASI:
   → Distribusikan kesulitan: 30% mudah, 50% sedang, 20% sulit
   → Soal di awal: lebih mudah (membangun kepercayaan diri)
   → Soal di akhir: lebih kompleks (diferensiasi mahasiswa berkompetensi tinggi)

4. RUBRIK PENILAIAN (untuk soal essay/kasus):
   → Buat rubrik analitik dengan minimal 3 kriteria
   → Setiap kriteria: deskriptor 4 level (Sangat Baik/Baik/Cukup/Perlu Perbaikan) + bobot poin
   → Total poin harus jelas dan dapat diakumulasikan`);
        }}
        outputFormat={`═══════════════════════════════════════════
SOAL UJIAN
Mata Kuliah: [Nama] | [Jenis Ujian] | Total: [X] Soal
═══════════════════════════════════════════

[Untuk setiap soal:]
SOAL [N] — Level Bloom's: [C1/C2/C3/C4/C5/C6] — Bobot: [X] poin
[Teks soal lengkap]
[Untuk PG: Opsi A/B/C/D]

─────────────────────────────────────────
KUNCI JAWABAN & PEMBAHASAN
─────────────────────────────────────────
[Untuk setiap soal:]
Soal [N]: [Jawaban benar]
Alasan: [Penjelasan mengapa jawaban ini benar + mengapa distraktor lain salah — untuk PG]
Jawaban Model: [Poin-poin kunci yang harus ada — untuk Essay/Kasus]

─────────────────────────────────────────
RUBRIK PENILAIAN
─────────────────────────────────────────
[Untuk soal Essay/Kasus:]
Kriteria | Sangat Baik (4) | Baik (3) | Cukup (2) | Perlu Perbaikan (1) | Bobot
[Tabel rubrik per soal]

─────────────────────────────────────────
DISTRIBUSI KOMPETENSI
─────────────────────────────────────────
• Tabel: Nomor Soal | Level Bloom's | Sub-CPMK | Bobot
• Total Poin & Konversi Nilai`}
      />;

    // ── GENERATOR RPS & SILABUS OBE ──────────────────────────────────────────
    case 'rps-silabus': {
      return <GenericGenerator
        toolId={toolId}
        title="Generator RPS & Silabus Berbasis OBE"
        description="Buat Rencana Pembelajaran Semester (RPS/RPKPS) yang lengkap dan siap pakai: keselarasan CPL→CPMK→Sub-CPMK→Indikator, jadwal per pertemuan dengan sub-topik, rubrik penilaian, dan catatan implementasi per metode pembelajaran — sesuai standar BAN-PT / AUN-QA."
        tip="OBE mensyaratkan keselarasan penuh: CPL → CPMK → Sub-CPMK → Indikator → Metode → Penilaian. Sertakan CPL dari kurikulum prodi Anda untuk hasil yang paling selaras. Hasil RPS ini siap diunggah ke SISTER/SPADA/SiAkad."
        fields={[
          {
            id: 'matkul', label: 'Nama Mata Kuliah',
            placeholder: 'Contoh: Metodologi Penelitian, Kalkulus I, Hukum Perdata, Manajemen Strategis, Pemrograman Web...',
          },
          {
            id: 'sks', label: 'Beban SKS & Jenis Perkuliahan',
            placeholder: '',
            type: 'select',
            options: [
              { value: '2 SKS — Teori (50 menit/sesi × 2 sesi/minggu)', label: '2 SKS — Teori' },
              { value: '3 SKS — Teori (50 menit/sesi × 3 sesi/minggu)', label: '3 SKS — Teori' },
              { value: '2 SKS — Praktikum (100 menit/sesi × 1 sesi/minggu)', label: '2 SKS — Praktikum' },
              { value: '3 SKS — Teori 2 + Praktikum 1 (gabungan)', label: '3 SKS — Teori 2 + Praktikum 1' },
              { value: '4 SKS — Teori 3 + Praktikum 1', label: '4 SKS — Teori 3 + Praktikum 1' },
              { value: '6 SKS — Skripsi / Tugas Akhir / Penelitian', label: '6 SKS — Skripsi / TA' },
            ]
          },
          {
            id: 'prodi', label: 'Program Studi, Jenjang & Semester Ke-',
            placeholder: 'Contoh: "S1 Manajemen, Semester 5", "S1 Teknik Informatika, Semester 3", "S2 Hukum, Semester 1", "D3 Keperawatan, Semester 4"',
          },
          {
            id: 'cpl', label: 'Capaian Pembelajaran Lulusan (CPL) yang Didukung',
            placeholder: 'Contoh:\nCPL-3: Mampu menganalisis masalah bisnis menggunakan metode kuantitatif dan kualitatif\nCPL-5: Mampu berkomunikasi secara efektif dalam tim lintas disiplin\nCPL-7: Mampu mengaplikasikan teori dalam konteks kerja nyata\n\nJika tidak tahu, kosongkan — AI akan inferensikan dari nama matkul.',
            isTextarea: true,
          },
          {
            id: 'metode', label: 'Pendekatan / Metode Pembelajaran Dominan',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'Problem-Based Learning (PBL) — mahasiswa belajar melalui pemecahan masalah nyata, dosen sebagai fasilitator', label: 'Problem-Based Learning (PBL)' },
              { value: 'Project-Based Learning (PjBL) — mahasiswa menghasilkan produk/project nyata sebagai output pembelajaran', label: 'Project-Based Learning (PjBL)' },
              { value: 'Case-Based Learning (CBL) — analisis studi kasus dari industri atau penelitian, diskusi kelompok', label: 'Case-Based Learning (CBL)' },
              { value: 'Flipped Classroom — materi dipelajari mandiri sebelum kelas, waktu kelas untuk diskusi dan latihan', label: 'Flipped Classroom' },
              { value: 'Ceramah + Diskusi + Tugas — metode konvensional terstruktur', label: 'Ceramah + Diskusi + Tugas' },
              { value: 'Collaborative Learning + Peer Teaching — belajar berbasis kelompok, presentasi antar mahasiswa', label: 'Collaborative / Peer Learning' },
              { value: 'Kombinasi Adaptif — variasikan metode per topik sesuai kebutuhan', label: 'Kombinasi Adaptif (Recommended)' },
            ]
          },
          {
            id: 'pertemuan', label: 'Struktur Pertemuan dalam Semester',
            placeholder: '',
            type: 'radio',
            options: [
              { value: '16 pertemuan: 7 pertemuan + UTS (ke-8) + 7 pertemuan + UAS (ke-16)', label: '16 pertemuan (standar nasional)' },
              { value: '14 pertemuan: 6 pertemuan + UTS (ke-7) + 6 pertemuan + UAS (ke-14) + 2 cadangan', label: '14 pertemuan' },
              { value: '8 pertemuan: Semester Pendek / Akselerasi', label: '8 pertemuan (Smester Pendek)' },
            ]
          },
          {
            id: 'standar_akreditasi', label: 'Standar Akreditasi yang Diacu',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'BAN-PT (Badan Akreditasi Nasional Perguruan Tinggi) — standar akreditasi Indonesia', label: 'BAN-PT (Indonesia)' },
              { value: 'AUN-QA (ASEAN University Network Quality Assurance) — standar internasional ASEAN', label: 'AUN-QA (ASEAN)' },
              { value: 'ABET (Accreditation Board for Engineering and Technology) — standar teknik internasional', label: 'ABET (Teknik)' },
              { value: 'Standar internal kampus — tidak mengacu standar akreditasi eksternal tertentu', label: 'Standar Internal Kampus' },
            ]
          },
          {
            id: 'info_tambahan', label: 'Konteks Tambahan (opsional)',
            placeholder: 'Contoh: "Ini matkul wajib kurikulum baru 2024", "Ada komponen MBKM/magang", "Mahasiswa beragam background (teknik dan bisnis campuran)", "Perlu output praktis berupa laporan/prototype"',
          },
        ]}
        taskTemplate={i => `Kamu adalah pakar desain kurikulum OBE (Outcome-Based Education) dengan pengalaman merancang RPS untuk 100+ mata kuliah di perguruan tinggi Indonesia, dan memahami standar ${i.standar_akreditasi || 'BAN-PT'}.

Buat RPS/RPKPS LENGKAP berbasis OBE untuk:

**MATA KULIAH:** ${i.matkul || '—'}
**SKS & JENIS:** ${i.sks || '—'}
**PROGRAM STUDI:** ${i.prodi || '—'}
**CPL YANG DIDUKUNG:**
${i.cpl || '(Inferensikan dari nama mata kuliah)'}
**METODE PEMBELAJARAN:** ${i.metode || 'Kombinasi Adaptif'}
**STRUKTUR PERTEMUAN:** ${i.pertemuan || '16 pertemuan'}
**STANDAR AKREDITASI:** ${i.standar_akreditasi || 'BAN-PT'}
${i.info_tambahan ? `**KONTEKS TAMBAHAN:** ${i.info_tambahan}` : ''}

PANDUAN PEMBUATAN RPS OBE:
1. CPMK harus diturunkan langsung dari CPL (relasi eksplisit)
2. Sub-CPMK per pertemuan harus bisa diukur (gunakan kata kerja Bloom's Taxonomy yang tepat per level)
3. Bloom's Taxonomy level: Mengingat (C1) → Memahami (C2) → Menerapkan (C3) → Menganalisis (C4) → Mengevaluasi (C5) → Menciptakan (C6)
4. Metode assessment harus selaras dengan level Bloom's yang ditargetkan
5. Tugas dan rubrik harus spesifik dan terukur — hindari "mahasiswa mampu memahami" (tidak terukur)
6. Pertemuan UTS dan UAS harus mengevaluasi CPMK secara kumulatif
7. Referensi: minimal 3 buku teks + 3 jurnal ilmiah + 2 sumber digital/OER terkini

Buat jadwal pertemuan yang REALISTIS dan TERPERINCI — setiap pertemuan harus ada sub-topik spesifik, bukan hanya judul besar.`}
        outputFormat={`# 📋 RENCANA PEMBELAJARAN SEMESTER (RPS)
**Standar Akreditasi:** [BAN-PT / AUN-QA / dll.]

---

## IDENTITAS MATA KULIAH

| Field | Detail |
|-------|--------|
| Nama Mata Kuliah | |
| Kode Mata Kuliah | [MK-XXX] |
| SKS / Jenis | |
| Program Studi / Jenjang | |
| Semester | |
| Prasyarat | [Nama matkul prasyarat / Tidak ada] |
| Dosen Pengampu | ________________ |
| Tahun Akademik | [20XX/20XX] |

---

## A. CAPAIAN PEMBELAJARAN

### A1. CPL yang Didukung Mata Kuliah Ini:
| Kode CPL | Deskripsi CPL | Aspek (Sikap/Pengetahuan/Keterampilan Umum/Keterampilan Khusus) |
|----------|---------------|--------------------------------------------------------------|

### A2. Capaian Pembelajaran Mata Kuliah (CPMK):
| Kode | CPMK | Level Bloom's | CPL yang Didukung |
|------|------|--------------|------------------|
| CPMK-1 | Mahasiswa mampu... | C[x] — [nama level] | CPL-x |
| CPMK-2 | | | |

### A3. Sub-CPMK (Kemampuan Akhir per Pertemuan):
| Sub-CPMK | Deskripsi Terukur | Level Bloom's | CPMK yang Didukung |
|----------|------------------|--------------|-------------------|

---

## B. JADWAL PERTEMUAN DETAIL

| Prt | Sub-CPMK | Topik Utama | Sub-Topik & Aktivitas | Metode | Media | Instrumen Penilaian | Bobot |
|-----|----------|-------------|----------------------|--------|-------|-------------------|-------|
| 1 | | [Pendahuluan / Kontrak Belajar] | [Sub-topik detail] | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |
| **8 / UTS** | | **UJIAN TENGAH SEMESTER** | [Cakupan UTS: CPMK 1–x] | Ujian | | Soal UTS | |
| 9 | | | | | | | |
| 10 | | | | | | | |
| 11 | | | | | | | |
| 12 | | | | | | | |
| 13 | | | | | | | |
| 14 | | | | | | | |
| 15 | | [Review & Persiapan UAS] | | | | | |
| **16 / UAS** | | **UJIAN AKHIR SEMESTER** | [Cakupan UAS: CPMK x–y] | Ujian | | Soal UAS | |

---

## C. SISTEM PENILAIAN & RUBRIK

### C1. Komponen Penilaian:
| Komponen | Instrumen | CPMK yang Dinilai | Bobot |
|----------|-----------|------------------|-------|
| Tugas Individu | | | % |
| Tugas Kelompok / Project | | | % |
| Kuis | | | % |
| UTS | Soal esai / MCQ / kasus | CPMK 1–x | % |
| UAS | Soal komprehensif | CPMK semua | % |
| Partisipasi & Keaktifan | | | % |
| **Total** | | | **100%** |

### C2. Kriteria Kelulusan:
- Nilai minimum lulus: [C / 56 / sesuai ketentuan prodi]
- Kehadiran minimum: [75% / sesuai kebijakan kampus]
- Syarat ikut UAS: [selesaikan tugas besar / kehadiran / dll.]

### C3. Rubrik Penilaian Tugas Utama:
| Kriteria | Sangat Baik (85–100) | Baik (70–84) | Cukup (56–69) | Kurang (<56) | Bobot |
|----------|---------------------|--------------|---------------|--------------|-------|
| [Kriteria 1] | | | | | % |
| [Kriteria 2] | | | | | % |

---

## D. REFERENSI

### D1. Buku Teks Utama (Wajib):
1. [Penulis. (Tahun). *Judul Buku*. Penerbit.]
2.
3.

### D2. Jurnal Ilmiah Pendukung:
1. [Author. (Tahun). Judul artikel. *Nama Jurnal*, Vol(No), hal. DOI]
2.
3.

### D3. Sumber Digital & OER:
1. [Nama Sumber — URL]
2.

---

## E. CATATAN IMPLEMENTASI DOSEN

### Tips per Metode Pembelajaran:
[Panduan praktis untuk mengimplementasikan metode yang dipilih di kelas]

### Topik yang Sering Sulit Dipahami Mahasiswa:
| Pertemuan | Topik Rawan | Strategi Mitigasi |
|-----------|-------------|-------------------|

### Integrasi MBKM (jika relevan):
[Cara mengintegrasikan kegiatan MBKM (magang/proyek/riset) ke dalam mata kuliah ini]`}
      />;
    }

    // ── KUESIONER BUILDER ────────────────────────────────────────────────────
    case 'kuesioner-builder': {
      return <GenericGenerator
        toolId={toolId}
        title="Generator Kuesioner Penelitian"
        description="Buat kuesioner penelitian ilmiah yang siap disebar — lengkap dengan skala Likert, indikator per variabel, petunjuk pengisian, dan panduan uji validitas & reliabilitas (Cronbach Alpha)."
        tip="Terinspirasi dari gap yang ada di BelajarRiset. Sertakan variabel penelitian Anda beserta definisi operasionalnya — semakin detail, semakin relevan indikator yang dihasilkan."
        fields={[
          {
            id: 'topik', label: 'Judul / Topik Penelitian',
            placeholder: 'Contoh: Pengaruh Motivasi Kerja dan Kepuasan Karyawan terhadap Kinerja di BUMN',
          },
          {
            id: 'variabel', label: 'Daftar Variabel & Definisi Operasional',
            placeholder: 'Contoh:\n1. Motivasi Kerja (X1): dorongan internal/eksternal karyawan untuk mencapai target\n2. Kepuasan Kerja (X2): tingkat kepuasan karyawan terhadap lingkungan kerja\n3. Kinerja Karyawan (Y): output pekerjaan yang dapat diukur secara objektif',
            isTextarea: true,
          },
          {
            id: 'skala', label: 'Jenis Skala Pengukuran',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Likert 5 poin (1=Sangat Tidak Setuju sampai 5=Sangat Setuju)', label: 'Likert 5 Poin (paling umum)' },
              { value: 'Likert 4 poin (1=Sangat Tidak Setuju sampai 4=Sangat Setuju, tanpa netral)', label: 'Likert 4 Poin (tanpa netral)' },
              { value: 'Likert 7 poin (1=Sangat Tidak Setuju sampai 7=Sangat Setuju)', label: 'Likert 7 Poin (high precision)' },
              { value: 'Semantic Differential — dua kutub berlawanan (misalnya: Buruk ←→ Baik)', label: 'Semantic Differential' },
            ]
          },
          {
            id: 'jumlah_item', label: 'Jumlah Item per Variabel',
            placeholder: '',
            type: 'radio',
            options: [
              { value: '3–5 item per variabel (efisien untuk survei online pendek)', label: '3–5 item (singkat)' },
              { value: '5–8 item per variabel (standar penelitian S1)', label: '5–8 item (standar S1)' },
              { value: '8–12 item per variabel (penelitian S2/tesis/disertasi, lebih komprehensif)', label: '8–12 item (tesis/disertasi)' },
            ]
          },
          {
            id: 'responden', label: 'Profil Responden',
            placeholder: 'Contoh: "Karyawan tetap PT XYZ usia 25–50 tahun", "Mahasiswa S1 semester 3–6 di kampus X", "Guru SMA negeri di Kota Bandung"',
          },
          {
            id: 'output_tambahan', label: 'Output Tambahan yang Diinginkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Kuesioner lengkap + panduan uji validitas & reliabilitas', label: 'Kuesioner + Panduan Uji Validitas/Reliabilitas' },
              { value: 'Kuesioner lengkap + tabel operasionalisasi variabel', label: 'Kuesioner + Tabel Operasionalisasi' },
              { value: 'Kuesioner lengkap + template entry data SPSS', label: 'Kuesioner + Template Data SPSS' },
              { value: 'Kuesioner lengkap saja tanpa tambahan lain', label: 'Kuesioner Saja' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah metodolog penelitian kuantitatif berpengalaman yang ahli dalam pengembangan instrumen penelitian (kuesioner).

Buat kuesioner penelitian yang valid, reliabel, dan siap disebar untuk:

**JUDUL PENELITIAN:** ${i.topik || '—'}
**VARIABEL & DEFINISI OPERASIONAL:**
${i.variabel || '—'}
**SKALA:** ${i.skala || 'Likert 5 poin'}
**JUMLAH ITEM:** ${i.jumlah_item || '5–8 item per variabel'}
**PROFIL RESPONDEN:** ${i.responden || 'Tidak disebutkan — sesuaikan dengan konteks'}
**OUTPUT TAMBAHAN:** ${i.output_tambahan || 'Kuesioner + Panduan Uji Validitas/Reliabilitas'}

PANDUAN PEMBUATAN — STANDAR INSTRUMEN PENELITIAN KUANTITATIF:

A. KISI-KISI INSTRUMEN (Blue-print):
   - Setiap variabel harus dipecah menjadi DIMENSI terlebih dahulu, baru indikator
   - Proporsi item per dimensi harus seimbang (tidak ada dimensi yang hanya 1 item)
   - Sertakan minimal 1–2 REVERSE SCORING item per variabel untuk deteksi acquiescence bias

B. KUALITAS ITEM:
   - Setiap item harus DAPAT DIOBSERVASI dan DIUKUR (tidak abstrak)
   - Hindari double-barreled items (satu item mengandung dua pertanyaan)
   - Hindari kata absolut: "selalu", "tidak pernah", "semua", "tidak ada"
   - Bahasa harus sesuai dengan tingkat pendidikan responden
   - Panjang ideal: 10–20 kata per item

C. STRUKTUR ITEM:
   - Nomor item konsisten dan sequential (bukan per variabel)
   - Item favorable (positif) dan unfavorable (negatif) dicampur
   - Reverse scoring ditandai dengan (*R) di nomor item

D. UJI INSTRUMEN:
   - Rekomendasikan pilot test dengan 30 responden sebelum survei utama
   - Hitung Corrected Item-Total Correlation (CITC) — item valid jika > 0.30
   - Jika menggunakan SEM/SmartPLS: AVE > 0.50 dan CR > 0.70
   - Jika menggunakan SPSS EFA: factor loading > 0.40

E. SPESIFIK PER JENIS PENELITIAN:
   - Skripsi S1: EFA + Cronbach Alpha sudah cukup
   - Tesis/Disertasi S2/S3: Gunakan CFA (confirmatory), AVE, CR, discriminant validity`}
        outputFormat={`# 📋 INSTRUMEN PENELITIAN (KUESIONER)

---

## A. KISI-KISI INSTRUMEN (BLUE-PRINT)

| Variabel | Dimensi | Indikator | No. Item | Jenis Item | Sumber Teori |
|----------|---------|-----------|----------|------------|-------------|
| [X1 — Nama Variabel] | [Dimensi 1] | [Indikator 1] | 1, 2 | Favorable | [Teori/Penulis Tahun] |
| | | [Indikator 2] | 3(*R) | Unfavorable | |
| | [Dimensi 2] | [Indikator 3] | 4, 5 | Favorable | |
| [X2 — Nama Variabel] | [Dimensi 1] | [Indikator 1] | 6, 7 | Favorable | |
| [Y — Nama Variabel] | [Dimensi 1] | [Indikator 1] | [n], [n+1] | Favorable | |

**Total Item:** [N] item | **Distribusi:** [X1: n item | X2: n item | Y: n item]
**(*R) = Reverse Scoring:** Skor dibalik saat entry data: 5→1, 4→2, 3→3, 2→4, 1→5

---

## B. KUESIONER (Siap Disebar)

**KUESIONER PENELITIAN**

**Judul:** [Judul Penelitian]

**Petunjuk Pengisian:**
Berilah tanda centang (✓) pada kolom yang paling sesuai dengan kondisi/pengalaman Anda.
Tidak ada jawaban benar atau salah. Keterangan:
> [Skala yang dipilih dengan keterangan lengkap]

**IDENTITAS RESPONDEN** *(boleh dikosongkan)*
- Usia: _____ tahun
- Jenis Kelamin: □ Laki-laki  □ Perempuan
- Pendidikan Terakhir: _______________
- Lama [Bekerja/Studi/dll.]: _____ tahun

---

### BAGIAN 1: [NAMA VARIABEL X1]
*"[Definisi operasional singkat yang membantu responden memahami konteks pernyataan]"*

| No | Pernyataan | STS | TS | N | S | SS |
|----|-----------|-----|----|----|---|---|
| 1 | [Item positif — spesifik, terukur, tidak ambigu, berkaitan langsung dengan indikator] | | | | | |
| 2 | [Item positif] | | | | | |
| 3(*R) | [Item negatif — pernyataan kebalikan untuk mendeteksi bias jawaban] | | | | | |
[Lanjutkan untuk semua item]

### BAGIAN 2: [NAMA VARIABEL X2]
[Sama formatnya]

### BAGIAN [N]: [NAMA VARIABEL Y]
[Sama formatnya]

---

## C. PANDUAN UJI COBA INSTRUMEN (Pilot Test)

**Rekomendasi Sampel Pilot:** 30–50 responden (cukup untuk EFA dan Cronbach Alpha awal)

### Langkah 1: Uji Validitas Item (SPSS)
\`\`\`
SPSS: Analyze → Scale → Reliability Analysis
- Pindahkan semua item ke "Items"
- Klik "Statistics" → centang "Item", "Scale", "Scale if item deleted"
- OK → lihat kolom "Corrected Item-Total Correlation"
\`\`\`
**Kriteria:** CITC > 0.30 = Valid. Item dengan CITC < 0.30 perlu direvisi/dihapus.

### Langkah 2: Uji Reliabilitas (Cronbach Alpha)
\`\`\`
SPSS: Sama dengan di atas → lihat "Reliability Statistics"
\`\`\`
| Nilai Alpha | Interpretasi | Rekomendasi |
|------------|-------------|-------------|
| ≥ 0.90 | Excellent | Siap digunakan |
| 0.80–0.89 | Good | Siap digunakan |
| 0.70–0.79 | Acceptable | Perlu revisi minor |
| 0.60–0.69 | Questionable | Perlu revisi mayor |
| < 0.60 | Poor | Rekonstruksi item |

### Langkah 3: Jika Menggunakan SEM/SmartPLS
| Indikator | Kriteria Terpenuhi | Cara Menghitung |
|-----------|-------------------|----------------|
| **Outer Loading** | > 0.70 | SmartPLS → PLS Algorithm |
| **AVE** | > 0.50 | SmartPLS → Construct Reliability |
| **CR** | > 0.70 | SmartPLS → Construct Reliability |
| **Discriminant Validity** | √AVE > korelasi antar konstruk | HTMT < 0.85 |

---

## D. TABEL REKAPITULASI HASIL PILOT TEST (Template Isi Sendiri)
| No. Item | Variabel | CITC | Status | Keterangan |
|----------|---------|------|--------|-----------|
| 1 | X1 | | □ Valid □ Drop | |
| 2 | X1 | | □ Valid □ Drop | |
[dst.]

**Keputusan Revisi:** [Setelah pilot test, item yang di-drop dan alasannya]`}
      />;
    }

    // ── PANDUAN WAWANCARA ────────────────────────────────────────────────────
    case 'panduan-wawancara': {
      return <GenericGenerator
        toolId={toolId}
        title="Generator Panduan Wawancara & FGD"
        description="Buat panduan wawancara mendalam (in-depth interview) atau FGD (Focus Group Discussion) yang terstruktur — lengkap dengan pertanyaan utama, probing questions, panduan etika, dan checklist persiapan untuk penelitian kualitatif."
        tip="Panduan wawancara yang baik memiliki alur logis: pembukaan → inti → penutup, dengan probing questions di setiap pertanyaan kunci. Sertakan tujuan penelitian agar pertanyaan tetap fokus pada fenomena yang diteliti."
        fields={[
          {
            id: 'topik', label: 'Topik / Fokus Penelitian',
            placeholder: 'Contoh: Pengalaman mahasiswa difabel dalam mengakses layanan kampus', 
          },
          {
            id: 'pertanyaan_penelitian', label: 'Pertanyaan Penelitian (Research Questions)',
            placeholder: 'Contoh:\n1. Bagaimana pengalaman mahasiswa difabel dalam menggunakan fasilitas kampus?\n2. Apa hambatan yang dihadapi dalam proses belajar?\n3. Dukungan apa yang dirasakan paling membantu?',
            isTextarea: true,
          },
          {
            id: 'pendekatan', label: 'Pendekatan Penelitian Kualitatif',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'Fenomenologi — memahami esensi pengalaman subjektif partisipan', label: 'Fenomenologi' },
              { value: 'Grounded Theory — membangun teori dari data, coding (open/axial/selective)', label: 'Grounded Theory' },
              { value: 'Studi Kasus — memahami kasus tunggal atau multipel secara mendalam', label: 'Studi Kasus' },
              { value: 'Etnografi — observasi partisipan dalam konteks budaya', label: 'Etnografi' },
              { value: 'Naratif / Biografi — memahami pengalaman melalui kisah hidup', label: 'Naratif / Biografi' },
              { value: 'Deskriptif Kualitatif — eksplorasi fenomena tanpa pendekatan teori spesifik', label: 'Deskriptif Kualitatif (Umum)' },
            ]
          },
          {
            id: 'format', label: 'Format Pengumpulan Data',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Wawancara Mendalam Individual (In-depth Interview) — 1 informan × 60–90 menit', label: 'In-depth Interview (Individual)' },
              { value: 'Focus Group Discussion (FGD) — 5–10 peserta × 90–120 menit', label: 'FGD (Kelompok)' },
              { value: 'Wawancara Semi-Terstruktur — kombinasi pertanyaan terstruktur dan terbuka', label: 'Semi-Terstruktur (Fleksibel)' },
              { value: 'Panel Expert — wawancara dengan pakar/ahli untuk validasi atau perspektif expert', label: 'Expert Interview / Panel Ahli' },
            ]
          },
          {
            id: 'informan', label: 'Profil Informan / Partisipan',
            placeholder: 'Contoh: "3–5 mahasiswa difabel aktif semester 3–8 di Universitas X, usia 18–25 tahun, sudah 1+ tahun di kampus"',
          },
          {
            id: 'jumlah_pertanyaan', label: 'Kedalaman Panduan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Panduan singkat: 5–8 pertanyaan utama + probing — wawancara 30–45 menit', label: 'Singkat (30–45 menit)' },
              { value: 'Panduan standar: 8–12 pertanyaan utama + probing — wawancara 60–90 menit', label: 'Standar (60–90 menit)' },
              { value: 'Panduan komprehensif: 12–18 pertanyaan utama + probing mendalam — wawancara 90–120 menit', label: 'Komprehensif (90–120 menit)' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah metodolog penelitian kualitatif berpengalaman yang ahli dalam desain instrumen wawancara untuk berbagai pendekatan: ${i.pendekatan || 'Deskriptif Kualitatif'}.

Buat panduan ${i.format || 'wawancara mendalam'} yang terstruktur, etis, dan menghasilkan data yang kaya untuk:

**TOPIK PENELITIAN:** ${i.topik || '—'}
**PERTANYAAN PENELITIAN:**
${i.pertanyaan_penelitian || '—'}
**PENDEKATAN:** ${i.pendekatan || 'Deskriptif Kualitatif'}
**FORMAT:** ${i.format || 'In-depth Interview'}
**PROFIL INFORMAN:** ${i.informan || 'Tidak disebutkan — sesuaikan'}
**KEDALAMAN:** ${i.jumlah_pertanyaan || 'Panduan standar: 8–12 pertanyaan'}

PANDUAN DESAIN PERTANYAAN — STANDAR PENELITIAN KUALITATIF:

A. TIPOLOGI PERTANYAAN (Grand Tour → Mini Tour → Probing):
   - Grand Tour Question: "Ceritakan pengalaman Anda dengan [fenomena] secara umum" → jawaban luas dulu
   - Mini Tour Question: "Dari yang Anda ceritakan, bisa fokus lebih ke [aspek]?" → mengarahkan
   - Probing Question — 6 tipe:
     * Clarification Probe: "Apa yang Anda maksud dengan [istilah yang dipakai informan]?"
     * Elaboration Probe: "Bisa ceritakan lebih detail?"
     * Example Probe: "Bisa berikan contoh konkret kejadian seperti itu?"
     * Extension Probe: "Apakah ada hal lain yang terkait dengan...?"
     * Confrontation Probe (hati-hati): "Sebelumnya Anda menyebut A, tapi sekarang B — bagaimana Anda menjelaskannya?"
     * Silent Probe: Diam 3–5 detik setelah jawaban informan → dorong elaborasi

B. STRUKTUR ALUR:
   - Pembukaan (5 menit): rapport + informed consent + klarifikasi tujuan
   - Pertanyaan pembuka ringan (5–10 menit): Grand Tour tentang konteks hidup informan
   - Inti (40–70 menit): pertanyaan per RQ dengan probing
   - Closing (5–10 menit): refleksi + member checking awal + penutupan
   - Prioritas: jika waktu terbatas, fokus ke RQ paling penting terlebih dahulu

C. SENSITIVITAS DAN ETIKA:
   - Pertanyaan sensitif ditempatkan di TENGAH wawancara (rapport sudah terbangun)
   - Jangan paksa jawaban tentang identitas, trauma, atau informasi rahasia
   - Sediakan "jalan keluar" jika informan tidak nyaman
   - Untuk FGD: kelola dominasi peserta, pastikan semua mendapat giliran

D. SATURASI DATA:
   - Catat tema baru yang muncul tiap wawancara
   - Saturasi tercapai jika 2–3 wawancara berturut-turut tidak ada tema baru
   - Rekomendasi minimum: 6–8 informan untuk fenomenologi, 8–15 untuk grounded theory

E. UNTUK FGD SPESIFIK:
   - Komposisi ideal: 6–10 peserta (homogen dalam 1 kelompok)
   - Durasi: 90–120 menit
   - Role: Moderator (peneliti) + Co-moderator/Notulis
   - Atur tempat duduk melingkar/U-shape — hindari hierarki
   - Rekam video jika memungkinkan untuk analisis non-verbal kelompok`}
        outputFormat={`# 🎤 PANDUAN [WAWANCARA MENDALAM / FGD]

**Penelitian:** [Topik]
**Pendekatan:** [Fenomenologi/Studi Kasus/dll.]
**Format:** [In-depth Interview / FGD]
**Durasi Estimasi:** [X menit]
**Jumlah Informan Rekomendasi:** [n orang, dengan kriteria...]

---

## A. INFORMED CONSENT (Template Bahasa Indonesia)

> **LEMBAR PERSETUJUAN INFORMAN**
>
> Saya yang bertanda tangan di bawah ini menyatakan:
>
> 1. Saya telah mendapat penjelasan tentang penelitian ini dari peneliti dan memahaminya.
> 2. Saya bersedia berpartisipasi secara SUKARELA sebagai informan dalam penelitian berjudul: **"[Judul Penelitian]"** yang dilakukan oleh **[Nama Peneliti]**, mahasiswa [Prodi], [Kampus].
> 3. Saya memahami bahwa:
>    - Partisipasi ini sepenuhnya sukarela dan saya dapat mengundurkan diri kapan saja
>    - Identitas saya akan **dirahasiakan** dan diganti dengan kode/nama samaran
>    - Data hanya digunakan untuk keperluan penelitian akademik
>    - Saya berhak meminta penghapusan data saya dari penelitian
>    - Wawancara akan direkam dengan persetujuan saya
> 4. Saya **bersedia / tidak bersedia** *(coret yang tidak perlu)* jika wawancara ini direkam audio/video.
>
> Nama Lengkap: ___________________________
> Tanda Tangan: ___________________________
> Tanggal: ________________________________

---

## B. CHECKLIST PERSIAPAN PENELITI

**Teknis:**
- [ ] Alat perekam (HP/recorder/Zoom) sudah ditest dan baterai penuh
- [ ] Lembar informed consent sudah dicetak 2 rangkap (1 untuk informan, 1 untuk peneliti)
- [ ] Panduan wawancara dicetak atau di HP — mudah diakses
- [ ] Template field notes sudah siap
- [ ] Lokasi wawancara: kondusif, minim gangguan, aman untuk informan

**Kesiapan Peneliti:**
- [ ] Sudah mempelajari profil informan
- [ ] Sudah membaca ulang panduan ini minimal 2x sebelum wawancara
- [ ] Sudah latihan dengan teman (role play) jika ini wawancara pertama
- [ ] Sudah menyiapkan pertanyaan follow-up alternatif

---

## C. PERNYATAAN PEMBUKA (Opening Script)

> *"Selamat [pagi/siang/sore], [Bapak/Ibu/Kakak] [Nama]. Terima kasih sudah menyempatkan waktu bertemu dengan saya. Saya [nama peneliti], mahasiswa [prodi] di [kampus], sedang melakukan penelitian tentang [topik]. Sebelum kita mulai, ada beberapa hal yang perlu saya sampaikan:*
>
> *Pertama, wawancara ini untuk keperluan akademik. Tidak ada jawaban yang benar atau salah — saya hanya ingin memahami pengalaman dan perspektif Bapak/Ibu/Kakak secara mendalam.*
>
> *Kedua, identitas Anda akan saya rahasiakan. Saya akan menggunakan nama samaran dalam laporan penelitian.*
>
> *Ketiga, apakah Anda bersedia jika saya merekam wawancara ini? Rekaman hanya untuk membantu saya membuat transkripsi yang akurat dan tidak akan dibagikan ke pihak lain. Jika tidak berkenan, saya akan mencatat saja.*
>
> *[Tunjukkan dan jelaskan informed consent — minta ditandatangani]*
>
> Apakah ada pertanyaan sebelum kita mulai?"*

---

## D. PERTANYAAN PEMBUKA — RAPPORT BUILDING (5–10 menit)

> **Tujuan:** Membangun kepercayaan, mengurangi kecemasan informan, mendapat konteks latar belakang

1. **[Pertanyaan Grand Tour — ringan, bukan inti]**
   *"Bisa Anda ceritakan sedikit tentang [latar belakang relevan dengan penelitian]?"*
   - *Elaboration Probe:* "Dan sudah berapa lama [situasi tersebut]?"
   - *Extension Probe:* "Apa yang paling Anda ingat dari awal [pengalaman] tersebut?"

---

## E. PERTANYAAN INTI — SESUAI RESEARCH QUESTIONS

### 🔵 Tema 1: [Sesuai RQ 1 — spesifik]
> *Tujuan pertanyaan ini: [Apa yang ingin dipahami dari jawaban informan]*

**Pertanyaan Utama (Grand Tour):**
2. *"[Pertanyaan open-ended yang memberi kebebasan penuh kepada informan untuk bercerita]"*
   - *Clarification Probe:* "Ketika Anda menyebut '[istilah yang dipakai informan]', apa yang dimaksud?"
   - *Example Probe:* "Bisa berikan contoh konkret kejadian seperti itu?"
   - *Elaboration Probe:* "Ceritakan lebih lanjut — apa yang terjadi setelah itu?"

**Pertanyaan Mini Tour (Mendalami aspek tertentu):**
3. *"Dari yang Anda ceritakan, bagian mana yang paling berkesan/sulit/bermakna bagi Anda?"*
   - *Silent Probe:* [Diam 3–5 detik setelah jawaban — beri ruang elaborasi]

### 🔵 Tema 2: [Sesuai RQ 2 — spesifik]
[Format sama]

### 🔵 Tema 3: [Sesuai RQ 3 — jika ada]
[Format sama]

---

## F. PERTANYAAN VALIDASI / MEMBER CHECKING AWAL

**Sebelum menutup, lakukan parafrase dan minta konfirmasi:**

[n-2]. *"Sejauh yang saya pahami dari cerita Anda, [parafrase poin utama dari jawaban informan]. Apakah saya sudah memahami dengan benar? Adakah yang perlu ditambahkan atau dikoreksi?"*

[n-1]. *"Apakah ada hal lain yang ingin Anda ceritakan terkait [topik] yang belum sempat saya tanyakan?"*

[n]. *"Jika Anda bisa menyampaikan satu pesan kepada [pihak yang relevan dengan penelitian], apa yang ingin Anda sampaikan?"*

---

## G. PENUTUPAN

> *"Terima kasih banyak, [Bapak/Ibu/Kakak] [Nama]. Wawancara hari ini sangat berharga bagi penelitian saya. Apakah saya boleh menghubungi Anda kembali jika ada klarifikasi yang diperlukan?*
>
> *Satu hal lagi: nanti setelah saya membuat transkripsi, saya akan mengirimkan ringkasannya kepada Anda untuk dikonfirmasi — apakah saya menangkap cerita Anda dengan benar. Ini namanya member checking, dan ini penting untuk menjaga kualitas penelitian. Anda bisa mengoreksi jika ada yang kurang tepat."*

---

## H. FIELD NOTES TEMPLATE (Diisi Segera Setelah Wawancara)

**Tanggal/Waktu:** _____________ | **Lokasi:** _____________ | **Kode Informan:** [W1/W2/...]

| Dimensi | Catatan |
|---------|---------|
| **Non-verbal** | Ekspresi, gestur, intonasi, kontak mata |
| **Setting & Suasana** | Kondisi lingkungan, kenyamanan, gangguan |
| **Tema Baru** | Ide/konsep yang belum muncul di wawancara sebelumnya |
| **Anomali** | Pernyataan yang bertentangan atau mengejutkan |
| **Kutipan Penting** | Kalimat verbatim yang perlu diingat |
| **Refleksi Peneliti** | Bias, perasaan, kesan peneliti terhadap wawancara ini |
| **Follow-up Diperlukan** | Pertanyaan yang perlu dikonfirmasi di wawancara berikutnya |

---

## I. TRACKING SATURASI DATA

| Wawancara | Informan | Tema Baru | Tema Berulang | Status Saturasi |
|-----------|---------|-----------|--------------|----------------|
| W1 | [Kode] | [n tema baru] | 0 | Belum — masih banyak tema baru |
| W2 | | | | |
| W3 | | | | |
| ... | | | | |
| Wn | | 0 | [n tema berulang] | **SATURASI TERCAPAI** ✓ |

> **Kriteria Saturasi:** Jika 2–3 wawancara berturut-turut tidak menghasilkan tema baru, saturasi dapat dinyatakan tercapai.

---

## J. PANDUAN MEMBER CHECKING (Setelah Transkripsi Selesai)

**Template Email/WA untuk Member Checking:**
> *"[Bapak/Ibu/Kakak] [Nama] yang terhormat, terima kasih atas kesediaan Anda untuk diwawancara. Saya sudah menyelesaikan transkripsi wawancara kita. Saya ingin memastikan bahwa saya memahami cerita Anda dengan tepat. Terlampir ringkasan temuan dari wawancara kita. Mohon Anda membacanya dan memberikan masukan: apakah ada yang kurang tepat, kurang lengkap, atau ingin ditambahkan? Tidak ada batasan waktu, namun respon dalam 1–2 minggu sangat membantu. Terima kasih."*`}
      />;
    }

    // ── KODING KUALITATIF ────────────────────────────────────────────────────
    case 'koding-kualitatif': {
      return <GenericGenerator
        toolId={toolId}
        title="Koding & Analisis Tematik Data Kualitatif"
        description="Upload atau paste transkrip wawancara/FGD — AI bantu lakukan open coding, axial coding, selective coding (Grounded Theory), atau Thematic Analysis (Braun & Clarke). Output: tabel kode, tema, kategori, dan kutipan pendukung yang siap masuk Bab 4."
        tip="Tool ini mengintegrasikan tiga pendekatan analisis kualitatif: Grounded Theory Coding, Thematic Analysis, dan Miles & Huberman. Paste transkrip lengkap untuk hasil yang paling kaya — semakin detail transkrip, semakin tajam temuannya."
        fields={[
          {
            id: 'transkrip', label: 'Transkrip Wawancara / FGD / Data Kualitatif',
            placeholder: 'Paste transkrip wawancara di sini. Format: "P: [pertanyaan] / J: [jawaban informan]" atau paste teks verbatim langsung...',
            isTextarea: true,
          },
          {
            id: 'topik', label: 'Topik Penelitian & Pertanyaan Penelitian',
            placeholder: 'Contoh: Penelitian tentang hambatan mahasiswa difabel mengakses layanan kampus. RQ: Apa saja hambatan yang dihadapi? Bagaimana strategi adaptasi mereka?',
          },
          {
            id: 'pendekatan_analisis', label: 'Pendekatan Analisis yang Digunakan',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'Thematic Analysis (Braun & Clarke 6-fase) — identifikasi tema berulang dari data', label: 'Thematic Analysis (Braun & Clarke)' },
              { value: 'Grounded Theory Coding — open coding, axial coding, selective coding', label: 'Grounded Theory Coding' },
              { value: 'Miles & Huberman — reduksi data, penyajian data, penarikan kesimpulan', label: 'Miles & Huberman (Interaktif)' },
              { value: 'Content Analysis — kategorisasi frekuensi tema dan sub-tema secara sistematis', label: 'Content Analysis (Kategorisasi)' },
              { value: 'IPA (Interpretative Phenomenological Analysis) — makna pengalaman subjektif', label: 'IPA (Fenomenologis)' },
            ]
          },
          {
            id: 'level_koding', label: 'Level Analisis yang Dibutuhkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Identifikasi kode dan tema awal saja (untuk memulai analisis)', label: 'Koding Awal (Quick Start)' },
              { value: 'Analisis lengkap: kode → sub-tema → tema → tema inti beserta kutipan pendukung', label: 'Analisis Lengkap (Full Coding)' },
              { value: 'Triangulasi: bandingkan tema dari 2+ sumber data (wawancara + observasi + dokumen)', label: 'Triangulasi & Verifikasi' },
            ]
          },
          {
            id: 'output_format', label: 'Format Output yang Dibutuhkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Tabel koding + narasi temuan siap masuk Bab 4', label: 'Tabel + Narasi Bab 4' },
              { value: 'Tabel koding saja (untuk dilanjutkan sendiri)', label: 'Tabel Koding Saja' },
              { value: 'Draft Bab 4 lengkap: temuan + pembahasan + implikasi teoritis', label: 'Draft Bab 4 Lengkap' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah metodolog penelitian kualitatif ahli dengan keahlian dalam ${i.pendekatan_analisis || 'Thematic Analysis'} dan memahami standar penulisan Bab 4 skripsi/tesis Indonesia.

Lakukan analisis kualitatif terhadap data berikut:

**TOPIK & RQ PENELITIAN:** ${i.topik || '—'}
**PENDEKATAN ANALISIS:** ${i.pendekatan_analisis || 'Thematic Analysis (Braun & Clarke)'}
**LEVEL:** ${i.level_koding || 'Analisis Lengkap'}
**FORMAT OUTPUT:** ${i.output_format || 'Tabel + Narasi Bab 4'}

**TRANSKRIP / DATA KUALITATIF:**
---
${i.transkrip || '—'}
---

PANDUAN ANALISIS:

Jika Thematic Analysis (Braun & Clarke):
1. Familiarisasi data: baca dan catat kesan awal
2. Initial coding: beri kode pada setiap unit makna yang relevan dengan RQ
3. Searching for themes: kelompokkan kode ke dalam tema kandidat
4. Reviewing themes: evaluasi apakah tema mencerminkan data secara akurat
5. Defining themes: beri nama yang tepat dan jelaskan esensi setiap tema
6. Writing up: narasi yang mengintegrasikan tema dengan kutipan verbatim

Jika Grounded Theory:
- Open Coding: identifikasi semua konsep yang muncul
- Axial Coding: hubungkan kode ke kategori utama (kondisi, aksi/interaksi, konsekuensi)
- Selective Coding: temukan tema inti (core category)

PANDUAN ANALISIS KUALITATIF — STANDAR RIGORITAS:

PENTING: Selalu sertakan kutipan verbatim dari transkrip sebagai bukti (tuliskan persis kata-kata informan dalam tanda kutip)
Tandai informan: misalnya [Informan 1/W1], [Informan 2/W2]

A. STANDAR KODING:
   - Unit of Analysis: kalimat atau paragraf yang mengandung satu unit makna
   - Setiap kode harus punya nama (kata benda/kata kerja singkat, 2–5 kata)
   - Definisi kode harus jelas dan tidak tumpang tindih
   - Kode bisa muncul dari DATA (inductive) atau dari TEORI (deductive)
   - Negative case: aktif cari data yang TIDAK mendukung tema — penting untuk trustworthiness

B. KREDIBILITAS TEMUAN (Lincoln & Guba, 1985):
   - Credibility (=internal validity): member checking, prolonged engagement, peer debriefing
   - Transferability (=external validity): thick description — deskripsikan konteks sedetail mungkin
   - Dependability (=reliability): audit trail — dokumentasi keputusan analitik peneliti
   - Confirmability (=objectivity): refleksivitas — peneliti menyadari dan mendokumentasikan bias

C. THICK DESCRIPTION:
   - Deskripsikan konteks penelitian: siapa, dimana, kapan, kondisi sosial-budaya
   - Bukan hanya "APA yang terjadi" tapi "MENGAPA bermakna dalam konteks tersebut"
   - Quote verbatim + konteks quote tersebut = thick description yang baik

D. TRIANGULASI WAJIB DICANTUMKAN:
   - Triangulasi Sumber: konfirmasi dengan informan berbeda
   - Triangulasi Metode: konfirmasi dengan dokumen/observasi (jika ada)
   - Triangulasi Peneliti: diskusi dengan pembimbing/peer researcher

E. NEGATIVE CASE ANALYSIS:
   - Cari secara aktif pengecualian dari tema yang ditemukan
   - Jika ada negatif case, revisi tema atau tambahkan nuansa penjelasan
   - Negatif case yang terjelaskan = bukti analisis yang kuat`}
        outputFormat={`## 🔍 LAPORAN ANALISIS KUALITATIF — [PENDEKATAN ANALISIS]

**Topik:** [Judul Penelitian]
**Pendekatan:** [Thematic Analysis / Grounded Theory / Miles & Huberman]
**Total Data:** [Jumlah informan] informan | [total halaman/menit transkrip]
**Tanggal Analisis:** [Tanggal]

---

## FASE 1: OVERVIEW DATA & REFLEKSIVITAS PENELITI

### 1.1 Profil Informan
| Kode | Profil Singkat | Durasi Wawancara | Tanggal |
|------|---------------|-----------------|---------|
| W1 | [Usia, pekerjaan, relevansi dengan penelitian] | [X menit] | |
| W2 | | | |
[dst.]

### 1.2 Refleksivitas & Posisionalitas Peneliti
*[1 paragraf: Apa hubungan peneliti dengan topik ini? Ada bias/asumsi awal apa? Bagaimana bias tersebut dikelola selama analisis?]*

> Contoh: *"Sebagai peneliti yang pernah mengalami [situasi relevan], saya menyadari potensi bias emosional dalam menginterpretasikan data ini. Untuk mengatasinya, saya melakukan peer debriefing dengan pembimbing dan aktif mencari negative cases."*

---

## FASE 2: OPEN CODING — IDENTIFIKASI UNIT MAKNA

### Tabel Koding Lengkap
| No | Kutipan Verbatim | Sumber | Kode | Definisi Kode | Memo Analitik |
|----|-----------------|--------|------|--------------|--------------|
| 1 | *"[Kutipan persis dari transkrip — jangan dipotong atau diubah]"* | W1, hal. 2 | [Nama Kode] | [Apa yang dimaksud kode ini] | [Catatan interpretatif peneliti] |
| 2 | *"[Kutipan 2]"* | W2, hal. 5 | | | |
[dst. — semua unit makna penting dari transkrip]

**Total Kode:** [N kode] | **Kode Unik:** [n kode berbeda]

---

## FASE 3: AXIAL / THEMATIC CODING — PETA TEMA

### Diagram Hierarki Kode → Tema

\`\`\`
TEMA INTI: [Nama tema utama yang menyatukan semua temuan]
    │
    ├── Tema 1: [Nama Tema]
    │       ├── Sub-tema 1.1: [nama] — [n kode]
    │       └── Sub-tema 1.2: [nama] — [n kode]
    │
    ├── Tema 2: [Nama Tema]
    │       ├── Sub-tema 2.1: [nama]
    │       └── Sub-tema 2.2: [nama]
    │
    └── Tema 3: [Nama Tema]
            └── Sub-tema 3.1: [nama]
\`\`\`

**Frekuensi Kemunculan Tema:**
| Tema | Kode Terkait | Jumlah Kemunculan | Informan yang Menyebut |
|------|-------------|-------------------|----------------------|
| [Tema 1] | [kode, kode] | [n] kali | W1, W2, W3 |

---

## FASE 4: DESKRIPSI TEMUAN TEBAL (Thick Description — Siap Bab 4)

### Tema 1: [Nama Tema]

**Definisi Tema:** [Apa yang dimaksud tema ini — 1–2 kalimat spesifik]

**Konteks:** [Deskripsikan kondisi, situasi, atau setting di mana tema ini muncul — bukan hanya "apa" tapi "mengapa bermakna"]

[Narasi analitis — 2–3 paragraf yang menjelaskan tema dengan mengintegrasikan data:]

[Paragraf 1: Deskripsi umum tema berdasarkan data]

> *"[Kutipan verbatim informan 1 yang representatif]"* (W1)

[Paragraf 2: Elaborasi dengan perspektif informan lain — tunjukkan konsistensi]

> *"[Kutipan verbatim informan 2]"* (W2)
> *"[Kutipan verbatim informan 3]"* (W3)

[Paragraf 3: Interpretasi teoritis — kaitkan dengan teori di Bab 2]

**Negative Case:** [Adakah informan yang pengalamannya berbeda? Bagaimana perbedaan tersebut dapat dijelaskan?]

### Tema 2: [Nama Tema]
[Format sama]

### Tema 3: [Nama Tema]
[Format sama]

---

## FASE 5: PENILAIAN TRUSTWORTHINESS (Lincoln & Guba)

| Kriteria | Strategi yang Digunakan | Status |
|---------|------------------------|--------|
| **Credibility** (validitas internal) | Member checking: mengirim ringkasan ke informan untuk verifikasi | □ Sudah / □ Direncanakan |
| | Prolonged engagement: durasi pengumpulan data [X minggu/bulan] | |
| | Peer debriefing: diskusi temuan dengan pembimbing/teman sebidang | □ Sudah / □ Direncanakan |
| **Transferability** (transferabilitas) | Thick description: konteks penelitian dideskripsikan detail di Bab 1 & 3 | □ Sudah |
| **Dependability** (keajegan) | Audit trail: semua keputusan analitik didokumentasikan di memo | □ Dalam proses |
| **Confirmability** (konfirmabilitas) | Refleksivitas peneliti: lihat Fase 1.2 | □ Sudah |

### Triangulasi Data:
| Sumber | Mendukung Tema? | Keterangan |
|--------|----------------|-----------|
| Wawancara informan | ✓ | [n] informan |
| Dokumen/arsip | □ Ada / □ Tidak ada | |
| Observasi | □ Ada / □ Tidak ada | |

---

## FASE 6: IMPLIKASI TEORITIS & PRAKTIS

### Kontribusi terhadap Teori
[Bagaimana temuan ini MEMPERKUAT / MENANTANG / MEMPERLUAS teori yang digunakan di Bab 2? Sertakan kutipan teori untuk dibandingkan]

### Implikasi Praktis
[Apa rekomendasi konkret yang bisa diberikan kepada [stakeholder relevan] berdasarkan temuan ini?]

### Agenda Riset Lanjutan
[Pertanyaan-pertanyaan baru yang muncul dari penelitian ini — bisa menjadi saran untuk peneliti berikutnya]

---

## LAMPIRAN: AUDIT TRAIL (Memo Analitik)

| Tanggal | Keputusan Analitik | Alasan | Alternatif yang Dipertimbangkan |
|---------|-------------------|--------|--------------------------------|
| [Tgl] | [Misalnya: menggabungkan kode A dan B menjadi satu kode baru] | [Karena keduanya merujuk pada konsep yang sama] | [Mempertahankan terpisah, namun diabaikan karena overlap > 80%] |`}
      />;
    }

    // ── PENELITIAN R&D ───────────────────────────────────────────────────────
    case 'penelitian-rnd': {
      return <GenericGenerator
        toolId={toolId}
        title="Desain Penelitian R&D (Research & Development)"
        description="Buat framework penelitian pengembangan yang komprehensif — pilih model ADDIE, 4D, ASSURE, Borg & Gall, atau Dick & Carey. Output: tahapan pengembangan lengkap, instrumen validasi ahli, dan prosedur uji coba produk."
        tip="Penelitian R&D sangat umum di bidang pendidikan, teknologi pembelajaran, dan pengembangan produk. Sertakan produk yang dikembangkan dan konteks penggunaannya agar tahapan menjadi spesifik dan relevan."
        fields={[
          {
            id: 'produk', label: 'Produk / Inovasi yang Dikembangkan',
            placeholder: 'Contoh: "Media pembelajaran berbasis game untuk materi pecahan kelas 4 SD", "Modul pelatihan kewirausahaan berbasis proyek untuk mahasiswa", "Aplikasi mobile glossary hukum bisnis"',
          },
          {
            id: 'model', label: 'Model Pengembangan yang Digunakan',
            placeholder: '',
            type: 'select',
            options: [
              { value: 'ADDIE (Analysis-Design-Development-Implementation-Evaluation) — model paling umum di pendidikan', label: 'ADDIE (Paling Umum)' },
              { value: '4D (Define-Design-Develop-Disseminate) — model Thiagarajan, umum untuk perangkat pembelajaran', label: '4D (Thiagarajan)' },
              { value: 'Borg & Gall (10 langkah) — model R&D klasik, rigorous, untuk produk besar', label: 'Borg & Gall (10 Langkah)' },
              { value: 'Dick & Carey — model instruksional berbasis sistem, untuk program pelatihan', label: 'Dick & Carey (Instruksional)' },
              { value: 'ASSURE — model berbasis media pembelajaran di kelas', label: 'ASSURE (Media Pembelajaran)' },
              { value: 'Design Thinking (Stanford d.school) — Empathize-Define-Ideate-Prototype-Test', label: 'Design Thinking' },
              { value: 'Agile Development — iteratif, sprint-based, cocok untuk software/digital product', label: 'Agile / Iteratif' },
            ]
          },
          {
            id: 'konteks', label: 'Konteks & Sasaran Pengguna',
            placeholder: 'Contoh: "Siswa SMP kelas 8 yang mengalami kesulitan belajar matematika", "Dosen perguruan tinggi yang membutuhkan media ajar interaktif", "UKM yang membutuhkan sistem pembukuan sederhana"',
          },
          {
            id: 'output_rnd', label: 'Kedalaman Output yang Dibutuhkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Framework tahapan pengembangan + instrumen validasi ahli saja (untuk perencanaan awal)', label: 'Framework + Instrumen Validasi' },
              { value: 'Framework lengkap + draft Bab 3 Metodologi R&D (siap masuk naskah)', label: 'Framework + Draft Bab 3' },
              { value: 'Framework + instrumen validasi + prosedur uji coba + template analisis kelayakan', label: 'Komprehensif (Full Package)' },
            ]
          },
          {
            id: 'bidang', label: 'Bidang Ilmu / Konteks Studi',
            placeholder: 'Contoh: Pendidikan Matematika, Teknologi Pendidikan, Ilmu Komputer, Manajemen SDM, Kesehatan Masyarakat...',
          },
        ]}
        taskTemplate={i => `Kamu adalah metodolog penelitian R&D (Research & Development) yang berpengalaman merancang penelitian pengembangan di bidang ${i.bidang || 'pendidikan dan teknologi'}.

Buat framework penelitian R&D menggunakan model **${i.model || 'ADDIE'}** untuk:

**PRODUK YANG DIKEMBANGKAN:** ${i.produk || '—'}
**KONTEKS & SASARAN:** ${i.konteks || '—'}
**BIDANG ILMU:** ${i.bidang || 'Tidak disebutkan'}
**OUTPUT YANG DIBUTUHKAN:** ${i.output_rnd || 'Framework + Draft Bab 3'}

PANDUAN PENYUSUNAN — STANDAR PENELITIAN R&D AKADEMIK:

A. UNTUK SETIAP TAHAP MODEL YANG DIPILIH, JELASKAN:
   1. Tujuan tahap (apa yang ingin dicapai)
   2. Aktivitas peneliti (spesifik, terukur)
   3. Instrumen yang digunakan (lembar analisis kebutuhan, lembar validasi, kuesioner, dll.)
   4. Output/deliverable yang dihasilkan (dokumen, prototip, laporan, dll.)
   5. Kriteria keberhasilan tahap ini
   6. Estimasi waktu (minggu/bulan)

B. FORMATIVE vs SUMMATIVE EVALUATION:
   - Formative Evaluation (selama pengembangan): validasi ahli, uji coba satu-satu, uji coba kelompok kecil
     → Tujuan: perbaiki produk sebelum digunakan luas
   - Summative Evaluation (setelah produk final): uji efektivitas, uji lapangan, pengukuran dampak
     → Tujuan: buktikan produk layak dan efektif untuk tujuannya

C. KOMPOSISI VALIDATOR AHLI:
   - Ahli Materi: dosen/praktisi yang kompeten di bidang isi produk (minimal 2 orang)
   - Ahli Media/Desain: dosen teknologi pembelajaran/desainer instruksional (minimal 2 orang)
   - Ahli Bahasa: dosen bahasa/linguistik atau editor (minimal 1 orang)
   → Total validator ideal: 3–5 orang untuk S1, 5–7 orang untuk S2/S3

D. VALIDITAS ISI — CONTENT VALIDITY RATIO (CVR):
   Formula: CVR = (Ne - N/2) / (N/2)
   - Ne = jumlah validator yang menilai item "esensial"
   - N = total validator
   - CVR > 0 = item diterima mayoritas validator
   - CVR = 0.99 untuk N = 5 validator (Lawshe, 1975)

E. VALIDITAS ISI KESELURUHAN — CONTENT VALIDITY INDEX (CVI):
   CVI = rata-rata CVR semua item
   - CVI > 0.80 = instrumen/produk valid secara isi

F. ALTERNATIF: AIKEN'S V (lebih umum di Indonesia untuk produk bukan instrumen):
   Formula: V = ΣS / [n(c-1)]
   - S = skor validator - skor minimum
   - n = jumlah validator
   - c = jumlah kategori skala
   - V ≥ 0.75 = valid (Aiken, 1985)

G. SKALA VALIDASI:
   Gunakan skala Likert 4 poin (1=Tidak Layak, 2=Kurang Layak, 3=Layak, 4=Sangat Layak)
   ATAU skala 5 poin jika panduan kampus mengharuskan

H. ITERASI REVISI:
   - Catat setiap saran validator → revisi → konfirmasi ulang (jika perlu)
   - Gunakan Tabel Revisi: [No] | [Saran Validator] | [Revisi yang Dilakukan] | [Status]

I. UJI COBA PRODUK:
   - Uji coba satu-satu (One-to-One): 3–5 orang dari populasi sasaran
   - Uji coba kelompok kecil (Small Group): 10–20 orang
   - Uji lapangan (Field Test): seluruh kelas/kelompok sasaran
   - Ukur: efektivitas (pre-post test), efisiensi (waktu), kemenarikan (angket respon)`}
        outputFormat={`## 🔬 FRAMEWORK PENELITIAN R&D — MODEL [NAMA MODEL]

**Produk:** [Nama produk]
**Peneliti Acuan:** [Nama tokoh model]
**Adaptasi untuk:** [Konteks penelitian ini]

---

## DIAGRAM ALUR PENGEMBANGAN
[Deskripsi alur model secara visual dalam teks]
[Tahap 1] → [Tahap 2] → [Tahap 3] → [Tahap 4] → [Tahap 5 / Revisi]

---

## TAHAPAN PENGEMBANGAN DETAIL

### TAHAP 1: [NAMA TAHAP — misal: ANALYSIS]
**Tujuan:** [Apa yang ingin dicapai pada tahap ini]
**Aktivitas Peneliti:**
- [ ] [Aktivitas 1 — spesifik]
- [ ] [Aktivitas 2]
**Instrumen:** [Lembar analisis kebutuhan / wawancara / observasi]
**Output Tahap:** [Dokumen/produk yang dihasilkan]
**Waktu Estimasi:** [X minggu]

[Ulangi untuk setiap tahap]

---

## INSTRUMEN VALIDASI AHLI

### A. Komposisi Panel Validator
| Jenis Validator | Kualifikasi Minimum | Jumlah | Peran |
|----------------|--------------------|----|------|
| Ahli Materi | Doktor/praktisi bidang [bidang], pengalaman ≥ 5 tahun | 2 | Validasi konten, akurasi, relevansi |
| Ahli Media/Desain | Dosen Teknologi Pembelajaran/Desain Instruksional | 2 | Validasi tampilan, usabilitas, navigasi |
| Ahli Bahasa | Doktor Linguistik / Editor berpengalaman | 1 | Validasi keterbacaan, EYD, kejelasan |

### B. Lembar Validasi Ahli Materi
| No | Aspek | Indikator | 1 | 2 | 3 | 4 | Skor V1 | Skor V2 | Rata-rata |
|----|-------|-----------|---|---|---|---|---------|---------|----------|
| 1 | **Kelayakan Isi** | Kesesuaian materi dengan tujuan pembelajaran/penggunaan | | | | | | | |
| 2 | | Kebenaran dan akurasi konsep/informasi | | | | | | | |
| 3 | | Kedalaman materi sesuai level sasaran | | | | | | | |
| 4 | **Relevansi** | Materi relevan dengan kebutuhan pengguna | | | | | | | |
| 5 | | Contoh dan ilustrasi sesuai konteks | | | | | | | |
| 6 | **Kelengkapan** | Semua komponen utama tersedia | | | | | | | |
| 7 | | Urutan penyajian logis dan sistematis | | | | | | | |
| **Total** | | | | | | | | | |

**Keterangan:** 1=Tidak Layak, 2=Kurang Layak, 3=Layak, 4=Sangat Layak

### C. Lembar Validasi Ahli Media/Desain
| No | Aspek | Indikator | 1 | 2 | 3 | 4 |
|----|-------|-----------|---|---|---|---|
| 1 | **Tampilan Visual** | Desain menarik dan estetis | | | | |
| 2 | | Konsistensi warna, font, dan layout | | | | |
| 3 | **Usabilitas** | Kemudahan penggunaan/navigasi | | | | |
| 4 | | Instruksi penggunaan jelas | | | | |
| 5 | **Teknis** | Kualitas gambar/video/audio (jika ada) | | | | |

### D. Perhitungan Validitas — Aiken's V

**Rumus Aiken's V:**
\`V = ΣS / [n × (c-1)]\`
- S = r - lo (r = skor validator untuk setiap item, lo = skor minimum = 1)
- n = jumlah validator
- c = jumlah kategori skala (= 4)
- **Kriteria:** V ≥ 0.75 = Valid (Aiken, 1985)

**Tabel Rekapitulasi Aiken's V (Template Isi Setelah Validasi):**
| No Item | V1 | V2 | ΣS | V (Aiken) | Keputusan |
|---------|----|----|-----|-----------|----------|
| 1 | | | | | □ Valid □ Revisi |
| 2 | | | | | |
[dst.]
| **Rata-rata CVI** | | | | **[nilai]** | **□ Valid □ Revisi** |

**Persentase Kelayakan (Alternatif):**
\`P = (Skor Perolehan / Skor Maksimal) × 100%\`

| Persentase | Kategori | Tindak Lanjut |
|-----------|----------|--------------|
| 85–100% | Sangat Layak | Dapat digunakan tanpa revisi |
| 70–84% | Layak | Dapat digunakan dengan revisi kecil |
| 55–69% | Cukup Layak | Revisi mayor sebelum digunakan |
| < 55% | Tidak Layak | Redesign produk |

### E. Tabel Revisi Iterasi (Formative Evaluation Log)
| Validator | No. Item | Saran/Catatan | Revisi yang Dilakukan | Status |
|-----------|---------|--------------|----------------------|--------|
| Ahli Materi 1 | | | | □ Selesai □ Ditolak |
| Ahli Media 1 | | | | |
[dst.]

---

## DRAFT BAB 3 — METODOLOGI R&D (Siap Copy-Paste)

### 3.1 Jenis Penelitian
Penelitian ini merupakan penelitian pengembangan (Research and Development / R&D) menggunakan model [nama model]. Menurut [tokoh model (tahun)], penelitian pengembangan adalah...

### 3.2 Model Pengembangan
[Deskripsi model yang dipilih + bagan tahapan]

### 3.3 Prosedur Pengembangan
[Penjelasan setiap tahap yang akan dilakukan]

### 3.4 Subjek Coba
[Deskripsi validator ahli dan subjek uji coba]

### 3.5 Instrumen Pengumpulan Data
[Daftar instrumen yang digunakan per tahap]

### 3.6 Teknik Analisis Data
[Rumus persentase kelayakan + kriteria interpretasi]`}
      />;
    }

    // ── LAPORAN MAGANG / PKL / KKN ───────────────────────────────────────────
    case 'laporan-magang': {
      return <GenericGenerator
        toolId={toolId}
        title="Generator Laporan Magang / PKL / KKN"
        description="Buat laporan magang, Praktik Kerja Lapangan (PKL), atau KKN yang lengkap dan terstruktur — dari Bab 1 hingga Bab 4/5, termasuk latar belakang, deskripsi kegiatan, analisis, kesimpulan, dan lampiran."
        tip="Laporan magang berbeda dari skripsi — fokusnya pada PENGALAMAN dan REFLEKSI, bukan hipotesis dan metodologi. Sertakan nama instansi, divisi/bidang, dan kegiatan utama yang dilakukan selama magang untuk hasil yang paling relevan."
        fields={[
          {
            id: 'jenis', label: 'Jenis Laporan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Laporan Magang / Praktik Kerja Industri (PKL/PRAKERIN) di perusahaan/instansi', label: 'Magang / PKL' },
              { value: 'Laporan KKN (Kuliah Kerja Nyata) di masyarakat/desa/kelurahan', label: 'KKN (Kuliah Kerja Nyata)' },
              { value: 'Laporan Kerja Praktik (KP) di industri/laboratorium', label: 'Kerja Praktik (KP)' },
              { value: 'Laporan MBKM (Magang Merdeka / Studi Independen / Kampus Mengajar)', label: 'MBKM (Merdeka Belajar)' },
            ]
          },
          {
            id: 'instansi', label: 'Nama Instansi / Tempat Magang',
            placeholder: 'Contoh: "PT Bank Rakyat Indonesia (BRI), Kantor Cabang Bandung, Divisi Kredit Konsumer"',
          },
          {
            id: 'durasi', label: 'Durasi & Periode Magang',
            placeholder: 'Contoh: "3 bulan (1 Januari – 31 Maret 2025)" atau "45 hari (4 Februari – 20 Maret 2025)"',
          },
          {
            id: 'kegiatan', label: 'Kegiatan Utama yang Dilakukan',
            placeholder: 'Contoh:\n- Membantu pengolahan data debitur menggunakan Excel dan SIAP\n- Membuat laporan harian transaksi kredit mikro\n- Melakukan verifikasi dokumen calon debitur\n- Mengikuti rapat koordinasi tim kredit setiap Senin\n- Membuat presentasi performa kredit bulan Februari',
            isTextarea: true,
          },
          {
            id: 'prodi', label: 'Program Studi & Jenjang',
            placeholder: 'Contoh: "S1 Manajemen, Universitas Padjadjaran", "D3 Akuntansi, Politeknik Bandung"',
          },
          {
            id: 'bagian_laporan', label: 'Bagian yang Ingin Dibuat',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Outline + struktur lengkap laporan (daftar isi dengan poin per sub-bab)', label: 'Outline Laporan Lengkap' },
              { value: 'Draft BAB I — Pendahuluan (latar belakang, tujuan, manfaat, profil instansi)', label: 'Bab 1 — Pendahuluan' },
              { value: 'Draft BAB II — Tinjauan Pustaka / Profil Instansi (teori relevan + company profile)', label: 'Bab 2 — Tinjauan Pustaka/Profil' },
              { value: 'Draft BAB III — Pelaksanaan Kegiatan (deskripsi kegiatan + analisis)', label: 'Bab 3 — Pelaksanaan Kegiatan' },
              { value: 'Draft BAB IV — Penutup (kesimpulan, kendala, saran, refleksi)', label: 'Bab 4 — Penutup & Refleksi' },
              { value: 'Laporan lengkap Bab 1–4 dalam satu output (semua bab)', label: 'Laporan Lengkap (Semua Bab)' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah konsultan penulisan akademik yang ahli dalam laporan ${i.jenis || 'magang/PKL'} standar perguruan tinggi Indonesia.

Buat ${i.bagian_laporan || 'outline laporan lengkap'} untuk:

**JENIS:** ${i.jenis || 'Laporan Magang / PKL'}
**INSTANSI:** ${i.instansi || '—'}
**DURASI:** ${i.durasi || '—'}
**PROGRAM STUDI:** ${i.prodi || '—'}
**KEGIATAN YANG DILAKUKAN:**
${i.kegiatan || '—'}

PANDUAN PENULISAN LAPORAN MAGANG — STANDAR PERGURUAN TINGGI INDONESIA:

A. FILOSOFI LAPORAN MAGANG:
   - Laporan magang BUKAN skripsi — tidak butuh hipotesis atau metodologi penelitian
   - Fokus utama: PENGALAMAN NYATA + REFLEKSI KRITIS + RELEVANSI AKADEMIK
   - Setiap kegiatan harus dikaitkan dengan mata kuliah atau kompetensi yang sudah dipelajari
   - Refleksi menggunakan model 3C: Content (apa yang dilakukan) → Connection (kaitan dengan teori) → Challenge (tantangan dan pertumbuhan)

B. KOMPETENSI YANG PERLU DIBUKTIKAN (standar KKNI Level 6 untuk S1):
   - Kompetensi Teknis: kemampuan yang berkaitan dengan bidang studi (hard skills)
   - Kompetensi Generik: komunikasi, kerjasama tim, problem solving, time management
   - Sikap Profesional: etika kerja, kedisiplinan, inisiatif, adaptasi lingkungan baru

C. METODE NARASI KEGIATAN — GUNAKAN POLA STAR:
   Situation: Apa situasi/kondisi yang dihadapi?
   Task: Apa tugas/tanggung jawab yang diberikan?
   Action: Apa yang KONKRET saya lakukan? (detail teknis, tools, langkah)
   Result: Apa hasilnya? Berhasil? Kenapa? Apa yang bisa diperbaiki?

D. MATRIX RELEVANSI AKADEMIK:
   Untuk setiap kegiatan utama, tunjukkan:
   [Nama Kegiatan] ↔ [Mata Kuliah Relevan] ↔ [Teori yang Diaplikasikan] ↔ [Level Kognitif Bloom's]

E. UNTUK KKN:
   - Program kerja = analog dengan "kegiatan utama" di PKL
   - Analisis masalah masyarakat menggunakan data desa/kelurahan
   - Output: program yang terukur (jumlah peserta, lokasi, hasil nyata)
   - Refleksi sosial: bagaimana KKN mengubah perspektif tentang masyarakat

F. UNTUK MBKM:
   - Sesuaikan format dengan skema MBKM yang diikuti (Kampus Mengajar, Magang Bersertifikat, dll.)
   - Cantumkan satuan kredit yang dikonversi
   - Sertakan capaian kompetensi sesuai panduan MBKM Dikti

Gaya bahasa: formal akademis Indonesia, aktif-pasif campuran, sudut pandang orang pertama untuk narasi pengalaman.`}
        outputFormat={`# 📋 LAPORAN [MAGANG / PKL / KKN]

**Nama Mahasiswa:** ___________________
**NIM:** ___________________
**Program Studi:** [Prodi & Kampus]
**Instansi/Lokasi:** [Nama Instansi + Divisi]
**Periode:** [Tanggal Mulai – Tanggal Selesai]
**Dosen Pembimbing:** ___________________
**Pembimbing Lapangan:** ___________________

---

## BAB I — PENDAHULUAN

### 1.1 Latar Belakang
[2–3 paragraf: relevansi program magang, mengapa instansi ini dipilih, konteks program studi]

### 1.2 Tujuan Magang
**Tujuan Umum:**
[1 paragraf — tujuan besar yang ingin dicapai]

**Tujuan Khusus:**
1. [Tujuan spesifik 1]
2. [Tujuan spesifik 2]
3. [Tujuan spesifik 3]

### 1.3 Manfaat Magang
**Bagi Mahasiswa:** [...]
**Bagi Instansi:** [...]
**Bagi Program Studi/Kampus:** [...]

### 1.4 Gambaran Umum Instansi
[Ringkasan profil: nama, jenis usaha, lokasi, bidang kerja divisi tempat magang]

### 1.5 Sistematika Laporan
[Deskripsi singkat isi setiap bab]

---

## BAB II — TINJAUAN PUSTAKA & PROFIL INSTANSI

### 2.1 Landasan Teori
[Teori-teori yang relevan dengan kegiatan magang — dikaitkan langsung dengan pekerjaan yang dilakukan]

### 2.2 Profil Instansi
**2.2.1 Sejarah Singkat**
**2.2.2 Visi & Misi**
**2.2.3 Struktur Organisasi**
**2.2.4 Bidang Usaha / Layanan**

---

## BAB III — PELAKSANAAN KEGIATAN

### 3.1 Jadwal Kegiatan
| Minggu | Tanggal | Kegiatan | Keterangan |
|--------|---------|----------|------------|
| 1 | | | |
[dst. per minggu]

### 3.2 Matriks Relevansi Akademik (Kompetensi KKNI)

| Kegiatan Utama | Mata Kuliah Relevan | Teori/Konsep yang Diaplikasikan | Kompetensi KKNI yang Dibuktikan | Level Bloom's |
|---------------|--------------------|---------------------------------|--------------------------------|--------------|
| [Kegiatan 1] | [Nama MK] | [Teori/Konsep] | [Kompetensi teknis/generik] | C[x] — [Nama Level] |
| [Kegiatan 2] | | | | |
[dst.]

---

### 3.3 Deskripsi Kegiatan (Metode STAR)

#### 3.3.1 [Nama Kegiatan Utama 1]

**🔷 Situation:** [Kondisi/konteks dimana kegiatan ini berlangsung — latar masalah yang dihadapi instansi/tim]

**🔷 Task:** [Apa yang menjadi tanggung jawab saya dalam situasi tersebut — tugas yang diberikan secara spesifik]

**🔷 Action:** [Apa yang KONKRET saya lakukan — langkah demi langkah, tools yang digunakan, keputusan yang diambil, kolaborasi dengan siapa]

**🔷 Result:** [Apa output/dampak yang dihasilkan — angka/data jika ada, feedback dari pembimbing lapangan, lesson learned]

**Relevansi dengan Program Studi:**
[Hubungan kegiatan ini dengan teori/mata kuliah — kutip teori jika relevan]

---

#### 3.3.2 [Nama Kegiatan Utama 2]
[Format STAR yang sama]

---

### 3.4 Hambatan dan Solusi
| Hambatan | Analisis Penyebab | Solusi yang Diterapkan | Hasil | Pembelajaran |
|----------|------------------|----------------------|-------|-------------|
| [Hambatan 1] | [Mengapa terjadi] | [Apa yang dilakukan] | [Berhasil/sebagian] | [Apa yang dipelajari] |

---

## BAB IV — PENUTUP

### 4.1 Kesimpulan
[3–5 poin kesimpulan konkret — merujuk kembali ke tujuan magang di Bab I]

1. [Tujuan 1 tercapai karena...]
2. [Tujuan 2 tercapai/tidak tercapai karena...]
[dst. — satu poin per tujuan]

### 4.2 Saran
**Saran untuk Instansi:**
1. [Saran konstruktif berbasis pengalaman — bukan kritik, tapi masukan profesional]

**Saran untuk Program Studi/Kampus:**
1. [Saran tentang kesesuaian kurikulum dengan kebutuhan industri]
2. [Rekomendasi mata kuliah/skill yang perlu diperkuat]

### 4.3 Refleksi Diri (Model 3C)

**Content — Apa yang Saya Pelajari:**
[Daftar kompetensi teknis dan soft skills baru yang diperoleh selama magang]

| Kompetensi | Sebelum Magang | Setelah Magang | Cara Berkembang |
|-----------|---------------|----------------|----------------|
| [Skill teknis] | [Level awal] | [Level akhir] | [Bagaimana berkembang] |
| [Soft skill] | | | |

**Connection — Kaitan dengan Studi dan Karir:**
[Bagaimana pengalaman magang ini terhubung dengan mata kuliah, rencana karir, atau visi profesional ke depan]

**Challenge — Tantangan dan Pertumbuhan:**
[Tantangan terbesar yang dihadapi, bagaimana diatasi, dan bagaimana hal itu membentuk saya sebagai calon profesional]

---

## LAMPIRAN
- Lampiran 1: Surat Permohonan Magang
- Lampiran 2: Surat Balasan/Penerimaan dari Instansi
- Lampiran 3: Daftar Hadir / Absensi
- Lampiran 4: Logbook / Jurnal Harian Kegiatan *(template tabel per hari)*
- Lampiran 5: Dokumentasi Kegiatan (Foto dengan keterangan)
- Lampiran 6: Lembar Penilaian / Sertifikat dari Pembimbing Lapangan
- Lampiran 7: *(Jika ada)* Produk/karya yang dihasilkan selama magang

---

## TEMPLATE LOGBOOK HARIAN (Lampiran 4)

| No | Hari/Tanggal | Kegiatan | Uraian Singkat | Pembimbing | Paraf |
|----|-------------|---------|---------------|-----------|-------|
| 1 | Senin, [tgl] | [Kegiatan] | [Uraian] | [Nama PL] | |
| 2 | | | | | |
[dst. — satu baris per hari kerja]`}
      />;
    }

    // ── BUKU AJAR & MODUL ───────────────────────────────────────────────────
    case 'buku-ajar': {
      return <GenericGenerator
        toolId={toolId}
        title="Generator Buku Ajar & Modul Perkuliahan"
        description="Buat draf buku ajar, modul pembelajaran, atau handout perkuliahan yang lengkap: struktur bab, capaian pembelajaran, isi materi, latihan soal, studi kasus, rangkuman, dan daftar istilah — sesuai standar Dikti dan OBE."
        tip="Buku ajar adalah produk intelektual dosen yang dinilai dalam Angka Kredit (AK) untuk jabatan fungsional. Pastikan setiap bab memiliki keselarasan CPMK → materi → latihan → evaluasi sesuai standar BAN-PT."
        fields={[
          {
            id: 'mata_kuliah', label: 'Nama Mata Kuliah & Bidang Ilmu',
            placeholder: 'Contoh: "Manajemen Strategi — Bidang Manajemen Bisnis", "Kalkulus Lanjut — Bidang Matematika Teknik", "Hukum Internasional — Bidang Hukum Publik"',
          },
          {
            id: 'jenis_produk', label: 'Jenis Produk yang Dibuat',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Buku Ajar — buku teks utama matakuliah (ISBN, lebih dari 150 halaman, standar Dikti)', label: 'Buku Ajar (Penuh)' },
              { value: 'Modul Perkuliahan — bagian dari mata kuliah, satu topik/pokok bahasan (30–80 halaman)', label: 'Modul Satu Topik' },
              { value: 'Handout / Bahan Ajar — ringkasan materi per pertemuan (5–20 halaman)', label: 'Handout / Bahan Ajar' },
              { value: 'E-Modul — modul digital interaktif dengan elemen multimedia', label: 'E-Modul Interaktif' },
            ]
          },
          {
            id: 'topik_bab', label: 'Topik / Judul Bab yang Ingin Dibuat',
            placeholder: 'Contoh: "Bab 3: Analisis SWOT dan Porter Five Forces" atau "Modul: Diferensial dan Integral Fungsi Trigonometri" atau "Bab 1: Pengantar Hukum Internasional"',
          },
          {
            id: 'cpmk', label: 'CPMK / Capaian Pembelajaran Bab',
            placeholder: 'Contoh:\nSetelah mempelajari bab ini, mahasiswa mampu:\n1. Menjelaskan konsep analisis SWOT dan komponen-komponennya\n2. Mengidentifikasi faktor internal dan eksternal organisasi\n3. Menyusun matriks SWOT untuk kasus nyata perusahaan',
            isTextarea: true,
          },
          {
            id: 'sasaran', label: 'Sasaran Pembaca & Level',
            placeholder: 'Contoh: "Mahasiswa S1 Manajemen semester 5, sudah mengambil mata kuliah Manajemen, Akuntansi Dasar, dan Ekonomi Manajerial"',
          },
          {
            id: 'komponen_output', label: 'Komponen yang Ingin Dihasilkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Struktur lengkap bab + peta konsep + isi materi utama + rangkuman + latihan soal', label: 'Bab Lengkap (Standar)' },
              { value: 'Isi materi saja (tanpa latihan) — untuk dilanjutkan sendiri', label: 'Materi Saja' },
              { value: 'Latihan soal + bank soal + kunci jawaban + rubrik penilaian saja', label: 'Bank Soal & Latihan' },
              { value: 'Studi kasus + kasus diskusi + pertanyaan analisis saja', label: 'Studi Kasus & Diskusi' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah akademisi dan penulis buku ajar berpengalaman yang memahami standar penulisan buku ajar Dikti, OBE, dan BAN-PT.

Buat ${i.jenis_produk || 'buku ajar'} untuk:

**MATA KULIAH:** ${i.mata_kuliah || '—'}
**JENIS PRODUK:** ${i.jenis_produk || 'Buku Ajar'}
**TOPIK / JUDUL BAB:** ${i.topik_bab || '—'}
**CPMK / CAPAIAN PEMBELAJARAN:**
${i.cpmk || '—'}
**SASARAN PEMBACA:** ${i.sasaran || 'Mahasiswa S1'}
**KOMPONEN:** ${i.komponen_output || 'Bab Lengkap (Standar)'}

PANDUAN PENULISAN BUKU AJAR — STANDAR OBE DAN DIKTI:

A. ALIGNMENT WAJIB (OBE Chain):
   CPL Program → CPMK Mata Kuliah → Sub-CPMK Per Bab → Indikator Pencapaian → Materi → Metode → Evaluasi
   Setiap komponen buku harus dapat dilacak (traceable) ke CPMK yang sudah ditetapkan.

B. BLOOM'S TAXONOMY — KATA KERJA YANG DIANJURKAN PER LEVEL:
   - C1 Mengingat: mendefinisikan, menyebutkan, mengidentifikasi, menuliskan, mengulang
   - C2 Memahami: menjelaskan, merangkum, mengklasifikasikan, menafsirkan, membandingkan
   - C3 Mengaplikasikan: menghitung, menunjukkan, menggunakan, menerapkan, memecahkan
   - C4 Menganalisis: menguraikan, membedakan, memeriksa, menguji, mengkritisi
   - C5 Mengevaluasi: memilih, mempertahankan, menilai, membenarkan, mengkritik
   - C6 Mencipta: merancang, membuat, merumuskan, merencanakan, menghasilkan

C. STRUKTUR MATERI DALAM SETIAP BAB:
   Pembuka (hook) → Overview bab → Materi utama → Contoh kontekstual Indonesia → Studi kasus → Latihan → Rangkuman → Glosarium

D. ASSESSMENT BLUEPRINT WAJIB:
   Sertakan tabel blueprint soal yang menunjukkan distribusi item per CPMK dan per level Bloom's
   Format: | Sub-CPMK | Level Bloom's | Jenis Soal | Jumlah Soal | Bobot |

E. PENULISAN YANG BAIK UNTUK BUKU AJAR:
   - Hindari jargon tanpa penjelasan — setiap term teknis harus didefinisikan
   - Gunakan kalimat aktif pendek (maks 25 kata per kalimat)
   - Gunakan heading dan subheading yang deskriptif (bukan hanya "1.1 Pendahuluan")
   - Visual: tabel perbandingan dan diagram konsep membantu pemahaman
   - Contoh SELALU harus kontekstual Indonesia/Asia Tenggara (bukan hanya Apple/Amazon)

F. STANDAR DIKTI UNTUK PENILAIAN ANGKA KREDIT:
   - Buku Ajar: ISBN, minimal 150 halaman, perlu ISBN dari penerbit
   - Modul: Bisa tanpa ISBN, untuk kalangan sendiri, disahkan ketua program studi
   - E-Modul: Perlu platform hosting, ditinjau komite teknologi pembelajaran
   - Handout: Minimal, hanya untuk referensi kelas

G. REFERENSI:
   - Cantumkan literatur terkini (maks 10 tahun) dalam format APA 7th
   - Setiap bab: minimal 5 referensi primer (artikel jurnal peer-reviewed)
   - Tambahkan "Referensi Pengayaan" untuk mahasiswa yang ingin lebih dalam`}
        outputFormat={`# 📚 [BUKU AJAR / MODUL] — [JUDUL BAB/TOPIK]

**Mata Kuliah:** [Nama MK]
**Penulis:** ___________________
**CPMK yang Dicapai:** [Kode CPMK]

---

## PETA KONSEP BAB
[Diagram hierarkis konsep utama → sub-konsep → aplikasi]
[Visualisasi dalam teks menggunakan indentasi]

---

## [NOMOR BAB]: [JUDUL BAB]

### [X.1] Pendahuluan
[1–2 paragraf yang menghubungkan materi bab ini dengan bab sebelumnya / konteks nyata]

**CPMK Bab Ini:**
Setelah mempelajari bab ini, mahasiswa mampu:
1. [CPMK 1 — Level Bloom's Cx]
2. [CPMK 2]
3. [CPMK 3]

---

### [X.2] [Sub-Topik 1 — Konsep Dasar]

**Definisi:**
[Definisi formal dari literatur — dengan sitasi APA]

**Penjelasan:**
[2–4 paragraf penjelasan konsep yang progresif dari mudah ke kompleks]

**Contoh:**
> **Contoh [X.2.a]:** [Judul Contoh]
> [Ilustrasi konkret dengan konteks Indonesia/Asia Tenggara]
> [Penjelasan mengapa contoh ini relevan]

---

### [X.3] [Sub-Topik 2]
[Format serupa]

---

### STUDI KASUS
**Kasus: [Judul Studi Kasus]**
> [Narasi kasus nyata atau hipotetikal yang relevan dengan konteks bisnis/pemerintahan Indonesia]

**Pertanyaan Diskusi:**
1. [Pertanyaan analitis Level C4–C6]
2. [Pertanyaan evaluatif]
3. [Pertanyaan kreatif]

---

### RANGKUMAN
Pada bab ini, kita telah mempelajari:
1. **[Konsep 1]:** [Satu kalimat ringkasan]
2. **[Konsep 2]:** [...]
3. **[Konsep 3]:** [...]

---

### OBE ALIGNMENT TABLE — BAB INI

| Sub-CPMK | Indikator Pencapaian | Materi Utama | Metode | Jenis Evaluasi | Bobot |
|---------|---------------------|-------------|--------|---------------|-------|
| [Sub-CPMK 1] | [Mahasiswa mampu... + level Bloom's] | [Nama sub-topik] | Ceramah/Diskusi/PBL | [Soal/Proyek/Portofolio] | [%] |
| [Sub-CPMK 2] | | | | | |

---

### ASSESSMENT BLUEPRINT — SOAL BAB INI

| No. Soal | Sub-CPMK | Level Bloom's | Indikator | Jenis | Kunci/Rubrik |
|----------|---------|--------------|-----------|-------|-------------|
| 1 | [Sub-CPMK 1] | C1 — Mengingat | [Indikator spesifik] | PG | [Jawaban] |
| 2 | | C2 — Memahami | | Essay | [Rubrik: 4/3/2/1] |
| 3 | [Sub-CPMK 2] | C3 — Mengaplikasikan | | Kasus | |
| 4 | | C4 — Menganalisis | | Essay | |
| 5 | | C5 — Mengevaluasi | | Presentasi | |

---

### LATIHAN SOAL

**A. Soal Pilihan Ganda (Level C1–C3)**
1. [Soal] — a) [...] b) [...] c) [...] d) [...]

*Kunci:* 1-[x], 2-[x], dst.

**B. Soal Essay Analitis (Level C4–C5)**
1. [Soal analitis — diawali dengan stimulus/konteks, lalu pertanyaan analisis]
   *Rubrik Penilaian:* Skor 4 (lengkap + analitis), 3 (lengkap), 2 (parsial), 1 (minimal)

2. [Soal evaluatif — "Berdasarkan kasus X, evaluasilah..."]
   *Rubrik Penilaian:* [Kriteria per skor]

**C. Tugas Proyek (Level C6)**
[Instruksi tugas yang mengaplikasikan semua materi bab]

*Rubrik Proyek:*
| Kriteria | Sangat Baik (4) | Baik (3) | Cukup (2) | Perlu Perbaikan (1) |
|---------|----------------|---------|----------|-------------------|
| [Kriteria 1] | | | | |
| [Kriteria 2] | | | | |

**Kunci Jawaban Pilihan Ganda:**
1. [Jawaban] — [Penjelasan singkat mengapa benar]

---

### GLOSARIUM
| Istilah | Definisi | Sumber |
|---------|---------|--------|

---

### DAFTAR REFERENSI
[Minimal 5 referensi terkini — format APA 7th Edition]`}
      />;
    }

    // ── LAPORAN PRAKTIKUM / LAB REPORT ──────────────────────────────────────
    case 'laporan-praktikum': {
      const bidangGuidance: Record<string, string> = {
        kimia: `PANDUAN KHUSUS KIMIA:
- Tuliskan reaksi kimia dalam format persamaan setara (reaktan → produk) beserta kondisi reaksi
- Sertakan stoikiometri dan perhitungan mol/konsentrasi/massa dengan satuan SI yang benar
- Analisis error: hitung kesalahan relatif (%) = |nilai terukur - nilai teoritis| / nilai teoritis × 100%
- Pembahasan: hubungkan hasil dengan prinsip kesetimbangan, kinetika, atau termokimia yang relevan
- Tabel data: kolom untuk setiap ulangan + rata-rata + simpangan baku (SD)
- Sertakan pengamatan organoleptik (warna, bau, endapan, perubahan suhu)`,
        fisika: `PANDUAN KHUSUS FISIKA:
- Analisis ketidakpastian: ketidakpastian alat (resolusi/2) + ketidakpastian random (simpangan baku/√n)
- Sajikan data dalam notasi: nilai ± ketidakpastian dengan angka signifikan yang tepat
- Grafik: labelkan sumbu dengan besaran dan satuan, sertakan persamaan regresi dan R²
- Bandingkan dengan nilai teori/referensi dan hitung % error
- Identifikasi sumber kesalahan: sistematis vs. random
- Sertakan dimensi/analisis dimensional untuk memverifikasi persamaan`,
        biologi: `PANDUAN KHUSUS BIOLOGI:
- Deskripsi morfologi/anatomi menggunakan terminologi taksonomi yang tepat
- Untuk mikrobiologi: sertakan morfologi koloni, pewarnaan, dan identifikasi genus/spesies
- Tabel pengamatan: kodifikasi sampel, replikasi, dan parameter yang diukur
- Pembahasan: hubungkan temuan dengan fisiologi/ekologi/genetika yang relevan
- Foto atau sketsa dengan keterangan (label anatomi, skala, perbesaran)
- Analisis statistik untuk data kuantitatif (uji-t, ANOVA, chi-square sesuai data)`,
        farmasi: `PANDUAN KHUSUS FARMASI & KESEHATAN:
- Spesifikasi bahan: nama generik + nama dagang + grade/kemurnian + nomor CAS
- Perhitungan dosis: konsentrasi, faktor pengenceran, kadar % (b/v, b/b, v/v)
- Validasi metode: linieritas (R²), presisi (RSD%), akurasi (% recovery), LOD/LOQ
- Kepatuhan farmakope: sebutkan referensi (FI VI, USP, BP, Ph.Eur.) jika ada
- K3: identifikasi MSDS/SDS untuk bahan berbahaya, APD yang digunakan
- Interpretasi klinis: kadar normal vs. abnormal + implikasi terapeutik`,
        teknik: `PANDUAN KHUSUS TEKNIK & REKAYASA:
- Gambar teknik atau diagram skematik alat/rangkaian dengan keterangan komponen
- Spesifikasi teknis: tegangan, arus, tekanan, temperatur, material dalam satuan SI
- Kalibrasi alat: catat nomor seri, akurasi, tanggal kalibrasi terakhir
- Analisis kegagalan/deviasi: bandingkan dengan standar teknis (SNI, ASTM, ISO)
- Perhitungan rekayasa: factor of safety, efisiensi, rugi-rugi dengan persamaan yang jelas
- Troubleshooting: identifikasi penyebab teknis jika ada perbedaan dengan spesifikasi`,
        pertanian: `PANDUAN KHUSUS PERTANIAN & LINGKUNGAN:
- Parameter tanah/air: pH, EC, kadar air, tekstur, kandungan hara (N, P, K) dengan satuan ppm/mg/kg
- Kondisi tumbuh: suhu, kelembapan, intensitas cahaya, periode pengamatan
- Analisis proksimat (untuk pangan): kadar air, abu, lemak, protein, karbohidrat, serat
- Baku mutu lingkungan: bandingkan hasil dengan PP No. 22/2021 atau Permenkes terkait
- Foto dokumentasi dengan keterangan: tanggal, lokasi, parameter yang ditampilkan
- Uji organoleptik (warna, aroma, tekstur, rasa) dengan skala hedonik jika relevan`,
      };

      const bidangKey = (v: string) => {
        if (v.includes('Kimia')) return 'kimia';
        if (v.includes('Fisika')) return 'fisika';
        if (v.includes('Biologi')) return 'biologi';
        if (v.includes('Farmasi')) return 'farmasi';
        if (v.includes('Teknik')) return 'teknik';
        if (v.includes('Pertanian') || v.includes('Lingkungan')) return 'pertanian';
        return 'kimia';
      };

      return <GenericGenerator
        toolId={toolId}
        title="Generator Laporan Praktikum / Lab Report"
        description="Buat laporan praktikum yang lengkap, ilmiah, dan siap dikumpulkan — dari dasar teori, alat-bahan, prosedur, tabel hasil, analisis error, pembahasan mendalam, hingga kesimpulan. Panduan khusus per bidang ilmu (Kimia, Fisika, Biologi, Farmasi, Teknik, Pertanian)."
        tip="Masukkan data hasil pengamatan seakurat mungkin — termasuk angka, satuan, dan pengamatan kualitatif (perubahan warna, bau, endapan). Jika data belum lengkap, AI akan membuat template tabel dan contoh analisis yang bisa kamu sesuaikan."
        fields={[
          {
            id: 'bidang', label: 'Bidang Ilmu / Mata Kuliah Praktikum',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Kimia (Kimia Dasar / Kimia Analitik / Kimia Organik / Kimia Fisik / Kimia Lingkungan)', label: 'Kimia' },
              { value: 'Fisika (Fisika Dasar / Fisika Eksperimen / Listrik-Magnet / Optika / Mekanika)', label: 'Fisika' },
              { value: 'Biologi (Biologi Sel / Mikrobiologi / Ekologi / Genetika / Anatomi / Fisiologi)', label: 'Biologi' },
              { value: 'Farmasi & Kesehatan (Farmakologi / Biokimia Klinik / Analisis Farmasi / Kimia Medisinal)', label: 'Farmasi / Kesehatan' },
              { value: 'Teknik & Rekayasa (Teknik Elektro / Teknik Sipil / Teknik Mesin / Teknik Kimia / Elektronika)', label: 'Teknik & Rekayasa' },
              { value: 'Pertanian & Lingkungan (Ilmu Tanah / Teknologi Pangan / Lingkungan Hidup / Agronomi)', label: 'Pertanian / Lingkungan' },
            ]
          },
          {
            id: 'judul', label: 'Judul / Nama Percobaan',
            placeholder: 'Contoh: "Penentuan Kadar Vitamin C dalam Buah Jeruk dengan Metode Titrasi Iodometri" atau "Pengukuran Percepatan Gravitasi Menggunakan Bandul Sederhana"',
          },
          {
            id: 'tujuan', label: 'Tujuan Praktikum',
            placeholder: 'Contoh:\n1. Menentukan kadar vitamin C dalam sampel buah jeruk\n2. Membandingkan kadar vitamin C antar varietas jeruk\n3. Memahami prinsip titrasi redoks iodometri\n\n(Gunakan kata kerja operasional: menentukan, menganalisis, membandingkan, menguji, mengidentifikasi)',
            isTextarea: true,
          },
          {
            id: 'hipotesis', label: 'Hipotesis / Prediksi Awal (opsional)',
            placeholder: 'Apa yang kamu prediksi akan terjadi sebelum percobaan?\nContoh:\n• "Diduga jeruk lemon memiliki kadar vitamin C lebih tinggi daripada jeruk siam karena rasanya lebih asam"\n• "Diperkirakan periode bandul akan berbanding lurus dengan akar panjang tali"\n• Atau kosongkan jika tidak diwajibkan',
            isTextarea: true,
          },
          {
            id: 'alat_bahan', label: 'Alat dan Bahan yang Digunakan',
            placeholder: 'Contoh:\nAlat: Buret 50 mL, Erlenmeyer 250 mL, statif & klem, pipet tetes 5 mL, timbangan analitik (ketelitian 0.0001 g)\nBahan: Sampel jeruk (3 varietas, masing-masing 100 g), larutan iodium 0.01 N, larutan kanji 1% (indikator), aquadest\n\nSertakan spesifikasi: ukuran, konsentrasi, grade/kemurnian jika ada',
            isTextarea: true,
          },
          {
            id: 'prosedur', label: 'Prosedur / Langkah Kerja',
            placeholder: 'Jelaskan langkah-langkah yang dilakukan:\n1. Ditimbang 10.00 gram sampel buah jeruk siam dengan timbangan analitik\n2. Dimasukkan ke dalam mortar, dihaluskan, ditambahkan 50 mL aquadest\n3. Disaring dengan kertas saring Whatman No. 1 ke dalam Erlenmeyer\n4. Ditambahkan 3 tetes indikator kanji 1%\n5. Dititrasi dengan larutan iodium 0.01 N dari buret hingga terbentuk warna biru permanen\n6. Dicatat volume titrasi (VT)',
            isTextarea: true,
          },
          {
            id: 'data_hasil', label: 'Data Hasil Pengamatan / Eksperimen',
            placeholder: 'Masukkan semua data yang diperoleh:\nContoh KUANTITATIF:\n- Jeruk Siam: V titrasi = 12.5 mL; 12.3 mL; 12.6 mL (3 ulangan)\n- Jeruk Medan: V titrasi = 9.8 mL; 10.1 mL; 9.9 mL\n- Jeruk Lemon: V titrasi = 18.2 mL; 17.9 mL; 18.1 mL\n\nContoh KUALITATIF:\n- Perubahan warna: jernih → biru pekat pada V titrasi 12.5 mL\n- Bau: khas citrus, tidak ada endapan\n\nJika data belum ada, ketik: "Data belum tersedia — buat template tabel dan contoh analisis"',
            isTextarea: true,
          },
          {
            id: 'kendala', label: 'Kendala / Anomali Selama Praktikum (opsional)',
            placeholder: 'Contoh:\n• "Titik akhir titrasi sulit ditentukan karena warna biru memudar setelah beberapa menit"\n• "Pembacaan skala buret sulit karena meniskus tidak jelas"\n• "Suhu ruangan berfluktuasi antara 24–28°C selama percobaan"\n\nKendala yang kamu catat akan membantu memperkaya analisis error di pembahasan.',
            isTextarea: true,
          },
          {
            id: 'bagian', label: 'Bagian yang Ingin Dibuat',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Laporan lengkap (semua bagian: Judul, Tujuan, Hipotesis, Dasar Teori, Alat-Bahan, Prosedur, Hasil, Perhitungan, Pembahasan, Kesimpulan, Saran, Daftar Pustaka)', label: 'Laporan Lengkap (semua bagian)' },
              { value: 'Dasar Teori yang komprehensif dengan referensi terkini (min. 5 sumber)', label: 'Dasar Teori + Referensi' },
              { value: 'Tabel Hasil + Perhitungan lengkap + Analisis Error', label: 'Hasil + Perhitungan + Error' },
              { value: 'Pembahasan mendalam yang menghubungkan data dengan teori', label: 'Pembahasan Mendalam' },
              { value: 'Kesimpulan menjawab tujuan + Saran perbaikan prosedur', label: 'Kesimpulan + Saran' },
            ]
          },
        ]}
        taskTemplate={i => {
          const bk = bidangKey(i.bidang || '');
          const spesifikBidang = bidangGuidance[bk] || bidangGuidance['kimia'];
          return `Kamu adalah dosen pembimbing praktikum dan ahli penulisan laporan ilmiah untuk bidang ${i.bidang || 'sains dan teknik'}.

Buat **${i.bagian || 'laporan praktikum lengkap'}** dengan kualitas akademis tinggi.

═══════════════════════════════════════
DATA PRAKTIKUM
═══════════════════════════════════════
• Bidang        : ${i.bidang || '—'}
• Judul         : ${i.judul || '—'}
• Hipotesis     : ${i.hipotesis || 'Tidak dicantumkan'}
• Kendala       : ${i.kendala || 'Tidak ada kendala khusus'}

TUJUAN PRAKTIKUM:
${i.tujuan || '—'}

ALAT DAN BAHAN:
${i.alat_bahan || '—'}

PROSEDUR KERJA:
${i.prosedur || '—'}

DATA HASIL PENGAMATAN:
${i.data_hasil || '—'}

═══════════════════════════════════════
STANDAR PENULISAN LAPORAN PRAKTIKUM
═══════════════════════════════════════

FORMAT WAJIB (sesuaikan dengan bagian yang diminta):
1. **Judul** — spesifik, mencerminkan metode dan sampel (contoh: "Penentuan X dalam Y dengan Metode Z")
2. **Tujuan** — kata kerja operasional terukur (menentukan, menganalisis, membandingkan, mengidentifikasi)
3. **Hipotesis** — pernyataan prediktif yang dapat diuji (jika ada)
4. **Dasar Teori** — konsep ilmiah yang mendasari percobaan + referensi APA 7th (min. 3–5 sumber terkini)
5. **Alat dan Bahan** — daftar dengan spesifikasi lengkap (ukuran, konsentrasi, kemurnian, merek)
6. **Prosedur Kerja** — kalimat pasif ("Ditimbang...", "Ditambahkan..."), kronologis, tidak ada "saya/kami"
7. **Hasil Pengamatan** — tabel terorganisir dengan header, satuan, dan keterangan; pengamatan kualitatif + kuantitatif
8. **Perhitungan** — cantumkan rumus lengkap → substitusi nilai dengan satuan → hasil + satuan; contoh perhitungan untuk tiap ulangan
9. **Pembahasan** — DATA ↔ TEORI ↔ LITERATUR: setiap klaim berbasis data harus dikaitkan dengan prinsip ilmiah; jelaskan anomali; bandingkan nilai eksperimen dengan nilai teoritis/literatur
10. **Analisis Error** — identifikasi sumber kesalahan (alat, prosedur, pereaksi, human error); hitung % error jika ada nilai referensi
11. **Kesimpulan** — jawab SETIAP tujuan praktikum secara ringkas berdasarkan data yang diperoleh
12. **Saran** — perbaikan prosedur + cara meminimalisir error + pengembangan percobaan selanjutnya
13. **Daftar Pustaka** — format APA 7th, minimal 3 referensi relevan (buku teks + jurnal terbaru 5 tahun)

${spesifikBidang}

KUALITAS YANG DIHARAPKAN:
- Pembahasan TIDAK boleh hanya mengulang data — harus menginterpretasi dan menghubungkan dengan teori
- Setiap angka harus disertai satuan yang benar
- Jika data tidak tersedia/tidak lengkap: buat template tabel + contoh analisis dengan data hipotesis yang realistis, tandai dengan "[ISI DENGAN DATA AKTUAL]"
- Gunakan format Markdown dengan heading (###) untuk setiap bagian laporan

Hasilkan laporan yang ilmiah, kritis, dan mencerminkan pemahaman mendalam terhadap percobaan.`;
        }}
      />;
    }

    // ── ESSAY AKADEMIS & PERSONAL STATEMENT ─────────────────────────────────
    case 'essay-akademis': {
      const jenisEssayDesc: Record<string, string> = {
        argumentatif: 'membangun dan mempertahankan satu posisi/klaim yang jelas, didukung argumen logis, bukti, dan counter-argument yang direfutasi secara akademis',
        reflektif: 'mengeksplorasi pengalaman pribadi secara mendalam dan kritis, lalu menghubungkannya dengan konsep akademis, nilai, atau implikasi yang lebih luas',
        kritis: 'menganalisis teks, isu, kebijakan, atau fenomena dari berbagai perspektif teoretis; mengidentifikasi asumsi tersembunyi, kekuatan, kelemahan, dan implikasi',
        beasiswa: 'memaparkan motivasi yang tulus, prestasi yang terverifikasi, dan rencana kontribusi yang konkret dan ambisius — dengan "Show, don\'t tell" untuk memenangkan seleksi beasiswa kompetitif',
        'personal-kerja': 'menceritakan perjalanan profesional, kompetensi inti, dan aspirasi karier yang selaras dengan nilai dan kebutuhan organisasi yang dituju',
        ekspositori: 'menjelaskan konsep, proses, atau fenomena secara sistematis, terstruktur, dan mudah dipahami untuk pembaca akademis maupun umum',
        'persuasif': 'membujuk pembaca untuk mengadopsi suatu pandangan atau melakukan tindakan tertentu, menggunakan logos (logika), ethos (kredibilitas), dan pathos (emosi) secara seimbang',
      };

      const beasiswaGuide: Record<string, string> = {
        lpdp: `FORMAT KHUSUS LPDP:
Essay LPDP biasanya terdiri dari 2 komponen terpisah:
1. **Rencana Studi** (500–700 kata): universitas & program yang dituju + alasan pemilihan + rencana akademis (mata kuliah, penelitian, dosen pembimbing yang ditargetkan) + bagaimana studi ini memperkuat kompetensimu
2. **Kontribusi untuk Indonesia** (500–700 kata): masalah konkret Indonesia yang ingin kamu selesaikan + rencana aksi post-studi yang spesifik + bagaimana skill baru mu menjadi solusi + timeline 3–5 tahun setelah lulus

STRATEGI LOLOS LPDP:
- Reviewer LPDP mencari KESELARASAN: latar belakang → studi → kontribusi harus sambung secara logis
- Hindari kontribusi yang terlalu umum ("memajukan pendidikan Indonesia") — jadikan konkret dan terukur
- Sebutkan institusi/sektor/program spesifik tempat kamu akan berkontribusi
- Cantumkan nama profesor/lab/research group yang ingin kamu join`,
        bca: `FORMAT KHUSUS BEASISWA BCA FINANCE:
- Fokus pada kepemimpinan, inovasi keuangan, dan komitmen sektor perbankan/keuangan Indonesia
- Ceritakan pengalaman kepemimpinan yang menghasilkan dampak terukur
- Hubungkan studi dengan pengembangan sektor keuangan digital Indonesia
- Tunjukkan awareness terhadap tantangan industri finansial Indonesia (inklusi keuangan, fintech, dll)`,
        tanoto: `FORMAT KHUSUS TANOTO FOUNDATION:
- Strong emphasis on leadership, moral integrity, and community impact
- Share experiences that demonstrate collaborative leadership and service to others
- Connect academic goals to creating positive change in Indonesia/Southeast Asia
- Show character strengths through specific behavioral examples (STAR method)`,
        djarum: `FORMAT KHUSUS BEASISWA DJARUM:
- Fokus pada kepemimpinan, kontribusi sosial, dan pengembangan diri
- Essay biasanya pendek (300–500 kata) — setiap kalimat harus berisi
- Ceritakan 1 pengalaman kepemimpinan yang paling berkesan dengan dampak konkret
- Tunjukkan rencana kontribusi yang realistis bagi masyarakat/bangsa`,
        chevening: `FORMAT KHUSUS CHEVENING (UK):
- 4 essay terpisah: Leadership, Networking, Study in UK, Career Plan
- Setiap essay ~500 kata; gunakan STAR method (Situation, Task, Action, Result)
- Leadership essay: fokus pada 1 contoh kepemimpinan spesifik dengan dampak terukur
- Networking: ceritakan jaringan yang sudah kamu bangun dan rencana menggunakan alumni network
- Strong link antara UK degree → career goal → contribution to home country`,
        umum: `PANDUAN GENERAL BEASISWA:
- Opening hook: mulai dengan anekdot atau momen spesifik (bukan kalimat generik)
- Story arc: masalah → perjalanan → pelajaran → visi
- Tunjukkan research mendalam tentang program beasiswa dan institusi yang dituju
- Akhiri dengan visi yang spesifik, ambisius, dan menggerakkan`,
      };

      return <GenericGenerator
        toolId={toolId}
        title="Generator Essay Akademis & Personal Statement"
        description="Buat essay argumentatif, reflektif, kritis, analitis, atau personal statement beasiswa (LPDP, BCA, Djarum, Chevening) dan kerja/magang yang memenangkan seleksi. Dengan panduan spesifik per program beasiswa dan teknik penulisan yang terbukti efektif."
        tip="Kunci personal statement yang kuat: cerita SPESIFIK dan KONKRET, bukan pernyataan umum. 'Saya memimpin tim 12 orang membangun sistem informasi desa yang digunakan 3.400 penduduk' jauh lebih kuat dari 'Saya adalah pemimpin yang berdedikasi'. Berikan detail nyata dari hidupmu."
        fields={[
          {
            id: 'jenis', label: 'Jenis Essay',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'argumentatif', label: 'Argumentatif — bangun & pertahankan posisi' },
              { value: 'reflektif', label: 'Reflektif — refleksi pengalaman mendalam' },
              { value: 'kritis', label: 'Analitis-Kritis — analisis teks/isu/kebijakan' },
              { value: 'ekspositori', label: 'Ekspositori — penjelasan sistematis topik' },
              { value: 'persuasif', label: 'Persuasif — logos + ethos + pathos' },
              { value: 'beasiswa', label: 'Personal Statement Beasiswa (LPDP / BCA / Djarum / Chevening / dll)' },
              { value: 'personal-kerja', label: 'Personal Statement Kerja / Magang / Exchange' },
            ]
          },
          {
            id: 'program_target', label: 'Program Beasiswa / Posisi yang Dituju',
            placeholder: 'Contoh:\n• LPDP Reguler 2025 — bidang Teknik Informatika, University of Melbourne\n• Beasiswa BCA Finance 2025 — S1 Manajemen / Akuntansi\n• Djarum Plus Scholarship\n• Chevening Scholarship 2025/26 — MSc Development Studies, LSE\n• Magang Google STEP Program 2025\n• Exchange AFS/YFU ke Jepang 2025\n\nAtau kosongkan jika bukan beasiswa/magang tertentu',
            isTextarea: true,
          },
          {
            id: 'topik_prompt', label: 'Topik Essay / Pertanyaan Resmi dari Program',
            placeholder: 'Tempel pertanyaan/prompt resmi dari formulir pendaftaran:\n• "Ceritakan pengalaman kepemimpinanmu yang paling berkesan"\n• "Apa rencana studimu dan bagaimana kontribusimu untuk Indonesia?"\n• "Describe a challenge you faced and how you overcame it"\n• "Mengapa kamu layak mendapatkan beasiswa ini?"\n\nAtau untuk essay tugas: "Analisislah dampak revolusi industri 4.0 terhadap ketenagakerjaan Indonesia"',
            isTextarea: true,
          },
          {
            id: 'prestasi_pengalaman', label: 'Prestasi & Pengalaman Kunci',
            placeholder: 'Daftarkan poin-poin terkuat yang ingin ditonjolkan:\n• IPK 3.87/4.00, predikat cumlaude\n• Ketua BEM Fakultas 2023–2024, 1.200 anggota, 15 program kerja\n• Juara 1 Kompetisi Riset Nasional PIMNAS 2023, tim 3 orang\n• Magang di Kemendikbud 3 bulan — membantu pengembangan kurikulum Merdeka Belajar\n• Relawan BNPB pasca-gempa Cianjur 2022\n• Penelitian tugas akhir tentang AI untuk deteksi dini kanker payudara\n\nSemakin spesifik (nama program, angka, dampak), semakin kuat essay-nya.',
            isTextarea: true,
          },
          {
            id: 'visi_kontribusi', label: 'Visi & Rencana Kontribusi (untuk beasiswa/kerja)',
            placeholder: 'Ceritakan apa yang ingin kamu capai:\n• Rencana studi/karier ke depan\n• Masalah yang ingin kamu selesaikan\n• Kontribusi konkret untuk Indonesia/masyarakat\n• Kenapa program ini (dan bukan yang lain) adalah jalur yang tepat untuk mewujudkannya\n\nContoh: "Setelah lulus S2 di bidang Public Policy dari LSE, saya akan bergabung dengan Bappenas sebagai analis kebijakan pendidikan untuk mereformasi sistem evaluasi guru nasional..."',
            isTextarea: true,
          },
          {
            id: 'panjang', label: 'Panjang Essay',
            placeholder: '',
            type: 'radio',
            options: [
              { value: '300–500 kata (essay pendek/formulir online)', label: '300–500 kata' },
              { value: '500–700 kata (standar beasiswa nasional)', label: '500–700 kata' },
              { value: '700–1000 kata (essay kompetitif)', label: '700–1.000 kata' },
              { value: '1000–1500 kata (essay panjang/tugas kuliah)', label: '1.000–1.500 kata' },
            ]
          },
          {
            id: 'output', label: 'Apa yang Ingin Dihasilkan',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Essay lengkap siap submit dengan bahasa yang autentik dan mengalir', label: 'Essay Lengkap Siap Submit' },
              { value: 'Outline + kerangka argumen + poin-poin tiap paragraf sebelum ditulis penuh', label: 'Outline + Kerangka Dulu' },
              { value: 'Pembuka (hook) yang sangat kuat + outline sisa essay', label: 'Hook Kuat + Outline' },
              { value: 'Revisi dan perkuat essay yang sudah ada — isi dengan draft di kolom prestasi/pengalaman', label: 'Revisi & Perkuat Essay Existing' },
            ]
          },
        ]}
        taskTemplate={i => {
          const jenisDesc = jenisEssayDesc[i.jenis] || jenisEssayDesc['argumentatif'];
          const isBeasiswa = i.jenis === 'beasiswa';
          const isPersonalKerja = i.jenis === 'personal-kerja';

          let beasiswaPanduan = '';
          if (isBeasiswa && i.program_target) {
            const prog = i.program_target.toLowerCase();
            if (prog.includes('lpdp')) beasiswaPanduan = beasiswaGuide['lpdp'];
            else if (prog.includes('bca')) beasiswaPanduan = beasiswaGuide['bca'];
            else if (prog.includes('tanoto')) beasiswaPanduan = beasiswaGuide['tanoto'];
            else if (prog.includes('djarum')) beasiswaPanduan = beasiswaGuide['djarum'];
            else if (prog.includes('chevening')) beasiswaPanduan = beasiswaGuide['chevening'];
            else beasiswaPanduan = beasiswaGuide['umum'];
          }

          return `Kamu adalah mentor personal statement dan penulis akademik senior yang telah membantu ratusan mahasiswa Indonesia berhasil mendapatkan beasiswa kompetitif dan posisi impian mereka.

Buat **${i.output || 'essay lengkap'}** berupa essay ${i.jenis || 'akademis'}.

PENDEKATAN: ${jenisDesc}

═══════════════════════════════════════
INPUT DARI PENGGUNA
═══════════════════════════════════════
• Program/Tujuan   : ${i.program_target || 'Tidak spesifik'}
• Panjang Target   : ${i.panjang || '500–700 kata'}
• Output Diminta   : ${i.output || 'Essay lengkap'}

TOPIK / PROMPT RESMI:
${i.topik_prompt || '—'}

PRESTASI & PENGALAMAN KUNCI:
${i.prestasi_pengalaman || '—'}

VISI & RENCANA KONTRIBUSI:
${i.visi_kontribusi || '—'}

═══════════════════════════════════════
PANDUAN PENULISAN ESSAY BERKUALITAS TINGGI
═══════════════════════════════════════

STRUKTUR YANG TERBUKTI EFEKTIF:

**PEMBUKA (Hook — 10% dari essay)**
❌ HINDARI: "Di era globalisasi ini...", "Sejak kecil saya selalu bermimpi...", "Menurut KBBI..."
✅ GUNAKAN: Anekdot spesifik yang relevan | Statistik/fakta mengejutkan | Pertanyaan retoris yang memicu rasa ingin tahu | Pernyataan paradoksal yang menarik

**THESIS/BENANG MERAH**
Satu kalimat yang menyatakan inti pesan, posisi, atau tujuan essay secara kristal jelas. Ini adalah "jiwa" essay.

**BODY (70–75% dari essay)**
Setiap paragraf: Topic Sentence → Elaborasi/Evidence → Analysis/So What? → Transisi
- Gunakan prinsip "Show, don't tell": bukan "saya adalah pemimpin yang tegas" tapi deskripsikan tindakan konkret + dampak terukur
- Teknik STAR (untuk personal statement): Situation → Task → Action → Result (sertakan angka/ukuran dampak)

**PENUTUP (15–20% dari essay)**
- Bukan sekadar rangkuman — tambahkan "So what?" untuk pembaca
- Kembali ke hook secara elegan ("callback")
- Akhiri dengan kalimat yang memorable dan forward-looking

${isBeasiswa ? beasiswaPanduan : ''}
${isPersonalKerja ? `FORMAT PERSONAL STATEMENT KERJA/MAGANG:
- Research mendalam tentang perusahaan/program (tunjukkan kamu tahu mereka, bukan sekadar "saya tertarik bergabung karena perusahaan ini sangat bergengsi")
- Alignment: hubungkan pengalaman + skill + nilai-nilaimu dengan kebutuhan/budaya organisasi
- Contribution mindset: bukan "apa yang bisa saya pelajari" tapi "apa yang bisa saya kontribusikan dari hari pertama"
- Closing: ekspresikan antusiasme yang genuine dan spesifik, bukan generik` : ''}

PRINSIP BAHASA:
- Kalimat aktif dan spesifik, maks 25–30 kata per kalimat
- Variasikan panjang kalimat untuk ritme: panjang → pendek → medium
- Setiap kata harus earn its place — tidak ada kalimat pengisi
- Bahasa Indonesia baku tapi tetap bernafas dan manusiawi (bukan kaku seperti surat resmi)
- Hindari kata-kata klise: "berdedikasi", "kerja keras", "passionate", "mumpuni"

STANDAR KUALITAS:
- Essay ini harus terasa seperti ditulis oleh manusia nyata dengan kepribadian unik, bukan template AI
- Setiap klaim harus didukung bukti atau contoh konkret dari input yang diberikan
- Jika data tidak cukup, tandai dengan [TAMBAHKAN DETAIL SPESIFIK DARI PENGALAMANMU] di bagian yang perlu diperkuat

Hasilkan essay yang autentik, berkarakter kuat, dan secara emosional menggerakkan pembaca — sekaligus memenuhi semua kriteria seleksi yang relevan.`;
        }}
      />;
    }

    // ── REVIEW / ULASAN ARTIKEL JURNAL ──────────────────────────────────────
    case 'review-jurnal': {
      const frameworkCriteria: Record<string, string> = {
        umum: `KRITERIA REVIEW AKADEMIS UMUM:
□ Relevansi & originalitas: apakah pertanyaan penelitian baru dan penting?
□ Kejelasan tujuan: apakah tujuan dinyatakan secara eksplisit dan terukur?
□ Kesesuaian metode: apakah metode yang dipilih tepat untuk menjawab pertanyaan?
□ Kualitas sampel: ukuran, representativitas, prosedur sampling, kriteria inklusi/eksklusi
□ Validitas & reliabilitas: bagaimana instrumen divalidasi?
□ Analisis data: apakah teknik analisis sesuai dengan jenis data dan tujuan?
□ Interpretasi: apakah kesimpulan didukung oleh data yang disajikan?
□ Limitasi: apakah penulis mengakui keterbatasan dengan jujur?
□ Kontribusi: apa yang baru ditambahkan ke body of knowledge?`,
        casp_kuantitatif: `KRITERIA CASP (Critical Appraisal Skills Programme) — STUDI KUANTITATIF:
VALIDITAS INTERNAL:
□ Apakah penelitian membahas pertanyaan yang jelas dan terfokus?
□ Apakah desain penelitian sesuai (RCT/kohort/kasus-kontrol/cross-sectional)?
□ Apakah randomisasi dilakukan dengan benar? (untuk RCT)
□ Apakah semua partisipan yang masuk studi diperhitungkan di akhir?
□ Apakah blinding/masking diterapkan? (untuk RCT)
□ Apakah kelompok comparator setara di awal?
□ Apakah semua hasil yang relevan diukur dengan cara yang sama?

HASIL:
□ Seberapa besar efek intervensi/hubungan yang ditemukan?
□ Seberapa presisi estimasi efek? (confidence interval, p-value)
□ Apakah hasil dapat dipercaya? (bias, confounding)

RELEVANSI:
□ Apakah hasil bisa digeneralisasi ke populasi lain?
□ Apakah semua outcome yang penting dipertimbangkan?
□ Apakah manfaat sepadan dengan risiko dan biaya?`,
        casp_kualitatif: `KRITERIA CASP — PENELITIAN KUALITATIF:
□ Apakah ada pernyataan yang jelas tentang tujuan penelitian?
□ Apakah metode kualitatif sesuai untuk menjawab pertanyaan riset?
□ Apakah desain penelitian sesuai untuk menjawab tujuan?
□ Apakah strategi rekrutmen sesuai dengan pertanyaan penelitian?
□ Apakah data dikumpulkan dengan cara yang menjawab pertanyaan riset?
□ Apakah hubungan antara peneliti dan partisipan dipertimbangkan secara memadai? (reflexivity)
□ Apakah pertimbangan etis diperhatikan?
□ Apakah analisis data cukup ketat? (coding, saturation, member checking)
□ Apakah ada pernyataan temuan yang jelas?
□ Seberapa berharga penelitian ini? (transferability, credibility)`,
        prisma: `KRITERIA PRISMA — SYSTEMATIC LITERATURE REVIEW / META-ANALISIS:
TITLE & ABSTRACT:
□ Mengidentifikasi sebagai SLR atau meta-analisis

INTRODUCTION:
□ Rasional: latar belakang dan relevansi review
□ Tujuan: pertanyaan riset yang jelas (PICO/SPIDER framework)

METHODS:
□ Protocol: apakah protokol terdaftar (PROSPERO/OSF)?
□ Kriteria eligibilitas: jelas dan eksplisit
□ Sumber informasi: database yang digunakan
□ Strategi pencarian: lengkap dan reproducible
□ Seleksi studi: proses skrining, inter-rater reliability
□ Ekstraksi data: proses yang sistematis
□ Risk of bias: apakah RoB assessment dilakukan per studi?
□ Efek summary: ukuran efek yang digunakan

RESULTS:
□ Seleksi studi: PRISMA flow diagram
□ Karakteristik studi: tabel ringkasan
□ Risk of bias per studi
□ Efek + ukuran ketidakpastian (CI)

DISCUSSION:
□ Interpretasi hasil dengan konteks bukti
□ Limitasi review
□ Implikasi untuk praktik dan penelitian`,
        grade: `KRITERIA GRADE (Grading of Recommendations, Assessment, Development and Evaluation):
Evaluasi 4 domain penurunan kualitas bukti:
□ Risk of bias: apakah ada risiko bias dalam studi-studi yang dimasukkan?
□ Inconsistency: apakah ada heterogenitas yang tidak dapat dijelaskan?
□ Indirectness: apakah populasi/intervensi/outcome berbeda dari yang dituju?
□ Imprecision: apakah confidence interval terlalu lebar?
□ Publication bias: apakah ada bukti publication bias (funnel plot)?

Tingkat kepercayaan bukti:
⊕⊕⊕⊕ High — Very confident that true effect is close to estimated effect
⊕⊕⊕○ Moderate — Moderately confident; true effect likely close to estimate
⊕⊕○○ Low — Limited confidence; true effect might differ substantially
⊕○○○ Very Low — Very little confidence in effect estimate

Implikasi untuk rekomendasi (Strong vs Conditional)`,
        tugas: `FORMAT TUGAS REVIEW JURNAL (STANDAR DOSEN):
Struktur yang umumnya diminta:
I. IDENTITAS ARTIKEL (judul, penulis, jurnal, tahun, DOI)
II. RINGKASAN ARTIKEL (1–2 paragraf, tanpa opini)
   - Tujuan/RQ penelitian
   - Metodologi (desain, sampel, instrumen, analisis)
   - Temuan utama
   - Kesimpulan penulis
III. ANALISIS KRITIS
   - Kelebihan artikel (min. 3 poin + alasan)
   - Kekurangan/Limitasi (min. 3 poin + alasan)
IV. RELEVANSI & KONTRIBUSI
   - Kontribusi terhadap pengembangan ilmu
   - Implikasi praktis
   - Relevansi dengan topik tugas/skripsi
V. KESIMPULAN REVIEWER (bukan kesimpulan artikel)
VI. DAFTAR PUSTAKA`,
      };

      return <GenericGenerator
        toolId={toolId}
        title="Review / Ulasan Artikel Jurnal"
        description="Analisis dan buat ulasan komprehensif dari satu artikel jurnal dengan framework yang tepat — CASP untuk kuantitatif/kualitatif, PRISMA untuk SLR, GRADE untuk meta-analisis, atau format tugas kuliah standar. Output: ringkasan terstruktur, analisis kritis berlapis, evaluasi kualitas, dan skor kelayakan."
        tip="Paste abstrak + bagian Metode + Hasil dari artikel ke kolom 'Isi Artikel' untuk ulasan yang paling akurat. Semakin banyak teks asli yang kamu berikan, semakin tajam dan spesifik analisis kritisnya."
        fields={[
          {
            id: 'identitas', label: 'Identitas Lengkap Artikel',
            placeholder: 'Judul: "The Effect of Project-Based Learning on Student Critical Thinking Skills"\nPenulis: Rizki Amalia, Dwi Santoso\nJurnal: Jurnal Pendidikan IPA Indonesia, Vol. 12 No. 2, hlm. 145–157\nTahun: 2023 | DOI: 10.15294/jpii.v12i2.xxxxx\nIndexing: SINTA 2 / Scopus Q3 / Web of Science',
            isTextarea: true,
          },
          {
            id: 'jenis_artikel', label: 'Jenis / Desain Penelitian',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Kuantitatif (eksperimen, quasi-eksperimen, survei, korelasional, kausal-komparatif)', label: 'Kuantitatif' },
              { value: 'Kualitatif (fenomenologi, grounded theory, studi kasus, etnografi, narrative inquiry)', label: 'Kualitatif' },
              { value: 'Mixed Methods (kombinasi kuantitatif dan kualitatif secara bersamaan atau sekuensial)', label: 'Mixed Methods' },
              { value: 'Systematic Literature Review atau Meta-Analisis dari berbagai studi primer', label: 'SLR / Meta-Analisis' },
              { value: 'Konseptual / Teoretis (tanpa data empiris, pengembangan teori/framework)', label: 'Konseptual / Teoritis' },
              { value: 'Research & Development / Design-Based Research / Pengembangan Produk', label: 'R&D / Pengembangan' },
            ]
          },
          {
            id: 'isi_artikel', label: 'Isi Artikel (Abstrak + Metode + Hasil)',
            placeholder: 'Paste bagian-bagian penting artikel di sini:\n\nABSTRAK:\n[paste abstrak]\n\nMETODE:\n[deskripsi metode: desain, sampel, instrumen, prosedur, analisis]\n\nHASIL/TEMUAN:\n[temuan utama, tabel/angka kunci, signifikansi statistik]\n\nKESIMPULAN PENULIS:\n[apa yang diklaim penulis sebagai kontribusi]\n\nJika tidak punya full text, ringkaskan poin-poin utama dari tiap bagian.',
            isTextarea: true,
          },
          {
            id: 'framework', label: 'Framework / Pendekatan Review',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'tugas', label: 'Format Tugas Kuliah (ringkasan + kritis + kelebihan-kekurangan)' },
              { value: 'umum', label: 'Review Akademis Komprehensif (semua dimensi)' },
              { value: 'casp_kuantitatif', label: 'CASP Kuantitatif (RCT / eksperimen / survei)' },
              { value: 'casp_kualitatif', label: 'CASP Kualitatif (fenomenologi / grounded theory / studi kasus)' },
              { value: 'prisma', label: 'PRISMA (Systematic Review / Meta-Analisis)' },
              { value: 'grade', label: 'GRADE (evaluasi kekuatan bukti untuk kebijakan/klinis)' },
            ]
          },
          {
            id: 'tujuan_reviewer', label: 'Tujuan Review Ini',
            placeholder: 'Contoh:\n• "Tugas UAS mata kuliah Metodologi Penelitian Kuantitatif"\n• "Bahan tinjauan pustaka untuk skripsi tentang pengaruh PBL terhadap kemampuan berpikir kritis"\n• "Critical appraisal untuk Jurnal Club Lab Kesehatan Masyarakat"\n• "Mengevaluasi kelayakan artikel untuk dikutip dalam proposal saya"',
          },
          {
            id: 'posisi_reviewer', label: 'Posisi & Konteks Reviewer',
            placeholder: 'Contoh: "Mahasiswa S1 Pendidikan Matematika, sedang menyusun skripsi, butuh artikel ini untuk landasan model pembelajaran" atau "Dosen yang akan mengevaluasi artikel ini untuk referensi buku ajar"',
          },
          {
            id: 'penilaian', label: 'Sertakan Penilaian / Skor Kualitas',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Ya — berikan skor kualitas artikel (skala 1–5) + kategori kelayakan penggunaan', label: 'Ya, sertakan skor & penilaian' },
              { value: 'Tidak perlu skor, cukup ulasan deskriptif-analitis', label: 'Tidak perlu skor' },
            ]
          },
        ]}
        taskTemplate={i => {
          const fw = i.framework || 'umum';
          const frameworkGuide = frameworkCriteria[fw] || frameworkCriteria['umum'];
          const isTugas = fw === 'tugas';
          return `Kamu adalah reviewer jurnal akademik senior dan dosen metodologi penelitian dengan pengalaman mendalam dalam critical appraisal.

Buat ulasan artikel jurnal menggunakan **${fw === 'tugas' ? 'format tugas kuliah standar' : fw === 'casp_kuantitatif' ? 'CASP Kuantitatif' : fw === 'casp_kualitatif' ? 'CASP Kualitatif' : fw === 'prisma' ? 'PRISMA' : fw === 'grade' ? 'GRADE' : 'review akademis komprehensif'}**.

═══════════════════════════════════════
DATA ARTIKEL YANG DIREVIEW
═══════════════════════════════════════
IDENTITAS:
${i.identitas || '—'}

JENIS PENELITIAN: ${i.jenis_artikel || 'Tidak disebutkan'}

ISI ARTIKEL:
${i.isi_artikel || '—'}

TUJUAN REVIEW: ${i.tujuan_reviewer || 'Review akademis umum'}
POSISI REVIEWER: ${i.posisi_reviewer || 'Akademisi/mahasiswa yang mengevaluasi penelitian'}
SERTAKAN SKOR: ${i.penilaian || 'Tidak perlu skor'}

═══════════════════════════════════════
FRAMEWORK YANG DIGUNAKAN
═══════════════════════════════════════
${frameworkGuide}

═══════════════════════════════════════
STRUKTUR ULASAN YANG HARUS DIHASILKAN
═══════════════════════════════════════

${isTugas ? `Ikuti format tugas kuliah standar dengan 6 bagian seperti yang tercantum di framework di atas.` : `
### I. IDENTIFIKASI & KLASIFIKASI ARTIKEL
- Bibliografi lengkap (APA 7th)
- Jenis/desain penelitian + paradigma (positivisme/interpretivisme/kritis)
- Posisi artikel dalam body of knowledge: melanjutkan / mereplikasi / menantang / mengisi gap penelitian sebelumnya

### II. RINGKASAN TERSTRUKTUR
**Pertanyaan/Tujuan Penelitian:**
[Apa yang ingin dijawab — RQ atau hipotesis yang diuji]

**Landasan Teoretis:**
[Teori/framework yang digunakan + relevansinya]

**Metodologi:**
[Desain | Sampel (n=?, cara sampling) | Instrumen | Teknik Analisis]

**Temuan Utama:**
[Hasil kunci — sertakan angka/statistik jika ada]

**Kesimpulan Penulis:**
[Klaim utama penulis + rekomendasi]

### III. ANALISIS KRITIS (BERLAPIS)
**Kekuatan Penelitian:**
- [Kekuatan 1]: [penjelasan mengapa ini kuat]
- [Kekuatan 2]: [...]
- [Kekuatan 3]: [...]

**Kelemahan & Limitasi:**
- [Kelemahan metodologis]: [penjelasan + dampaknya pada kesimpulan]
- [Kelemahan konseptual/teoretis]: [...]
- [Limitasi yang diakui vs. tidak diakui penulis]: [...]
- [Potensi bias]: [jenis bias + estimasi dampak]

**Evaluasi Kesahihan Argumen:**
- Apakah kesimpulan didukung penuh oleh data? [ya/sebagian/tidak — berikan reasoning]
- Apakah ada klaim yang melebihi apa yang bisa disimpulkan dari data?
- Apakah alternatif interpretasi dipertimbangkan?

### IV. EVALUASI KUALITAS PENELITIAN
[Gunakan checklist dari framework CASP/PRISMA/GRADE yang dipilih, jawab setiap item secara eksplisit]

${i.penilaian?.includes('Ya') ? `### V. SKOR & PENILAIAN KESELURUHAN
| Dimensi | Skor (1–5) | Catatan |
|---------|-----------|---------|
| Orisinalitas & relevansi topik | /5 | |
| Kualitas metodologi | /5 | |
| Ketepatan analisis data | /5 | |
| Kekuatan argumen & kesimpulan | /5 | |
| Kualitas penulisan & presentasi | /5 | |
| **TOTAL** | **/25** | |

**Kategori:** □ Sangat Direkomendasikan (21–25) □ Direkomendasikan (16–20) □ Dengan Catatan (11–15) □ Tidak Direkomendasikan (<11)` : ''}

### ${i.penilaian?.includes('Ya') ? 'VI' : 'V'}. IMPLIKASI & RELEVANSI
- **Implikasi teoretis:** kontribusi pada pengembangan teori/konsep
- **Implikasi praktis:** aplikasi temuan di lapangan/kebijakan
- **Relevansi untuk tujuan reviewer:** [seberapa berguna artikel ini untuk tujuan reviewer yang disebutkan]
- **Agenda penelitian selanjutnya yang disarankan**

### ${i.penilaian?.includes('Ya') ? 'VII' : 'VI'}. KESIMPULAN REVIEWER
[Penilaian akhir yang synthesizes semua dimensi di atas — BUKAN sekadar mengulang ringkasan]
`}

GAYA ULASAN:
- Kritis konstruktif — evaluasi berdasarkan bukti, bukan preferensi personal
- Gunakan hedging akademis yang tepat: "Penelitian ini tampaknya...", "Perlu dipertimbangkan bahwa...", "Data yang disajikan menunjukkan..."
- Bedakan antara: kelemahan yang bisa diperbaiki | limitasi inherent dari desain | pilihan metodologis yang valid tapi perlu diakui
- Jika isi artikel tidak lengkap yang diberikan, analisis berdasarkan yang tersedia dan tandai asumsi dengan [ASUMSI]

Hasilkan review yang tajam, substantif, dan benar-benar membantu pembaca memahami nilai dan keterbatasan artikel ini.`;
        }}
      />;
    }

    // ── KONSULTAN STATISTIK & SPSS ───────────────────────────────────────────
    case 'konsultan-statistik': {
      const ujiStatistikMap: Record<string, { uji: string; syarat: string; spss: string; contoh: string }> = {
        'komparatif-2-parametrik': {
          uji: 'Independent Samples t-Test',
          syarat: 'Data interval/rasio, distribusi normal (Shapiro-Wilk p > 0.05), varians homogen (Levene\'s p > 0.05)',
          spss: 'Analyze → Compare Means → Independent-Samples T Test',
          contoh: 'Apakah ada perbedaan nilai ujian antara kelas A dan kelas B?',
        },
        'komparatif-2-non-parametrik': {
          uji: 'Mann-Whitney U Test',
          syarat: 'Data ordinal atau interval tidak normal, 2 kelompok independen',
          spss: 'Analyze → Nonparametric Tests → Legacy Dialogs → 2 Independent Samples',
          contoh: 'Apakah ada perbedaan skor motivasi antara mahasiswa laki-laki dan perempuan (data tidak normal)?',
        },
        'komparatif-prepost-parametrik': {
          uji: 'Paired Samples t-Test',
          syarat: 'Data interval/rasio, selisih pre-post berdistribusi normal, 1 kelompok diukur 2 kali',
          spss: 'Analyze → Compare Means → Paired-Samples T Test',
          contoh: 'Apakah ada peningkatan skor setelah perlakuan/intervensi?',
        },
        'komparatif-3plus-parametrik': {
          uji: 'One-Way ANOVA + Post Hoc (Tukey/Bonferroni)',
          syarat: 'Data interval/rasio, normalitas per kelompok, homogenitas varians (Levene\'s)',
          spss: 'Analyze → Compare Means → One-Way ANOVA → Post Hoc: Tukey',
          contoh: 'Apakah ada perbedaan prestasi antara kelompok A, B, dan C?',
        },
        'korelasional-parametrik': {
          uji: 'Pearson Correlation (r)',
          syarat: 'Kedua variabel interval/rasio, hubungan linear, tidak ada outlier ekstrem',
          spss: 'Analyze → Correlate → Bivariate → Pearson',
          contoh: 'Apakah ada hubungan antara frekuensi belajar dan nilai ujian?',
        },
        'korelasional-non-parametrik': {
          uji: 'Spearman Rank Correlation (ρ)',
          syarat: 'Data ordinal atau tidak memenuhi asumsi Pearson',
          spss: 'Analyze → Correlate → Bivariate → Spearman',
          contoh: 'Apakah ada hubungan antara peringkat motivasi dan peringkat prestasi?',
        },
        'prediktif-sederhana': {
          uji: 'Simple Linear Regression',
          syarat: 'Data interval/rasio, linearitas, normalitas residual, homoskedastisitas, tidak ada multikolinearitas',
          spss: 'Analyze → Regression → Linear (1 prediktor)',
          contoh: 'Seberapa besar pengaruh jam belajar terhadap nilai ujian?',
        },
        'prediktif-berganda': {
          uji: 'Multiple Linear Regression',
          syarat: 'Sama dengan regresi sederhana + cek multikolinearitas (VIF < 10, Tolerance > 0.1)',
          spss: 'Analyze → Regression → Linear (2+ prediktor)',
          contoh: 'Seberapa besar pengaruh motivasi dan disiplin belajar secara bersama-sama terhadap prestasi?',
        },
        'kategorik-chi': {
          uji: 'Chi-Square Test of Independence',
          syarat: 'Kedua variabel kategorik/nominal, expected frequency ≥ 5 di setiap sel',
          spss: 'Analyze → Descriptive Statistics → Crosstabs → Statistics: Chi-Square',
          contoh: 'Apakah ada hubungan antara jenis kelamin dan pilihan jurusan?',
        },
        'reliabilitas': {
          uji: 'Cronbach\'s Alpha (uji reliabilitas)',
          syarat: 'Data interval/ordinal, minimal 3 item per konstruk, α ≥ 0.6 (cukup), ≥ 0.7 (baik), ≥ 0.8 (sangat baik)',
          spss: 'Analyze → Scale → Reliability Analysis → Alpha',
          contoh: 'Apakah kuesioner motivasi belajar yang saya buat reliabel/konsisten?',
        },
        'validitas': {
          uji: 'Corrected Item-Total Correlation (uji validitas butir)',
          syarat: 'r hitung > r tabel (df = n–2, α = 0.05) = valid; gunakan Pearson Correlation tiap item vs. total skor',
          spss: 'Analyze → Scale → Reliability Analysis → Statistics: Item, Scale, Scale if item deleted',
          contoh: 'Apakah setiap butir soal/kuesioner saya valid mengukur apa yang ingin diukur?',
        },
      };

      return <GenericGenerator
        toolId={toolId}
        title="Konsultan Statistik & SPSS"
        description="Panduan statistik lengkap untuk mahasiswa: pilih uji yang tepat, interpretasi output SPSS dalam bahasa sederhana, tulis bab hasil & pembahasan, cek asumsi, dan pahami makna p-value. Dirancang untuk pemula yang merasa statistik itu membingungkan."
        tip="Tidak perlu jago statistik dulu. Ceritakan saja desain penelitianmu, jenis datamu, dan apa yang ingin kamu buktikan — AI akan memandu ke uji yang tepat dan menjelaskan setiap angka dalam output SPSS dengan bahasa yang mudah dipahami."
        fields={[
          {
            id: 'mode', label: 'Apa yang Kamu Butuhkan?',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'pilih-uji', label: 'Bantu pilih uji statistik yang tepat untuk penelitianku' },
              { value: 'interpretasi-output', label: 'Interpretasikan output/tabel SPSS yang sudah aku punya' },
              { value: 'tulis-bab-hasil', label: 'Bantu tulis Bab Hasil & Pembahasan dari data/output ini' },
              { value: 'uji-asumsi', label: 'Panduan uji asumsi (normalitas, homogenitas, linearitas, dll)' },
              { value: 'konsultasi-bebas', label: 'Konsultasi bebas — ada pertanyaan statistik spesifik' },
            ]
          },
          {
            id: 'level', label: 'Level Statistikmu',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'pemula', label: 'Pemula — sering bingung dengan istilah statistik' },
              { value: 'menengah', label: 'Menengah — paham dasar, tapi butuh konfirmasi' },
              { value: 'mahir', label: 'Mahir — S2/S3, butuh analisis mendalam' },
            ]
          },
          {
            id: 'topik_penelitian', label: 'Judul / Topik Penelitian',
            placeholder: 'Contoh: "Pengaruh Model Pembelajaran PBL terhadap Motivasi dan Prestasi Belajar Siswa SMA"\natau "Hubungan antara Tingkat Stres dan Kualitas Tidur Mahasiswa Kedokteran"',
          },
          {
            id: 'desain', label: 'Desain / Jenis Penelitian',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'komparatif', label: 'Komparatif — membandingkan 2+ kelompok (ada perbedaan?)' },
              { value: 'korelasional', label: 'Korelasional — mencari hubungan antar variabel (ada hubungan?)' },
              { value: 'regresi', label: 'Regresi / Pengaruh — mengukur seberapa besar pengaruh X terhadap Y' },
              { value: 'eksperimen', label: 'Eksperimen — ada pre-test dan post-test (ada perubahan sebelum-sesudah?)' },
              { value: 'deskriptif', label: 'Deskriptif — menggambarkan data (rata-rata, frekuensi, persentase)' },
              { value: 'kombinasi', label: 'Kombinasi / Campuran beberapa analisis' },
            ]
          },
          {
            id: 'variabel', label: 'Variabel Penelitian',
            placeholder: 'Jelaskan variabel-variabelmu:\n\nVariabel Bebas (X): Model Pembelajaran (PBL vs. Konvensional) — kategorikal, 2 kelompok\nVariabel Terikat (Y1): Motivasi Belajar — diukur dengan skala Likert 1-5, 20 item\nVariabel Terikat (Y2): Prestasi Belajar — nilai ujian akhir (0–100)\n\nJumlah sampel: 60 siswa (30 kelompok eksperimen, 30 kontrol)',
            isTextarea: true,
          },
          {
            id: 'output_spss', label: 'Output / Tabel dari SPSS (jika ada)',
            placeholder: 'Paste hasil output SPSS di sini. Contoh yang bisa kamu paste:\n\n[Hasil Uji Normalitas Shapiro-Wilk]\nKelompok PBL: Statistic=0.956, df=30, Sig.=0.245\nKelompok Konvensional: Statistic=0.962, df=30, Sig.=0.338\n\n[Independent Samples Test]\nLevene\'s Test: F=1.234, Sig.=0.271\nt-test: t=3.456, df=58, Sig. (2-tailed)=0.001, Mean Difference=8.200\n95% CI: [3.421, 12.979]\n\nAtau describe tabelnya jika tidak bisa paste langsung.\nKosongkan jika belum punya output.',
            isTextarea: true,
          },
          {
            id: 'hipotesis', label: 'Hipotesis Penelitian (opsional)',
            placeholder: 'Contoh:\nH₀: Tidak ada perbedaan motivasi belajar antara siswa yang menggunakan PBL dan pembelajaran konvensional\nH₁: Ada perbedaan motivasi belajar antara siswa yang menggunakan PBL dan pembelajaran konvensional\n\nAtau kosongkan dan AI akan membantu merumuskannya.',
            isTextarea: true,
          },
          {
            id: 'pertanyaan_khusus', label: 'Pertanyaan / Hal yang Membingungkan (opsional)',
            placeholder: 'Apa yang paling membingungkan atau ingin kamu tanyakan? Contoh:\n• "p-value saya 0.001 itu artinya apa?"\n• "Nilai Sig. di Levene\'s Test saya 0.023, itu masalah nggak?"\n• "Cronbach Alpha saya 0.689, apakah reliabel?"\n• "Bagaimana cara melaporkan hasil regresi dengan benar?"\n• "Data saya tidak normal, apa yang harus saya lakukan?"',
            isTextarea: true,
          },
        ]}
        taskTemplate={i => {
          const isInterp = i.mode === 'interpretasi-output';
          const isPilihUji = i.mode === 'pilih-uji';
          const isTulisBab = i.mode === 'tulis-bab-hasil';
          const isUjiAsumsi = i.mode === 'uji-asumsi';
          const levelDesc = i.level === 'pemula'
            ? 'Pengguna adalah PEMULA yang belum familiar dengan statistik. Gunakan analogi sehari-hari, hindari jargon teknis tanpa penjelasan, dan validasi bahwa kebingungan itu wajar.'
            : i.level === 'mahir'
            ? 'Pengguna adalah peneliti mahir (S2/S3). Gunakan terminologi teknis penuh, berikan nuansa metodologis yang mendalam, dan diskusikan keterbatasan analitis secara kritis.'
            : 'Pengguna memiliki pemahaman dasar statistik. Jelaskan konsep dengan jelas tapi tidak perlu terlalu menyederhanakan.';

          return `Kamu adalah Konsultan Statistik dan Metodologi Penelitian yang ramah, sabar, dan ahli membantu mahasiswa Indonesia memahami dan mengaplikasikan statistik dalam penelitian mereka.

${levelDesc}

═══════════════════════════════════════
KONTEKS PENELITIAN
═══════════════════════════════════════
• Mode Bantuan    : ${i.mode || 'konsultasi-bebas'}
• Level Statistik : ${i.level || 'menengah'}
• Topik Penelitian: ${i.topik_penelitian || 'Tidak disebutkan'}
• Desain          : ${i.desain || 'Tidak disebutkan'}

VARIABEL PENELITIAN:
${i.variabel || '—'}

HIPOTESIS:
${i.hipotesis || 'Belum dirumuskan'}

OUTPUT / TABEL SPSS:
${i.output_spss || 'Belum tersedia'}

PERTANYAAN KHUSUS:
${i.pertanyaan_khusus || 'Tidak ada pertanyaan khusus'}

═══════════════════════════════════════
PANDUAN RESPONS BERDASARKAN MODE
═══════════════════════════════════════

${isPilihUji ? `MODE: PILIH UJI STATISTIK YANG TEPAT

Berikan panduan pemilihan uji dalam format berikut:

### 1. UJI STATISTIK YANG DIREKOMENDASIKAN
**Nama Uji:** [nama uji utama]
**Alasan Pemilihan:** [kenapa uji ini yang paling tepat untuk desain dan jenis data ini — jelaskan dengan bahasa sederhana]

### 2. SYARAT/ASUMSI YANG HARUS DIPENUHI
| Asumsi | Cara Uji di SPSS | Hasil yang Diharapkan |
|--------|-----------------|----------------------|
| [asumsi 1] | [cara uji] | [kriteria lulus] |
| [asumsi 2] | [cara uji] | [kriteria lulus] |

### 3. CARA MELAKUKAN UJI DI SPSS
**Langkah demi langkah:**
1. [Menu SPSS] → [Submenu] → [Dialog]
2. Masukkan [variabel terikat] ke kotak [Variable]
3. Masukkan [variabel bebas] ke kotak [Grouping Variable]
4. Klik [tombol/opsi yang dipilih]
5. Klik OK

### 4. CARA MEMBACA OUTPUT
Tabel yang muncul dan artinya:
- **[Nama Tabel 1]:** Lihat kolom [kolom penting] — artinya [penjelasan sederhana]
- **[Nama Tabel 2]:** Lihat nilai [nilai] — jika < 0.05 maka [kesimpulan]

### 5. KRITERIA KEPUTUSAN
- Jika Sig./p-value **< 0.05**: [kesimpulan → H₀ ditolak / ada perbedaan/hubungan yang signifikan]
- Jika Sig./p-value **≥ 0.05**: [kesimpulan → H₀ diterima / tidak ada perbedaan/hubungan yang signifikan]

### 6. ALTERNATIF JIKA ASUMSI TIDAK TERPENUHI
[nama uji non-parametrik] jika data tidak normal / asumsi dilanggar` : ''}

${isInterp ? `MODE: INTERPRETASI OUTPUT SPSS

Untuk setiap tabel/angka yang diberikan, jelaskan:

### TABEL [N]: [Nama Tabel]
**Apa ini?** — [penjelasan singkat fungsi tabel ini]

**Angka-angka penting:**
| Angka | Nilainya | Artinya dalam Bahasa Sederhana |
|-------|----------|-------------------------------|
| [nama kolom] | [nilai] | [interpretasi sederhana] |

**Keputusan:**
Karena Sig. = [nilai], maka [< atau ≥] 0.05, artinya: **[H₀ ditolak/diterima]**
→ Kesimpulan: [kalimat kesimpulan yang mudah dipahami]

**Apa yang harus dilaporkan ke skripsi:**
"Hasil uji [nama uji] menunjukkan [kalimat pelaporan yang benar sesuai APA/standar Indonesia]"

JIKA OUTPUT TIDAK LENGKAP: Jelaskan apa yang bisa diinterpretasi dan minta informasi tambahan yang dibutuhkan.` : ''}

${isTulisBab ? `MODE: TULIS BAB HASIL & PEMBAHASAN

Buat teks Bab Hasil dan Pembahasan yang lengkap dengan format:

### BAB IV HASIL PENELITIAN DAN PEMBAHASAN

#### A. DESKRIPSI DATA
[Tabel statistik deskriptif: mean, median, SD, min, max per variabel]
[Interpretasi distribusi data]

#### B. UJI PRASYARAT/ASUMSI
[Hasil uji normalitas, homogenitas, dll — dengan tabel dan interpretasi]

#### C. HASIL UJI HIPOTESIS
Untuk setiap hipotesis:
**Hipotesis [N]:**
[Rumuskan H₀ dan H₁]
[Sajikan tabel hasil SPSS yang relevan]
[Interpretasi: nilai t/F/r/χ², df, Sig., effect size jika ada]
[Keputusan: H₀ ditolak/diterima]

#### D. PEMBAHASAN
[Hubungkan hasil statistik dengan teori dan penelitian terdahulu]
[Bahas arah dan kekuatan hubungan/perbedaan]
[Jelaskan mengapa hasil ini terjadi — secara substansif, bukan hanya statistis]
[Bahas limitasi statistis yang relevan]

PENTING: Setiap angka statistik harus dilaporkan dengan format benar:
- t-test: t(df) = nilai, p = nilai, d = [Cohen's d jika ada]
- ANOVA: F(df1, df2) = nilai, p = nilai, η² = nilai
- Korelasi: r(n) = nilai, p = nilai
- Regresi: β = nilai, t = nilai, p = nilai, R² = nilai` : ''}

${isUjiAsumsi ? `MODE: PANDUAN UJI ASUMSI

Berikan panduan lengkap uji asumsi sesuai analisis yang dipilih:

### 1. ASUMSI NORMALITAS
**Mengapa penting:** [penjelasan sederhana]
**Cara uji di SPSS:**
- Analyze → Explore → Plots → Normality plots with tests
- Lihat tabel: Shapiro-Wilk (n < 50) atau Kolmogorov-Smirnov (n ≥ 50)
**Keputusan:** Sig. > 0.05 = NORMAL ✓ | Sig. ≤ 0.05 = TIDAK NORMAL ✗
**Jika tidak normal:** Gunakan [alternatif non-parametrik]

### 2. ASUMSI HOMOGENITAS VARIANS
**Mengapa penting:** [penjelasan]
**Cara uji:** Levene's Test (muncul otomatis di t-test dan ANOVA)
**Keputusan:** Sig. > 0.05 = HOMOGEN ✓ | Sig. ≤ 0.05 = TIDAK HOMOGEN ✗
**Jika tidak homogen:** Gunakan [kolom Equal variances not assumed] untuk t-test

### 3. ASUMSI LINEARITAS (untuk regresi/korelasi)
**Cara uji:** Analyze → Compare Means → Means → ANOVA Table → Test for Linearity
**Keputusan:** Sig. Linearity < 0.05 DAN Sig. Deviation from Linearity > 0.05 = LINEAR ✓

### 4. MULTIKOLINEARITAS (untuk regresi berganda)
**Cara uji:** di output Regression, lihat Coefficients → Collinearity Statistics
**Keputusan:** VIF < 10 DAN Tolerance > 0.1 = TIDAK ADA MULTIKOLINEARITAS ✓

### PANDUAN PENGAMBILAN KEPUTUSAN
[Buat tabel/flowchart keputusan berdasarkan kombinasi asumsi yang terpenuhi/tidak]` : ''}

${!isPilihUji && !isInterp && !isTulisBab && !isUjiAsumsi ? `MODE: KONSULTASI BEBAS

Jawab pertanyaan statistik dengan:
1. Jawaban langsung yang jelas
2. Penjelasan konseptual menggunakan analogi sederhana jika diperlukan
3. Contoh konkret yang relevan dengan konteks penelitian
4. Langkah praktis yang bisa langsung diaplikasikan di SPSS
5. Peringatan/hal yang perlu diwaspadai` : ''}

═══════════════════════════════════════
PRINSIP KOMUNIKASI STATISTIK
═══════════════════════════════════════

UNTUK PEMULA — gunakan analogi seperti:
- p-value: "Bayangkan kamu melempar koin 100 kali. p-value = 0.05 artinya hasilnya hanya akan terjadi secara kebetulan 5 dari 100 kali. Kalau sangat jarang terjadi secara kebetulan, berarti ada 'sesuatu yang nyata' yang memengaruhi."
- Signifikansi statistik ≠ penting: "Hasil bisa signifikan secara statistik (p<0.05) tapi perbedaannya hanya 0.1 poin — sangat kecil dan tidak berarti dalam praktik."
- Effect size: "Selalu laporkan effect size (Cohen's d, η², r) untuk menunjukkan SEBERAPA BESAR perbedaan/hubungan, bukan hanya ADA atau TIDAK."

STANDAR PELAPORAN:
- Format APA 7th untuk angka statistik
- Bahasa Indonesia baku yang tetap mudah dipahami
- Sertakan tabel jika membantu kejelasan
- Tandai kesimpulan utama dengan **cetak tebal**

Berikan respons yang praktis, akurat, dan benar-benar membantu mahasiswa memahami statistik — bukan hanya menggunakannya secara mekanis.`;
        }}
      />;
    }

    // ── MAKALAH TUGAS KULIAH ─────────────────────────────────────────────────
    case 'makalah-tugas': {
      return <GenericGenerator
        toolId={toolId}
        title="Generator Makalah / Paper Tugas Kuliah"
        description="Buat makalah tugas kuliah yang terstruktur dan akademis — dari cover hingga daftar pustaka. Berbeda dari jurnal (lebih rigid) dan skripsi (lebih panjang), makalah berfokus pada analisis dan argumentasi sistematis sesuai tema yang ditentukan dosen."
        tip="Makalah tugas kuliah memiliki standar yang berbeda dari jurnal ilmiah. Fokuslah pada kejelasan argumen, penggunaan referensi yang tepat, dan kesesuaian format dengan panduan dosen. Sertakan instruksi dosen jika ada."
        fields={[
          {
            id: 'topik', label: 'Topik / Judul Makalah',
            placeholder: 'Contoh: "Dampak Revolusi Industri 4.0 terhadap Pola Ketenagakerjaan di Indonesia" atau "Analisis Kebijakan Moneter Bank Indonesia Pascapandemi COVID-19"',
          },
          {
            id: 'mata_kuliah', label: 'Nama Mata Kuliah & Program Studi',
            placeholder: 'Contoh: "Ekonomi Pembangunan — S1 Ekonomi Pembangunan", "Filsafat Hukum — S1 Hukum"',
          },
          {
            id: 'jenis_makalah', label: 'Jenis / Tujuan Makalah',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Makalah Deskriptif — mendeskripsikan dan menjelaskan fenomena/konsep secara sistematis', label: 'Deskriptif (Menjelaskan)' },
              { value: 'Makalah Analisis — menganalisis isu/permasalahan dari berbagai perspektif teori', label: 'Analisis (Mengkaji)' },
              { value: 'Makalah Argumentatif — membangun argumen dan mempertahankan posisi tertentu', label: 'Argumentatif (Mempertahankan Posisi)' },
              { value: 'Makalah Komparatif — membandingkan dua konsep, kebijakan, atau fenomena', label: 'Komparatif (Membandingkan)' },
              { value: 'Makalah Literature Review — meringkas dan mensintesis literatur terkini', label: 'Literature Review (Tinjauan Pustaka)' },
            ]
          },
          {
            id: 'panjang', label: 'Panjang / Target Halaman',
            placeholder: '',
            type: 'radio',
            options: [
              { value: '5–8 halaman (makalah pendek, biasanya untuk quiz/UTS)', label: '5–8 halaman (Pendek)' },
              { value: '10–15 halaman (standar makalah tugas kuliah reguler)', label: '10–15 halaman (Standar)' },
              { value: '15–25 halaman (makalah komprehensif atau paper seminar)', label: '15–25 halaman (Komprehensif)' },
            ]
          },
          {
            id: 'instruksi_dosen', label: 'Instruksi / Rubrik dari Dosen (opsional)',
            placeholder: 'Paste instruksi dosen di sini jika ada, misalnya: "Makalah harus mencakup analisis data BPS terbaru", "Gunakan minimal 10 referensi jurnal terindeks", "Sertakan studi kasus dari negara berkembang"',
            isTextarea: true,
          },
          {
            id: 'bagian', label: 'Bagian yang Ingin Dibuat',
            placeholder: '',
            type: 'radio',
            options: [
              { value: 'Outline makalah lengkap (daftar isi + poin per sub-bab)', label: 'Outline / Kerangka Makalah' },
              { value: 'Makalah lengkap dari pendahuluan hingga kesimpulan', label: 'Makalah Lengkap' },
              { value: 'Hanya Bab Pendahuluan + Tinjauan Pustaka', label: 'Pendahuluan + Tinjauan Pustaka' },
              { value: 'Hanya Isi / Pembahasan + Kesimpulan', label: 'Pembahasan + Kesimpulan' },
            ]
          },
        ]}
        taskTemplate={i => `Kamu adalah penulis akademik berpengalaman yang memahami standar penulisan makalah tugas kuliah di perguruan tinggi Indonesia.

Buat ${i.bagian || 'makalah lengkap'} dengan spesifikasi:

**TOPIK:** ${i.topik || '—'}
**MATA KULIAH:** ${i.mata_kuliah || '—'}
**JENIS MAKALAH:** ${i.jenis_makalah || 'Analisis'}
**TARGET PANJANG:** ${i.panjang || '10–15 halaman (Standar)'}
${i.instruksi_dosen ? `**INSTRUKSI DOSEN:**\n${i.instruksi_dosen}` : ''}

PANDUAN PENULISAN MAKALAH — STANDAR AKADEMIK RIGOROUS:

A. JENIS MAKALAH DAN STRUKTURNYA:
   - DESKRIPTIF: Paparan mendalam tentang fenomena/topik → tidak perlu argumen kuat, tapi perlu komprehensif
   - ANALITIS: Uraikan fenomena → identifikasi komponen/faktor → bahas hubungannya → kesimpulan
   - ARGUMENTATIF: Klaim utama + bukti + warrant (alasan mengapa bukti mendukung klaim) + counter-argument + rebuttal
   - KOMPARATIF: Tentukan kriteria perbandingan dulu → bandingkan secara konsisten → evaluasi → kesimpulan

B. MODEL ARGUMEN TOULMIN (untuk makalah argumentatif dan analitis):
   - Claim (Klaim): Apa yang diklaim/diargumentasikan?
   - Data (Bukti): Fakta, statistik, atau contoh yang mendukung klaim
   - Warrant (Alasan): Mengapa data tersebut mendukung klaim? (prinsip/asumsi yang menghubungkan)
   - Backing (Dukungan): Bukti tambahan untuk memperkuat warrant
   - Qualifier (Pembatas): Seberapa kuat klaim ini berlaku? (biasanya/sebagian besar/dalam konteks tertentu)
   - Rebuttal (Bantahan): Kondisi di mana klaim ini TIDAK berlaku — akui keterbatasan secara jujur
   - Counter-argument: Argumen yang berlawanan dengan klaim, diikuti sanggahan (rebuttal)

C. HIERARKI BUKTI (dari paling kuat ke paling lemah):
   1. Meta-analisis & systematic review (tertinggi)
   2. Randomized Controlled Trials / Penelitian eksperimental
   3. Studi kohort / Penelitian kuantitatif peer-reviewed
   4. Penelitian kualitatif peer-reviewed
   5. Laporan resmi pemerintah / organisasi internasional (BPS, WHO, Bank Dunia)
   6. Buku teks akademik
   7. Opini ahli yang dikutip dari jurnal
   8. Berita dari media terpercaya (paling lemah untuk makalah akademik)

D. KUALITAS SITASI:
   - Minimal 60% referensi dari jurnal peer-reviewed (terkini, maks 10 tahun)
   - Hindari sitasi Wikipedia sebagai sumber utama
   - Untuk data Indonesia: gunakan BPS, Kemenkes, Kemendikbud, dll.
   - Setiap paragraf pembahasan harus ada minimal 1 sitasi
   - Format: (Penulis, Tahun) dalam teks, daftar lengkap di akhir

E. PANDUAN PER BAGIAN:
   - Pendahuluan: dari UMUM ke SPESIFIK — konteks global → Indonesia → urgensi topik ini → gap/masalah
   - Tinjauan Pustaka: BUKAN sekadar definisi — bandingkan pandangan berbeda, temukan sintesis
   - Pembahasan: BUKAN merangkum pustaka — ANALISIS + ARGUMENTASI + koneksi dengan kasus nyata
   - Kesimpulan: BUKAN mengulang pembahasan — jawab rumusan masalah + implikasi + agenda riset

Gaya bahasa: formal, ilmiah, impersonal, EYD yang benar. Gunakan kata transisi antar paragraf. Setiap klaim harus didukung sitasi.`}
        outputFormat={`# MAKALAH

## [JUDUL MAKALAH]

---

**Disusun Oleh:**
Nama: ___________________
NIM: ___________________
Program Studi: ___________________

**Mata Kuliah:** [Nama MK]
**Dosen Pengampu:** ___________________
**Institusi:** ___________________
**Tahun:** [20XX]

---

## DAFTAR ISI
I. Pendahuluan
   1.1 Latar Belakang
   1.2 Rumusan Masalah
   1.3 Tujuan Penulisan
   1.4 Manfaat Penulisan

II. Tinjauan Pustaka / Landasan Teori
   2.1 [Konsep/Teori 1]
   2.2 [Konsep/Teori 2]

III. Pembahasan
   3.1 [Sub-topik Pembahasan 1]
   3.2 [Sub-topik Pembahasan 2]
   3.3 [Analisis / Implikasi]

IV. Penutup
   4.1 Kesimpulan
   4.2 Saran

Daftar Pustaka

---

## BAB I — PENDAHULUAN

### 1.1 Latar Belakang
[2–3 paragraf: konteks global → konteks Indonesia → urgensi topik ini dibahas sekarang, dengan data/fakta terkini]

### 1.2 Rumusan Masalah
1. [Pertanyaan 1 yang akan dijawab dalam pembahasan]
2. [Pertanyaan 2]
3. [Pertanyaan 3 jika ada]

### 1.3 Tujuan Penulisan
Penulisan makalah ini bertujuan untuk:
1. [Tujuan 1 — selaras dengan rumusan masalah 1]
2. [Tujuan 2]

### 1.4 Manfaat Penulisan
**Manfaat Teoritis:** [...]
**Manfaat Praktis:** [...]

---

## BAB II — TINJAUAN PUSTAKA

### 2.1 [Konsep/Teori Utama]
[Definisi dari referensi + penjelasan mendalam + kaitkan ke topik makalah]

### 2.2 [Konsep/Teori Pendukung]
[...]

---

## BAB III — PEMBAHASAN

> **Struktur Pembahasan:** Setiap sub-bab pembahasan mengikuti pola Toulmin:
> Klaim → Bukti → Warrant → Counter-argument → Rebuttal → Kesimpulan sub-bab

### 3.1 [Sub-topik 1 — menjawab Rumusan Masalah 1]

**Klaim Utama Sub-bab Ini:**
*[Pernyataan argumentatif 1–2 kalimat tentang apa yang akan dibuktikan dalam sub-bab ini]*

**Argumentasi:**
[Paragraf 1: Bukti pertama — data/fakta/penelitian yang mendukung klaim, disertai sitasi]

[Paragraf 2: Elaborasi dan analisis — mengapa bukti ini mendukung klaim? Apa implikasinya?]

[Paragraf 3: Contoh konkret Indonesia/konteks lokal yang memperlihatkan klaim ini dalam praktik]

**Counter-argument:**
> Ada yang berpendapat bahwa [argumen berlawanan yang valid — jujurlah, ini menunjukkan kedalaman analisis]. [Sumber, Tahun] misalnya mengemukakan bahwa [klaim berlawanan].

**Rebuttal (Sanggahan):**
Namun demikian, [sanggahan terhadap counter-argument — mengapa argumen utama tetap lebih kuat, atau dalam kondisi apa klaim utama tetap berlaku].

**Simpulan Sub-bab:**
*[1 kalimat yang merangkum posisi argumentatif sub-bab ini]*

---

### 3.2 [Sub-topik 2 — menjawab Rumusan Masalah 2]

[Format sama: Klaim → Argumentasi dengan bukti → Counter-argument → Rebuttal → Simpulan]

---

### 3.3 Sintesis Analitis / Implikasi

[Sintesis dari semua pembahasan — titik temu antara sub-bab 3.1 dan 3.2, apa artinya secara lebih luas, implikasi teoritis, dan implikasi praktis]

**Diagram Argumen Utama Makalah Ini:**
\`\`\`
KLAIM UTAMA: [Tesis utama makalah dalam 1 kalimat]
       │
       ├── Bukti 1: [dari sub-bab 3.1]
       │       └── Warrant: [mengapa bukti ini relevan]
       │
       ├── Bukti 2: [dari sub-bab 3.2]
       │       └── Warrant: [mengapa bukti ini relevan]
       │
       └── Counter-argument yang sudah disanggah: [rangkuman]
\`\`\`

---

## BAB IV — PENUTUP

### 4.1 Kesimpulan
*Menjawab setiap rumusan masalah satu per satu:*

1. **Rumusan Masalah 1:** [Jawaban konkret berbasis temuan di Bab III]
2. **Rumusan Masalah 2:** [Jawaban konkret berbasis temuan di Bab III]
3. **Rumusan Masalah 3 (jika ada):** [...]

**Posisi Akhir Penulis:**
[1 paragraf yang merangkum argumen utama makalah — apa yang telah "dibuktikan" atau "dianalisis" dalam makalah ini dan apa maknanya]

### 4.2 Saran

**Bagi Akademisi/Peneliti Selanjutnya:**
- [Aspek yang belum terkover dan bisa menjadi topik riset berikutnya]
- [Metode yang lebih kuat untuk menguji klaim dalam makalah ini]

**Bagi Praktisi/Pembuat Kebijakan:**
- [Rekomendasi konkret yang actionable — bukan hanya "perlu perhatian lebih"]

**Keterbatasan Makalah:**
*[Jujur tentang keterbatasan: cakupan sumber, kedalaman analisis, konteks yang tidak tercakup]*

---

## DAFTAR PUSTAKA

**Catatan kualitas sitasi:**
- [N] dari [total] referensi berasal dari jurnal peer-reviewed
- Rentang tahun: [tahun awal] – [tahun terkini]
- [Referensi primer dari sumber data resmi: BPS/Kemenkes/dll jika ada]

[Semua referensi dalam format APA 7th Edition — minimal 8–10 sumber, mayoritas jurnal peer-reviewed]

Contoh format APA:
- Jurnal: Penulis, A. A., & Penulis, B. B. (Tahun). Judul artikel. *Nama Jurnal, Volume*(Nomor), Halaman–Halaman. https://doi.org/xxxxx
- Buku: Penulis, A. A. (Tahun). *Judul buku* (Edisi ke-X). Penerbit.
- Laporan: Nama Lembaga. (Tahun). *Judul laporan*. URL

---

## LAMPIRAN: SELF-ASSESSMENT MAKALAH

Gunakan checklist ini sebelum mengumpulkan:

**Konten & Substansi:**
- [ ] Setiap klaim dalam pembahasan didukung minimal 1 sitasi
- [ ] Ada counter-argument dan rebuttal (untuk makalah argumentatif)
- [ ] Contoh konkret disertakan di setiap sub-bab pembahasan
- [ ] Kesimpulan menjawab semua rumusan masalah

**Kualitas Referensi:**
- [ ] Minimal 60% referensi dari jurnal peer-reviewed
- [ ] Tidak ada Wikipedia sebagai sumber utama
- [ ] Semua referensi dapat diverifikasi (ada DOI/URL)
- [ ] Format APA 7th diterapkan konsisten

**Bahasa & Gaya:**
- [ ] Tidak ada kata ganti orang pertama ("saya", "kami") kecuali di bagian yang diizinkan
- [ ] Setiap paragraf memiliki kalimat topik yang jelas
- [ ] Transisi antar paragraf dan bab mengalir logis
- [ ] Tidak ada kalimat > 40 kata (pecah jika perlu)`}
      />;
    }

    // ── TESIS & DISERTASI ─────────────────────────────────────────────────────

    case 'novelty-contribution': {
      return <GenericGenerator
        toolId="novelty-contribution"
        title="Evaluasi Novelty & Kontribusi Orisinal"
        description="Ukur kebaruan penelitian Anda secara multi-dimensi — siap untuk sidang S2/S3 dan argumen submit jurnal internasional."
        icon={<Sparkles className="w-5 h-5" />}
        fields={[
          {
            id: 'judul', label: 'Judul Penelitian', type: 'text', required: true,
            placeholder: 'Contoh: Pengaruh Transformational Leadership terhadap Organizational Citizenship Behavior...'
          },
          {
            id: 'abstrak', label: 'Abstrak / Ringkasan Penelitian', type: 'textarea', required: true, rows: 6,
            placeholder: 'Paste abstrak atau ringkasan singkat penelitian Anda (latar belakang, tujuan, metode, temuan awal atau yang diantisipasi)...'
          },
          {
            id: 'penelitian_terdahulu', label: 'Penelitian Terdahulu yang Diketahui', type: 'textarea', required: false, rows: 4,
            placeholder: 'Sebutkan 3–5 penelitian terdahulu yang paling relevan (penulis, tahun, topik). Berguna untuk perbandingan kebaruan.'
          },
          {
            id: 'level', label: 'Level Program', type: 'select', required: true,
            options: [
              { value: 'S2 (Tesis)', label: 'S2 — Tesis Magister' },
              { value: 'S3 (Disertasi)', label: 'S3 — Disertasi Doktor' },
              { value: 'Jurnal SINTA 1-2', label: 'Target Jurnal SINTA 1–2' },
              { value: 'Jurnal Scopus/WoS', label: 'Target Jurnal Scopus/WoS' }
            ]
          },
          {
            id: 'kontribusi_klaim', label: 'Klaim Kontribusi Anda (opsional)', type: 'textarea', required: false, rows: 3,
            placeholder: 'Apa yang Anda anggap baru atau berbeda dari penelitian Anda? Tuliskan klaim awal Anda untuk dievaluasi dan diperkuat...'
          }
        ]}
        taskTemplate={({ judul, abstrak, penelitian_terdahulu, level, kontribusi_klaim }) =>
          `Anda adalah metodolog penelitian senior dan reviewer jurnal Scopus Q1 berpengalaman. Lakukan EVALUASI NOVELTY & KONTRIBUSI ORISINAL untuk penelitian level "${level}" berikut.

JUDUL: ${judul}

ABSTRAK/RINGKASAN:
${abstrak}

PENELITIAN TERDAHULU YANG DIKETAHUI:
${penelitian_terdahulu || 'Tidak disebutkan — lakukan asumsi berdasarkan konteks.'}

KLAIM KONTRIBUSI PENELITI:
${kontribusi_klaim || 'Belum disebutkan — evaluasi berdasarkan abstrak.'}

TUGAS:
Lakukan evaluasi komprehensif dengan format berikut:`
        }
        outputFormat={`**EVALUASI NOVELTY & KONTRIBUSI ORISINAL**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**🎯 SKOR KEBARUAN MULTI-DIMENSI**

| Dimensi Novelty | Skor (1–10) | Level | Keterangan |
|-----------------|-------------|-------|------------|
| Novelty Teoretis | - | - | - |
| Novelty Metodologis | - | - | - |
| Novelty Empiris | - | - | - |
| Novelty Kontekstual | - | - | - |
| **Rata-rata Kebaruan** | - | - | - |

**Skala Level:** 1–3 = Inkremental, 4–6 = Moderat, 7–8 = Signifikan, 9–10 = Transformatif

---

**📌 ANALISIS PER DIMENSI**

**1. NOVELTY TEORETIS**
- Apa teori/konsep baru yang diusulkan atau dikombinasikan?
- Apakah ada pengembangan/ekstensi model teori yang ada?
- Gap teoritis yang diisi:

**2. NOVELTY METODOLOGIS**
- Apa yang berbeda dari metode/desain penelitian sebelumnya?
- Inovasi dalam pengukuran, instrumen, atau analisis?
- Kombinasi metode unik (jika ada):

**3. NOVELTY EMPIRIS**
- Data/konteks/populasi yang belum pernah diteliti sebelumnya?
- Temuan yang kontradiktif atau memperluas pengetahuan?
- Signifikansi empiris:

**4. NOVELTY KONTEKSTUAL**
- Keunikan setting/lokasi/industri/waktu penelitian?
- Relevansi lokal vs. universal temuan?

---

**🏆 ARGUMEN KONTRIBUSI ORISINAL**
*(Siap digunakan di sidang tesis/disertasi atau bagian "novelty" submission jurnal)*

> [Paragraf argumen novelty yang kuat, 150–200 kata, siap dibacakan atau dikutip langsung]

---

**⚖️ PERBANDINGAN DENGAN PENELITIAN TERDAHULU**

| Aspek | Penelitian Terdahulu | Penelitian Ini | Keunggulan |
|-------|---------------------|----------------|------------|
| Variabel/Konstruk | - | - | - |
| Metode | - | - | - |
| Konteks | - | - | - |
| Kontribusi | - | - | - |

---

**💡 REKOMENDASI PENGUATAN NOVELTY**

**Kekuatan yang sudah ada:**
- [Kekuatan 1]
- [Kekuatan 2]

**Potensi yang bisa diperkuat:**
1. **[Area penguatan 1]** — [cara konkretnya]
2. **[Area penguatan 2]** — [cara konkretnya]
3. **[Area penguatan 3]** — [cara konkretnya]

---

**🎤 KALIMAT NOVELTY UNTUK SIDANG/SUBMISSION**

*Untuk pembukaan sidang:*
> "[Kalimat pembuka pernyataan novelty — 1 kalimat tegas]"

*Untuk bagian Introduction jurnal (bahasa Inggris):*
> "This study contributes to the existing literature by [kontribusi dalam bahasa Inggris, 1–2 kalimat]"

*Untuk cover letter submission:*
> "[Paragraf novelty untuk cover letter, 50–75 kata]"

---

**⚠️ PERTANYAAN KRITIS YANG AKAN DIAJUKAN PENGUJI**
1. [Pertanyaan penguji 1 tentang novelty dan jawaban yang disarankan]
2. [Pertanyaan penguji 2 tentang kontribusi]
3. [Pertanyaan penguji 3 tentang perbedaan dengan penelitian terdahulu]`}
      />;
    }

    case 'systematic-literature-review': {
      return <GenericGenerator
        toolId="systematic-literature-review"
        title="Systematic Literature Review (SLR)"
        description="Panduan lengkap SLR berbasis PRISMA — dari protokol pencarian hingga sintesis temuan. Standar internasional untuk Bab 2 tesis/disertasi dan artikel review."
        icon={<BookOpen className="w-5 h-5" />}
        fields={[
          {
            id: 'topik', label: 'Topik / Pertanyaan Penelitian SLR', type: 'text', required: true,
            placeholder: 'Contoh: Efektivitas pembelajaran berbasis proyek terhadap kemampuan berpikir kritis siswa SMA'
          },
          {
            id: 'tujuan_slr', label: 'Tujuan SLR Anda', type: 'select', required: true,
            options: [
              { value: 'memetakan state of the art', label: 'Memetakan State of the Art (apa yang sudah diketahui)' },
              { value: 'mengidentifikasi research gap', label: 'Mengidentifikasi Research Gap untuk penelitian baru' },
              { value: 'mensintesis temuan', label: 'Mensintesis Temuan (meta-analisis naratif)' },
              { value: 'membuat kerangka teoritik', label: 'Membangun Kerangka Teoritik (Chapter 2 Tesis)' },
              { value: 'menjawab pertanyaan spesifik', label: 'Menjawab Pertanyaan Evidence-Based Spesifik' }
            ]
          },
          {
            id: 'database', label: 'Database yang Digunakan (centang yang akan dipakai)', type: 'textarea', required: true, rows: 2,
            placeholder: 'Contoh: Scopus, Web of Science, Google Scholar, DOAJ, SINTA, ProQuest, ERIC'
          },
          {
            id: 'kata_kunci', label: 'Kata Kunci Awal / Keywords', type: 'textarea', required: true, rows: 2,
            placeholder: 'Contoh: "project-based learning", "critical thinking", "high school", "secondary education"'
          },
          {
            id: 'rentang_tahun', label: 'Rentang Tahun Publikasi', type: 'select', required: true,
            options: [
              { value: '2020–2025 (5 tahun terakhir)', label: '2020–2025 (5 tahun — untuk topik berkembang cepat)' },
              { value: '2015–2025 (10 tahun)', label: '2015–2025 (10 tahun — standar tesis)' },
              { value: '2010–2025 (15 tahun)', label: '2010–2025 (15 tahun — untuk topik yang lebih mapan)' },
              { value: 'Tanpa batas tahun', label: 'Semua tahun (untuk SLR historis)' }
            ]
          },
          {
            id: 'level_tesis', label: 'Untuk Level', type: 'select', required: true,
            options: [
              { value: 'Tesis S2', label: 'Tesis S2 (Magister)' },
              { value: 'Disertasi S3', label: 'Disertasi S3 (Doktor)' },
              { value: 'Artikel Review Jurnal', label: 'Artikel Review untuk Jurnal (SINTA/Scopus)' },
              { value: 'Skripsi S1 literatur', label: 'Skripsi S1 (mini SLR)' }
            ]
          }
        ]}
        taskTemplate={({ topik, tujuan_slr, database, kata_kunci, rentang_tahun, level_tesis }) =>
          `Anda adalah metodolog penelitian senior yang berpengalaman dalam systematic literature review (SLR) dan meta-analisis. Buat panduan SLR komprehensif berbasis PRISMA 2020 untuk penelitian berikut.

TOPIK: ${topik}
TUJUAN SLR: ${tujuan_slr}
DATABASE YANG DIGUNAKAN: ${database}
KATA KUNCI AWAL: ${kata_kunci}
RENTANG TAHUN: ${rentang_tahun}
LEVEL PENELITIAN: ${level_tesis}

Buat panduan SLR lengkap yang siap diimplementasikan:`
        }
        outputFormat={`**PANDUAN SYSTEMATIC LITERATURE REVIEW (SLR)**
**Berbasis PRISMA 2020 | Standar Tesis/Disertasi & Jurnal Internasional**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## TAHAP 1: PROTOKOL SLR
*(Dokumentasikan ini sebelum memulai pencarian — bukti rigor metodologis)*

**Research Questions (PICO/PICOT/SPIDER Framework):**
- P (Population/Problem): [siapa/apa yang diteliti]
- I (Intervention/Phenomenon): [variabel/fenomena utama]
- C (Comparison, jika ada): [pembanding]
- O (Outcome/Result): [hasil yang diukur]
- T (Time frame, jika relevan): [konteks waktu]

**Pertanyaan Review Utama:**
1. RQ1: [pertanyaan research pertama]
2. RQ2: [pertanyaan research kedua]
3. RQ3: [pertanyaan research ketiga]

---

## TAHAP 2: STRATEGI PENCARIAN

**Boolean Search String Lengkap:**

*Untuk Scopus/WoS:*
\`\`\`
([kata kunci utama 1] OR [sinonim 1] OR [sinonim 2]) 
AND ([kata kunci 2] OR [sinonim]) 
AND ([konteks/setting]) 
AND PUBYEAR > [tahun awal]
\`\`\`

*Untuk Google Scholar:*
\`\`\`
"[frasa utama]" ["variabel 2"] [konteks] after:[tahun awal]
\`\`\`

**Rekomendasi Database & Alasan:**
| Database | Fokus | Estimasi Hasil | Prioritas |
|----------|-------|----------------|-----------|
| [Database 1] | [bidang] | [estimasi] | Tinggi/Sedang |
| [Database 2] | [bidang] | [estimasi] | Tinggi/Sedang |
| [Database 3] | [bidang] | [estimasi] | Tinggi/Sedang |

---

## TAHAP 3: KRITERIA INKLUSI & EKSKLUSI

**Kriteria Inklusi (artikel WAJIB memenuhi semua ini):**
- [ ] I1: Diterbitkan tahun [rentang tahun]
- [ ] I2: Berbahasa [Indonesia/Inggris/sesuai topik]
- [ ] I3: Peer-reviewed (jurnal terindeks)
- [ ] I4: [kriteria spesifik topik 1]
- [ ] I5: [kriteria spesifik topik 2]
- [ ] I6: Tersedia full-text

**Kriteria Eksklusi (artikel DITOLAK jika memenuhi satu ini):**
- [ ] E1: Artikel konferensi, prosiding, buku teks, tesis/disertasi
- [ ] E2: Studi tanpa data primer (opini, editorial, komentar)
- [ ] E3: [kriteria ekslusi spesifik topik]
- [ ] E4: Duplikasi dari database berbeda
- [ ] E5: Artikel predatory journal (tidak terindeks kredibel)

---

## TAHAP 4: PRISMA FLOW DIAGRAM

\`\`\`
┌─────────────────────────────────────────────────┐
│         IDENTIFICATION (Identifikasi)           │
│                                                 │
│  Records dari database (n = ?)                  │
│  Records dari sumber lain (n = ?)               │
│                    ↓                            │
├─────────────────────────────────────────────────┤
│         SCREENING (Penyaringan)                 │
│                                                 │
│  Total records (n = ?)                          │
│  ─ Duplikat dihapus (n = ?)                     │
│  Records tersaring by title/abstract (n = ?)   │
│  ─ Dieksklusi (n = ?)  [alasan]                 │
│                    ↓                            │
├─────────────────────────────────────────────────┤
│         ELIGIBILITY (Kelayakan)                 │
│                                                 │
│  Full-text dikaji (n = ?)                       │
│  ─ Dieksklusi (n = ?)  [alasan + jumlah]        │
│                    ↓                            │
├─────────────────────────────────────────────────┤
│         INCLUDED (Disertakan)                   │
│                                                 │
│  Studi final dalam SLR (n = ?)                  │
└─────────────────────────────────────────────────┘
\`\`\`

*Isi angka "?" setelah melakukan pencarian nyata di database.*

---

## TAHAP 5: FORM EKSTRAKSI DATA

**Template Tabel Ekstraksi (salin ke Excel/Mendeley):**

| No | Penulis (Tahun) | Judul | Jurnal/Indeks | Tujuan | Metode | Sampel/Konteks | Temuan Utama | Keterbatasan | Relevansi |
|----|----------------|-------|---------------|--------|--------|---------------|--------------|--------------|-----------|
| 1  | | | | | | | | | |
| 2  | | | | | | | | | |

**Panduan Pengisian:**
- **Metode:** Kuantitatif/Kualitatif/Mixed/Review — spesifik (RCT, quasi-experiment, studi kasus, dsb.)
- **Sampel/Konteks:** siapa + di mana + kapan
- **Temuan Utama:** maksimal 2–3 poin kunci, spesifik (jika ada angka, cantumkan)
- **Relevansi:** Tinggi/Sedang/Rendah + alasan

---

## TAHAP 6: QUALITY ASSESSMENT (Penilaian Kualitas Artikel)

**Instrumen Penilaian Kualitas (CASP-adaptasi):**

| Kriteria Kualitas | Artikel A | Artikel B | Artikel C |
|-------------------|-----------|-----------|-----------|
| 1. Tujuan jelas? | Ya/Tidak | | |
| 2. Desain sesuai tujuan? | Ya/Tidak | | |
| 3. Sampling/rekrutmen valid? | Ya/Tidak | | |
| 4. Data dikumpulkan rigorous? | Ya/Tidak | | |
| 5. Analisis sistematis? | Ya/Tidak | | |
| 6. Temuan credible? | Ya/Tidak | | |
| 7. Ethical consideration? | Ya/Tidak | | |
| **Total Skor** | /7 | /7 | /7 |
| **Kualitas** | Tinggi(6-7)/Sedang(4-5)/Rendah(<4) | | |

---

## TAHAP 7: SINTESIS TEMUAN

**Template Sintesis Naratif untuk Bab 2:**

*Narasi tematik (subtopik dari temuan):*

**Tema 1: [Nama tema/pola utama]**
Berdasarkan [n] studi yang dianalisis, ditemukan bahwa... [sintesis]. Hal ini konsisten dengan temuan [Penulis, Tahun] yang menyatakan... Namun, [Penulis lain, Tahun] memberikan perspektif berbeda bahwa...

**Tema 2: [Nama tema/pola kedua]**
[Pola sintesis yang sama]

**Inkonsistensi & Kontradiksi yang Ditemukan:**
- [Inkonsistensi 1]: [Penulis A] menemukan [...] sementara [Penulis B] menemukan [...]. Perbedaan ini kemungkinan disebabkan oleh [penjelasan metodologis/kontekstual].

---

## TAHAP 8: RESEARCH GAP YANG TERIDENTIFIKASI

Berdasarkan sintesis, identifikasi gap berikut:

**1. Theoretical Gap:**
[Teori/konsep apa yang belum dieksplorasi atau perlu dikembangkan]

**2. Methodological Gap:**
[Metode yang belum digunakan atau perlu dikombinasikan]

**3. Empirical Gap:**
[Data, populasi, atau konteks yang belum diteliti]

**4. Contextual Gap:**
[Setting/lokasi spesifik yang belum diteliti — relevan untuk Indonesia]

---

## CHECKLIST RIGOR SLR

- [ ] Protokol SLR didokumentasikan sebelum pencarian dimulai
- [ ] Dua peneliti independen melakukan screening (atau justifikasi 1 peneliti)
- [ ] PRISMA flow diagram dilengkapi dengan angka nyata
- [ ] Quality assessment dilakukan untuk semua artikel included
- [ ] Proses ekstraksi data dikodokumentasikan
- [ ] Sintesis menggunakan thematic analysis atau meta-analisis sesuai tujuan
- [ ] Gap penelitian diartikulasikan secara eksplisit
- [ ] Keterbatasan SLR didiskusikan (cakupan database, bahasa, tahun)

---

## TOOLS YANG DIREKOMENDASIKAN
- **Manajemen referensi:** Mendeley / Zotero
- **PRISMA diagram online:** prisma-flow-diagram.vercel.app
- **Screening duplikat:** Rayyan.ai (gratis untuk akademisi)
- **Quality assessment:** CASP tools (casp-uk.net)
- **Visualisasi SLR:** VOSviewer (bibliometric mapping)`}
      />;
    }

    case 'konverter-skripsi-artikel': {
      return <GenericGenerator
        toolId="konverter-skripsi-artikel"
        title="Konverter Tesis/Skripsi → Artikel Jurnal"
        description={`Transform naskah tesis atau skripsi Anda menjadi artikel jurnal siap submit. IMRAD structure, abstrak bilingual, keywords teroptimasi, dan cover letter profesional. Target: SINTA 1–2, Scopus, WoS.`}
        icon={<Scissors className="w-5 h-5" />}
        fields={[
          {
            id: 'judul_naskah', label: 'Judul Tesis/Skripsi Asal', type: 'text', required: true,
            placeholder: 'Contoh: Pengaruh Kepemimpinan Transformasional terhadap Kinerja Pegawai dengan Motivasi Kerja sebagai Variabel Mediasi'
          },
          {
            id: 'bagian_utama', label: 'Isi / Ringkasan Bab-Bab Utama', type: 'textarea', required: true, rows: 8,
            placeholder: `Paste atau tulis ringkasan dari bab-bab tesis/skripsi Anda:\n\nBAB 1 (Latar Belakang & Tujuan): ...\nBAB 2 (Kajian Teori & Hipotesis): ...\nBAB 3 (Metode): ...\nBAB 4 (Hasil): ...\nBAB 5 (Kesimpulan): ...\n\n(Semakin lengkap inputnya, semakin baik hasilnya)`
          },
          {
            id: 'target_jurnal', label: 'Target Jurnal atau Level', type: 'select', required: true,
            options: [
              { value: 'SINTA 1-2 (Nasional Bereputasi)', label: 'SINTA 1–2 — Nasional Bereputasi' },
              { value: 'SINTA 3-4 (Nasional Terakreditasi)', label: 'SINTA 3–4 — Nasional Terakreditasi' },
              { value: 'Scopus Q1-Q2', label: 'Scopus Q1–Q2 — Internasional Bereputasi Tinggi' },
              { value: 'Scopus Q3-Q4', label: 'Scopus Q3–Q4 — Internasional' },
              { value: 'WoS (ESCI/SCIE)', label: 'Web of Science (ESCI/SCIE)' }
            ]
          },
          {
            id: 'nama_jurnal', label: 'Nama Jurnal yang Dituju (jika sudah tahu)', type: 'text', required: false,
            placeholder: 'Contoh: Jurnal Manajemen Indonesia, JAKI, Cogent Business & Management...'
          },
          {
            id: 'metode_utama', label: 'Metode Penelitian', type: 'select', required: true,
            options: [
              { value: 'Kuantitatif — Survei/Kuesioner', label: 'Kuantitatif — Survei/Kuesioner' },
              { value: 'Kuantitatif — Eksperimen', label: 'Kuantitatif — Eksperimen/Quasi-Eksperimen' },
              { value: 'Kualitatif — Studi Kasus', label: 'Kualitatif — Studi Kasus' },
              { value: 'Kualitatif — Fenomenologi', label: 'Kualitatif — Fenomenologi' },
              { value: 'Mixed Methods', label: 'Mixed Methods (Kuantitatif + Kualitatif)' },
              { value: 'R&D / Pengembangan', label: 'Penelitian & Pengembangan (R&D)' },
              { value: 'Library Research / Konseptual', label: 'Kajian Pustaka / Konseptual' }
            ]
          },
          {
            id: 'bahasa_target', label: 'Bahasa Artikel Target', type: 'select', required: true,
            options: [
              { value: 'Bahasa Indonesia', label: 'Bahasa Indonesia (+ abstrak Inggris)' },
              { value: 'Bahasa Inggris', label: 'Bahasa Inggris (fully international)' }
            ]
          }
        ]}
        taskTemplate={({ judul_naskah, bagian_utama, target_jurnal, nama_jurnal, metode_utama, bahasa_target }) =>
          `Anda adalah editor jurnal akademik senior berpengalaman dan writing consultant yang membantu peneliti mengkonversi tesis/skripsi menjadi artikel jurnal berkualitas tinggi. Lakukan KONVERSI TESIS/SKRIPSI → ARTIKEL JURNAL untuk naskah berikut.

JUDUL NASKAH ASAL: ${judul_naskah}

RINGKASAN BAB-BAB:
${bagian_utama}

TARGET JURNAL: ${target_jurnal}
NAMA JURNAL SPESIFIK: ${nama_jurnal || 'Belum ditentukan'}
METODE PENELITIAN: ${metode_utama}
BAHASA ARTIKEL: ${bahasa_target}

Buat konversi komprehensif dalam format artikel jurnal:`
        }
        outputFormat={`**KONVERSI TESIS/SKRIPSI → ARTIKEL JURNAL**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## 📝 JUDUL ARTIKEL (3 Versi)

**Versi 1 — Informatif (mengandung variabel):**
> [Judul lengkap yang menyebutkan variabel/topik utama dan konteks]

**Versi 2 — Atraktif (menarik pembaca):**
> [Judul yang lebih ringkas dan menarik]

**Versi 3 — SEO-Friendly (untuk Google Scholar):**
> [Judul yang mengandung kata kunci pencarian yang sering digunakan]

*Rekomendasi: Gunakan Versi [1/2/3] karena [alasan]*

---

## 🌐 ABSTRACT (Bahasa Indonesia)

**Kata kunci deteksi:** [jumlah kata target: 150–250 kata]

**Latar Belakang & Tujuan (1–2 kalimat):**
[Paragraf abstrak dalam Bahasa Indonesia — terstruktur: konteks → gap → tujuan → metode → temuan → implikasi]

---

## 🌍 ABSTRACT (Bahasa Inggris)

**Background and Objectives:**
[English abstract — same structure: context → gap → purpose → method → results → implications → 150–250 words]

---

## 🔑 KEYWORDS / KATA KUNCI

**Bahasa Indonesia (5–7 kata kunci):**
[kata kunci 1]; [kata kunci 2]; [kata kunci 3]; [kata kunci 4]; [kata kunci 5]

**English Keywords (5–7 keywords):**
[keyword 1]; [keyword 2]; [keyword 3]; [keyword 4]; [keyword 5]

*Tips: Gunakan kata kunci yang ada di judul jurnal target untuk meningkatkan relevansi reviewers*

---

## 📄 STRUKTUR ARTIKEL LENGKAP (IMRAD)

### 1. INTRODUCTION *(Target: 600–900 kata)*

**[Paragraf 1 — Konteks & Urgensi Masalah]**
[Tulis paragraf pembuka yang menetapkan konteks penelitian, fakta/data pendukung, dan urgensi masalah]

**[Paragraf 2 — Literature Review Singkat & Gap]**
[Sintesis literatur terdahulu yang relevan — apa yang sudah diketahui, apa yang belum/masih kontradiktif]

**[Paragraf 3 — Tujuan & Kontribusi]**
[Pernyataan tujuan penelitian yang jelas + kontribusi teoritis/praktis + struktur artikel]

*Format kalimat tujuan:* "This study aims to [tujuan] by [cara/metode] in the context of [konteks]. Specifically, this study contributes to [kontribusi teoritis/praktis]."

---

### 2. LITERATURE REVIEW / THEORETICAL FRAMEWORK *(Target: 800–1200 kata)*

**[Sub-judul Teori/Variabel 1]**
[Sintesis teori/konsep variabel pertama — definisi, dimensi, perkembangan, aplikasi]

**[Sub-judul Teori/Variabel 2]**
[Sintesis teori/konsep variabel kedua]

**[Hubungan Antar Variabel & Pengembangan Hipotesis]** *(jika penelitian kuantitatif)*
H1: [Hipotesis 1 dengan rationale teoritis]
H2: [Hipotesis 2 dengan rationale teoritis]

**[Kerangka Konseptual]**
*[Deskripsikan model konseptual — sebutkan bahwa gambar dilampirkan sebagai Figure 1]*

---

### 3. METHODOLOGY *(Target: 500–700 kata)*

**Research Design**
[Pendekatan penelitian, paradigma, dan justifikasi pemilihan metode]

**Participants / Data Sources**
[Populasi, sampel, teknik sampling, jumlah subjek, kriteria inklusi/eksklusi]

**Instruments / Data Collection**
[Instrumen yang digunakan, jumlah item, skala/format, reliabilitas dan validitas]

**Data Analysis**
[Teknik analisis yang digunakan dan perangkat lunak (SPSS, SmartPLS, NVivo, dsb.) — step analisis utama]

**Ethical Considerations**
[Informed consent, kerahasiaan data, nomor ethical approval jika ada]

---

### 4. RESULTS *(Target: 600–900 kata)*

**[Karakteristik Sampel / Profil Informan]**
[Deskripsi demografi/profil responden atau informan]

**[Temuan Utama 1]**
[Narasi hasil utama — statistik deskriptif, uji hipotesis, atau tema kualitatif]

**[Temuan Utama 2]**
[Lanjutan temuan]

*[Catatan: Lengkapi dengan tabel dan gambar bernomor sesuai standar jurnal target]*

---

### 5. DISCUSSION *(Target: 700–1000 kata)*

**[Interpretasi Temuan Utama]**
[Diskusi temuan dikaitkan dengan teori dan penelitian terdahulu — konsisten? Bertentangan? Mengapa?]

**[Implikasi Teoritis]**
[Bagaimana temuan berkontribusi/memperluas/menantang teori yang ada?]

**[Implikasi Praktis]**
[Rekomendasi konkret untuk praktisi/kebijakan]

**[Keterbatasan & Agenda Riset]**
[Keterbatasan yang jujur + saran untuk penelitian selanjutnya]

---

### 6. CONCLUSION *(Target: 150–250 kata)*

[Ringkasan temuan utama — jawaban atas tujuan penelitian]
[Kontribusi utama (teoritis dan praktis) dalam 1–2 kalimat]
[Implikasi kebijakan/praktik]
[Agenda riset untuk peneliti selanjutnya]

---

## ✉️ COVER LETTER SUBMISSION

**[Nama Jurnal Target]**
Yth. Editor-in-Chief / Editorial Board

Kepada Yang Terhormat,

Dengan hormat, kami mengajukan naskah berjudul **"[Judul Artikel]"** untuk dipertimbangkan dipublikasikan di [Nama Jurnal].

**Tentang Penelitian Ini:**
[Paragraf 1: Konteks dan tujuan penelitian — 2–3 kalimat]

**Kontribusi Utama:**
[Paragraf 2: Novelty dan kontribusi — apa yang baru dan mengapa penting bagi pembaca jurnal ini]

**Kesesuaian dengan Jurnal:**
[Paragraf 3: Jelaskan mengapa penelitian ini sesuai dengan scope dan aims jurnal ini]

**Pernyataan Standar:**
Naskah ini belum pernah dipublikasikan dan tidak sedang dipertimbangkan untuk publikasi di jurnal lain. Semua penulis menyetujui pengajuan ini.

Atas perhatian Editorial Board, kami mengucapkan terima kasih.

Hormat kami,
[Nama Penulis Koresponden]
[Institusi]
[Email]
[Tanggal]

---

## ⚡ CHECKLIST SEBELUM SUBMIT

**Konten:**
- [ ] Abstrak mengikuti word limit jurnal target (biasanya 150–250 kata)
- [ ] Keywords 5–7 kata, tidak overlap dengan kata di judul
- [ ] Semua hipotesis di Introduction dijawab di Results
- [ ] Discussion mengaitkan temuan dengan minimal 10 referensi relevan
- [ ] Keterbatasan penelitian disebutkan secara eksplisit

**Format:**
- [ ] Font, spasi, margin sesuai Author Guidelines jurnal target
- [ ] Tabel dan gambar bernomor berurut (Table 1, Figure 1)
- [ ] Sitasi konsisten (APA 7th / Vancouver / sesuai jurnal)
- [ ] Referensi minimal 70% dari 10 tahun terakhir
- [ ] Self-citation dibatasi (maks 15% dari total referensi)

**Bahasa:**
- [ ] Tidak ada grammatical error (gunakan Grammarly/LanguageTool untuk cek awal)
- [ ] Kalimat aktif lebih dominan dari pasif
- [ ] Hindari jargon tidak perlu — clarity > complexity

---

## 📊 ESTIMASI WAKTU REVISI & SUBMIT

| Tahap | Estimasi Waktu | Prioritas |
|-------|---------------|-----------|
| Penyesuaian format Author Guidelines | 2–4 jam | Kritis |
| Penyempurnaan Introduction & Discussion | 4–8 jam | Tinggi |
| Koreksi bahasa (Grammarly + native speaker) | 2–4 jam | Tinggi |
| Pembuatan tabel & gambar | 2–3 jam | Sedang |
| Review akhir & packaging submission | 1–2 jam | Kritis |
| **Total estimasi** | **11–21 jam** | |`}
      />;
    }

    case 'generator-slide-presentasi': {
      return <GenericGenerator
        toolId="generator-slide-presentasi"
        title="Generator Slide Presentasi Sempro/Sidang"
        description="Generate isi slide presentasi akademik otomatis — struktur slide, poin per slide, speaker notes, timing, dan tips visual. Siap tampil percaya diri di depan dewan penguji."
        icon={<Layers className="w-5 h-5" />}
        fields={[
          {
            id: 'judul', label: 'Judul Penelitian', type: 'text', required: true,
            placeholder: 'Contoh: Pengaruh Gaya Kepemimpinan Transformasional terhadap Kinerja Karyawan PT XYZ'
          },
          {
            id: 'jenis_presentasi', label: 'Jenis Presentasi', type: 'select', required: true,
            options: [
              { value: 'Seminar Proposal (Sempro)', label: 'Seminar Proposal (Sempro) — presentasikan Bab 1–3' },
              { value: 'Sidang Skripsi S1', label: 'Sidang Skripsi S1 — presentasikan Bab 1–5' },
              { value: 'Sidang Tesis S2', label: 'Sidang Tesis S2 — presentasikan tesis lengkap' },
              { value: 'Sidang Disertasi S3', label: 'Sidang Disertasi S3 — presentasikan disertasi' },
              { value: 'Presentasi Jurnal/Konferensi', label: 'Presentasi Paper di Seminar/Konferensi' }
            ]
          },
          {
            id: 'durasi', label: 'Durasi Presentasi', type: 'select', required: true,
            options: [
              { value: '10 menit', label: '10 menit (singkat — konferensi/seminar)' },
              { value: '15 menit', label: '15 menit (standar Sempro banyak kampus)' },
              { value: '20 menit', label: '20 menit (standar Sidang Skripsi)' },
              { value: '30 menit', label: '30 menit (Sidang Tesis/Disertasi)' },
              { value: '45 menit', label: '45 menit (Sidang Doktor penuh)' }
            ]
          },
          {
            id: 'ringkasan_penelitian', label: 'Ringkasan / Poin Utama Penelitian', type: 'textarea', required: true, rows: 8,
            placeholder: `Isi ringkasan penelitian Anda — semakin detail semakin baik slidenya:\n\nLATAR BELAKANG: ...\nRUMUSAN MASALAH: ...\nTUJUAN: ...\nKERANGKA TEORI: ...\nMETODE: ...\nHASIL/TEMUAN: ...\nKESIMPULAN: ...`
          },
          {
            id: 'metode', label: 'Metode Penelitian', type: 'select', required: true,
            options: [
              { value: 'Kuantitatif', label: 'Kuantitatif (survei, kuesioner, statistik)' },
              { value: 'Kualitatif', label: 'Kualitatif (wawancara, studi kasus, fenomenologi)' },
              { value: 'Mixed Methods', label: 'Mixed Methods' },
              { value: 'R&D', label: 'R&D / Pengembangan' },
              { value: 'Library Research', label: 'Kajian Pustaka / Konseptual' }
            ]
          },
          {
            id: 'tool_slide', label: 'Tools yang Akan Digunakan untuk Slide', type: 'select', required: false,
            options: [
              { value: 'PowerPoint / Google Slides', label: 'PowerPoint / Google Slides (paling umum)' },
              { value: 'Canva', label: 'Canva (desain visual)' },
              { value: 'Prezi', label: 'Prezi (presentasi non-linear)' },
              { value: 'LaTeX Beamer', label: 'LaTeX Beamer (akademik formal)' },
              { value: 'Tidak tahu / bebas', label: 'Belum ditentukan' }
            ]
          },
          {
            id: 'catatan_khusus', label: 'Catatan Khusus / Poin yang Harus Ada di Slide (opsional)', type: 'textarea', required: false, rows: 2,
            placeholder: 'Contoh: Harus ada slide kontribusi penelitian, slide model konseptual, sertakan saran untuk visual/gambar tiap slide...'
          }
        ]}
        taskTemplate={({ judul, jenis_presentasi, durasi, ringkasan_penelitian, metode, tool_slide, catatan_khusus }) =>
          `Anda adalah konsultan presentasi akademik berpengalaman yang membantu mahasiswa dan peneliti membuat slide presentasi yang efektif, terstruktur, dan meyakinkan. Buat RANCANGAN SLIDE PRESENTASI lengkap untuk:

JUDUL PENELITIAN: ${judul}
JENIS PRESENTASI: ${jenis_presentasi}
DURASI: ${durasi}
METODE: ${metode}
TOOL SLIDE: ${tool_slide || 'PowerPoint/Google Slides'}

RINGKASAN PENELITIAN:
${ringkasan_penelitian}

CATATAN KHUSUS:
${catatan_khusus || 'Tidak ada catatan khusus.'}

Buat rancangan slide lengkap dengan format berikut:`
        }
        outputFormat={`**RANCANGAN SLIDE PRESENTASI AKADEMIK**
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**📊 RINGKASAN DECK**
- Total slide: [n] slide
- Durasi per slide rata-rata: [x] menit
- Gaya yang disarankan: [Minimalis Profesional / Akademik Formal / Modern Clean]
- Warna dominan yang disarankan: [palet warna + alasan psikologi warna]

---

## SLIDE-BY-SLIDE BREAKDOWN

---

### 🖼️ SLIDE 1 — JUDUL & IDENTITAS
**Waktu:** 0–1 menit | [Tipe: Title Slide]

**Judul Slide:**
> [Judul penelitian — bisa disingkat jika terlalu panjang]

**Konten:**
- Sub-judul: [Jenis penelitian / program studi]
- Nama peneliti: [Nama]
- NIM: [NIM]
- Program Studi & Institusi
- Dosen Pembimbing: [Nama Pembimbing 1 & 2]
- Tanggal presentasi

**Speaker Notes:**
> "Selamat pagi/siang, Bapak/Ibu. Perkenalkan, saya [nama], mahasiswa [prodi]. Hari ini saya akan mempresentasikan penelitian berjudul [judul]. Saya mohon kesempatan dan bimbingannya selama presentasi."

**Tips Visual:** Logo universitas di pojok kanan atas. Background: [warna solid atau subtle gradient]. Foto mahasiswa opsional tapi menambah kesan personal.

---

### 🖼️ SLIDE 2 — DAFTAR ISI / AGENDA
**Waktu:** 1–2 menit | [Tipe: Overview]

**Judul Slide:** Agenda Presentasi

**Konten (poin-poin):**
1. Latar Belakang & Urgensi
2. Rumusan Masalah & Tujuan
3. Landasan Teori & Kerangka Konseptual
4. Metodologi Penelitian
5. [Hasil & Pembahasan — jika Sidang]
6. Kesimpulan & Saran
7. Sesi Diskusi

**Speaker Notes:**
> "Presentasi hari ini akan saya bagi menjadi [n] bagian. Saya akan mulai dari latar belakang, kemudian metodologi, [hasil,] dan diakhiri dengan kesimpulan. Di akhir akan ada sesi diskusi."

**Tips Visual:** Gunakan nomor besar atau icon per poin. Highlight poin yang sedang dipresentasikan (bisa animasi muncul satu per satu).

---

### 🖼️ SLIDE 3 — LATAR BELAKANG & URGENSI MASALAH
**Waktu:** 2–4 menit | [Tipe: Context/Hook]

**Judul Slide:** Mengapa Penelitian Ini Penting?

**Konten:**
- Fakta/data pendukung: [statistik atau fenomena yang mendukung urgensi — 1–2 poin kuat]
- Gap yang ditemukan: [masalah yang belum terjawab di penelitian terdahulu]
- Relevansi kontekstual: [kenapa penting di konteks lokal/saat ini]

**Speaker Notes:**
> "Fenomena yang melatarbelakangi penelitian ini adalah [fakta kunci]. Berdasarkan penelitian terdahulu, diketahui bahwa [simpulan literatur]. Namun demikian, masih terdapat gap yaitu [gap]. Inilah yang mendorong penelitian ini."

**Tips Visual:** Gunakan infografik atau angka besar (statistik) untuk dampak visual. Hindari teks padat — maks 3 poin per slide. Ilustrasi/foto kontekstual sangat membantu.

---

### 🖼️ SLIDE 4 — RUMUSAN MASALAH & TUJUAN
**Waktu:** 4–5 menit | [Tipe: Problem Statement]

**Judul Slide:** Pertanyaan & Tujuan Penelitian

**Konten:**
*Rumusan Masalah:*
1. [Pertanyaan penelitian 1]
2. [Pertanyaan penelitian 2]

*Tujuan Penelitian:*
1. [Tujuan 1 — sesuai rumusan masalah 1]
2. [Tujuan 2]

*Kontribusi / Manfaat:*
- Teoritis: [kontribusi ke ilmu]
- Praktis: [manfaat untuk siapa]

**Speaker Notes:**
> "Berdasarkan latar belakang tersebut, penelitian ini mencoba menjawab pertanyaan: [rumusan masalah]. Tujuan yang ingin dicapai adalah [tujuan]. Penelitian ini diharapkan berkontribusi [kontribusi]."

**Tips Visual:** Tata letak dua kolom (Rumusan | Tujuan) untuk efisiensi ruang. Gunakan ikon pertanyaan/target.

---

### 🖼️ SLIDE 5 — LANDASAN TEORI & KERANGKA KONSEPTUAL
**Waktu:** 5–7 menit | [Tipe: Theory/Framework]

**Judul Slide:** Kerangka Teoritis & Model Konseptual

**Konten:**
- Teori/konsep utama: [variabel/konstruk + definisi singkat]
- Hubungan antar variabel: [hipotesis atau proposisi]
- Model konseptual: [deskripsikan — akan divisualisasikan sebagai diagram panah]

**Speaker Notes:**
> "Penelitian ini dilandasi teori [nama teori] yang dikemukakan oleh [tokoh, tahun]. Berdasarkan kajian literatur, dikembangkan model konseptual berikut: [jelaskan diagram]. Hipotesis yang diuji adalah [sebutkan hipotesis]."

**Tips Visual:** Buat diagram kotak-panah untuk model konseptual — ini WAJIB ada. Jangan terlalu banyak teks teori di slide, cukup highlight poin kunci.

---

### 🖼️ SLIDE 6 — METODOLOGI PENELITIAN
**Waktu:** 7–9 menit | [Tipe: Methodology]

**Judul Slide:** Desain & Prosedur Penelitian

**Konten:**
| Aspek | Detail |
|-------|--------|
| Pendekatan | [Kuantitatif/Kualitatif/Mixed] |
| Desain | [Survei/Studi Kasus/Eksperimen/dsb] |
| Populasi | [Siapa subjek penelitian] |
| Sampel | [n = ? | Teknik: ?] |
| Instrumen | [Kuesioner/wawancara/observasi] |
| Analisis | [SPSS/SmartPLS/NVivo/dsb] |

**Speaker Notes:**
> "Penelitian ini menggunakan pendekatan [jenis] dengan desain [desain]. Populasi penelitian adalah [populasi]. Sampel diambil sebanyak [n] menggunakan teknik [teknik]. Data dikumpulkan menggunakan [instrumen] dan dianalisis dengan [software/teknik]."

**Tips Visual:** Tabel ringkas lebih baik dari paragraf. Tambahkan alur penelitian (flow chart) jika ada ruang.

---

[SLIDE 7-8 hanya muncul untuk Sidang Skripsi/Tesis — jika Sempro, lanjut ke Slide Penutup]

### 🖼️ SLIDE 7 — HASIL PENELITIAN (Sidang Skripsi/Tesis)
**Waktu:** 9–12 menit | [Tipe: Results]

**Judul Slide:** Temuan Utama Penelitian

**Konten:**
- Deskripsi statistik / tema kualitatif utama: [poin temuan 1]
- Hasil uji hipotesis / koding: [poin temuan 2]
- Visualisasi: [tabel/grafik yang disiapkan terpisah]

**Speaker Notes:**
> "Berdasarkan analisis data, diperoleh temuan sebagai berikut: Pertama, [temuan 1]. Kedua, [temuan 2]. Dari [n] hipotesis yang diuji, [x] hipotesis diterima dan [y] ditolak."

**Tips Visual:** Tampilkan tabel atau grafik ringkas — jangan full output SPSS. Highlight angka signifikan. Warna merah/hijau untuk signifikan/tidak signifikan.

---

### 🖼️ SLIDE 8 — PEMBAHASAN & IMPLIKASI (Sidang Skripsi/Tesis)
**Waktu:** 12–14 menit | [Tipe: Discussion]

**Judul Slide:** Interpretasi & Implikasi Temuan

**Konten:**
- Interpretasi temuan dikaitkan teori: [apa artinya temuan ini?]
- Perbandingan dengan penelitian terdahulu: [konsisten/kontradiktif]
- Implikasi teoritis: [kontribusi ke ilmu]
- Implikasi praktis: [rekomendasi konkret]

**Speaker Notes:**
> "Temuan ini mendukung / bertentangan dengan [penelitian/teori]. Artinya, [interpretasi]. Secara teoritis, penelitian ini berkontribusi dengan [kontribusi]. Secara praktis, disarankan kepada [pihak] untuk [tindakan konkret]."

---

### 🖼️ SLIDE [N-1] — KESIMPULAN & SARAN
**Waktu:** [Menit ke 14–16] | [Tipe: Conclusion]

**Judul Slide:** Kesimpulan & Rekomendasi

**Konten:**
*Kesimpulan:*
1. [Jawaban atas rumusan masalah 1]
2. [Jawaban atas rumusan masalah 2]

*Saran:*
- Praktis: [saran untuk praktisi/instansi]
- Akademis: [agenda riset selanjutnya]

*Keterbatasan:*
- [Keterbatasan 1 — jujur dan singkat]

**Speaker Notes:**
> "Dari penelitian ini dapat disimpulkan bahwa: Pertama, [simpulan 1]. Kedua, [simpulan 2]. Saya merekomendasikan [saran praktis]. Untuk peneliti selanjutnya, disarankan untuk [agenda riset]."

**Tips Visual:** Gunakan checklist atau numbered list. Pisahkan Kesimpulan dan Saran dengan visual yang berbeda.

---

### 🖼️ SLIDE [N] — PENUTUP & TERIMA KASIH
**Waktu:** [Slide terakhir] | [Tipe: Closing]

**Judul Slide:** Terima Kasih

**Konten:**
- "Terima kasih atas perhatian dan bimbingan Bapak/Ibu"
- Nama & kontak (email akademik)
- "Saya siap menerima pertanyaan dan masukan"

**Speaker Notes:**
> "Demikian presentasi yang dapat saya sampaikan. Saya sangat mengharapkan masukan dan pertanyaan dari Bapak/Ibu dewan penguji untuk penyempurnaan penelitian ini. Terima kasih."

**Tips Visual:** Slide bersih, nama besar, logo universitas. Bisa tambahkan QR code ke paper/repository.

---

## ⏱️ RENCANA WAKTU PRESENTASI

| Bagian | Slide | Durasi | Kumulatif |
|--------|-------|--------|-----------|
| Pembukaan & Judul | 1–2 | 2 menit | 2' |
| Latar Belakang | 3–4 | 3 menit | 5' |
| Landasan Teori | 5 | 2 menit | 7' |
| Metodologi | 6 | 2 menit | 9' |
| Hasil & Pembahasan | 7–8 | 4 menit | 13' |
| Kesimpulan | N-1 | 2 menit | 15' |
| Penutup | N | 1 menit | 16' |
| **Buffer / Transisi** | - | 2 menit | 18' |

*Sesuaikan timing dengan durasi presentasi yang ditetapkan oleh institusi.*

---

## 🎨 TIPS DESAIN SLIDE PROFESIONAL

**Prinsip "Lessness" (Less is More):**
- Maks 6 poin per slide / maks 30 kata per slide
- Font size minimal 24pt untuk body, 36pt+ untuk judul
- Satu ide utama per slide — jangan "dump" semua informasi

**Palet Warna yang Disarankan:**
- Formal/konservatif: Navy Blue + Gold (UGM, UI style)
- Modern/clean: Teal + White + Gray
- Bold/impactful: Dark Charcoal + Orange Accent
- Hindari: merah terang, warna neon, terlalu banyak warna

**Visualisasi yang Wajib Ada:**
- ✅ Diagram model konseptual (kotak-panah variabel)
- ✅ Tabel ringkas metodologi
- ✅ Grafik/chart temuan (untuk sidang)
- ✅ Timeline penelitian (opsional tapi impresif)

---

## 🎤 TIPS MENJAWAB PERTANYAAN PENGUJI

**Teknik STAR untuk Menjawab:**
- **S**ituation: Ulangi pertanyaan dengan kata-kata sendiri ("Baik, Bapak/Ibu menanyakan tentang...")
- **T**ask: Jelaskan konteks ("Dalam penelitian ini, yang saya lakukan adalah...")
- **A**ction: Jawab dengan bukti data ("Berdasarkan hasil analisis, ditemukan bahwa...")
- **R**esult: Simpulkan ("Sehingga dapat disimpulkan bahwa...")

**Kalimat Pembuka Sempurna:**
> "Terima kasih atas pertanyaannya, Bapak/Ibu [nama penguji]. Pertanyaan yang sangat baik. Berdasarkan [sumber/data], [jawaban]. Apakah ada yang perlu saya jelaskan lebih lanjut?"

**Jika Tidak Tahu Jawabannya:**
> "Terima kasih, Bapak/Ibu. Pertanyaan ini sangat mendalam. Jujur, pada penelitian ini saya belum mengkaji aspek tersebut secara mendalam, namun berdasarkan [yang saya ketahui], saya memperkirakan [jawaban tentatif]. Ini menjadi catatan berharga untuk pengembangan penelitian selanjutnya."

---

## 📋 CHECKLIST PERSIAPAN HARI H

**H-3 (3 Hari Sebelum):**
- [ ] Slide selesai dan diperiksa oleh pembimbing
- [ ] Latihan presentasi penuh minimal 2× dengan timer
- [ ] Siapkan jawaban untuk 10 pertanyaan yang mungkin muncul (gunakan tool Simulasi Sidang)

**H-1 (Sehari Sebelum):**
- [ ] Simpan slide dalam 3 format: .pptx, .pdf, dan di Google Drive
- [ ] Test tampilkan di proyektor/monitor yang akan digunakan
- [ ] Konfirmasi outfit formal akademis

**Hari H:**
- [ ] Datang 30 menit lebih awal
- [ ] Buka file slide sebelum penguji masuk
- [ ] Bawa printout slide sebagai backup
- [ ] Minum air sebelum mulai — mengurangi gugup`}
      />;
    }

    // ── STUDIO PROFESIONAL ────────────────────────────────────────────────────
    case 'asisten-profesional':
      return <StudioProfesional />;

    // ── TRACK BUKU ───────────────────────────────────────────────────────────

    case 'konsep-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Konsep & Ide Buku"
        description="Kembangkan ide mentah menjadi konsep buku yang matang dan koheren."
        badge="Mulai di sini"
        tips={[
          "Ide buku terbaik lahir dari masalah nyata yang dialami pembaca target Anda.",
          "Benang merah = satu kalimat yang merangkum isi seluruh buku.",
          "Satu buku, satu transformasi — apa yang berubah dari pembaca setelah membaca buku ini?"
        ]}
        fields={[
          { id: 'ide', label: 'Ide / Topik Buku', placeholder: 'Contoh: Panduan praktis manajemen keuangan untuk UMKM di era digital', isTextarea: false },
          { id: 'latar', label: 'Latar Belakang & Motivasi Menulis', placeholder: 'Mengapa Anda ingin menulis buku ini? Apa yang melatarbelakangi?', isTextarea: true },
          { id: 'jenis', label: 'Jenis Buku', placeholder: '', type: 'radio', options: [
            { value: 'Buku Ajar / Modul', label: 'Buku Ajar / Modul' },
            { value: 'Buku Ilmiah Populer', label: 'Buku Ilmiah Populer' },
            { value: 'Monograf', label: 'Monograf' },
            { value: 'Buku Panduan Praktis', label: 'Buku Panduan Praktis' },
            { value: 'Buku Personal Branding', label: 'Buku Personal Branding' },
          ]},
          { id: 'transformasi', label: 'Transformasi Pembaca (opsional)', placeholder: 'Apa yang pembaca bisa lakukan / rasakan SETELAH membaca buku ini?', isTextarea: false },
        ]}
        taskTemplate={i => t(`Saya ingin mengembangkan konsep buku berikut:
IDE / TOPIK: ${i.ide || '—'}
JENIS BUKU: ${i.jenis || '—'}
LATAR BELAKANG: ${i.latar || '—'}
TRANSFORMASI PEMBACA: ${i.transformasi || '—'}

Bantu saya mengembangkan konsep buku ini secara menyeluruh:
1. KONSEP BUKU — rumuskan konsep inti dalam 2–3 kalimat tajam
2. BENANG MERAH — satu kalimat yang mengikat seluruh isi buku
3. TEMA & SUB-TEMA — 3–5 tema utama yang diangkat
4. PROPOSISI NILAI — apa yang membuat buku ini unik dan dibutuhkan
5. TRANSFORMASI PEMBACA — perubahan konkret yang dialami pembaca
6. TONE & GAYA PENULISAN — rekomendasi gaya bahasa yang sesuai
7. POTENSI & PELUANG — penilaian singkat potensi pasar buku ini`)}
        outputFormat={t(`1. KONSEP BUKU
2. BENANG MERAH
3. TEMA & SUB-TEMA
4. PROPOSISI NILAI UNIK
5. TRANSFORMASI PEMBACA
6. TONE & GAYA PENULISAN
7. POTENSI & PELUANG PASAR`)}
      />;

    case 'target-pembaca':
      return <GenericGenerator
        toolId={toolId}
        title="Analisis Target Pembaca"
        description="Definisikan persona pembaca ideal agar setiap bab berbicara tepat sasaran."
        tips={[
          "Semakin spesifik target pembaca, semakin kuat daya tarik buku.",
          "Tulis seolah Anda berbicara kepada satu orang, bukan jutaan orang.",
          "Pain point pembaca = alasan mereka membeli buku Anda."
        ]}
        fields={[
          { id: 'judul', label: 'Judul / Topik Buku', placeholder: 'Judul atau deskripsi singkat buku Anda', isTextarea: false },
          { id: 'perkiraan', label: 'Perkiraan Pembaca (intuisi awal)', placeholder: 'Contoh: Dosen muda yang ingin menulis buku ajar pertamanya', isTextarea: false },
          { id: 'konteks', label: 'Konteks / Industri', placeholder: 'Contoh: Pendidikan tinggi, UMKM, Teknologi, Kesehatan, dst.', isTextarea: false },
        ]}
        taskTemplate={i => t(`Bantu saya mendefinisikan target pembaca ideal untuk buku berikut:
BUKU: ${i.judul || '—'}
PERKIRAAN PEMBACA: ${i.perkiraan || '—'}
KONTEKS / INDUSTRI: ${i.konteks || '—'}

Buatkan analisis target pembaca yang komprehensif:
1. PERSONA PRIMER — profil 1 pembaca ideal (nama fiktif, usia, profesi, pendidikan, situasi hidup)
2. PERSONA SEKUNDER — profil pembaca kedua yang juga relevan
3. PAIN POINTS — 5 masalah utama yang dirasakan pembaca dan ingin diselesaikan buku ini
4. GOALS & ASPIRASI — apa yang ingin dicapai pembaca
5. KEBIASAAN MEMBACA — jenis buku yang biasa dibaca, platform, waktu membaca
6. BAHASA & TONE — gaya komunikasi yang paling efektif untuk mereka
7. TRIGGER PEMBELIAN — alasan utama mereka membeli buku ini`)}
        outputFormat={t(`1. PERSONA PRIMER
2. PERSONA SEKUNDER
3. PAIN POINTS PEMBACA
4. GOALS & ASPIRASI
5. KEBIASAAN MEMBACA
6. BAHASA & TONE YANG EFEKTIF
7. TRIGGER PEMBELIAN`)}
      />;

    case 'judul-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Generator Judul & Subjudul Buku"
        description="Generate 10+ alternatif judul + subjudul yang menarik, memorable, dan SEO-friendly."
        badge="Populer"
        tips={[
          "Judul terbaik: singkat, kuat, dan langsung menggambarkan manfaat.",
          "Subjudul bertugas menjelaskan apa yang judul janjikan.",
          "Uji judul: apakah orang ingin tahu isinya setelah membaca judul?"
        ]}
        fields={[
          { id: 'konsep', label: 'Konsep / Ide Buku', placeholder: 'Deskripsikan isi dan manfaat utama buku Anda', isTextarea: true },
          { id: 'jenis', label: 'Jenis Buku', placeholder: '', type: 'radio', options: [
            { value: 'Buku Ajar / Modul', label: 'Buku Ajar / Modul' },
            { value: 'Buku Ilmiah Populer', label: 'Buku Ilmiah Populer' },
            { value: 'Panduan Praktis', label: 'Panduan Praktis' },
            { value: 'Monograf', label: 'Monograf' },
            { value: 'Personal Branding', label: 'Personal Branding' },
          ]},
          { id: 'kata_kunci', label: 'Kata Kunci Utama (opsional)', placeholder: 'Kata kunci yang HARUS ada di judul, mis: "digital", "produktivitas", "AI"', isTextarea: false },
        ]}
        taskTemplate={i => t(`Buatkan 12 alternatif judul + subjudul untuk buku berikut:
KONSEP BUKU: ${i.konsep || '—'}
JENIS: ${i.jenis || '—'}
KATA KUNCI: ${i.kata_kunci || '—'}

Format output:
1. [JUDUL] — [Subjudul]
   💡 Alasan: [mengapa judul ini efektif]
   🎯 Cocok untuk: [jenis pembaca/situasi]

Buat 12 pilihan dengan variasi:
- 3 judul akademis/formal
- 3 judul populer/catchy  
- 3 judul berbasis manfaat (how-to)
- 3 judul berbasis pertanyaan/tantangan

Setelah itu, rekomendasikan TOP 3 dan alasannya.`)}
        outputFormat={t(`12 ALTERNATIF JUDUL + SUBJUDUL (dengan analisis)
TOP 3 REKOMENDASI + ALASAN`)}
      />;

    case 'positioning-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Positioning & Keunikan Buku"
        description="Tentukan posisi buku di pasar — kompetitor, proposisi nilai unik, dan argumen mengapa buku ini harus ada."
        tips={[
          "Positioning bukan tentang lebih baik, tapi tentang berbeda.",
          "Analisis 3–5 buku kompetitor — apa yang kurang dari mereka?",
          "USP terkuat: celah nyata di pasar yang buku Anda isi."
        ]}
        fields={[
          { id: 'judul', label: 'Judul / Konsep Buku', placeholder: 'Judul atau konsep buku Anda', isTextarea: false },
          { id: 'kompetitor', label: 'Buku Kompetitor / Serupa (opsional)', placeholder: 'Contoh: "Buku X oleh Y", "Panduan Z", dst.', isTextarea: true },
          { id: 'keunggulan', label: 'Keunggulan yang Anda Rasakan', placeholder: 'Apa yang menurut Anda membuat buku ini lebih dari yang lain?', isTextarea: true },
        ]}
        taskTemplate={i => t(`Bantu saya menetapkan positioning buku berikut di pasar:
BUKU: ${i.judul || '—'}
KOMPETITOR: ${i.kompetitor || 'belum diidentifikasi'}
KEUNGGULAN YANG SAYA RASAKAN: ${i.keunggulan || '—'}

Buatkan analisis positioning lengkap:
1. ANALISIS KOMPETITOR — kekuatan dan kelemahan buku serupa di pasar
2. GAP DI PASAR — apa yang belum ada atau kurang dari buku-buku yang ada
3. UNIQUE SELLING PROPOSITION (USP) — 3 alasan kuat mengapa buku ini berbeda
4. POSITIONING STATEMENT — 1 kalimat tajam yang menempatkan buku ini di pasar
5. ARGUMEN RELEVANSI — mengapa buku ini HARUS ada sekarang (timing)
6. STRATEGI DIFERENSIASI — cara memperkuat perbedaan lewat konten & penyajian`)}
        outputFormat={t(`1. ANALISIS KOMPETITOR
2. GAP DI PASAR
3. UNIQUE SELLING PROPOSITION
4. POSITIONING STATEMENT
5. ARGUMEN RELEVANSI
6. STRATEGI DIFERENSIASI`)}
      />;

    case 'outline-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Outline Lengkap Buku"
        description="Susun kerangka buku menyeluruh — bab, subbab, pokok bahasan, dan alur argumen."
        badge="Inti"
        tips={[
          "Outline yang kuat = 50% naskah sudah selesai.",
          "Setiap bab harus punya satu tujuan spesifik yang clear.",
          "Cek: apakah urutan bab sudah logis dan saling memperkuat?"
        ]}
        fields={[
          { id: 'konsep', label: 'Konsep & Tujuan Buku', placeholder: 'Jelaskan isi, tujuan, dan pembaca target buku Anda', isTextarea: true },
          { id: 'jenis', label: 'Jenis Buku', placeholder: '', type: 'radio', options: [
            { value: 'Buku Ajar / Modul', label: 'Buku Ajar / Modul' },
            { value: 'Buku Ilmiah Populer', label: 'Buku Ilmiah Populer' },
            { value: 'Panduan Praktis', label: 'Panduan Praktis' },
            { value: 'Monograf', label: 'Monograf' },
            { value: 'Buku Personal Branding', label: 'Buku Personal Branding' },
          ]},
          { id: 'jumlah_bab', label: 'Jumlah Bab Target', placeholder: 'Contoh: 8 bab, 10 bab, 12 bab', isTextarea: false },
          { id: 'poin_wajib', label: 'Topik / Poin yang Wajib Ada (opsional)', placeholder: 'Topik atau poin yang harus masuk ke dalam buku', isTextarea: true },
        ]}
        taskTemplate={i => t(`Buatkan outline lengkap untuk buku berikut:
KONSEP & TUJUAN: ${i.konsep || '—'}
JENIS BUKU: ${i.jenis || '—'}
JUMLAH BAB TARGET: ${i.jumlah_bab || '8–12 bab'}
TOPIK WAJIB: ${i.poin_wajib || '—'}

Format outline:
BAB 1: [JUDUL BAB]
Tujuan Bab: [apa yang pembaca pahami/bisa lakukan setelah bab ini]
1.1 [Subbab]
1.2 [Subbab]
1.3 [Subbab]
Pesan Kunci: [1 kalimat inti bab ini]

[lanjutkan untuk semua bab]

PENDAHULUAN:
PENUTUP / KESIMPULAN:
LAMPIRAN (jika relevan):

Setelah outline, tambahkan:
- Logical Flow Analysis: apakah urutan bab sudah optimal?
- Gap Check: adakah topik penting yang terlewat?
- Estimasi Halaman per Bab`)}
        outputFormat={t(`OUTLINE LENGKAP (semua bab + subbab)
LOGICAL FLOW ANALYSIS
GAP CHECK
ESTIMASI HALAMAN PER BAB`)}
      />;

    case 'sinopsis-bab':
      return <GenericGenerator
        toolId={toolId}
        title="Sinopsis per Bab"
        description="Buat sinopsis detail untuk setiap bab — isi, tujuan, poin utama, dan keterhubungan."
        tips={[
          "Sinopsis per bab = blueprint sebelum mulai menulis.",
          "Setiap bab harus terkoneksi: apa yang dijanjikan bab sebelumnya dan apa yang disiapkan untuk bab berikutnya.",
          "Satu bab, satu transformasi kecil — apa yang berubah dari pembaca setelah bab ini?"
        ]}
        fields={[
          { id: 'judul_buku', label: 'Judul & Konsep Buku', placeholder: 'Judul buku dan gambaran umum isinya', isTextarea: false },
          { id: 'bab', label: 'Bab yang Ingin Dibuatkan Sinopsis', placeholder: 'Contoh: Bab 3 — Strategi Digital Marketing untuk UMKM, atau semua bab (cantumkan outline)', isTextarea: true },
        ]}
        taskTemplate={i => t(`Buatkan sinopsis detail untuk bab berikut dari buku "${i.judul_buku || 'tidak disebutkan'}":

BAB / OUTLINE: ${i.bab || '—'}

Untuk setiap bab, buat sinopsis dengan format:
🔷 BAB [X]: [JUDUL]
📌 Tujuan Bab: [apa yang pembaca capai/pahami]
📖 Ringkasan Isi: [2–3 paragraf narasi isi bab]
🔑 3 Poin Utama:
  1. ...
  2. ...
  3. ...
🔗 Koneksi ke Bab Sebelumnya: [...]
🔗 Jembatan ke Bab Berikutnya: [...]
💡 Contoh / Studi Kasus yang Bisa Digunakan: [...]
📏 Estimasi Panjang: [...] halaman`)}
        outputFormat={t(`SINOPSIS LENGKAP PER BAB (dengan semua komponen)`)}
      />;

    case 'flow-bab':
      return <GenericGenerator
        toolId={toolId}
        title="Alur Logis & Keterhubungan Bab"
        description="Audit dan perkuat logical flow antar bab — pastikan narasi mengalir mulus tanpa lompatan logika."
        tips={[
          "Red thread test: cabut satu bab — apakah buku masih masuk akal? Jika ya, bab itu mungkin tidak perlu.",
          "Setiap bab harus menjawab janji dari bab sebelumnya.",
          "Cek: apakah pembaca bisa 'mengikuti perjalanan' tanpa kebingungan?"
        ]}
        fields={[
          { id: 'outline', label: 'Outline / Daftar Bab Buku', placeholder: 'Paste outline atau daftar judul bab beserta deskripsi singkatnya', isTextarea: true },
          { id: 'tujuan_buku', label: 'Tujuan Utama Buku', placeholder: 'Apa transformasi yang ingin dicapai pembaca?', isTextarea: false },
        ]}
        taskTemplate={i => t(`Audit dan analisis logical flow dari outline buku berikut:
OUTLINE: ${i.outline || '—'}
TUJUAN BUKU: ${i.tujuan_buku || '—'}

Lakukan analisis menyeluruh:
1. PETA ALUR — visualisasikan perjalanan narasi dari bab 1 hingga akhir
2. LOGICAL FLOW SCORE — nilai 1–10 untuk keterhubungan antar bab
3. GAP ANALYSIS — bagian yang terasa "loncat" atau kurang transisi
4. REDUNDANSI — topik yang diulang tanpa nilai tambah
5. URUTAN OPTIMAL — apakah ada bab yang perlu dipindah?
6. REKOMENDASI PERBAIKAN — langkah konkret per masalah yang ditemukan
7. CHECKLIST KETERHUBUNGAN — verifikasi setiap bab terhubung ke berikutnya`)}
        outputFormat={t(`1. PETA ALUR NARASI
2. LOGICAL FLOW SCORE + PENJELASAN
3. GAP ANALYSIS
4. REDUNDANSI
5. URUTAN OPTIMAL
6. REKOMENDASI PERBAIKAN
7. CHECKLIST KETERHUBUNGAN`)}
      />;

    case 'draft-bab-lengkap':
      return <GenericGenerator
        toolId={toolId}
        title="Draft Bab Lengkap"
        description="Generate draft bab lengkap dengan pembuka, isi terstruktur per subbab, dan penutup."
        badge="Inti"
        tips={[
          "Beri sinopsis bab + outline subbab untuk hasil paling optimal.",
          "Draft adalah titik awal — tugas Anda adalah memperkaya dengan pengalaman dan data nyata.",
          "Tentukan tone: akademis, populer, percakapan, atau naratif."
        ]}
        fields={[
          { id: 'judul_buku', label: 'Judul Buku', placeholder: 'Judul buku Anda', isTextarea: false },
          { id: 'judul_bab', label: 'Judul Bab & Nomor Bab', placeholder: 'Contoh: Bab 3 — Strategi Pemasaran Digital', isTextarea: false },
          { id: 'subbab', label: 'Daftar Subbab', placeholder: '3.1 Konsep Digital Marketing\n3.2 Platform yang Efektif\n3.3 Pengukuran ROI', isTextarea: true },
          { id: 'tone', label: 'Tone Penulisan', placeholder: '', type: 'radio', options: [
            { value: 'Akademis formal', label: 'Akademis formal' },
            { value: 'Ilmiah populer', label: 'Ilmiah populer' },
            { value: 'Panduan praktis', label: 'Panduan praktis' },
            { value: 'Naratif / storytelling', label: 'Naratif / storytelling' },
          ]},
          { id: 'poin_kunci', label: 'Poin Kunci yang Harus Ada', placeholder: 'Konsep, data, contoh, atau argumen yang wajib masuk ke bab ini', isTextarea: true },
        ]}
        taskTemplate={i => t(`Tulis draft bab lengkap untuk buku "${i.judul_buku || '—'}":

BAB: ${i.judul_bab || '—'}
SUBBAB: ${i.subbab || '—'}
TONE: ${i.tone || 'Ilmiah populer'}
POIN KUNCI: ${i.poin_kunci || '—'}

Tulis draft bab lengkap dengan struktur:
- PEMBUKA BAB (1 paragraf hook yang menarik)
- ISI per subbab (masing-masing 3–5 paragraf)
  * Penjelasan konsep
  * Contoh konkret / ilustrasi
  * Implikasi / penerapan praktis
- PENUTUP BAB (rangkuman + bridge ke bab berikutnya)
- BOX INSIGHT (1 insight penting dalam kotak highlight)

Total target: 1.500–2.500 kata.`)}
        outputFormat={t(`DRAFT BAB LENGKAP (pembuka + isi subbab + penutup + box insight)`)}
      />;

    case 'pembuka-penutup':
      return <GenericGenerator
        toolId={toolId}
        title="Pembuka & Penutup Bab"
        description="Tulis pembuka yang memancing rasa ingin tahu dan penutup yang mengikat pembaca untuk lanjut."
        tips={[
          "Pembuka terbaik: pertanyaan, statistik mengejutkan, atau anekdot singkat.",
          "Penutup bukan ringkasan — tapi jembatan emosional ke bab berikutnya.",
          "Tes pembuka: apakah Anda sendiri ingin terus membaca setelah kalimat pertama?"
        ]}
        fields={[
          { id: 'judul_bab', label: 'Judul & Deskripsi Bab', placeholder: 'Contoh: Bab 4 — Membangun Tim yang Produktif di Era Remote Work', isTextarea: false },
          { id: 'isi_singkat', label: 'Isi Singkat Bab', placeholder: 'Ringkasan 2–3 kalimat tentang isi dan tujuan bab ini', isTextarea: true },
          { id: 'bab_berikutnya', label: 'Bab Berikutnya (opsional)', placeholder: 'Judul bab berikutnya untuk membuat jembatan yang mulus', isTextarea: false },
        ]}
        taskTemplate={i => t(`Tulis pembuka dan penutup bab berikut:
BAB: ${i.judul_bab || '—'}
ISI SINGKAT: ${i.isi_singkat || '—'}
BAB BERIKUTNYA: ${i.bab_berikutnya || '—'}

Buatkan:
A. 3 ALTERNATIF PEMBUKA BAB (masing-masing 1–2 paragraf):
   - Alternatif 1: Berbasis pertanyaan provokatif
   - Alternatif 2: Berbasis statistik / fakta mengejutkan
   - Alternatif 3: Berbasis anekdot / mini-story

B. 3 ALTERNATIF PENUTUP BAB:
   - Alternatif 1: Ringkasan + refleksi
   - Alternatif 2: Challenge / ajakan tindakan
   - Alternatif 3: Bridge ke bab berikutnya (emosional)

Tandai rekomendasi terbaik dengan ⭐.`)}
        outputFormat={t(`3 ALTERNATIF PEMBUKA BAB (dengan rekomendasi terbaik)
3 ALTERNATIF PENUTUP BAB (dengan rekomendasi terbaik)`)}
      />;

    case 'contoh-studi-kasus':
      return <GenericGenerator
        toolId={toolId}
        title="Contoh, Studi Kasus & Latihan Soal"
        description="Perkaya bab dengan contoh konkret, studi kasus, dan soal latihan berbasis Taksonomi Bloom."
        badge="Buku Ajar"
        tips={[
          "Studi kasus nyata > hipotetis, tapi pastikan tidak melanggar privasi.",
          "Latihan soal Bloom: dari C1 (mengingat) hingga C6 (mencipta).",
          "Satu contoh konkret lebih bernilai dari tiga paragraf teori."
        ]}
        fields={[
          { id: 'topik_bab', label: 'Topik / Konsep Bab', placeholder: 'Contoh: Manajemen risiko keuangan UMKM', isTextarea: false },
          { id: 'konteks', label: 'Konteks / Industri', placeholder: 'Contoh: UMKM makanan, startup teknologi, lembaga pendidikan', isTextarea: false },
          { id: 'level_pembaca', label: 'Level Pembaca', placeholder: '', type: 'radio', options: [
            { value: 'Mahasiswa S1', label: 'Mahasiswa S1' },
            { value: 'Mahasiswa S2/S3', label: 'Mahasiswa S2/S3' },
            { value: 'Praktisi / Profesional', label: 'Praktisi / Profesional' },
            { value: 'Umum / Populer', label: 'Umum / Populer' },
          ]},
        ]}
        taskTemplate={i => t(`Buatkan materi pengayaan untuk bab tentang: ${i.topik_bab || '—'}
KONTEKS: ${i.konteks || '—'}
LEVEL PEMBACA: ${i.level_pembaca || '—'}

Hasilkan:
1. CONTOH KONKRET (3 contoh nyata / ilustrasi mudah dipahami)
2. STUDI KASUS (1 studi kasus lengkap dengan format):
   - Latar Belakang
   - Tantangan / Masalah
   - Solusi & Proses
   - Hasil & Pelajaran
   - Pertanyaan Diskusi (3 pertanyaan)
3. LATIHAN SOAL BLOOM (10 soal dengan distribusi):
   - C1 Mengingat: 2 soal
   - C2 Memahami: 2 soal
   - C3 Menerapkan: 2 soal
   - C4 Menganalisis: 2 soal
   - C5-C6 Mengevaluasi/Mencipta: 2 soal
   (Sertakan kunci jawaban singkat)`)}
        outputFormat={t(`1. 3 CONTOH KONKRET
2. 1 STUDI KASUS LENGKAP + PERTANYAAN DISKUSI
3. 10 LATIHAN SOAL BLOOM + KUNCI JAWABAN`)}
      />;

    case 'prakata-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Prakata & Kata Pengantar"
        description="Tulis prakata penulis yang autentik dan kata pengantar akademis — membangun kredibilitas dan koneksi emosional."
        tips={[
          "Prakata = suara penulis — jadilah otentik, jangan terlalu formal.",
          "Kata Pengantar oleh orang lain (misal: pakar) — fokus pada kredibilitas konten.",
          "Jangan ungkap terlalu banyak isi buku di prakata."
        ]}
        fields={[
          { id: 'judul_buku', label: 'Judul Buku', placeholder: 'Judul buku Anda', isTextarea: false },
          { id: 'profil_penulis', label: 'Profil Singkat Penulis', placeholder: 'Jabatan, pengalaman, atau latar belakang relevan penulis', isTextarea: false },
          { id: 'motivasi', label: 'Motivasi Menulis Buku Ini', placeholder: 'Ceritakan mengapa buku ini ditulis, proses di baliknya, atau momen inspirasi', isTextarea: true },
          { id: 'jenis', label: 'Jenis yang Dibutuhkan', placeholder: '', type: 'radio', options: [
            { value: 'Prakata Penulis', label: 'Prakata Penulis' },
            { value: 'Kata Pengantar (oleh tokoh lain)', label: 'Kata Pengantar (oleh tokoh lain)' },
            { value: 'Keduanya', label: 'Keduanya' },
          ]},
        ]}
        taskTemplate={i => t(`Tulis ${i.jenis || 'Prakata Penulis'} untuk buku berikut:
JUDUL BUKU: ${i.judul_buku || '—'}
PROFIL PENULIS: ${i.profil_penulis || '—'}
MOTIVASI: ${i.motivasi || '—'}

${i.jenis === 'Keduanya' ? `Buatkan KEDUANYA:

A. PRAKATA PENULIS (300–500 kata):
- Pembuka personal yang hangat
- Motivasi dan perjalanan menulis buku ini  
- Siapa pembaca yang akan mendapat manfaat
- Ucapan terima kasih
- Harapan penulis

B. KATA PENGANTAR (dari tokoh/pakar, 250–400 kata):
- Konteks akademis/profesional buku ini
- Relevansi dan urgensi topik
- Endorsement terhadap penulis
- Ajakan kepada pembaca` : `Buatkan ${i.jenis || 'Prakata Penulis'} (350–500 kata) yang autentik dan memikat.`}`)}
        outputFormat={t(`PRAKATA / KATA PENGANTAR (siap diedit dan dipersonalisasi)`)}
      />;

    case 'blurb-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Blurb & Sinopsis Penerbit"
        description="Generate blurb back cover yang menjual + sinopsis 200 kata untuk proposal ke penerbit."
        badge="Penting"
        tips={[
          "Blurb = teks back cover — 100–150 kata yang membuat orang HARUS beli.",
          "Formula: HOOK → PROBLEM → PROMISE → CALL TO ACTION.",
          "Sinopsis penerbit: objektif, formal, 150–200 kata."
        ]}
        fields={[
          { id: 'judul', label: 'Judul Buku', placeholder: 'Judul buku Anda', isTextarea: false },
          { id: 'konsep', label: 'Konsep & Isi Buku', placeholder: 'Deskripsi komprehensif isi, tujuan, dan keunikan buku', isTextarea: true },
          { id: 'target', label: 'Target Pembaca', placeholder: 'Siapa yang paling diuntungkan dari buku ini?', isTextarea: false },
        ]}
        taskTemplate={i => t(`Buatkan materi promosi untuk buku berikut:
JUDUL: ${i.judul || '—'}
KONSEP & ISI: ${i.konsep || '—'}
TARGET PEMBACA: ${i.target || '—'}

Hasilkan:
1. BLURB BACK COVER (100–150 kata, formula HOOK → PROBLEM → PROMISE → CTA)
   - Versi A: Emosional / storytelling
   - Versi B: Benefit-driven / langsung ke manfaat

2. SINOPSIS PENERBIT (150–200 kata, tone formal):
   - Gambaran umum buku
   - Pendekatan dan metodologi
   - Keunikan dibanding buku serupa
   - Target pasar

3. TAGLINE (3 alternatif, maks 10 kata)`)}
        outputFormat={t(`1. BLURB BACK COVER (2 versi)
2. SINOPSIS PENERBIT
3. 3 ALTERNATIF TAGLINE`)}
      />;

    case 'glosarium-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Generator Glosarium"
        description="Buat glosarium istilah kunci buku — definisi ringkas, konteks, dan referensi silang."
        tips={[
          "Sertakan istilah teknis, jargon, dan akronim yang digunakan di buku.",
          "Definisi glosarium: ringkas, jelas, dan kontekstual — bukan copy-paste dari kamus.",
          "Referensi silang (lihat juga) membantu pembaca memahami hubungan antar konsep."
        ]}
        fields={[
          { id: 'topik', label: 'Topik / Bidang Buku', placeholder: 'Contoh: Manajemen keuangan, Teknologi blockchain, Pendidikan inklusif', isTextarea: false },
          { id: 'istilah', label: 'Daftar Istilah yang Perlu Didefinisikan', placeholder: 'Cantumkan istilah (satu per baris atau dipisah koma)\nContoh: ROI, likuiditas, manajemen risiko, hedging...', isTextarea: true },
        ]}
        taskTemplate={i => t(`Buatkan glosarium untuk buku tentang ${i.topik || '—'}.

ISTILAH YANG PERLU DIDEFINISIKAN: ${i.istilah || '—'}

Format setiap entri glosarium:
**[ISTILAH]** *(jika ada padanan Indonesia, sebutkan)*
Definisi: [definisi ringkas 1–3 kalimat, kontekstual untuk buku ini]
Contoh penggunaan: [1 kalimat contoh dalam konteks buku]
Lihat juga: [istilah terkait jika ada]

Susun secara alfabetis.
Setelah glosarium, tambahkan DAFTAR SINGKATAN (jika ada akronim).`)}
        outputFormat={t(`GLOSARIUM LENGKAP (alfabetis)
DAFTAR SINGKATAN`)}
      />;

    case 'daftar-pustaka-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Format Daftar Pustaka Buku"
        description="Susun dan format referensi buku sesuai standar APA, Chicago, atau Turabian."
        tips={[
          "APA 7 paling umum untuk buku akademis Indonesia.",
          "Chicago Notes: gunakan catatan kaki + daftar pustaka terpisah.",
          "Selalu cek konsistensi: satu buku, satu gaya sitasi."
        ]}
        fields={[
          { id: 'referensi', label: 'Daftar Referensi (format bebas)', placeholder: 'Paste referensi Anda dalam format apapun — AI akan memformatnya\nContoh:\n- Kotler, Philip. 2016. Marketing Management. Pearson.\n- Artikel jurnal...\n- Website...', isTextarea: true },
          { id: 'gaya', label: 'Gaya Sitasi', placeholder: '', type: 'radio', options: [
            { value: 'APA 7', label: 'APA 7 (paling umum)' },
            { value: 'Chicago', label: 'Chicago / Turabian' },
            { value: 'Harvard', label: 'Harvard' },
            { value: 'IEEE', label: 'IEEE' },
            { value: 'Vancouver', label: 'Vancouver' },
          ]},
        ]}
        taskTemplate={i => t(`Format ulang dan lengkapi daftar referensi berikut menggunakan gaya sitasi ${i.gaya || 'APA 7'}:

REFERENSI: ${i.referensi || '—'}

Tugas:
1. Format setiap referensi sesuai standar ${i.gaya || 'APA 7'} yang ketat
2. Susun secara alfabetis (berdasarkan nama belakang penulis pertama)
3. Tandai referensi yang informasinya kurang lengkap (⚠️) dan sebutkan apa yang hilang
4. Jika ada referensi website, tambahkan format akses tanggal yang benar
5. Setelah daftar pustaka, buat RINGKASAN: jumlah total referensi, komposisi jenis (buku/jurnal/web/dll.), rentang tahun terbit`)}
        outputFormat={t(`DAFTAR PUSTAKA (format ${'' || 'APA 7'}, alfabetis)
REFERENSI YANG PERLU DILENGKAPI (⚠️)
RINGKASAN KOMPOSISI REFERENSI`)}
      />;

    case 'audit-keterbacaan':
      return <GenericGenerator
        toolId={toolId}
        title="Audit Keterbacaan & Konsistensi"
        description="Audit naskah — skor keterbacaan, konsistensi terminologi, keseimbangan bab, dan rekomendasi perbaikan."
        badge="Canggih"
        tips={[
          "Keterbacaan bukan soal 'mudah' — tapi soal efisiensi transfer makna.",
          "Inconsistency terminologi adalah masalah terbesar buku akademik.",
          "Ideal: setiap bab selesai dibaca dalam 20–40 menit (≈4.000–8.000 kata)."
        ]}
        fields={[
          { id: 'naskah', label: 'Sampel Naskah atau Deskripsi Buku', placeholder: 'Paste sampel teks (1–3 paragraf) ATAU jelaskan struktur dan gaya penulisan buku Anda', isTextarea: true },
          { id: 'outline', label: 'Outline / Daftar Bab', placeholder: 'Outline atau daftar bab beserta estimasi panjang halaman', isTextarea: true },
          { id: 'target_pembaca', label: 'Level Pembaca Target', placeholder: '', type: 'radio', options: [
            { value: 'Mahasiswa S1', label: 'Mahasiswa S1' },
            { value: 'Mahasiswa S2/S3', label: 'Mahasiswa S2/S3' },
            { value: 'Praktisi / Profesional', label: 'Praktisi / Profesional' },
            { value: 'Umum / Populer', label: 'Umum / Populer' },
          ]},
        ]}
        taskTemplate={i => t(`Lakukan audit keterbacaan dan konsistensi untuk naskah buku berikut:
SAMPEL / DESKRIPSI: ${i.naskah || '—'}
OUTLINE: ${i.outline || '—'}
TARGET PEMBACA: ${i.target_pembaca || '—'}

Lakukan audit komprehensif:
1. SKOR KETERBACAAN — estimasi Flesch-Kincaid dan penilaian kesesuaian dengan target pembaca (skor 1–10)
2. ANALISIS KALIMAT — rata-rata panjang kalimat, kalimat pasif berlebihan, jargon tanpa penjelasan
3. KONSISTENSI TERMINOLOGI — identifikasi potensi inkonsistensi penamaan/istilah
4. KESEIMBANGAN BAB — apakah distribusi konten antar bab proporsional?
5. CRITICAL ISSUES — 3–5 masalah paling kritis yang perlu segera diperbaiki
6. QUICK WINS — 3–5 perbaikan mudah yang langsung meningkatkan kualitas
7. ROADMAP REVISI — prioritas perbaikan bertahap (R1 → R2 → R3)`)}
        outputFormat={t(`1. SKOR KETERBACAAN
2. ANALISIS KALIMAT
3. KONSISTENSI TERMINOLOGI
4. KESEIMBANGAN BAB
5. CRITICAL ISSUES
6. QUICK WINS
7. ROADMAP REVISI`)}
      />;

    case 'koherensi-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Koherensi & Kelengkapan Buku"
        description="Evaluasi apakah setiap bab memenuhi janjinya di outline — cek gap, redundansi, dan keselarasan tujuan."
        tips={[
          "Koherensi = setiap bagian buku mendukung tujuan utama.",
          "Cek: apakah Bab 1 (pendahuluan) sudah 'berjanji' semua yang Bab terakhir 'tepati'?",
          "Redundansi sering tersembunyi di bab yang ditulis di waktu berbeda."
        ]}
        fields={[
          { id: 'tujuan_buku', label: 'Tujuan Utama & Thesis Buku', placeholder: 'Apa satu kalimat tesis atau tujuan utama buku ini?', isTextarea: false },
          { id: 'outline', label: 'Outline Lengkap dengan Deskripsi Bab', placeholder: 'Outline buku beserta deskripsi singkat tiap bab', isTextarea: true },
        ]}
        taskTemplate={i => t(`Evaluasi koherensi dan kelengkapan buku berikut:
TUJUAN / THESIS BUKU: ${i.tujuan_buku || '—'}
OUTLINE: ${i.outline || '—'}

Lakukan evaluasi menyeluruh:
1. THESIS-CONTENT ALIGNMENT — seberapa konsisten setiap bab mendukung thesis/tujuan utama buku (skor per bab)
2. CONTENT GAP — topik penting yang dijanjikan outline tapi belum tercukupi
3. REDUNDANSI & OVERLAP — konten yang tumpang tindih antar bab
4. KESELARASAN TUJUAN — apakah pembuka dan penutup buku saling "menutup siklus"?
5. CHECKLIST KELENGKAPAN — verifikasi 10 elemen buku yang baik (pendahuluan, kesimpulan, daftar pustaka, dll.)
6. REKOMENDASI FINAL — prioritas 5 perbaikan untuk memperkuat koherensi keseluruhan`)}
        outputFormat={t(`1. THESIS-CONTENT ALIGNMENT (skor per bab)
2. CONTENT GAP
3. REDUNDANSI & OVERLAP
4. KESELARASAN TUJUAN
5. CHECKLIST KELENGKAPAN
6. REKOMENDASI FINAL`)}
      />;

    case 'humanisasi-naskah-buku':
      return <GenericGenerator
        toolId={toolId}
        title="Humanisasi & Originalitas Naskah Buku"
        description="Identifikasi pola teks yang terasa 'robot' dan ubah menjadi tulisan natural, berkarakter, dan orisinal — tanpa mengubah makna."
        badge="Anti-AI Detection"
        tips={[
          "Tanda tulisan AI: kalimat terlalu rapi dan simetris, transisi terlalu halus, tidak ada 'suara' penulis, minim anekdot/pengalaman personal.",
          "Kunci humanisasi: variasi panjang kalimat, pertanyaan retoris, anekdot singkat, frasa khas penulis, dan sesekali kalimat pendek yang 'menohok'.",
          "Untuk buku ajar: pertahankan keakuratan konten — humanisasi pada cara penyampaian, bukan pada fakta."
        ]}
        fields={[
          {
            id: 'teks', label: 'Teks / Paragraf yang Ingin Dihumanisasi',
            placeholder: 'Paste teks dari buku Anda di sini. Bisa 1 paragraf hingga 1 subbab penuh.',
            isTextarea: true,
            hint: 'Semakin panjang teks, semakin detail analisis dan hasilnya.'
          },
          {
            id: 'jenis_buku', label: 'Jenis Buku',
            type: 'select',
            placeholder: '',
            options: [
              { value: 'Buku Populer / Self-help', label: 'Buku Populer / Self-help' },
              { value: 'Buku Ajar / Akademik', label: 'Buku Ajar / Akademik' },
              { value: 'Buku Bisnis / Profesional', label: 'Buku Bisnis / Profesional' },
              { value: 'Buku Motivasi / Pengembangan Diri', label: 'Buku Motivasi / Pengembangan Diri' },
              { value: 'Memoar / Biografi', label: 'Memoar / Biografi' },
            ]
          },
          {
            id: 'gaya_penulis', label: 'Karakter / Gaya Penulis (opsional)',
            placeholder: 'Contoh: hangat dan mengalir seperti bicara ke teman; atau tegas dan to-the-point; atau humoris dengan analogi sehari-hari',
            isTextarea: false,
            hint: 'Deskripsi singkat "suara" penulis yang ingin dipertahankan.'
          },
          {
            id: 'target_pembaca', label: 'Target Pembaca (opsional)',
            placeholder: 'Contoh: dosen muda yang baru mulai menulis buku; atau pengusaha UMKM; atau mahasiswa S1',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Bantu saya mendeteksi dan menghilangkan pola tulisan AI dalam naskah buku berikut, lalu hasilkan versi yang lebih natural dan berkarakter.

JENIS BUKU: ${i.jenis_buku || 'Buku Populer'}
GAYA PENULIS: ${i.gaya_penulis || 'belum ditentukan — gunakan gaya yang natural dan mengalir'}
TARGET PEMBACA: ${i.target_pembaca || 'umum'}

TEKS ASLI:
${i.teks || '—'}

Kerjakan dalam 3 tahap:

---
TAHAP 1 — ANALISIS POLA AI
Identifikasi elemen-elemen berikut dalam teks asli:
• Kalimat yang terlalu "sempurna" dan simetris
• Transisi yang terlalu halus dan formulatif (Furthermore, Moreover, In addition)
• Repetisi pola kalimat (subjek + kata kerja + objek yang terlalu seragam)
• Kurangnya "suara" penulis — tidak ada anekdot, opini personal, atau humor
• Kosakata yang terlalu formal / "textbook-ish" untuk konteks buku ini
• Struktur paragraf yang terlalu rapi (mirip outline)
Sajikan temuan dalam bentuk poin-poin singkat.

---
TAHAP 2 — VERSI HUMANISASI
Tulis ulang teks dengan teknik berikut:
✦ Variasi panjang kalimat — campur kalimat panjang dan pendek secara strategis
✦ Tambahkan 1–2 kalimat pendek yang langsung "menghantam" setelah penjelasan panjang
✦ Sisipkan 1 pertanyaan retoris atau ajakan berpikir
✦ Ganti transisi generik dengan transisi yang lebih conversational
✦ Tambahkan 1 analogi atau contoh konkret dari kehidupan sehari-hari
✦ Sesekali gunakan kalimat "terpotong" yang terasa seperti penulis sedang berpikir keras
✦ Pastikan "suara" penulis terasa konsisten sesuai karakter yang dideskripsikan
✦ Pertahankan 100% akurasi fakta dan informasi — hanya cara penyampaian yang diubah

---
TAHAP 3 — PERBANDINGAN & TIPS
Buat tabel perbandingan singkat:
| Aspek | Teks Asli | Versi Humanisasi |
| Panjang rata-rata kalimat | ... | ... |
| Transisi yang digunakan | ... | ... |
| Tingkat conversational | ... | ... |
| "Suara" penulis | ... | ... |

Berikan 3 tips spesifik untuk paragraf berikutnya agar penulis bisa menerapkan humanisasi secara mandiri.`)}
        outputFormat={t(`TAHAP 1 — ANALISIS POLA AI (deteksi kelemahan)
TAHAP 2 — VERSI HUMANISASI (teks hasil olahan)
TAHAP 3 — TABEL PERBANDINGAN + 3 TIPS MANDIRI`)}
      />;

    case 'pitch-penerbit':
      return <GenericGenerator
        toolId={toolId}
        title="Pitch & Proposal ke Penerbit"
        description="Susun proposal lengkap untuk penerbit — sinopsis, target pasar, analisis kompetitor, dan profil penulis."
        badge="Eksklusif"
        tips={[
          "Penerbit menilai: pasar (siapa yang beli?), konten (apakah berkualitas?), dan penulis (siapa yang menulis?).",
          "Sertakan angka: estimasi pembaca, ukuran pasar, perbandingan kompetitor.",
          "Proposal yang kuat: jelas, ringkas, dan meyakinkan tanpa overselling."
        ]}
        fields={[
          { id: 'judul', label: 'Judul Buku', placeholder: 'Judul dan subjudul buku Anda', isTextarea: false },
          { id: 'profil_penulis', label: 'Profil Penulis', placeholder: 'Jabatan, keahlian, pengalaman, publikasi sebelumnya', isTextarea: true },
          { id: 'konsep', label: 'Konsep & Keunikan Buku', placeholder: 'Deskripsikan isi, pendekatan, dan keunikan buku ini', isTextarea: true },
          { id: 'target_penerbit', label: 'Target Penerbit (opsional)', placeholder: 'Nama penerbit yang dituju, mis: Gramedia, Erlangga, Deepublish, Andi', isTextarea: false },
        ]}
        taskTemplate={i => t(`Buatkan proposal buku profesional untuk dikirim ke penerbit.
JUDUL: ${i.judul || '—'}
PROFIL PENULIS: ${i.profil_penulis || '—'}
KONSEP & KEUNIKAN: ${i.konsep || '—'}
TARGET PENERBIT: ${i.target_penerbit || 'penerbit umum'}

Susun proposal lengkap dengan struktur:
1. RINGKASAN EKSEKUTIF (150 kata — inti buku dalam satu halaman)
2. DESKRIPSI BUKU (300 kata — konsep, pendekatan, keunikan)
3. ANALISIS TARGET PASAR (siapa pembeli, ukuran pasar, tren)
4. ANALISIS KOMPETITOR (3–5 buku serupa, posisi buku ini)
5. OUTLINE BAB (ringkasan outline buku)
6. PROFIL PENULIS (kredensial, expertise, platform)
7. RENCANA PEMASARAN (ide promosi, jaringan, potensi endorser)
8. JADWAL PENYELESAIAN (timeline realistis)
9. SURAT PENGANTAR (1 halaman, tone profesional ke editor)`)}
        outputFormat={t(`PROPOSAL BUKU LENGKAP (9 bagian)
SURAT PENGANTAR KE PENERBIT`)}
      />;

    // ── DOSEN: HIBAH PENELITIAN ───────────────────────────────────────────────

    case 'proposal-hibah':
      return <GenericGenerator
        toolId={toolId}
        title="Proposal Hibah Penelitian"
        description="Susun proposal hibah penelitian DIKTI/BRIN siap submit — dari latar belakang urgensi hingga RAB yang meyakinkan reviewer."
        badge="Mulai di sini"
        tips={[
          "Reviewer hibah membaca ratusan proposal — buat 2 paragraf pertama (urgensi + novelty) yang langsung menarik perhatian.",
          "State of the art yang kuat: tunjukkan 'di sinilah posisi saya di peta keilmuan global' — bukan sekadar daftar referensi.",
          "RAB yang realistis menunjukkan kompetensi peneliti — hindari anggaran terlalu rendah (tidak kredibel) atau terlalu tinggi (tidak efisien)."
        ]}
        fields={[
          {
            id: 'skema', label: 'Skema Hibah',
            type: 'select', placeholder: '',
            options: [
              { value: 'Penelitian Dasar (PD) — DIKTI', label: 'Penelitian Dasar (PD) — DIKTI' },
              { value: 'Penelitian Terapan (PT) — DIKTI', label: 'Penelitian Terapan (PT) — DIKTI' },
              { value: 'Penelitian Pengembangan (PP) — DIKTI', label: 'Penelitian Pengembangan (PP) — DIKTI' },
              { value: 'Penelitian Dasar Kompetitif Nasional (PDKN) — BRIN', label: 'Penelitian Dasar Kompetitif Nasional (PDKN) — BRIN' },
              { value: 'Hibah LPDP — Riset Inovatif-Produktif (RISPRO)', label: 'Hibah LPDP — Riset Inovatif-Produktif (RISPRO)' },
              { value: 'Penelitian Internal Perguruan Tinggi', label: 'Penelitian Internal Perguruan Tinggi' },
              { value: 'Hibah Kolaborasi Internasional', label: 'Hibah Kolaborasi Internasional' },
            ]
          },
          {
            id: 'judul', label: 'Judul Penelitian',
            placeholder: 'Contoh: Pengembangan Model Deteksi Dini Stunting Berbasis Machine Learning pada Data Posyandu di Kabupaten X',
            isTextarea: false,
            hint: 'Judul yang baik: spesifik, mengandung metode/pendekatan, dan target lokus/populasi.'
          },
          {
            id: 'bidang', label: 'Bidang Ilmu & Kluster TKT',
            placeholder: 'Contoh: Kesehatan Masyarakat / TKT 3–4 (Penelitian Terapan)',
            isTextarea: false
          },
          {
            id: 'latar_belakang', label: 'Latar Belakang & Permasalahan',
            placeholder: 'Jelaskan kondisi saat ini, data/fakta yang menunjukkan urgensi, dan gap penelitian yang akan diisi oleh proposal ini.',
            isTextarea: true,
            hint: 'Sertakan data statistik atau fakta empiris yang mendukung urgensi penelitian.'
          },
          {
            id: 'novelty', label: 'Novelty & Kontribusi Keilmuan',
            placeholder: 'Apa yang baru dari penelitian ini? Apa kontribusi terhadap state of the art? Mengapa penelitian ini belum pernah dilakukan?',
            isTextarea: true
          },
          {
            id: 'metode_ringkas', label: 'Pendekatan & Metodologi (ringkas)',
            placeholder: 'Contoh: Mixed methods — kuantitatif (machine learning dengan dataset 5000 balita) + kualitatif (FGD 3 puskesmas). Durasi 2 tahun.',
            isTextarea: false
          },
          {
            id: 'luaran', label: 'Target Luaran Wajib & Tambahan',
            placeholder: 'Contoh: Luaran wajib: 1 artikel jurnal Scopus Q2. Luaran tambahan: prototipe sistem, HKI, buku referensi.',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buatkan proposal hibah penelitian yang komprehensif dan kompetitif untuk skema berikut:

SKEMA: ${i.skema || 'Penelitian Terapan DIKTI'}
JUDUL: ${i.judul || '—'}
BIDANG ILMU / TKT: ${i.bidang || '—'}
LATAR BELAKANG: ${i.latar_belakang || '—'}
NOVELTY: ${i.novelty || '—'}
METODOLOGI: ${i.metode_ringkas || '—'}
LUARAN: ${i.luaran || '—'}

Susun proposal hibah dengan struktur berikut:

1. RINGKASAN EKSEKUTIF (250 kata)
   Sajikan inti proposal: urgensi, novelty, pendekatan, dan luaran dalam satu halaman yang meyakinkan reviewer

2. LATAR BELAKANG & URGENSI (400–500 kata)
   - Kondisi terkini didukung data statistik/fakta empiris
   - Gap antara kondisi ideal dan realita (Das Sollen vs Das Sein)
   - Dampak negatif jika masalah tidak diselesaikan
   - Justifikasi mengapa penelitian ini urgent dilakukan sekarang

3. STATE OF THE ART & PETA JALAN PENELITIAN
   - Ringkasan 5–7 penelitian terkini yang relevan (format tabel: Peneliti, Tahun, Metode, Temuan, Celah)
   - Posisi penelitian ini dalam peta keilmuan (apa yang melengkapi?)
   - Peta jalan (roadmap) penelitian 5 tahun: tahun ini ada di mana?

4. NOVELTY & KONTRIBUSI KEILMUAN
   - Pernyataan novelty yang kuat dan spesifik (teoritis/metodologis/empiris)
   - Kontribusi terhadap pengembangan ilmu
   - Potensi dampak (scientifically dan practically)

5. TUJUAN & PERTANYAAN PENELITIAN
   - 1 tujuan utama + 2–3 tujuan spesifik
   - Research questions yang terukur

6. METODOLOGI PENELITIAN (detail)
   - Paradigma dan pendekatan penelitian
   - Desain dan tahapan penelitian (per tahun jika multitahun)
   - Sumber data, populasi, dan teknik sampling
   - Instrumen dan teknik pengumpulan data
   - Teknik analisis data
   - Indikator keberhasilan per tahap

7. LUARAN PENELITIAN
   - Luaran wajib (sesuai skema)
   - Luaran tambahan dengan timeline realistis
   - Indikator TKT (Tingkat Kesiapan Teknologi) jika relevan

8. JADWAL PENELITIAN (tabel per bulan/kuartal)

9. PERSONALIA PENELITIAN
   - Ketua Peneliti (placeholder: nama, jabatan, keahlian relevan)
   - Anggota Peneliti 1–2
   - Mahasiswa yang dilibatkan

10. GAMBARAN UMUM RAB (dalam tabel kategori)
    Kategori: Honorarium (maks 30%), Bahan habis, Perjalanan, Sewa/jasa, Publikasi`)}
        outputFormat={t(`PROPOSAL HIBAH PENELITIAN LENGKAP (10 bagian)
Siap diedit dan dilengkapi data spesifik peneliti`)}
      />;

    case 'roadmap-penelitian':
      return <GenericGenerator
        toolId={toolId}
        title="Roadmap & State of the Art"
        description="Petakan posisi penelitian Anda dalam roadmap 5 tahun — state of the art, novelty, dan kontribusi keilmuan yang meyakinkan reviewer hibah."
        badge="Wajib Hibah"
        tips={[
          "Roadmap yang kuat menunjukkan bahwa peneliti punya VISI jangka panjang, bukan hanya satu proyek instan.",
          "State of the art bukan sekadar daftar referensi — ini adalah argumen bahwa Anda tahu persis di mana lubang di literatur yang akan Anda isi.",
          "Visualisasikan roadmap: Tahun 1 (fondasi) → Tahun 2 (pengembangan) → Tahun 3 (validasi/implementasi)."
        ]}
        fields={[
          {
            id: 'bidang', label: 'Bidang Penelitian & Topik Utama',
            placeholder: 'Contoh: Kecerdasan Buatan untuk deteksi penyakit tropis di Indonesia',
            isTextarea: false
          },
          {
            id: 'penelitian_sebelumnya', label: 'Penelitian Sebelumnya (track record Anda)',
            placeholder: 'Sebutkan penelitian/publikasi Anda sebelumnya yang relevan. Contoh:\n2022: Penelitian X → publikasi di jurnal Y → temuan Z\n2023: Penelitian A → prototipe B → luaran C',
            isTextarea: true,
            hint: 'Menunjukkan track record memperkuat kredibilitas roadmap.'
          },
          {
            id: 'literatur_terkini', label: 'Literatur / Penelitian Terkini yang Relevan (5–10 judul)',
            placeholder: 'Smith et al. (2023) — topik X — metode Y — temuan Z — gap: ...\nJones (2022) — ...',
            isTextarea: true,
            hint: 'Paste judul/abstrak artikel terkini, AI akan menyusunnya menjadi state of the art yang naratif.'
          },
          {
            id: 'target_penelitian_ini', label: 'Target Penelitian Saat Ini (yang akan dihibahkan)',
            placeholder: 'Apa yang ingin dicapai pada penelitian ini? Apa yang dihasilkan?',
            isTextarea: true
          },
          {
            id: 'visi_5tahun', label: 'Visi Penelitian 5 Tahun ke Depan',
            placeholder: 'Contoh: Tahun 1: bangun dataset, Tahun 2: kembangkan model, Tahun 3: validasi klinis, Tahun 4–5: implementasi nasional + komersialisasi',
            isTextarea: true
          }
        ]}
        taskTemplate={i => t(`Buatkan Roadmap Penelitian dan State of the Art yang komprehensif untuk keperluan proposal hibah:

BIDANG PENELITIAN: ${i.bidang || '—'}
TRACK RECORD PENELITIAN SEBELUMNYA: ${i.penelitian_sebelumnya || '—'}
LITERATUR TERKINI: ${i.literatur_terkini || '—'}
TARGET PENELITIAN INI: ${i.target_penelitian_ini || '—'}
VISI 5 TAHUN: ${i.visi_5tahun || '—'}

Susun dokumen roadmap & state of the art yang siap masuk ke proposal hibah:

1. PETA KEILMUAN (State of the Art)
   a. Narasi state of the art (400–500 kata) — perkembangan terkini bidang ini, siapa pemainnya, di mana konsensus, di mana debat, dan di mana celahnya
   b. Tabel penelitian terdahulu:
   | No | Peneliti (Tahun) | Topik/Judul | Metode | Temuan Kunci | Celah/Keterbatasan |
   c. Analisis gap: theoretical gap, methodological gap, empirical gap, contextual gap
   d. Pernyataan novelty: "Penelitian ini berbeda dari yang ada karena..."

2. ROADMAP PENELITIAN (Peta Jalan)
   a. Narasi roadmap: posisi penelitian ini dalam perjalanan riset peneliti (dari mana, sekarang di mana, ke mana)
   b. Tabel roadmap visual (per tahun):
   | Tahun | Fokus Penelitian | Metode | Luaran | TKT |
   c. Keterkaitan antar penelitian: bagaimana setiap tahap membangun di atas tahap sebelumnya
   d. Highlight penelitian hibah saat ini dalam roadmap keseluruhan

3. KONTRIBUSI KEILMUAN
   - Kontribusi teoritis (pengembangan teori/konsep baru)
   - Kontribusi metodologis (pendekatan/metode baru)
   - Kontribusi empiris (data/temuan baru untuk konteks Indonesia)
   - Kontribusi praktis (manfaat nyata untuk masyarakat/industri/kebijakan)

4. ARGUMEN KELAYAKAN PENELITI
   Narasi singkat track record yang menunjukkan bahwa peneliti MAMPU melaksanakan penelitian ini (berbasis data yang diberikan)`)}
        outputFormat={t(`1. PETA KEILMUAN / STATE OF THE ART (narasi + tabel + gap analysis)
2. ROADMAP PENELITIAN (narasi + tabel per tahun)
3. KONTRIBUSI KEILMUAN (4 dimensi)
4. ARGUMEN KELAYAKAN PENELITI`)}
      />;

    case 'justifikasi-anggaran-hibah':
      return <GenericGenerator
        toolId={toolId}
        title="Justifikasi Anggaran Hibah (RAB)"
        description="Susun Rencana Anggaran Biaya (RAB) yang detail dan terdefensikan — tiap pos disertai justifikasi ilmiah dan harga referensi pasar."
        tips={[
          "RAB yang baik: setiap baris anggaran bisa dijelaskan 'kenapa jumlah ini, kenapa harga ini, kenapa item ini penting untuk penelitian'.",
          "Batas honorarium biasanya 30% dari total — sisanya untuk operasional penelitian (bahan, perjalanan, publikasi, dll.).",
          "Cantumkan harga referensi yang realistis (e-katalog LKPP, harga pasar wajar) — reviewer akan menilai efisiensi anggaran."
        ]}
        fields={[
          {
            id: 'skema', label: 'Skema Hibah & Plafon Anggaran',
            placeholder: 'Contoh: Penelitian Terapan DIKTI, plafon Rp 150.000.000 / tahun (2 tahun)',
            isTextarea: false
          },
          {
            id: 'judul', label: 'Judul Penelitian',
            placeholder: 'Judul penelitian Anda',
            isTextarea: false
          },
          {
            id: 'metodologi', label: 'Metodologi & Kegiatan Utama',
            placeholder: 'Contoh:\n- Survei lapangan ke 10 kabupaten (sampling 500 responden)\n- Pembelian dataset dari BPS\n- Sewa server GPU untuk training model ML (6 bulan)\n- Workshop validasi ahli (2 kali)\n- Uji coba sistem di 3 puskesmas\n- Publikasi artikel Scopus Q2 (open access)',
            isTextarea: true,
            hint: 'Semakin detail kegiatan, semakin akurat dan terdefensikan RAB-nya.'
          },
          {
            id: 'durasi', label: 'Durasi Penelitian',
            type: 'select', placeholder: '',
            options: [
              { value: '1 tahun (12 bulan)', label: '1 tahun (12 bulan)' },
              { value: '2 tahun (24 bulan)', label: '2 tahun (24 bulan)' },
              { value: '3 tahun (36 bulan)', label: '3 tahun (36 bulan)' },
            ]
          },
          {
            id: 'tim', label: 'Jumlah Tim Peneliti',
            placeholder: 'Contoh: 1 ketua + 2 anggota + 2 mahasiswa S2 + 1 mahasiswa S1',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Susun Justifikasi Anggaran Biaya (RAB) yang komprehensif dan terdefensikan untuk penelitian berikut:

SKEMA & PLAFON: ${i.skema || '—'}
JUDUL: ${i.judul || '—'}
METODOLOGI & KEGIATAN: ${i.metodologi || '—'}
DURASI: ${i.durasi || '1 tahun'}
TIM: ${i.tim || '—'}

Buat RAB lengkap dengan struktur kategori standar DIKTI/BRIN:

---
FORMAT OUTPUT:

RINGKASAN ANGGARAN (tabel per kategori):
| Kategori | Tahun 1 (Rp) | Tahun 2 (Rp)* | Total (Rp) | % |

---
RINCIAN PER KATEGORI:

1. HONORARIUM (maks 30% dari total)
   Tabel: | Personil | Jabatan | Bulan | Jam/minggu | Standar/jam | Jumlah |
   Catatan justifikasi: mengapa alokasi jam ini sesuai dengan beban kerja

2. BAHAN HABIS PAKAI & PERALATAN
   Tabel: | Item | Spesifikasi | Volume | Satuan | Harga Satuan | Total |
   Justifikasi: kegunaan setiap item untuk kegiatan penelitian mana

3. PERJALANAN
   Tabel: | Tujuan | Keperluan | Personil | Frekuensi | Satuan | Harga | Total |
   Justifikasi: mengapa perjalanan ini essential (bukan luxury)

4. SEWA/JASA PIHAK KETIGA
   Tabel: | Item | Spesifikasi | Durasi | Harga | Total |
   Justifikasi: mengapa sewa lebih efisien daripada beli

5. BIAYA PUBLIKASI & DISEMINASI
   Tabel: | Kegiatan | Target | Biaya | Justifikasi |
   (APC jurnal Scopus, seminar nasional/internasional, workshop, dll.)

6. OVERHEAD / BIAYA PENGELOLAAN (jika diizinkan skema)

---
NARASI JUSTIFIKASI UMUM (250 kata)
Jelaskan filosofi penyusunan anggaran: bagaimana setiap pos mendukung capaian target luaran, mengapa anggaran ini efisien dan efektif, dan bagaimana alokasi mencerminkan prioritas penelitian.

*Jika multitahun, tampilkan per tahun dengan distribusi yang logis`)}
        outputFormat={t(`RINGKASAN RAB (tabel per kategori + persentase)
RINCIAN 5 KATEGORI (dengan justifikasi per item)
NARASI JUSTIFIKASI UMUM`)}
      />;

    case 'laporan-hibah':
      return <GenericGenerator
        toolId={toolId}
        title="Laporan Kemajuan & Laporan Akhir Hibah"
        description="Generate laporan kemajuan (70%) atau laporan akhir hibah — realisasi anggaran, capaian luaran, dan rencana tindak lanjut sesuai format DIKTI/BRIN."
        tips={[
          "Laporan kemajuan menunjukkan progress nyata — sertakan bukti konkret: draft artikel, data yang sudah dikumpulkan, foto kegiatan.",
          "Jika ada kendala/keterlambatan, laporkan secara jujur disertai solusi — reviewer lebih menghargai transparansi daripada laporan yang 'terlalu sempurna'.",
          "Capaian luaran wajib dilaporkan dengan URL/DOI jika sudah terbit, atau nomor submission jika sedang review."
        ]}
        fields={[
          {
            id: 'jenis_laporan', label: 'Jenis Laporan',
            type: 'select', placeholder: '',
            options: [
              { value: 'Laporan Kemajuan (70%) — Tengah Tahun', label: 'Laporan Kemajuan (70%) — Tengah Tahun' },
              { value: 'Laporan Akhir (100%) — Akhir Tahun', label: 'Laporan Akhir (100%) — Akhir Tahun' },
              { value: 'Laporan Akhir Multitahun — Tahun Terakhir', label: 'Laporan Akhir Multitahun — Tahun Terakhir' },
            ]
          },
          {
            id: 'judul', label: 'Judul Penelitian',
            placeholder: 'Judul penelitian hibah Anda',
            isTextarea: false
          },
          {
            id: 'tujuan_luaran', label: 'Tujuan & Target Luaran yang Dijanjikan di Proposal',
            placeholder: 'Sebutkan tujuan dan luaran yang dijanjikan di proposal awal:\n- Luaran wajib: artikel Scopus Q2\n- Luaran tambahan: prototipe sistem, modul pelatihan\n- Tujuan: mengembangkan model X untuk...',
            isTextarea: true
          },
          {
            id: 'capaian', label: 'Capaian & Progres Nyata Saat Ini',
            placeholder: 'Jelaskan apa yang sudah dicapai:\n- Data: sudah dikumpulkan dari 300/500 responden\n- Artikel: sudah draft, target submit ke jurnal X bulan Agustus\n- Prototipe: sudah versi alpha, sedang uji coba\n- Kegiatan: workshop pertama selesai (25 peserta)',
            isTextarea: true
          },
          {
            id: 'realisasi_anggaran', label: 'Realisasi Anggaran (ringkas)',
            placeholder: 'Contoh: Total anggaran Rp 150 juta. Terserap: Rp 98 juta (65%). Sisa: Rp 52 juta — akan digunakan untuk analisis data, biaya publikasi, dan seminar.',
            isTextarea: false
          },
          {
            id: 'kendala', label: 'Kendala & Solusi (opsional)',
            placeholder: 'Contoh: Pengumpulan data di lapangan terlambat 1 bulan karena akses ke lokasi terbatas. Solusi: menambah enumerator dan memperpanjang periode survei.',
            isTextarea: true
          }
        ]}
        taskTemplate={i => t(`Buatkan ${i.jenis_laporan || 'Laporan Kemajuan'} hibah penelitian yang komprehensif dan sesuai format DIKTI/BRIN:

JUDUL: ${i.judul || '—'}
JENIS LAPORAN: ${i.jenis_laporan || 'Laporan Kemajuan (70%)'}
TUJUAN & LUARAN YANG DIJANJIKAN: ${i.tujuan_luaran || '—'}
CAPAIAN SAAT INI: ${i.capaian || '—'}
REALISASI ANGGARAN: ${i.realisasi_anggaran || '—'}
KENDALA & SOLUSI: ${i.kendala || 'tidak ada kendala signifikan'}

Susun laporan hibah dengan struktur berikut:

1. RINGKASAN EKSEKUTIF (150 kata)
   Capaian utama, status luaran, dan proyeksi penyelesaian

2. PENDAHULUAN
   - Latar belakang singkat (mengapa penelitian ini penting — ringkasan dari proposal)
   - Tujuan penelitian dan pertanyaan penelitian
   - Ruang lingkup penelitian periode pelaporan ini

3. TINJAUAN PUSTAKA TERKINI (singkat, 200 kata)
   Perkembangan literatur terbaru yang relevan sejak proposal diajukan

4. METODOLOGI YANG DILAKSANAKAN
   - Metode yang digunakan (sesuai proposal, atau jelaskan penyesuaian jika ada)
   - Tahapan yang sudah dilaksanakan (✅ selesai / 🔄 sedang berjalan / ⬜ belum dimulai)

5. HASIL DAN PEMBAHASAN
   - Hasil yang sudah diperoleh (data, temuan awal, analisis)
   - Interpretasi hasil awal
   - Perbandingan dengan target/ekspektasi awal

6. CAPAIAN LUARAN (tabel status per luaran)
   | Luaran | Target | Status | Keterangan/Bukti |
   (Wajib dan tambahan)

7. REALISASI ANGGARAN
   Tabel: | Kategori | Anggaran | Realisasi | % | Rencana Penggunaan Sisa |

8. PERMASALAHAN DAN SOLUSI
   Tabel: | No | Masalah | Dampak | Solusi yang Ditempuh | Status |

9. RENCANA KEGIATAN SELANJUTNYA (tabel per bulan)
   Kegiatan yang akan dilakukan hingga akhir periode penelitian

10. KESIMPULAN DAN REKOMENDASI
    - Simpulan capaian periode ini
    - Proyeksi penyelesaian dan pencapaian luaran
    - Rekomendasi untuk keberlanjutan (jika laporan akhir)`)}
        outputFormat={t(`LAPORAN HIBAH LENGKAP (10 bagian)
Siap dilengkapi lampiran: foto kegiatan, draft artikel, bukti luaran`)}
      />;

    // ── DOSEN: PKM ───────────────────────────────────────────────────────────

    case 'proposal-pkm':
      return <GenericGenerator
        toolId={toolId}
        title="Proposal Pengabdian kepada Masyarakat (PKM)"
        description="Buat proposal PKM/pengabmas mono atau multitahun — analisis situasi mitra, metode pelaksanaan, dan target luaran sesuai skema DIKTI."
        badge="Mulai di sini"
        tips={[
          "PKM yang kuat: masalah mitra harus NYATA dan TERUKUR — bukan asumsi. Sertakan data baseline sebelum program.",
          "Metode PKM bukan seminar satu kali — tunjukkan keberlanjutan: pelatihan → pendampingan → evaluasi → mandiri.",
          "Luaran PKM dinilai berdasarkan dampak nyata ke mitra, bukan hanya jumlah kegiatan."
        ]}
        fields={[
          {
            id: 'skema', label: 'Skema PKM',
            type: 'select', placeholder: '',
            options: [
              { value: 'PKM Reguler Mono Tahun — DIKTI', label: 'PKM Reguler Mono Tahun — DIKTI' },
              { value: 'PKM Reguler Multi Tahun — DIKTI', label: 'PKM Reguler Multi Tahun — DIKTI' },
              { value: 'PKM Berbasis Desa/Kawasan — DIKTI', label: 'PKM Berbasis Desa/Kawasan — DIKTI' },
              { value: 'PKM Pemberdayaan Kemitraan Masyarakat (PKM-KM)', label: 'PKM Pemberdayaan Kemitraan Masyarakat (PKM-KM)' },
              { value: 'PKM Internal Perguruan Tinggi', label: 'PKM Internal Perguruan Tinggi' },
            ]
          },
          {
            id: 'judul', label: 'Judul Pengabdian',
            placeholder: 'Contoh: Pemberdayaan Kelompok Ibu PKK Desa X dalam Pengolahan Produk Ikan Lokal Bernilai Ekonomis melalui Teknologi Pengemasan Vakum',
            isTextarea: false
          },
          {
            id: 'profil_mitra', label: 'Profil Mitra & Lokasi',
            placeholder: 'Contoh: Kelompok UMKM pengrajin batik, Desa Y, Kab. Z. Anggota: 25 orang, mayoritas perempuan usia 30–55 tahun, pendapatan rata-rata Rp 1,2 juta/bulan.',
            isTextarea: true,
            hint: 'Semakin spesifik profil mitra, semakin kuat justifikasi pemilihan mitra.'
          },
          {
            id: 'masalah_mitra', label: 'Permasalahan Mitra (data konkret)',
            placeholder: 'Contoh:\n1. Kapasitas produksi rendah: hanya 50 kg/hari vs potensi pasar 200 kg/hari\n2. Pemasaran masih door-to-door, belum memanfaatkan marketplace\n3. Tidak ada pencatatan keuangan — 70% tidak pisahkan keuangan usaha dan pribadi',
            isTextarea: true,
            hint: 'Cantumkan data/angka konkret — hasil observasi, wawancara, atau data sekunder.'
          },
          {
            id: 'solusi', label: 'Solusi & Metode Pelaksanaan',
            placeholder: 'Contoh:\n1. Pelatihan manajemen produksi + pengadaan alat pengemasan vakum\n2. Workshop digital marketing + pendampingan setup toko di Shopee/Tokopedia\n3. Pelatihan pembukuan sederhana (aplikasi BukuKas)',
            isTextarea: true
          },
          {
            id: 'luaran', label: 'Target Luaran',
            placeholder: 'Contoh:\n- Luaran wajib: artikel di jurnal pengabmas ber-ISSN (SINTA 4–6)\n- Luaran tambahan: video edukasi di YouTube, modul pelatihan, peningkatan omzet mitra 30%',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buatkan proposal Pengabdian kepada Masyarakat (PKM) yang komprehensif dan kompetitif:

SKEMA: ${i.skema || 'PKM Reguler Mono Tahun'}
JUDUL: ${i.judul || '—'}
PROFIL MITRA: ${i.profil_mitra || '—'}
PERMASALAHAN MITRA: ${i.masalah_mitra || '—'}
SOLUSI & METODE: ${i.solusi || '—'}
LUARAN: ${i.luaran || '—'}

Susun proposal PKM dengan struktur berikut:

1. RINGKASAN EKSEKUTIF (200 kata)
   Inti program: mitra, masalah, solusi, metode, luaran, dan dampak yang diharapkan

2. ANALISIS SITUASI MITRA (500–600 kata)
   a. Profil mitra lengkap: identitas, lokasi, kapasitas, potensi
   b. Permasalahan mitra (prioritas 3 masalah utama dengan data konkret)
   c. Potensi dan peluang yang bisa dikembangkan
   d. Justifikasi pemilihan mitra: mengapa mitra ini layak dan strategis?

3. PERMASALAHAN MITRA (tabel prioritas)
   | No | Permasalahan | Indikator/Data | Dampak | Prioritas |

4. SOLUSI YANG DITAWARKAN (400 kata)
   - Kesesuaian solusi dengan permasalahan
   - Keunggulan pendekatan tim pengabdi
   - Kompetensi tim yang relevan dengan solusi

5. METODE PELAKSANAAN (600 kata)
   a. Tahapan kegiatan (diagram alir/flow pelaksanaan)
   b. Metode tiap kegiatan:
      - Pelatihan/Workshop: materi, fasilitator, peserta, durasi
      - Pendampingan: frekuensi, metode, indikator kemandirian
      - Evaluasi: instrumen, waktu, kriteria keberhasilan
   c. Peran dan keterlibatan mitra (bukan objek pasif!)
   d. Strategi keberlanjutan program pasca PKM berakhir

6. LUARAN YANG DITARGETKAN (tabel)
   | Luaran | Jenis | Target Kuantitas | Waktu Pencapaian | Indikator Keberhasilan |

7. JADWAL PELAKSANAAN (tabel per bulan/minggu)

8. RENCANA ANGGARAN BIAYA (ringkasan per kategori)
   Kategori: Honorarium, Bahan habis, Perjalanan, Sewa/jasa, Luaran/publikasi

9. TIM PELAKSANA & MITRA (tabel)
   | Nama | Jabatan | Keahlian Relevan | Kontribusi dalam PKM |`)}
        outputFormat={t(`PROPOSAL PKM LENGKAP (9 bagian)
Siap dilengkapi CV tim dan surat dukungan mitra`)}
      />;

    case 'analisis-mitra-pkm':
      return <GenericGenerator
        toolId={toolId}
        title="Analisis Kebutuhan & Profil Mitra PKM"
        description="Susun analisis kebutuhan mitra yang tajam — profil lengkap, identifikasi masalah prioritas, potensi, dan justifikasi pemilihan mitra."
        tips={[
          "Kunjungi mitra sebelum menulis — data primer dari observasi/wawancara jauh lebih kuat dari asumsi.",
          "Gunakan pendekatan SWOT untuk mitra: Strengths, Weaknesses, Opportunities, Threats — ini membuktikan analisis yang sistematis.",
          "Reviewer ingin tahu: 'Mengapa mitra ini? Mengapa bukan mitra lain?' — jawab ini dengan data."
        ]}
        fields={[
          {
            id: 'nama_mitra', label: 'Nama & Jenis Mitra',
            placeholder: 'Contoh: Kelompok Tani "Mekar Jaya", Desa Sukamaju, Kab. Bandung Barat. Jenis: kelompok tani hortikultura.',
            isTextarea: false
          },
          {
            id: 'kondisi_mitra', label: 'Kondisi Mitra Saat Ini (dari observasi/wawancara)',
            placeholder: 'Deskripsikan kondisi faktual mitra:\n- Anggota: 35 orang, aktif 20 orang\n- Produksi: rata-rata 2 ton sayur/bulan\n- Pendapatan rata-rata anggota: Rp 800.000/bulan\n- Pemasaran: tengkulak lokal dengan harga tidak stabil\n- Fasilitas: lahan 5 ha, irigasi terbatas, tidak ada cold storage',
            isTextarea: true
          },
          {
            id: 'masalah', label: 'Permasalahan yang Teridentifikasi',
            placeholder: 'Dari hasil observasi dan wawancara, masalah utama:\n1. Pascapanen: kehilangan hasil 25% karena tidak ada fasilitas pendingin\n2. Pemasaran: ketergantungan pada tengkulak, harga di bawah pasar 40%\n3. SDM: tidak ada yang bisa mengoperasikan mesin pertanian modern',
            isTextarea: true
          },
          {
            id: 'potensi', label: 'Potensi & Peluang Mitra',
            placeholder: 'Contoh:\n- Lahan subur berpotensi 3x lipat hasil jika pascapanen diperbaiki\n- Dekat dengan kota besar (30 km dari Bandung) — akses pasar potensial\n- Ada pasar online lokal yang sudah terkoneksi dengan mitra sejenis',
            isTextarea: true
          }
        ]}
        taskTemplate={i => t(`Susun analisis kebutuhan dan profil mitra PKM yang komprehensif dan berbasis data:

NAMA & JENIS MITRA: ${i.nama_mitra || '—'}
KONDISI MITRA SAAT INI: ${i.kondisi_mitra || '—'}
PERMASALAHAN: ${i.masalah || '—'}
POTENSI & PELUANG: ${i.potensi || '—'}

Hasilkan analisis mitra yang siap masuk ke proposal PKM:

1. PROFIL MITRA LENGKAP
   a. Identitas mitra (nama, lokasi, jenis, legalitas jika ada)
   b. Sejarah singkat dan perkembangan mitra
   c. Struktur organisasi mitra
   d. Kapasitas sumber daya: SDM, SDA, aset, teknologi

2. ANALISIS SITUASI MITRA
   Narasi deskriptif kondisi mitra saat ini (300–400 kata) — menggambarkan situasi secara holistik sebelum program PKM

3. ANALISIS MASALAH PRIORITAS
   a. Pohon masalah: akar masalah → masalah utama → dampak
   b. Tabel prioritasi masalah:
   | No | Masalah | Akar Penyebab | Dampak | Urgensi (1–5) | Feasibilitas Solusi (1–5) | Prioritas |
   c. Justifikasi pemilihan 2–3 masalah prioritas yang akan ditangani

4. ANALISIS SWOT MITRA
   Tabel SWOT:
   | Strengths | Weaknesses |
   | Opportunities | Threats |
   Narasi strategi: SO, WO, ST, WT

5. BASELINE DATA (data kondisi awal sebelum PKM)
   Tabel indikator baseline:
   | Indikator | Kondisi Baseline (sebelum PKM) | Target Setelah PKM | Metode Pengukuran |

6. JUSTIFIKASI PEMILIHAN MITRA
   Mengapa mitra ini (dan bukan yang lain)? Argumen berbasis:
   - Urgensi permasalahan
   - Potensi dampak program
   - Komitmen mitra
   - Kesesuaian dengan kompetensi tim pengabdi
   - Potensi keberlanjutan

7. PROFIL SINGKAT MITRA (untuk cover/halaman identitas proposal)`)}
        outputFormat={t(`1. PROFIL MITRA LENGKAP
2. ANALISIS SITUASI MITRA (narasi)
3. ANALISIS MASALAH PRIORITAS (pohon masalah + tabel)
4. ANALISIS SWOT MITRA
5. BASELINE DATA (tabel indikator)
6. JUSTIFIKASI PEMILIHAN MITRA
7. PROFIL SINGKAT MITRA`)}
      />;

    case 'luaran-pkm':
      return <GenericGenerator
        toolId={toolId}
        title="Generator Luaran PKM"
        description="Bantu rencanakan dan tulis luaran PKM yang kuat — artikel pengabmas, modul pelatihan, video edukasi, atau dokumen HKI."
        badge="Penting"
        tips={[
          "Luaran PKM yang paling dinilai reviewer: artikel di jurnal pengabmas terindeks SINTA + peningkatan kapasitas mitra yang terukur.",
          "Video edukasi di YouTube yang populer (views tinggi) juga bisa jadi luaran tambahan yang menarik.",
          "HKI (Hak Kekayaan Intelektual) — khususnya hak cipta untuk modul/buku — bisa didapatkan relatif cepat dan gratis via Kemenkumham."
        ]}
        fields={[
          {
            id: 'jenis_luaran', label: 'Jenis Luaran yang Ingin Dibuat',
            type: 'select', placeholder: '',
            options: [
              { value: 'Artikel Jurnal Pengabmas (SINTA)', label: 'Artikel Jurnal Pengabmas (SINTA)' },
              { value: 'Modul Pelatihan / Buku Panduan', label: 'Modul Pelatihan / Buku Panduan' },
              { value: 'Naskah Video Edukasi / Tutorial', label: 'Naskah Video Edukasi / Tutorial' },
              { value: 'Dokumen Permohonan HKI (Hak Cipta)', label: 'Dokumen Permohonan HKI (Hak Cipta)' },
              { value: 'Semua luaran di atas (paket lengkap)', label: 'Semua luaran di atas (paket lengkap)' },
            ]
          },
          {
            id: 'judul_pkm', label: 'Judul / Topik Program PKM',
            placeholder: 'Contoh: Pemberdayaan UMKM Batik Tulis melalui Pelatihan Digital Marketing dan Penguatan Merek',
            isTextarea: false
          },
          {
            id: 'capaian_program', label: 'Capaian & Hasil Program PKM',
            placeholder: 'Deskripsikan apa yang sudah dilakukan dan hasilnya:\n- 25 anggota UMKM mengikuti pelatihan digital marketing (3 hari)\n- 15 toko di Shopee/Tokopedia sudah aktif\n- Rata-rata omzet naik 45% dalam 3 bulan\n- Workshop merek berhasil membuat 8 logo dan kemasan baru',
            isTextarea: true
          },
          {
            id: 'target_mitra', label: 'Profil Mitra Singkat',
            placeholder: 'Contoh: 25 pelaku UMKM batik tulis, Desa X, rata-rata pendidikan SMP–SMA',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buatkan luaran PKM berikut berdasarkan data program pengabdian masyarakat:

JENIS LUARAN: ${i.jenis_luaran || 'Artikel Jurnal Pengabmas'}
JUDUL/TOPIK PKM: ${i.judul_pkm || '—'}
CAPAIAN PROGRAM: ${i.capaian_program || '—'}
PROFIL MITRA: ${i.target_mitra || '—'}

${i.jenis_luaran === 'Artikel Jurnal Pengabmas (SINTA)' || i.jenis_luaran === 'Semua luaran di atas (paket lengkap)' ? `
--- ARTIKEL JURNAL PENGABMAS ---
Tulis artikel pengabmas lengkap siap submit dengan struktur:

JUDUL ARTIKEL (informatif, mengandung metode + mitra + lokasi)

ABSTRAK (150–200 kata, structured: Latar Belakang / Tujuan / Metode / Hasil / Kesimpulan)
Keywords: 4–6 kata kunci

1. PENDAHULUAN (400–500 kata)
   - Kondisi mitra sebelum PKM (dengan data baseline)
   - Urgensi program
   - Tujuan artikel/program
   - Kontribusi artikel

2. METODE PELAKSANAAN (300–400 kata)
   - Tahapan program (Assessment → Perencanaan → Pelaksanaan → Evaluasi)
   - Instrumen evaluasi
   - Cara mengukur keberhasilan

3. HASIL DAN PEMBAHASAN (400–500 kata)
   - Capaian kuantitatif (tabel before-after per indikator)
   - Capaian kualitatif (respons mitra, perubahan perilaku)
   - Diskusi: mengapa program berhasil/tantangan yang dihadapi

4. KESIMPULAN & REKOMENDASI (150 kata)

DAFTAR PUSTAKA (10 referensi dalam format APA 7th)
` : ''}

${i.jenis_luaran === 'Modul Pelatihan / Buku Panduan' || i.jenis_luaran === 'Semua luaran di atas (paket lengkap)' ? `
--- MODUL PELATIHAN ---
Susun outline + 2 bab pertama modul pelatihan:

IDENTITAS MODUL:
- Judul, Penulis, Institusi, Tahun
- Deskripsi modul dan cara penggunaan
- Capaian pembelajaran

DAFTAR ISI (outline lengkap modul — 5–8 bab)

BAB 1: PENDAHULUAN (tulis lengkap, 600–800 kata)
- Latar belakang topik
- Tujuan modul
- Petunjuk penggunaan
- Ikon/simbol yang digunakan dalam modul

BAB 2: [Materi Pertama] (tulis lengkap, 800–1000 kata)
- Uraian materi
- Contoh kasus dari konteks mitra
- Latihan/refleksi
- Rangkuman
` : ''}

${i.jenis_luaran === 'Naskah Video Edukasi / Tutorial' || i.jenis_luaran === 'Semua luaran di atas (paket lengkap)' ? `
--- NASKAH VIDEO EDUKASI (5–10 menit) ---
JUDUL VIDEO:
DESKRIPSI YOUTUBE (SEO-friendly, 200 kata):
TAGS/KEYWORDS:

NASKAH LENGKAP:
[SCENE 1 - HOOK, 0:00–0:30]
Visual: ...
Narasi: "..."

[SCENE 2 - MASALAH, 0:30–1:30]
...
(Lanjutkan per scene hingga selesai dengan CTA di akhir)
` : ''}

${i.jenis_luaran === 'Dokumen Permohonan HKI (Hak Cipta)' || i.jenis_luaran === 'Semua luaran di atas (paket lengkap)' ? `
--- DOKUMEN HKI (HAK CIPTA) ---
Susun dokumen permohonan hak cipta untuk modul/buku PKM:

1. URAIAN SINGKAT CIPTAAN (format Kemenkumham)
2. PERNYATAAN KEASLIAN KARYA
3. ABSTRAK KARYA (untuk keperluan pendaftaran)
4. PANDUAN PENGISIAN FORM ONLINE di e-hakcipta.dgip.go.id
` : ''}`)}
        outputFormat={t(`Output disesuaikan dengan jenis luaran yang dipilih:
- Artikel jurnal pengabmas (IMRAD lengkap)
- Modul pelatihan (outline + 2 bab)
- Naskah video edukasi (scene by scene)
- Dokumen HKI (hak cipta)`)}
      />;

    case 'laporan-pkm':
      return <GenericGenerator
        toolId={toolId}
        title="Laporan Akhir PKM"
        description="Generate laporan akhir pengabdian masyarakat — realisasi kegiatan, evaluasi capaian, bukti luaran, dan keberlanjutan program."
        tips={[
          "Lampirkan dokumentasi foto kegiatan yang berkualitas dan representatif — ini bagian penting dari laporan PKM.",
          "Sertakan testimoni mitra (tulisan/kutipan langsung) — ini memberikan bukti kualitatif dampak program.",
          "Laporan PKM yang baik bisa menjadi dasar artikel jurnal pengabmas — manfaatkan data yang sudah ada."
        ]}
        fields={[
          {
            id: 'judul', label: 'Judul Program PKM',
            placeholder: 'Judul program pengabdian masyarakat Anda',
            isTextarea: false
          },
          {
            id: 'tujuan_target', label: 'Tujuan & Target Luaran yang Dijanjikan',
            placeholder: 'Sebutkan tujuan program dan luaran yang dijanjikan di proposal:\n- Tujuan: meningkatkan kapasitas 25 UMKM dalam digital marketing\n- Luaran wajib: artikel di jurnal SINTA 4\n- Luaran tambahan: 20 toko aktif di marketplace, modul pelatihan',
            isTextarea: true
          },
          {
            id: 'kegiatan_terlaksana', label: 'Kegiatan yang Terlaksana',
            placeholder: 'Jelaskan semua kegiatan yang sudah dilakukan:\n- 25 Maret: Workshop digital marketing dasar (25 peserta, 6 jam)\n- 1 April: Pendampingan setup toko online (15 peserta, 3 hari)\n- 15 April: Pelatihan foto produk (20 peserta)\n- 1–30 Mei: Pendampingan mandiri (via WhatsApp group)',
            isTextarea: true
          },
          {
            id: 'hasil_capaian', label: 'Hasil & Capaian (data before-after)',
            placeholder: 'Data capaian konkret:\n- Toko online aktif: 0 → 18 toko\n- Rata-rata omzet: Rp 1,2 juta → Rp 1,8 juta (+50%)\n- Peserta yang bisa foto produk sendiri: 0% → 80%\n- Artikel: submitted ke jurnal X (no. submisi: xxx)',
            isTextarea: true
          },
          {
            id: 'realisasi_anggaran', label: 'Realisasi Anggaran',
            placeholder: 'Contoh: Anggaran total Rp 25.000.000. Terealisasi: Rp 24.150.000 (96,6%). Sisa: Rp 850.000 dikembalikan ke kas.',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buatkan Laporan Akhir Program Pengabdian kepada Masyarakat (PKM) yang komprehensif:

JUDUL PKM: ${i.judul || '—'}
TUJUAN & LUARAN: ${i.tujuan_target || '—'}
KEGIATAN TERLAKSANA: ${i.kegiatan_terlaksana || '—'}
HASIL & CAPAIAN: ${i.hasil_capaian || '—'}
REALISASI ANGGARAN: ${i.realisasi_anggaran || '—'}

Susun laporan akhir PKM dengan struktur standar DIKTI:

1. HALAMAN PENGESAHAN (template placeholder — nama, NIDN, institusi, dst.)

2. RINGKASAN EKSEKUTIF (200 kata)
   Narasi singkat: latar belakang program, tujuan, metode, capaian utama, dan keberlanjutan program

3. PENDAHULUAN
   a. Latar belakang dan analisis situasi mitra (mengapa program ini penting)
   b. Tujuan program dan luaran yang ditargetkan
   c. Manfaat program bagi mitra dan masyarakat luas

4. METODOLOGI PELAKSANAAN
   a. Metode dan pendekatan yang digunakan
   b. Tahapan pelaksanaan program (with timeline aktual vs rencana)
   c. Instrumen evaluasi dan indikator keberhasilan

5. PELAKSANAAN KEGIATAN (narasi + tabel kronologis)
   Tabel kegiatan: | Tanggal | Kegiatan | Peserta | Tempat | Output |

6. HASIL DAN PEMBAHASAN
   a. Capaian per tujuan program
   b. Tabel before-after per indikator:
   | Indikator | Sebelum PKM | Setelah PKM | Perubahan (%) |
   c. Analisis dan interpretasi hasil
   d. Faktor pendukung dan penghambat pelaksanaan

7. CAPAIAN LUARAN (tabel status)
   | Luaran | Jenis | Target | Capaian | Bukti/Keterangan |

8. REALISASI ANGGARAN
   Tabel: | Kategori | Anggaran (Rp) | Realisasi (Rp) | Selisih (Rp) | % |
   Penjelasan penggunaan dan sisa anggaran

9. RENCANA KEBERLANJUTAN PROGRAM
   Bagaimana program ini akan berlanjut setelah hibah berakhir — kemandirian mitra, tindak lanjut, jaringan yang dibangun

10. KESIMPULAN DAN SARAN
    - Simpulan utama (apakah tujuan tercapai?)
    - Saran untuk program PKM serupa di masa depan
    - Rekomendasi untuk mitra

11. DAFTAR PUSTAKA (APA 7th, minimal 10 referensi)

12. LAMPIRAN (daftar yang perlu dilengkapi)
    - Foto dokumentasi kegiatan (deskripsi per foto)
    - Daftar hadir peserta
    - Testimoni/kutipan mitra
    - Bukti luaran (link artikel, screenshot toko, dll.)`)}
        outputFormat={t(`LAPORAN AKHIR PKM LENGKAP (12 bagian)
Siap dilengkapi lampiran: foto kegiatan, daftar hadir, bukti luaran`)}
      />;

    case 'pico-framework':
      return <GenericGenerator
        toolId={toolId}
        title="PICO Framework Builder"
        description="Susun kerangka PICO secara terstruktur — fondasi wajib sebelum memulai SLR atau penelitian klinis/sosial."
        badge="SLR Wajib"
        tips={[
          "PICO = Population, Intervention/Exposure, Comparison, Outcome — kerangka standar pencarian literatur sistematis.",
          "Semakin spesifik PICO Anda, semakin relevan artikel yang ditemukan dan semakin kuat protokol SLR.",
          "Untuk penelitian sosial/pendidikan: ganti 'Intervention' dengan 'Issue/Interest' (PICO → PICOS atau SPIDER)."
        ]}
        fields={[
          {
            id: 'topik', label: 'Topik / Pertanyaan Penelitian Awal',
            placeholder: 'Contoh: Apakah penggunaan media sosial mempengaruhi prestasi akademik mahasiswa?',
            isTextarea: false,
            hint: 'Rumuskan secara singkat apa yang ingin Anda kaji.'
          },
          {
            id: 'population', label: 'Population (P) — Siapa/Apa yang diteliti?',
            placeholder: 'Contoh: Mahasiswa S1 aktif, usia 18–25 tahun, di perguruan tinggi Indonesia',
            isTextarea: false,
            hint: 'Karakteristik spesifik populasi/subjek penelitian Anda.'
          },
          {
            id: 'intervention', label: 'Intervention/Exposure (I) — Apa intervensi/paparannya?',
            placeholder: 'Contoh: Penggunaan media sosial (Instagram, TikTok, X) lebih dari 3 jam per hari',
            isTextarea: false,
            hint: 'Intervensi (eksperimen), paparan (observasional), atau isu utama yang dikaji.'
          },
          {
            id: 'comparison', label: 'Comparison (C) — Pembanding (bisa dikosongkan)',
            placeholder: 'Contoh: Mahasiswa yang penggunaan media sosialnya kurang dari 1 jam per hari / tidak ada pembanding',
            isTextarea: false,
            hint: 'Kelompok kontrol atau kondisi pembanding. Tulis "tidak ada" jika tidak relevan.'
          },
          {
            id: 'outcome', label: 'Outcome (O) — Apa yang diukur?',
            placeholder: 'Contoh: Indeks Prestasi Kumulatif (IPK), tingkat konsentrasi belajar, prokrastinasi akademik',
            isTextarea: false,
            hint: 'Variabel hasil atau dampak yang ingin diketahui.'
          },
          {
            id: 'study_design', label: 'Jenis Studi yang Dicari (opsional)',
            placeholder: 'Contoh: RCT, systematic review, cohort study, studi kualitatif, mixed methods',
            isTextarea: false,
            hint: 'Tambahkan S (Study design) untuk membentuk PICOS.'
          }
        ]}
        taskTemplate={i => t(`Bantu saya menyusun PICO Framework yang komprehensif untuk penelitian berikut:

TOPIK: ${i.topik || '—'}
P (Population): ${i.population || '—'}
I (Intervention/Exposure): ${i.intervention || '—'}
C (Comparison): ${i.comparison || 'tidak ada pembanding'}
O (Outcome): ${i.outcome || '—'}
S (Study Design, jika ada): ${i.study_design || 'semua desain'}

Tugas yang harus dikerjakan:
1. PICO TABLE — sajikan dalam tabel Markdown yang rapi (kolom: Elemen | Keterangan | Kata Kunci Pencarian)
2. CLINICAL/RESEARCH QUESTION — rumuskan pertanyaan penelitian formal berbasis PICO dalam 1–2 kalimat (gaya FINER criteria: Feasible, Interesting, Novel, Ethical, Relevant)
3. SEARCH STRING BUILDER — buat Boolean search string siap pakai untuk:
   a. PubMed / MEDLINE
   b. Google Scholar
   c. Scopus / Web of Science
   d. Semantic Scholar
   (Gunakan MeSH terms + sinonim + operator AND/OR/NOT dengan tanda kutip dan tanda kurung yang benar)
4. VARIASI PICO — sarankan 2–3 variasi PICO yang bisa memperluas atau mempersempit scope pencarian
5. CHECKLIST KUALITAS PICO — evaluasi kelengkapan dan kejelasan setiap elemen (✅ Baik / ⚠️ Perlu diperjelas / ❌ Tidak jelas) + rekomendasi perbaikan`)}
        outputFormat={t(`1. PICO TABLE (tabel Markdown)
2. RESEARCH QUESTION FORMAL
3. SEARCH STRINGS (4 database)
4. VARIASI PICO (2–3 alternatif)
5. CHECKLIST KUALITAS PICO`)}
      />;

    case 'prisma-protocol':
      return <GenericGenerator
        toolId={toolId}
        title="PRISMA Protocol Generator"
        description="Generate protokol pencarian SLR lengkap berbasis PRISMA 2020 — search string, database target, kriteria inklusi/eksklusi, dan narasi flow diagram."
        badge="SLR Wajib"
        tips={[
          "PRISMA 2020 = Preferred Reporting Items for Systematic Reviews and Meta-Analyses — standar internasional pelaporan SLR.",
          "Protokol yang baik harus dapat direplikasi: orang lain mengikuti protokol Anda dan menemukan artikel yang sama.",
          "Daftarkan protokol SLR Anda di PROSPERO (prospero.york.ac.uk) sebelum mulai — meningkatkan kredibilitas dan mencegah duplikasi."
        ]}
        fields={[
          {
            id: 'judul_slr', label: 'Judul SLR yang Direncanakan',
            placeholder: 'Contoh: Efektivitas Gamifikasi terhadap Motivasi Belajar Mahasiswa: Systematic Literature Review',
            isTextarea: false,
            hint: 'Judul lengkap artikel SLR Anda.'
          },
          {
            id: 'pertanyaan_penelitian', label: 'Pertanyaan Penelitian (Research Question)',
            placeholder: 'Contoh: Apakah gamifikasi secara signifikan meningkatkan motivasi belajar mahasiswa dibandingkan metode konvensional?',
            isTextarea: true,
            hint: 'Bisa dari PICO Framework atau rumusan masalah langsung.'
          },
          {
            id: 'rentang_tahun', label: 'Rentang Tahun Publikasi',
            placeholder: 'Contoh: 2015–2024',
            isTextarea: false,
            hint: 'Batasi rentang waktu untuk menjaga relevansi literatur.'
          },
          {
            id: 'bahasa', label: 'Bahasa Artikel yang Diinklusi',
            placeholder: 'Contoh: Bahasa Inggris dan Bahasa Indonesia',
            isTextarea: false
          },
          {
            id: 'database', label: 'Database Pencarian yang Direncanakan',
            placeholder: 'Contoh: Scopus, Web of Science, Google Scholar, ERIC, PubMed',
            isTextarea: false,
            hint: 'Minimal 3 database untuk SLR yang komprehensif.'
          },
          {
            id: 'kata_kunci', label: 'Kata Kunci Utama (dari PICO atau topik)',
            placeholder: 'Contoh: gamification, motivation, higher education, learning outcomes',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buatkan protokol SLR lengkap berbasis PRISMA 2020 untuk penelitian berikut:

JUDUL SLR: ${i.judul_slr || '—'}
PERTANYAAN PENELITIAN: ${i.pertanyaan_penelitian || '—'}
RENTANG TAHUN: ${i.rentang_tahun || '—'}
BAHASA: ${i.bahasa || 'Inggris dan Indonesia'}
DATABASE: ${i.database || '—'}
KATA KUNCI: ${i.kata_kunci || '—'}

Susun protokol SLR yang komprehensif:

1. ABSTRAK PROTOKOL
   - Latar belakang & justifikasi SLR
   - Tujuan & pertanyaan penelitian
   - Metode ringkas

2. SEARCH STRATEGY
   a. Boolean search string lengkap per database (dengan MeSH terms, sinonim, operator AND/OR/NOT, wildcard *)
   b. Strategi pencarian gray literature (tesis, laporan, konferensi)
   c. Panduan citation tracking (forward + backward)

3. KRITERIA INKLUSI & EKSKLUSI
   Sajikan dalam tabel 2 kolom:
   | Dimensi | Kriteria Inklusi | Kriteria Eksklusi |
   (dimensi: jenis studi, populasi, intervensi, outcome, bahasa, tahun, aksesibilitas)

4. PROSES SCREENING (PRISMA FLOW)
   a. Tahap 1: Identifikasi — deskripsi pencarian database + de-duplikasi
   b. Tahap 2: Screening judul/abstrak — panduan & tool yang direkomendasikan (Rayyan, Covidence, ASReview)
   c. Tahap 3: Eligibility full-text — panduan penilaian kelayakan
   d. Tahap 4: Included — narasi artikel final

5. EKSTRAKSI DATA
   Template tabel ekstraksi data (kolom: Author, Year, Country, Study Design, Sample, Intervention, Outcome Measures, Key Findings, Quality Score)

6. PENILAIAN KUALITAS STUDI
   Rekomendasikan alat penilaian yang sesuai (CASP, JBI, Cochrane RoB, Newcastle-Ottawa) + rubrik singkat

7. NARASI FLOW DIAGRAM PRISMA 2020
   Tuliskan narasi lengkap flow diagram dengan placeholder angka:
   - Identification: [X] records identified from databases, [X] from other sources
   - Screening: [X] records screened, [X] excluded
   - Eligibility: [X] full-text assessed, [X] excluded with reasons
   - Included: [X] studies included

8. RENCANA SINTESIS & ANALISIS
   Pendekatan sintesis yang direkomendasikan (narrative synthesis / meta-analysis / thematic synthesis) beserta justifikasi`)}
        outputFormat={t(`1. ABSTRAK PROTOKOL
2. SEARCH STRATEGY (string per database)
3. KRITERIA INKLUSI/EKSKLUSI (tabel)
4. PROSES SCREENING (PRISMA FLOW)
5. TEMPLATE EKSTRAKSI DATA
6. PENILAIAN KUALITAS STUDI
7. NARASI FLOW DIAGRAM PRISMA 2020
8. RENCANA SINTESIS & ANALISIS`)}
      />;

    case 'skrining-abstrakt':
      return <GenericGenerator
        toolId={toolId}
        title="Inklusi/Eksklusi & Screening Abstrak"
        description="Paste judul + abstrak artikel — AI nilai INCLUDE / EXCLUDE / UNCERTAIN dengan alasan dan matriks keputusan siap masuk laporan PRISMA."
        badge="SLR Baru"
        tips={[
          "Screening dilakukan secara blind (independen) oleh 2 reviewer — gunakan tool ini untuk check konsistensi atau reviewer pertama.",
          "Artikel 'UNCERTAIN' harus didiskusikan oleh kedua reviewer atau diputuskan oleh reviewer ketiga.",
          "Catat semua artikel yang dieksklusi beserta alasannya — ini wajib dilaporkan di PRISMA flow diagram."
        ]}
        fields={[
          {
            id: 'kriteria_inklusi', label: 'Kriteria Inklusi SLR Anda',
            placeholder: 'Contoh:\n- Studi empiris (kuantitatif/kualitatif/mixed methods)\n- Subjek: mahasiswa perguruan tinggi\n- Intervensi: gamifikasi berbasis digital\n- Outcome: motivasi belajar yang terukur\n- Dipublikasikan 2015–2024\n- Full-text tersedia',
            isTextarea: true,
            hint: 'Salin kriteria inklusi dari protokol PRISMA Anda.'
          },
          {
            id: 'kriteria_eksklusi', label: 'Kriteria Eksklusi SLR Anda',
            placeholder: 'Contoh:\n- Review artikel, editorial, opini\n- Subjek: siswa SD/SMP/SMA\n- Tidak ada ukuran outcome yang jelas\n- Full-text tidak dapat diakses',
            isTextarea: true,
            hint: 'Salin kriteria eksklusi dari protokol PRISMA Anda.'
          },
          {
            id: 'artikel', label: 'Daftar Artikel yang Akan Di-screening',
            placeholder: 'Format per artikel:\n[1] Judul: ...\nAbstrak: ...\n\n[2] Judul: ...\nAbstrak: ...\n\n(Bisa paste 1–20 artikel sekaligus)',
            isTextarea: true,
            hint: 'Paste judul dan abstrak. AI akan menilai setiap artikel secara individual.'
          }
        ]}
        taskTemplate={i => t(`Lakukan screening artikel berikut menggunakan kriteria inklusi/eksklusi SLR saya.

KRITERIA INKLUSI:
${i.kriteria_inklusi || '—'}

KRITERIA EKSKLUSI:
${i.kriteria_eksklusi || '—'}

ARTIKEL YANG AKAN DI-SCREENING:
${i.artikel || '—'}

Untuk setiap artikel, lakukan penilaian dengan format berikut:

---
[Nomor Artikel] JUDUL ARTIKEL
**Keputusan: ✅ INCLUDE / ❌ EXCLUDE / ⚠️ UNCERTAIN**
**Alasan:** [1–2 kalimat spesifik mengacu pada kriteria]
**Kriteria yang dipenuhi:** [daftar kriteria inklusi yang terpenuhi]
**Kriteria yang dilanggar (jika ada):** [daftar kriteria eksklusi atau inklusi yang tidak terpenuhi]
---

Setelah semua artikel, berikan:

MATRIKS KEPUTUSAN PRISMA (tabel ringkas):
| No | Judul (disingkat) | Keputusan | Alasan Utama |

STATISTIK SCREENING:
- Total artikel di-screening: X
- INCLUDE: X artikel
- EXCLUDE: X artikel
- UNCERTAIN: X artikel (perlu diskusi reviewer)

CATATAN UNTUK LAPORAN PRISMA:
Alasan eksklusi per kategori (untuk tabel reasons for exclusion di PRISMA flow diagram)`)}
        outputFormat={t(`PENILAIAN PER ARTIKEL (INCLUDE/EXCLUDE/UNCERTAIN + alasan)
MATRIKS KEPUTUSAN PRISMA (tabel)
STATISTIK SCREENING
CATATAN UNTUK LAPORAN PRISMA`)}
      />;

    case 'slr-ke-artikel':
      return <GenericGenerator
        toolId={toolId}
        title="Konverter Tabel SLR → Artikel Jurnal SLR"
        description="Masukkan data tabel sintesis SLR — AI generate artikel SLR lengkap (IMRAD) siap submit ke jurnal."
        badge="SLR Eksklusif"
        tips={[
          "Artikel SLR biasanya lebih mudah diterima jurnal karena kontribusinya jelas: mensintesis pengetahuan yang ada.",
          "Kunci artikel SLR yang kuat: sintesis yang kritis (bukan sekadar rangkuman), identifikasi gap yang jelas, dan implikasi praktis.",
          "Target jurnal SLR: jurnal dengan kata 'Review', 'Systematic', atau jurnal umum bidang Anda yang menerima review article."
        ]}
        fields={[
          {
            id: 'topik', label: 'Topik & Pertanyaan Penelitian SLR',
            placeholder: 'Contoh: Efektivitas gamifikasi terhadap motivasi belajar mahasiswa (2015–2024). RQ: Apakah gamifikasi secara signifikan meningkatkan motivasi belajar?',
            isTextarea: true,
            hint: 'Sertakan rentang tahun dan pertanyaan penelitian utama.'
          },
          {
            id: 'metode_prisma', label: 'Ringkasan Metode PRISMA (jumlah artikel)',
            placeholder: 'Contoh: Pencarian di Scopus, WoS, Google Scholar. Ditemukan 847 artikel → setelah de-duplikasi 612 → screening judul/abstrak tersisa 89 → full-text eligibility 43 → final included 28 artikel.',
            isTextarea: true,
            hint: 'Paste narasi PRISMA flow Anda atau angka tiap tahap.'
          },
          {
            id: 'tabel_sintesis', label: 'Data Tabel Sintesis Literatur',
            placeholder: 'Paste tabel sintesis Anda. Format bebas:\nSmith (2020) | RCT | 120 mahasiswa | Duolingo gamifikasi | IPK naik 0.3 | p<0.05 | signifikan\nJones (2021) | Quasi-exp | 85 siswa | Kahoot | Motivasi +15% | p<0.01 | signifikan\n...',
            isTextarea: true,
            hint: 'Paste tabel dari Excel/Word. Semakin lengkap data, semakin kaya artikel yang dihasilkan.'
          },
          {
            id: 'target_jurnal', label: 'Target Jurnal Submission (opsional)',
            placeholder: 'Contoh: Education and Information Technologies (Scopus Q1), atau jurnal SINTA 2 bidang pendidikan',
            isTextarea: false,
            hint: 'Membantu AI menyesuaikan gaya penulisan dan kedalaman analisis.'
          },
          {
            id: 'bahasa_output', label: 'Bahasa Artikel Output',
            type: 'select',
            placeholder: '',
            options: [
              { value: 'Bahasa Inggris (Internasional)', label: 'Bahasa Inggris (Internasional)' },
              { value: 'Bahasa Indonesia (Jurnal Nasional)', label: 'Bahasa Indonesia (Jurnal Nasional)' },
              { value: 'Bilingual (Inggris + abstrak Indonesia)', label: 'Bilingual (Inggris + abstrak Indonesia)' }
            ]
          }
        ]}
        taskTemplate={i => t(`Buatkan artikel jurnal SLR lengkap dan siap submit berdasarkan data berikut:

TOPIK & PERTANYAAN PENELITIAN:
${i.topik || '—'}

METODE PRISMA:
${i.metode_prisma || '—'}

DATA TABEL SINTESIS:
${i.tabel_sintesis || '—'}

TARGET JURNAL: ${i.target_jurnal || 'jurnal akademik umum'}
BAHASA OUTPUT: ${i.bahasa_output || 'Bahasa Inggris'}

Tulis artikel SLR lengkap dengan struktur IMRAD berikut:

---
TITLE
[Judul artikel yang informatif dan menarik — sertakan "Systematic Literature Review" atau "Systematic Review"]

AUTHORS & AFFILIATION PLACEHOLDER
[Author Name(s) | Institution | Email]

ABSTRACT (250–300 kata, structured: Background / Objective / Methods / Results / Conclusion / Keywords)

---
1. INTRODUCTION (600–800 kata)
   - Latar belakang dan urgensi topik
   - State of the art: apa yang sudah diketahui dan apa yang masih kosong
   - Research gap yang diisi oleh SLR ini
   - Tujuan dan pertanyaan penelitian
   - Kontribusi artikel ini terhadap literatur

2. METHODS (400–500 kata)
   - Protocol registration (PROSPERO jika ada)
   - Eligibility criteria (PICO/SPIDER framework)
   - Information sources & search strategy (database + search string utama)
   - Study selection process (dengan angka PRISMA)
   - Data extraction & quality assessment
   - Synthesis approach (narrative/thematic/meta-analytic)
   - PRISMA flow diagram narasi

3. RESULTS (600–900 kata, sesuai data sintesis yang diberikan)
   - Karakteristik studi yang diinklusi (tabel ringkas: author, year, country, design, sample, intervention, outcome)
   - Quality assessment summary
   - Temuan per tema/kategori (identifikasi 2–4 tema utama dari data sintesis)
   - Pola dan tren lintas studi

4. DISCUSSION (500–700 kata)
   - Interpretasi temuan utama dikaitkan dengan literatur
   - Penjelasan hasil yang konsisten dan yang tidak konsisten
   - Implikasi teoritis dan praktis
   - Keterbatasan SLR (publication bias, language bias, heterogenitas studi)
   - Agenda penelitian ke depan

5. CONCLUSION (150–200 kata)
   - Jawaban langsung atas pertanyaan penelitian
   - Implikasi utama untuk praktisi dan pembuat kebijakan
   - Rekomendasi penelitian lanjutan

REFERENCES
[10–15 referensi kunci dalam format APA 7th — gunakan referensi dari tabel sintesis + literatur metodologi SLR/PRISMA]

---
COVER LETTER SINGKAT (untuk editor jurnal, 150 kata)`)}
        outputFormat={t(`ARTIKEL JURNAL SLR LENGKAP (IMRAD):
- Title & Abstract bilingual
- Introduction (gap + tujuan)
- Methods (PRISMA + search strategy)
- Results (tabel + temuan per tema)
- Discussion (interpretasi + implikasi)
- Conclusion
- References
COVER LETTER EDITOR`)}
      />;

    // ── DOSEN: PENGAJARAN & ADMINISTRASI AKADEMIK ────────────────────────────

    case 'rps-generator':
      return <GenericGenerator
        toolId={toolId}
        title="Generator RPS (Rencana Pembelajaran Semester)"
        description="Susun RPS lengkap sesuai KKNI/OBE — CLO/CPMK, silabus 16 minggu, metode, penilaian, dan daftar pustaka. Siap upload ke SISTER atau SIAKAD."
        badge="Populer"
        tips={[
          "RPS berbasis OBE (Outcome-Based Education): mulai dari CLO (Course Learning Outcome), lalu turunkan ke materi dan aktivitas — bukan sebaliknya.",
          "CPMK yang baik harus SMART: Specific, Measurable, Achievable, Relevant, Time-bound — dan bisa diverifikasi lewat asesmen.",
          "Sertakan metode pembelajaran aktif (diskusi, case study, project-based) — ini yang membedakan RPS biasa dengan RPS berkualitas."
        ]}
        fields={[
          {
            id: 'matkul', label: 'Nama Mata Kuliah & Kode',
            placeholder: 'Contoh: Metodologi Penelitian (MK-301)',
            isTextarea: false
          },
          {
            id: 'program_studi', label: 'Program Studi & Jenjang',
            placeholder: 'Contoh: Manajemen, S1 — Fakultas Ekonomi & Bisnis',
            isTextarea: false
          },
          {
            id: 'sks', label: 'Jumlah SKS & Semester',
            placeholder: 'Contoh: 3 SKS — Semester 5',
            isTextarea: false
          },
          {
            id: 'clo', label: 'Capaian Pembelajaran Lulusan (CPL) yang Didukung',
            placeholder: 'CPL yang relevan dari profil lulusan prodi:\nCPL-1: Mampu mengidentifikasi masalah penelitian...\nCPL-2: Mampu menyusun proposal penelitian...',
            isTextarea: true,
            hint: 'Salin dari dokumen kurikulum prodi Anda. Jika tidak ada, tuliskan kemampuan yang ingin dicapai.'
          },
          {
            id: 'deskripsi', label: 'Deskripsi Singkat Mata Kuliah',
            placeholder: 'Mata kuliah ini membekali mahasiswa dengan pemahaman tentang...',
            isTextarea: true
          },
          {
            id: 'topik_utama', label: 'Topik/Materi Utama yang Harus Dicakup',
            placeholder: 'Contoh:\n1. Pengantar metodologi penelitian\n2. Jenis-jenis penelitian\n3. Formulasi masalah dan RQ\n4. Tinjauan pustaka\n5. Desain penelitian\n6. Populasi dan sampling\n...',
            isTextarea: true,
            hint: 'Sebutkan 10–16 topik utama. AI akan menyusunnya menjadi silabus 16 minggu.'
          },
          {
            id: 'metode_preferensi', label: 'Metode Pembelajaran yang Diinginkan',
            type: 'select', placeholder: '',
            options: [
              { value: 'Kombinasi: ceramah + diskusi + case study + proyek', label: 'Kombinasi: ceramah + diskusi + case study + proyek' },
              { value: 'Problem-Based Learning (PBL) dominan', label: 'Problem-Based Learning (PBL) dominan' },
              { value: 'Project-Based Learning (PjBL) dominan', label: 'Project-Based Learning (PjBL) dominan' },
              { value: 'Flipped Classroom', label: 'Flipped Classroom' },
              { value: 'Ceramah + diskusi (konvensional)', label: 'Ceramah + diskusi (konvensional)' },
            ]
          }
        ]}
        taskTemplate={i => t(`Susun RPS (Rencana Pembelajaran Semester) yang lengkap, modern, dan sesuai standar DIKTI/KKNI/OBE:

MATA KULIAH: ${i.matkul || '—'}
PROGRAM STUDI / JENJANG: ${i.program_studi || '—'}
SKS / SEMESTER: ${i.sks || '—'}
CPL YANG DIDUKUNG: ${i.clo || '—'}
DESKRIPSI MATKUL: ${i.deskripsi || '—'}
TOPIK UTAMA: ${i.topik_utama || '—'}
METODE PEMBELAJARAN: ${i.metode_preferensi || 'Kombinasi'}

Susun RPS lengkap dengan format berikut:

═══════════════════════════════════════════
RENCANA PEMBELAJARAN SEMESTER (RPS)
═══════════════════════════════════════════

IDENTITAS MATA KULIAH
| Nama Mata Kuliah | ${i.matkul || '...'} |
| Kode MK | ... |
| SKS | ${i.sks || '...'} |
| Semester | ... |
| Program Studi | ${i.program_studi || '...'} |
| Dosen Pengampu | [Nama Dosen] |

---

CAPAIAN PEMBELAJARAN LULUSAN (CPL) YANG DIBEBANKAN

[Tulis CPL dari data input]

---

CAPAIAN PEMBELAJARAN MATA KULIAH (CPMK)

CPMK-1: [...]
CPMK-2: [...]
CPMK-3: [...]
CPMK-4: [...]
(4–6 CPMK, berbasis taksonomi Bloom C2–C6, selaras dengan CPL)

---

DESKRIPSI MATA KULIAH (100–150 kata)

---

PENILAIAN

Tabel komponen penilaian:
| Komponen | Bobot | CPMK yang Diukur | Keterangan |
| Kehadiran & Partisipasi | 10% | Semua | ... |
| Tugas/Kuis | 20% | ... | ... |
| UTS | 30% | CPMK 1–3 | ... |
| UAS/Proyek Akhir | 40% | CPMK 4–6 | ... |

Skala penilaian:
A (≥85), AB (80–84), B (75–79), BC (70–74), C (65–69), D (55–64), E (<55)

---

SILABUS 16 MINGGU

| Minggu | CPMK | Sub-CPMK | Bahan Kajian / Materi | Metode Pembelajaran | Aktivitas Mahasiswa | Waktu (menit) | Penilaian | Referensi |
|--------|------|----------|----------------------|--------------------|--------------------|----------------|-----------|-----------|
| 1 | ... | ... | Kontrak Kuliah + Pengantar Mata Kuliah | Ceramah + tanya jawab | Diskusi orientasi | 150 | Partisipasi | - |
| 2 | ... | ... | [materi sesuai topik] | ... | ... | 150 | ... | ... |
(Isi semua 16 minggu — Minggu 8 = UTS, Minggu 16 = UAS)

---

DAFTAR REFERENSI

Wajib (3–5 buku/artikel terkini):
1. [Penulis. (Tahun). Judul. Penerbit. — buat realistis sesuai bidang]

Pendukung (3–5 sumber):
1. [...]

---

SARANA & PRASARANA

Media pembelajaran, software/alat yang dibutuhkan, dll.

---

Catatan: RPS ini disusun mengacu pada Permendikbud No. 3 Tahun 2020 tentang Standar Nasional Pendidikan Tinggi dan kerangka KKNI/OBE.`)}
        outputFormat={t(`RPS LENGKAP SIAP PAKAI:
- Identitas mata kuliah
- CPL & CPMK (Taksonomi Bloom)
- Sistem penilaian (tabel bobot)
- Silabus 16 minggu (tabel lengkap)
- Daftar referensi wajib & pendukung`)}
      />;

    case 'buku-ajar':
      return <GenericGenerator
        toolId={toolId}
        title="Outline & Draft Buku Ajar ber-ISBN"
        description="Rancang buku ajar atau buku referensi yang memenuhi syarat ISBN dan insentif DIKTI — outline bab lengkap + draft 2 bab pertama."
        badge="ISBN"
        tips={[
          "Buku ajar berbeda dari handout — harus ada sub-CP per bab, latihan soal, rangkuman, dan daftar pustaka per bab.",
          "Insentif DIKTI untuk buku ajar ber-ISBN bisa mencapai Rp 10–15 juta — pastikan buku memenuhi kriteria: minimal 49 halaman, diterbitkan penerbit ber-KTA.",
          "Buku referensi lebih mudah karena tidak perlu sub-CP, tapi nilai angka kreditnya berbeda dengan buku ajar."
        ]}
        fields={[
          {
            id: 'judul', label: 'Judul Buku',
            placeholder: 'Contoh: Metodologi Penelitian Sosial: Panduan Praktis untuk Mahasiswa dan Peneliti',
            isTextarea: false,
            hint: 'Judul yang jelas mencerminkan isi dan target pembaca.'
          },
          {
            id: 'jenis', label: 'Jenis Buku',
            type: 'select', placeholder: '',
            options: [
              { value: 'Buku Ajar (textbook — untuk mata kuliah tertentu)', label: 'Buku Ajar (textbook — untuk mata kuliah tertentu)' },
              { value: 'Buku Referensi (monograf — untuk bidang keilmuan)', label: 'Buku Referensi (monograf — untuk bidang keilmuan)' },
              { value: 'Buku Teks (umum, multi matkul)', label: 'Buku Teks (umum, multi matkul)' },
              { value: 'Modul (bagian dari buku ajar, per topik)', label: 'Modul (bagian dari buku ajar, per topik)' },
            ]
          },
          {
            id: 'target_pembaca', label: 'Target Pembaca & Tingkat',
            placeholder: 'Contoh: Mahasiswa S1 semester 5–6 dan peneliti pemula di bidang ilmu sosial',
            isTextarea: false
          },
          {
            id: 'bidang', label: 'Bidang Ilmu & Mata Kuliah Terkait',
            placeholder: 'Contoh: Ilmu Komunikasi — Mata kuliah: Metodologi Penelitian Komunikasi',
            isTextarea: false
          },
          {
            id: 'keunggulan', label: 'Keunggulan / Sudut Pandang Unik Buku Ini',
            placeholder: 'Apa yang membedakan buku ini dari yang sudah ada? Contoh: Pendekatan praktis dengan 50+ studi kasus nyata dari penelitian Indonesia, bukan terjemahan buku Barat.',
            isTextarea: true
          },
          {
            id: 'topik_bab', label: 'Topik-Topik yang Harus Dicakup (10–15 topik)',
            placeholder: 'Contoh:\n1. Filsafat ilmu dan paradigma penelitian\n2. Jenis-jenis penelitian\n3. Formulasi masalah penelitian\n4. Tinjauan pustaka dan kerangka teori\n...',
            isTextarea: true
          }
        ]}
        taskTemplate={i => t(`Rancang outline buku ajar/referensi lengkap dan tulis 2 bab pertama sebagai draf:

JUDUL: ${i.judul || '—'}
JENIS: ${i.jenis || 'Buku Ajar'}
TARGET PEMBACA: ${i.target_pembaca || '—'}
BIDANG / MATKUL: ${i.bidang || '—'}
KEUNGGULAN BUKU: ${i.keunggulan || '—'}
TOPIK BAB: ${i.topik_bab || '—'}

Output yang dibutuhkan:

═══════════════════════════════════════════
BAGIAN 1: OUTLINE BUKU LENGKAP
═══════════════════════════════════════════

HALAMAN PRELIMINER (sebelum isi):
- Halaman judul
- Prakata (200 kata — template yang bisa diedit)
- Daftar Isi (dengan sub-bab)
- Cara Menggunakan Buku Ini
- Tentang Penulis (template placeholder)

OUTLINE BAB (10–15 bab):

BAB 1: [JUDUL]
  - Sub-CP Bab (kemampuan yang dicapai pembaca setelah bab ini)
  - 1.1 Sub-bab pertama
  - 1.2 Sub-bab kedua
  - 1.3 Sub-bab ketiga
  - Rangkuman
  - Pertanyaan Diskusi (3 pertanyaan)
  - Latihan/Kasus
  - Daftar Pustaka Bab

BAB 2: [JUDUL]
  [struktur sama]

[Lanjutkan semua bab dengan struktur serupa]

---

═══════════════════════════════════════════
BAGIAN 2: DRAF BAB 1 (LENGKAP)
═══════════════════════════════════════════

[Tulis BAB 1 secara lengkap — 2000–3000 kata:
- Opening hook (studi kasus/fenomena menarik)
- Isi sub-bab 1.1, 1.2, 1.3 (dengan penjelasan mendalam, contoh, ilustrasi)
- Box/Callout: "Tahukah Anda?", "Contoh Nyata", atau "Tips Praktis"
- Rangkuman bab
- Pertanyaan diskusi
- Latihan/studi kasus
- Daftar pustaka bab (format APA 7th, 5–8 referensi relevan)]

---

═══════════════════════════════════════════
BAGIAN 3: DRAF BAB 2 (LENGKAP)
═══════════════════════════════════════════

[Tulis BAB 2 secara lengkap — 2000–3000 kata, struktur sama dengan Bab 1]

---

═══════════════════════════════════════════
BAGIAN 4: PANDUAN PENERBITAN
═══════════════════════════════════════════

Panduan praktis (checklist):
□ Syarat pengajuan ISBN ke Perpustakaan Nasional RI
□ Rekomendasi penerbit ber-KTA (PT) di Indonesia
□ Syarat insentif buku ajar dari DIKTI (jumlah halaman, dll.)
□ Tips: cara mendapatkan peer reviewer untuk buku
□ Estimasi timeline: mulai menulis → ISBN → terbit → klaim insentif`)}
        outputFormat={t(`1. OUTLINE BUKU LENGKAP (semua bab dengan sub-bab + struktur per bab)
2. DRAF BAB 1 LENGKAP (2000–3000 kata)
3. DRAF BAB 2 LENGKAP (2000–3000 kata)
4. PANDUAN PENERBITAN & KLAIM INSENTIF DIKTI`)}
      />;

    case 'soal-ujian':
      return <GenericGenerator
        toolId={toolId}
        title="Generator Soal Ujian (Taksonomi Bloom)"
        description="Generate soal UTS/UAS berbasis taksonomi Bloom (C1–C6) — pilihan ganda, esai, kasus, atau HOTS — lengkap dengan kunci jawaban dan rubrik penilaian."
        badge="Hemat Waktu"
        tips={[
          "Soal HOTS (Higher-Order Thinking Skills) ada di level C4 (Analisis), C5 (Evaluasi), dan C6 (Mencipta) — bukan sekadar hafalan.",
          "Variasikan tingkat kesulitan: 30% C1–C2 (dasar), 40% C3–C4 (aplikasi-analisis), 30% C5–C6 (evaluasi-sintesis).",
          "Untuk soal pilihan ganda yang baik: semua opsi harus plausibel (tidak ada yang jelas salah), dan pengecoh harus berdasarkan miskonsepsi umum."
        ]}
        fields={[
          {
            id: 'matkul', label: 'Mata Kuliah & Topik yang Diujikan',
            placeholder: 'Contoh: Metodologi Penelitian — Topik: Desain Penelitian, Sampling, dan Validitas',
            isTextarea: false
          },
          {
            id: 'jenis_ujian', label: 'Jenis Ujian',
            type: 'select', placeholder: '',
            options: [
              { value: 'UTS (Ujian Tengah Semester)', label: 'UTS (Ujian Tengah Semester)' },
              { value: 'UAS (Ujian Akhir Semester)', label: 'UAS (Ujian Akhir Semester)' },
              { value: 'Kuis Mingguan', label: 'Kuis Mingguan' },
              { value: 'Tugas Take-Home', label: 'Tugas Take-Home' },
            ]
          },
          {
            id: 'format_soal', label: 'Format Soal yang Diinginkan',
            type: 'select', placeholder: '',
            options: [
              { value: 'Campuran: PG (20) + Esai Pendek (5) + Soal Kasus (1)', label: 'Campuran: PG (20) + Esai Pendek (5) + Soal Kasus (1)' },
              { value: 'Pilihan Ganda saja (30 soal)', label: 'Pilihan Ganda saja (30 soal)' },
              { value: 'Esai / Uraian saja (5–10 soal)', label: 'Esai / Uraian saja (5–10 soal)' },
              { value: 'HOTS dominan (C4–C6, 10 soal analisis + kasus)', label: 'HOTS dominan (C4–C6, 10 soal analisis + kasus)' },
              { value: 'Soal Kasus (Case-Based, 3–5 skenario)', label: 'Soal Kasus (Case-Based, 3–5 skenario)' },
            ]
          },
          {
            id: 'cpmk', label: 'CPMK / Kemampuan yang Diukur',
            placeholder: 'Contoh:\nCPMK-1: Mahasiswa mampu menjelaskan perbedaan pendekatan kuantitatif dan kualitatif\nCPMK-2: Mahasiswa mampu memilih desain penelitian yang tepat untuk pertanyaan tertentu\nCPMK-3: Mahasiswa mampu mengidentifikasi ancaman terhadap validitas penelitian',
            isTextarea: true,
            hint: 'CPMK menentukan distribusi soal per level Bloom yang akan di-generate.'
          },
          {
            id: 'materi', label: 'Materi / Konten Spesifik yang Harus Diujikan',
            placeholder: 'Jelaskan materi yang sudah diajarkan dan harus diujikan:\nContoh:\n- Jenis penelitian (deskriptif, korelasional, eksperimental, kualitatif)\n- Teknik sampling (random, stratified, purposive, snowball)\n- Validitas (internal, eksternal, konstruk, konten)\n- Reliabilitas (Cronbach alpha, test-retest)',
            isTextarea: true
          }
        ]}
        taskTemplate={i => t(`Generate soal ujian berkualitas tinggi berbasis taksonomi Bloom untuk:

MATA KULIAH / TOPIK: ${i.matkul || '—'}
JENIS UJIAN: ${i.jenis_ujian || 'UTS'}
FORMAT SOAL: ${i.format_soal || 'Campuran'}
CPMK YANG DIUKUR: ${i.cpmk || '—'}
MATERI YANG DIUJIKAN: ${i.materi || '—'}

Ikuti instruksi format di bawah ini dengan ketat:

═══════════════════════════════════════════
BANK SOAL ${(i.jenis_ujian || 'UTS').toUpperCase()}
Mata Kuliah: ${i.matkul || '...'}
═══════════════════════════════════════════

DISTRIBUSI SOAL BERDASARKAN TAKSONOMI BLOOM:
| Level Bloom | Deskripsi | Jumlah Soal | % |
| C1 — Mengingat | Recall fakta, definisi | ... | ... |
| C2 — Memahami | Menjelaskan, menginterpretasi | ... | ... |
| C3 — Mengaplikasikan | Menggunakan dalam situasi baru | ... | ... |
| C4 — Menganalisis | Membedah, membandingkan | ... | ... |
| C5 — Mengevaluasi | Menilai, membenarkan | ... | ... |
| C6 — Mencipta | Merancang, membangun | ... | ... |

---

BAGIAN A: SOAL PILIHAN GANDA
(Jika format mengandung PG)

Untuk setiap soal, gunakan format:
[Nomor]. [Level Bloom: C?] [CPMK: ?]
[Teks soal — jelas, tidak ambigu, kontekstual]
A. [Opsi — plausibel]
B. [Opsi — plausibel]
C. [Opsi — JAWABAN BENAR]
D. [Opsi — pengecoh berbasis miskonsepsi umum]

*Jawaban: C*
*Pembahasan: [Penjelasan 2–3 kalimat mengapa C benar dan opsi lain salah]*

[Generate semua soal PG sesuai jumlah yang diminta]

---

BAGIAN B: SOAL ESAI / URAIAN
(Jika format mengandung esai)

[Nomor]. [Level Bloom: C?] [CPMK: ?] [Bobot: ? poin]
[Teks soal — instruksi yang jelas: jelaskan, analisis, bandingkan, dll.]

*Kunci Jawaban:*
[Poin-poin jawaban ideal]

*Rubrik Penilaian:*
| Skor | Kriteria |
| 90–100 | ... |
| 75–89 | ... |
| 60–74 | ... |
| <60 | ... |

---

BAGIAN C: SOAL KASUS / STUDI KASUS
(Jika format mengandung kasus)

KASUS [Nomor]:
[Narasi skenario/kasus 100–200 kata — kontekstual dan realistis untuk bidang ini]

Pertanyaan:
1. [C4] [Pertanyaan analisis tentang kasus — 20 poin]
2. [C5] [Pertanyaan evaluasi tentang kasus — 30 poin]
3. [C6] [Pertanyaan sintesis/solusi — 50 poin]

Panduan Penskoran Kasus:
[Rubrik per pertanyaan]

---

PEDOMAN PENILAIAN KESELURUHAN
Tabel konversi skor → nilai akhir dan batas lulus`)}
        outputFormat={t(`BANK SOAL LENGKAP:
- Distribusi Bloom (tabel)
- Soal PG + kunci + pembahasan
- Soal esai + kunci + rubrik
- Soal kasus + panduan penskoran
- Pedoman penilaian keseluruhan`)}
      />;

    case 'bkd-generator':
      return <GenericGenerator
        toolId={toolId}
        title="Laporan BKD (Beban Kerja Dosen)"
        description="Bantu susun narasi dan dokumentasi BKD triwulanan — tridarma (pendidikan, penelitian, pengabmas) dalam format sesuai SISTER."
        tips={[
          "BKD minimal 12 SKS dan maksimal 16 SKS per semester — pastikan distribusi tridarma proporsional.",
          "Setiap kegiatan harus punya bukti yang bisa diverifikasi: SK mengajar, sertifikat, surat tugas, karya yang dipublikasikan.",
          "Dosen dengan jabatan struktural atau fungsional tertentu mendapat pengurangan beban tridarma — pastikan tercatat dengan benar."
        ]}
        fields={[
          {
            id: 'identitas', label: 'Identitas Dosen',
            placeholder: 'Nama: [Nama Dosen]\nNIDN: [NIDN]\nJabatan Akademik: Lektor / Lektor Kepala / ...\nInstitusi: Universitas ..., Prodi ...',
            isTextarea: true
          },
          {
            id: 'periode', label: 'Periode Pelaporan',
            type: 'select', placeholder: '',
            options: [
              { value: 'Semester Ganjil (Agustus–Januari)', label: 'Semester Ganjil (Agustus–Januari)' },
              { value: 'Semester Genap (Februari–Juli)', label: 'Semester Genap (Februari–Juli)' },
            ]
          },
          {
            id: 'pendidikan', label: 'Kegiatan Pendidikan & Pengajaran',
            placeholder: 'Mata kuliah yang diampu semester ini:\n1. Metodologi Penelitian — 3 SKS — S1 — 35 mhs\n2. Statistika Bisnis — 3 SKS — S1 — 40 mhs\n3. Pembimbing Skripsi — 5 mhs (setara 1 SKS)\n4. Penguji Sidang — 3 kali\n5. Bimbingan akademik — 20 mhs',
            isTextarea: true,
            hint: 'Sertakan jumlah mahasiswa dan SKS per mata kuliah.'
          },
          {
            id: 'penelitian', label: 'Kegiatan Penelitian',
            placeholder: 'Contoh:\n1. Artikel: "Judul" — submitted ke jurnal Scopus Q2 (Maret 2025)\n2. Hibah Penelitian Terapan DIKTI — sedang berjalan (Ketua Tim)\n3. Buku referensi ber-ISBN — dalam proses penerbitan',
            isTextarea: true
          },
          {
            id: 'pengabmas', label: 'Kegiatan Pengabdian kepada Masyarakat',
            placeholder: 'Contoh:\n1. PKM DIKTI "Judul" — Anggota Tim — Mitra: UMKM X\n2. Narasumber pelatihan di Dinas Koperasi — 1 hari\n3. Konsultasi gratis UMKM via platform PT',
            isTextarea: true
          },
          {
            id: 'penunjang', label: 'Kegiatan Penunjang (opsional)',
            placeholder: 'Contoh:\n- Anggota senat fakultas\n- Reviewer jurnal nasional\n- Panitia seminar internasional\n- Ketua program studi',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Susun laporan BKD (Beban Kerja Dosen) yang lengkap dan sistematis:

IDENTITAS DOSEN: ${i.identitas || '—'}
PERIODE: ${i.periode || 'Semester Ganjil'}
KEGIATAN PENDIDIKAN: ${i.pendidikan || '—'}
KEGIATAN PENELITIAN: ${i.penelitian || '—'}
KEGIATAN PENGABMAS: ${i.pengabmas || '—'}
KEGIATAN PENUNJANG: ${i.penunjang || '—'}

Hasilkan laporan BKD dengan format berikut:

═══════════════════════════════════════════
LAPORAN BEBAN KERJA DOSEN (BKD)
${i.periode || 'Semester Ganjil'}
═══════════════════════════════════════════

A. IDENTITAS DOSEN
[Tabel identitas lengkap: nama, NIDN, jabatan, prodi, institusi]

---

B. REKAP BEBAN KERJA (dalam SKS)

Tabel rekapitulasi:
| Dharma | Kegiatan | SKS | Keterangan |
| Pendidikan | ... | ... | ... |
| Penelitian | ... | ... | ... |
| Pengabmas | ... | ... | ... |
| Penunjang | ... | ... | ... |
| **TOTAL** | | **... SKS** | Min. 12, Maks. 16 |

---

C. RINCIAN KEGIATAN PENDIDIKAN & PENGAJARAN

Tabel per kegiatan:
| No | Jenis Kegiatan | Detail | SKS | Bukti |
| 1 | Mengajar [Nama MK] | [Prodi], [Jml Mhs] mhs, [Semester] | [SKS] | SK Mengajar |
...

Narasi deskriptif (200 kata):
[Jelaskan kegiatan pengajaran semester ini — matkul yang diampu, inovasi pembelajaran, pencapaian mahasiswa, dll.]

---

D. RINCIAN KEGIATAN PENELITIAN

Tabel per kegiatan:
| No | Kegiatan | Output/Status | SKS | Bukti |
...

Narasi deskriptif (150 kata):
[Jelaskan perkembangan penelitian, capaian, dan rencana ke depan]

---

E. RINCIAN KEGIATAN PENGABDIAN KEPADA MASYARAKAT

Tabel per kegiatan + narasi (150 kata)

---

F. KEGIATAN PENUNJANG TRIDARMA

Tabel per kegiatan

---

G. PERNYATAAN KEASLIAN DAN KEBENARAN DATA

[Template surat pernyataan yang bisa ditandatangani]

---

H. CHECKLIST BUKTI PENDUKUNG

□ SK Mengajar
□ Daftar hadir/absensi mahasiswa
□ Sertifikat/surat tugas kegiatan
□ Bukti submit/publikasi artikel
□ SK ketua/anggota penelitian
□ Bukti kegiatan pengabmas
[Tambahkan sesuai kegiatan yang dilaporkan]`)}
        outputFormat={t(`LAPORAN BKD LENGKAP:
- Rekap beban kerja (tabel SKS)
- Rincian per dharma (tabel + narasi)
- Template pernyataan keaslian
- Checklist bukti pendukung`)}
      />;

    case 'pak-angka-kredit':
      return <GenericGenerator
        toolId={toolId}
        title="Dokumen PAK & Kenaikan Jabatan Akademik"
        description="Draft dokumen untuk Penilaian Angka Kredit (PAK) — dari Asisten Ahli hingga Guru Besar. Generate self-assessment, narasi portofolio, dan panduan strategis."
        badge="Karier"
        tips={[
          "Pangkat/jabatan dosen: Asisten Ahli (150 AK) → Lektor (200 AK) → Lektor Kepala (400 AK) → Guru Besar/Profesor (850 AK).",
          "Penelitian & publikasi adalah pos angka kredit terbesar dan terpenting — prioritaskan jurnal SINTA 1–2 atau Scopus untuk efisiensi.",
          "Jangan menunggu 'cukup' untuk mengajukan PAK — mulai persiapkan dokumen sedini mungkin dan konsultasi dengan tim PAK institusi."
        ]}
        fields={[
          {
            id: 'jabatan_sekarang', label: 'Jabatan Akademik Saat Ini',
            type: 'select', placeholder: '',
            options: [
              { value: 'Asisten Ahli (AA) — mengajukan ke Lektor', label: 'Asisten Ahli (AA) — mengajukan ke Lektor' },
              { value: 'Lektor — mengajukan ke Lektor Kepala', label: 'Lektor — mengajukan ke Lektor Kepala' },
              { value: 'Lektor Kepala — mengajukan ke Guru Besar', label: 'Lektor Kepala — mengajukan ke Guru Besar' },
              { value: 'Belum memiliki jabatan — mengajukan AA pertama kali', label: 'Belum memiliki jabatan — mengajukan AA pertama kali' },
            ]
          },
          {
            id: 'pendidikan', label: 'Latar Belakang Pendidikan',
            placeholder: 'Contoh:\nS3 (Doktor) — Ilmu Komunikasi, Universitas X, lulus 2021\nS2 — Manajemen Media, Universitas Y, 2017\nS1 — Jurnalistik, Universitas Z, 2014',
            isTextarea: true
          },
          {
            id: 'ak_pendidikan', label: 'Angka Kredit — Pendidikan & Pengajaran',
            placeholder: 'Rangkum kegiatan pendidikan yang memiliki nilai AK:\n- Mengajar [MK], [SKS], [Semester/Tahun]\n- Membimbing Skripsi/Tesis: [jumlah mhs]\n- Menguji sidang: [berapa kali]\n- Mengembangkan bahan ajar: [daftar]\n- Buku ajar ISBN: [judul, penerbit, tahun]',
            isTextarea: true
          },
          {
            id: 'ak_penelitian', label: 'Angka Kredit — Penelitian & Publikasi',
            placeholder: 'Daftar seluruh karya ilmiah:\n1. Artikel: "Judul" — Jurnal X (SINTA 2/Scopus Q3) — 2023\n2. Artikel: "Judul" — Jurnal Y (SINTA 4) — 2022\n3. Buku: "Judul" — Penerbit Z — ISBN xxx — 2023\n4. Hibah: Penelitian Terapan DIKTI — Ketua — 2022\n5. HKI: Hak Cipta "Judul Modul" — No. xxx',
            isTextarea: true,
            hint: 'Urutkan dari yang terbaru. Sertakan ISSN/ISBN dan indeksasi jika ada.'
          },
          {
            id: 'ak_pengabmas', label: 'Angka Kredit — Pengabdian Kepada Masyarakat',
            placeholder: 'Daftar kegiatan pengabmas:\n1. PKM DIKTI "Judul" — Ketua — Rp 50 juta — 2023\n2. Narasumber pelatihan — Dinas X — 2022\n3. Artikel pengabmas: "Judul" — Jurnal Y (SINTA 5) — 2023',
            isTextarea: true
          },
          {
            id: 'ak_penunjang', label: 'Angka Kredit — Penunjang',
            placeholder: 'Contoh:\n- Ketua Prodi (2021–sekarang)\n- Reviewer jurnal nasional terakreditasi\n- Panitia seminar internasional\n- Anggota asosiasi profesi',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Bantu susun dokumen PAK (Penilaian Angka Kredit) dan strategi kenaikan jabatan akademik:

JABATAN SEKARANG / TARGET: ${i.jabatan_sekarang || '—'}
PENDIDIKAN: ${i.pendidikan || '—'}
AK PENDIDIKAN: ${i.ak_pendidikan || '—'}
AK PENELITIAN: ${i.ak_penelitian || '—'}
AK PENGABMAS: ${i.ak_pengabmas || '—'}
AK PENUNJANG: ${i.ak_penunjang || '—'}

Hasilkan dokumen PAK komprehensif berikut:

═══════════════════════════════════════════
BAGIAN 1: ANALISIS KECUKUPAN ANGKA KREDIT
═══════════════════════════════════════════

Tabel rekap AK per unsur:
| Unsur | Kegiatan yang Dilaporkan | Estimasi AK | Proporsi (%) |
| Pendidikan & Pengajaran | ... | ... | ... |
| Penelitian & Karya Ilmiah | ... | ... | ... |
| Pengabdian Masyarakat | ... | ... | ... |
| Penunjang | ... | ... | ... |
| **TOTAL ESTIMASI AK** | | **...** | |

Target AK untuk jabatan yang dituju: ... AK
Status: ✅ Sudah mencukupi / ⚠️ Kurang ... AK / ❌ Belum mencukupi

Catatan proporsi (sesuai Permenpan-RB No. 17/2013):
- Pendidikan: min 45% dari total AK
- Penelitian: min 35% dari total AK (Lektor Kepala+) / 25% (Lektor)
- Pengabmas: min 10% dari total AK
- Penunjang: maks 10% dari total AK

---

═══════════════════════════════════════════
BAGIAN 2: RINCIAN NILAI AK PER KEGIATAN
═══════════════════════════════════════════

A. PENDIDIKAN & PENGAJARAN
Tabel per kegiatan dengan estimasi AK:
| No | Kegiatan | Detail | AK per Kegiatan | Jumlah | Total AK |

B. PENELITIAN & KARYA ILMIAH
Tabel per kegiatan dengan estimasi AK berdasarkan jenis:
| No | Karya/Kegiatan | Kategori | Indeksasi/Penerbit | AK |

(Referensi AK: artikel jurnal internasional Scopus = 40 AK, SINTA 1–2 = 25 AK, SINTA 3–4 = 15 AK, SINTA 5–6 = 10 AK, buku ajar ISBN = 20–40 AK, dll.)

C. PENGABDIAN KEPADA MASYARAKAT
Tabel per kegiatan

D. PENUNJANG
Tabel per kegiatan

---

═══════════════════════════════════════════
BAGIAN 3: NARASI PORTOFOLIO AKADEMIK
═══════════════════════════════════════════

Tulis narasi self-assessment (500–700 kata) yang menggambarkan:
- Perjalanan karier akademik (dari mana, ke mana)
- Kontribusi riset dan bidang keahlian
- Pengembangan diri dan peningkatan kompetensi
- Visi ke depan sebagai akademisi
- Dampak kegiatan tridarma terhadap institusi dan masyarakat

---

═══════════════════════════════════════════
BAGIAN 4: STRATEGI & ROADMAP KENAIKAN JABATAN
═══════════════════════════════════════════

Jika AK belum mencukupi, berikan:
1. Gap analysis: masih kurang berapa AK di unsur mana?
2. Rekomendasi kegiatan prioritas untuk melengkapi AK:
   - Publikasi: target jurnal + estimasi waktu + AK yang didapat
   - Buku ajar: langkah konkret + timeline
   - PKM: skema yang bisa diajukan
3. Timeline realistis: "Dengan jalur ini, bisa mengajukan PAK dalam X bulan"

---

═══════════════════════════════════════════
BAGIAN 5: CHECKLIST DOKUMEN PAK
═══════════════════════════════════════════

□ Formulir PAK (dari institusi/Kemendikbud)
□ SK jabatan terakhir
□ Ijazah pendidikan tertinggi (legalisir)
□ Bukti setiap karya ilmiah (PDF artikel, halaman hak cipta buku, dll.)
□ NIDK/NIDN terdaftar aktif
□ Surat tugas mengajar tiap semester
□ SK pembimbing/penguji
□ Bukti hibah penelitian dan PKM
□ Sertifikat seminar/workshop (penunjang)
[Centang sesuai yang sudah tersedia]`)}
        outputFormat={t(`1. ANALISIS KECUKUPAN ANGKA KREDIT (tabel + status)
2. RINCIAN NILAI AK PER KEGIATAN (4 unsur tridarma)
3. NARASI PORTOFOLIO AKADEMIK (500–700 kata)
4. STRATEGI & ROADMAP jika AK belum cukup
5. CHECKLIST DOKUMEN PAK`)}
      />;

    // ── KREATOR & TRAINER ────────────────────────────────────────────────────

    case 'ebook-populer':
      return <GenericGenerator
        toolId={toolId}
        title="Ebook Populer & Panduan Siap Jual"
        description="Buat ebook how-to, panduan, atau self-help yang siap dijual — outline komprehensif + isi lengkap + intro yang menjual + CTA per bab."
        badge="Populer"
        tips={[
          "Ebook terlaris bukan yang paling tebal, tapi yang paling SPESIFIK. 'Panduan Lengkap Bisnis' kalah dengan 'Cara Dapat 10 Klien Pertama dalam 30 Hari untuk Freelancer Desainer'.",
          "Setiap bab harus ada satu 'quick win' — pembaca harus bisa langsung mengaplikasikan sesuatu setelah baca satu bab.",
          "Intro ebook adalah penentu apakah orang akan baca sampai habis. Mulai dengan masalah spesifik yang sangat relatable, bukan perkenalan diri."
        ]}
        fields={[
          {
            id: 'judul', label: 'Judul / Topik Ebook',
            placeholder: 'Contoh: Cara Dapat Klien Freelance Pertama Tanpa Portofolio\natau: Panduan Investasi Reksa Dana untuk Karyawan Gaji 5 Juta\natau: 30 Hari Bangun Kebiasaan Pagi yang Mengubah Hidup',
            isTextarea: false,
            hint: 'Judul yang kuat: spesifik + target audiens + hasil konkret + batas waktu (jika ada).'
          },
          {
            id: 'target_pembaca', label: 'Target Pembaca (sangat spesifik)',
            placeholder: 'Contoh: Freelancer desainer grafis pemula usia 20–30 tahun yang frustrasi karena belum dapat klien meski sudah buat portofolio 3 bulan',
            isTextarea: false,
            hint: 'Semakin spesifik target, semakin kuat resonansi ebook. Bayangkan satu orang nyata.'
          },
          {
            id: 'masalah_utama', label: 'Masalah Utama yang Dipecahkan',
            placeholder: 'Apa rasa sakit terbesar target pembaca yang akan diselesaikan ebook ini?\nContoh: Tidak tahu harus mulai dari mana, takut ditolak, tidak percaya diri tanpa portofolio banyak',
            isTextarea: true
          },
          {
            id: 'transformasi', label: 'Transformasi / Hasil Setelah Baca',
            placeholder: 'Setelah baca ebook ini, pembaca akan: ...\nContoh: Tahu cara approach klien pertama, punya pitch yang siap dipakai, dan punya sistem follow-up yang tidak terasa pushy',
            isTextarea: false
          },
          {
            id: 'topik_bab', label: 'Topik / Poin Utama yang Harus Dicakup',
            placeholder: 'Contoh:\n- Mindset freelancer yang menarik klien vs yang menakuti klien\n- Platform mana yang paling cepat untuk pemula\n- Cara tulis proposal yang langsung di-reply\n- Penetapan harga: rahasia charge lebih mahal tanpa kehilangan klien\n- Follow-up tanpa terasa annoying',
            isTextarea: true
          },
          {
            id: 'gaya', label: 'Gaya Penulisan',
            type: 'select', placeholder: '',
            options: [
              { value: 'Santai & conversational (seperti ngobrol sama teman)', label: 'Santai & conversational (seperti ngobrol sama teman)' },
              { value: 'Profesional & authority (seperti buku bisnis)', label: 'Profesional & authority (seperti buku bisnis)' },
              { value: 'Motivasional & inspiring (seperti self-help)', label: 'Motivasional & inspiring (seperti self-help)' },
              { value: 'Praktis & step-by-step (seperti tutorial)', label: 'Praktis & step-by-step (seperti tutorial)' },
            ]
          }
        ]}
        taskTemplate={i => t(`Buat ebook populer yang siap dijual dengan kualitas konten tinggi:

JUDUL/TOPIK: ${i.judul || '—'}
TARGET PEMBACA: ${i.target_pembaca || '—'}
MASALAH YANG DIPECAHKAN: ${i.masalah_utama || '—'}
TRANSFORMASI: ${i.transformasi || '—'}
TOPIK UTAMA: ${i.topik_bab || '—'}
GAYA PENULISAN: ${i.gaya || 'Santai & conversational'}

Susun ebook lengkap dengan struktur berikut:

═══════════════════════════════════════════
BAGIAN 1: HALAMAN DEPAN & DISCLAIMER
═══════════════════════════════════════════

HALAMAN JUDUL:
[Judul utama yang kuat]
[Subjudul yang memperkuat janji]
[Nama penulis — placeholder]
[Tahun terbit]

DISCLAIMER SINGKAT (2–3 kalimat):
[Template disclaimer standar ebook — hak cipta, hasil tidak dijamin, dll.]

DAFTAR ISI:
[Daftar bab + sub-bab dengan nomor halaman perkiraan]

═══════════════════════════════════════════
BAGIAN 2: INTRO YANG MENJUAL (600–800 kata)
═══════════════════════════════════════════

[Tulis intro yang langsung hook pembaca:]
- Buka dengan skenario spesifik yang sangat relatable untuk target pembaca (bukan "Halo, perkenalkan saya...")
- Identifikasi masalah/rasa sakit secara empatis — buat pembaca merasa "ini tentang saya"
- Agitasi: kenapa masalah ini serius jika dibiarkan
- Janji transformasi: apa yang akan mereka dapatkan setelah baca
- Preview konten: roadmap singkat isi ebook
- CTA untuk lanjut baca

═══════════════════════════════════════════
BAGIAN 3: ISI EBOOK — SEMUA BAB LENGKAP
═══════════════════════════════════════════

[Untuk SETIAP bab, gunakan struktur ini:]

---
BAB [Nomor]: [JUDUL BAB YANG MENARIK — bukan deskriptif tapi engaging]

[Hook pembuka bab — pertanyaan, quote, atau mini-story (1 paragraf)]

[Isi utama bab — 400–600 kata:]
- Penjelasan konsep/strategi dengan bahasa yang mudah dipahami
- Contoh konkret / studi kasus mini
- Box/callout: "💡 Tips Cepat:", "⚠️ Hindari Ini:", atau "✅ Yang Harus Kamu Lakukan:"

[ACTION STEP — di akhir setiap bab:]
"**Aksi sekarang:** [satu langkah spesifik yang bisa dilakukan dalam 15–30 menit]"

---

[Buat semua bab sesuai topik yang diberikan, masing-masing 400–600 kata]

═══════════════════════════════════════════
BAGIAN 4: PENUTUP & CTA
═══════════════════════════════════════════

KESIMPULAN (200–300 kata):
- Recap transformasi yang sudah dicapai pembaca
- Motivasi untuk mulai action
- Pesan perpisahan yang warm

CTA HALAMAN TERAKHIR:
[Pilihan: ajak join komunitas, follow sosmed, beli produk lanjutan, atau hubungi untuk konsultasi]

"Tentang Penulis" (template placeholder, 100 kata)

═══════════════════════════════════════════
BAGIAN 5: BONUS — JUDUL ALTERNATIF (5 opsi)
═══════════════════════════════════════════

Berikan 5 judul alternatif yang bisa dipertimbangkan — variasikan formula:
1. [Formula: Angka + Cara + Hasil + Waktu]
2. [Formula: Rahasia + Hasil + Tanpa + Hambatan]
3. [Formula: Panduan + Siapa + Untuk + Hasil]
4. [Formula: Dari + Kondisi Buruk + ke + Kondisi Ideal]
5. [Formula: pertanyaan yang langsung menyentuh pain point]`)}
        outputFormat={t(`EBOOK LENGKAP SIAP EDIT:
- Halaman depan + disclaimer + daftar isi
- Intro yang menjual (600–800 kata)
- Semua bab lengkap (400–600 kata/bab + action step)
- Penutup + CTA
- 5 judul alternatif`)}
      />;

    case 'silabus-kelas-online':
      return <GenericGenerator
        toolId={toolId}
        title="Silabus Kelas / Bootcamp / Workshop"
        description="Rancang kurikulum kelas online, bootcamp, atau workshop dari nol — breakdown modul, tujuan per sesi, aktivitas, tugas, dan timeline."
        badge="Kreator"
        tips={[
          "Desain kurikulum mundur (backward design): mulai dari hasil akhir yang diinginkan peserta, lalu rancang jalan untuk mencapainya — bukan sebaliknya.",
          "Setiap modul harus bisa berdiri sendiri sebagai 'mini win' — peserta yang drop di tengah pun tetap dapat nilai.",
          "Completion rate kelas online rata-rata hanya 15–20%. Kunci meningkatkannya: tugas kecil per sesi, komunitas aktif, dan checkpoint berkala."
        ]}
        fields={[
          {
            id: 'nama_kelas', label: 'Nama Kelas / Bootcamp / Workshop',
            placeholder: 'Contoh: Bootcamp Digital Marketing 30 Hari\natau: Workshop Menulis Konten Instagram yang Viral\natau: Kelas Online Belajar Desain Grafis dari Nol',
            isTextarea: false
          },
          {
            id: 'format', label: 'Format & Durasi',
            type: 'select', placeholder: '',
            options: [
              { value: 'Kelas online self-paced (tanpa jadwal tetap)', label: 'Kelas online self-paced (tanpa jadwal tetap)' },
              { value: 'Bootcamp live 2–4 minggu (ada jadwal sesi)', label: 'Bootcamp live 2–4 minggu (ada jadwal sesi)' },
              { value: 'Workshop 1 hari (offline/online)', label: 'Workshop 1 hari (offline/online)' },
              { value: 'Workshop 2–3 hari intensif', label: 'Workshop 2–3 hari intensif' },
              { value: 'Kelas mingguan (1–3 bulan)', label: 'Kelas mingguan (1–3 bulan)' },
            ]
          },
          {
            id: 'target_peserta', label: 'Target Peserta',
            placeholder: 'Contoh: Karyawan kantoran yang ingin side hustle sebagai content creator, tidak punya background desain atau marketing, tapi punya 2–3 jam per hari untuk belajar',
            isTextarea: false
          },
          {
            id: 'hasil_akhir', label: 'Hasil Akhir yang Dijanjikan ke Peserta',
            placeholder: 'Setelah selesai kelas ini, peserta akan:\n- Bisa membuat konten Instagram yang konsisten\n- Punya content calendar 30 hari\n- Tahu cara analisis insight dan optimasi konten',
            isTextarea: true
          },
          {
            id: 'topik_modul', label: 'Topik / Materi yang Harus Dicakup',
            placeholder: 'Contoh:\n- Mindset kreator konten\n- Cara temukan niche dan personal brand\n- Teknik foto/video dengan HP\n- Menulis caption yang engaging\n- Desain konten di Canva\n- Strategi hashtag dan SEO Instagram\n- Analitik dan pertumbuhan akun',
            isTextarea: true
          },
          {
            id: 'platform', label: 'Platform / Teknologi yang Digunakan',
            placeholder: 'Contoh: Video di Zoom → upload ke Teachable. Komunitas di Telegram. Tugas via Google Form.',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Rancang kurikulum kelas/bootcamp/workshop yang lengkap dan terstruktur:

NAMA KELAS: ${i.nama_kelas || '—'}
FORMAT & DURASI: ${i.format || '—'}
TARGET PESERTA: ${i.target_peserta || '—'}
HASIL AKHIR: ${i.hasil_akhir || '—'}
TOPIK MATERI: ${i.topik_modul || '—'}
PLATFORM: ${i.platform || '—'}

Hasilkan silabus lengkap:

═══════════════════════════════════════════
OVERVIEW KELAS
═══════════════════════════════════════════

NAMA KELAS: ${i.nama_kelas || '...'}
FORMAT: ${i.format || '...'}
TAGLINE: [1 kalimat yang menjual kelas — manfaat + target + waktu]

UNTUK SIAPA KELAS INI:
✅ [Cocok untuk: 3 profil ideal]
❌ [Bukan untuk: 2 profil yang tidak cocok — ini penting untuk kurangi refund]

YANG AKAN DIPELAJARI (Learning Outcomes):
Setelah selesai kelas ini, peserta akan mampu:
1. [Outcome spesifik dan terukur — gunakan kata kerja aktif Bloom]
2. [...]
3. [...]
4. [...]

PRASYARAT:
[Apa yang harus peserta miliki/ketahui sebelum mulai]

═══════════════════════════════════════════
STRUKTUR KURIKULUM LENGKAP
═══════════════════════════════════════════

[Bagi ke dalam MODUL. Setiap modul berisi beberapa sesi/pertemuan]

---
MODUL [Nomor]: [JUDUL MODUL]
Tujuan modul: [Apa yang dikuasai peserta setelah modul ini]
Durasi: [Estimasi waktu]

Sesi [Nomor]: [Judul Sesi]
- Topik yang dibahas: [poin-poin materi]
- Format: [video/live/bacaan/latihan]
- Durasi: [estimasi menit]
- Tugas/Aktivitas: [apa yang harus peserta lakukan]
- Quick win peserta: [apa yang bisa langsung diterapkan]

Sesi [Nomor]: [...]
[...]

---
[Lanjutkan semua modul]

═══════════════════════════════════════════
SISTEM PENILAIAN & SERTIFIKASI
═══════════════════════════════════════════

[Jika ada: cara peserta dinilai, syarat dapat sertifikat, kriteria kelulusan]

═══════════════════════════════════════════
TIMELINE PESERTA (visualisasi teks)
═══════════════════════════════════════════

Minggu 1: [Fokus dan milestone]
Minggu 2: [...]
[Dst.]

═══════════════════════════════════════════
PANDUAN FASILITATOR / TRAINER
═══════════════════════════════════════════

Tips menjalankan kelas ini:
- Cara keep peserta engaged
- Antisipasi pertanyaan yang paling sering muncul
- Cara handle peserta yang ketinggalan materi
- Strategi build komunitas yang aktif`)}
        outputFormat={t(`SILABUS KELAS LENGKAP:
- Overview + untuk siapa kelas ini
- Learning outcomes (terukur)
- Kurikulum per modul & sesi (materi + tugas + quick win)
- Timeline peserta
- Panduan fasilitator`)}
      />;

    case 'materi-webinar':
      return <GenericGenerator
        toolId={toolId}
        title="Materi Webinar & Script Presenter"
        description="Susun slide deck outline + script presenter per slide — hook pembuka, isi, transisi, storytelling, dan CTA penutup yang mengkonversi."
        badge="Kreator"
        tips={[
          "Aturan 10-20-30 Guy Kawasaki: maks 10 slide, 20 menit presentasi, font minimal 30pt. Untuk webinar, sesuaikan: 20–30 slide, 60–90 menit.",
          "Hook 3 menit pertama adalah penentu segalanya — mulai dengan statistik mengejutkan, pertanyaan provokatif, atau cerita relatable. Jangan mulai dengan 'Selamat datang, nama saya...'",
          "Slide terbaik adalah yang bisa 'berbicara sendiri' saat presenter tidak hadir — tapi script yang baik membuat presenter tidak perlu membaca slide."
        ]}
        fields={[
          {
            id: 'judul', label: 'Judul Webinar',
            placeholder: 'Contoh: Cara Monetisasi Skill Desainmu Jadi Rp10 Juta/Bulan\natau: LinkedIn Mastery: Dari 0 ke 10.000 Followers dalam 90 Hari',
            isTextarea: false,
            hint: 'Judul webinar harus spesifik dan mengandung angka/hasil konkret untuk maksimalkan registrasi.'
          },
          {
            id: 'tipe', label: 'Tipe Webinar',
            type: 'select', placeholder: '',
            options: [
              { value: 'Webinar gratis (lead magnet → jualan di akhir)', label: 'Webinar gratis (lead magnet → jualan di akhir)' },
              { value: 'Webinar berbayar (pure value, no hard sell)', label: 'Webinar berbayar (pure value, no hard sell)' },
              { value: 'Workshop intensif 3–4 jam (ada praktik langsung)', label: 'Workshop intensif 3–4 jam (ada praktik langsung)' },
              { value: 'Webinar korporat / training perusahaan', label: 'Webinar korporat / training perusahaan' },
            ]
          },
          {
            id: 'durasi', label: 'Durasi Webinar',
            type: 'select', placeholder: '',
            options: [
              { value: '60 menit (45 menit materi + 15 menit Q&A)', label: '60 menit (45 menit materi + 15 menit Q&A)' },
              { value: '90 menit (60 menit materi + 30 menit Q&A/closing)', label: '90 menit (60 menit materi + 30 menit Q&A/closing)' },
              { value: '2 jam (90 menit materi + 30 menit Q&A + penawaran)', label: '2 jam (90 menit materi + 30 menit Q&A + penawaran)' },
              { value: '3–4 jam workshop intensif', label: '3–4 jam workshop intensif' },
            ]
          },
          {
            id: 'target_peserta', label: 'Target Peserta',
            placeholder: 'Contoh: Freelancer desainer yang penghasilannya stuck di Rp 3–5 juta/bulan dan tidak tahu cara naik level',
            isTextarea: false
          },
          {
            id: 'poin_utama', label: 'Poin / Materi Utama yang Akan Dibahas',
            placeholder: 'Contoh:\n1. Mengapa skill saja tidak cukup — pentingnya positioning\n2. Framework niching untuk desainer\n3. Cara set harga premium tanpa rasa bersalah\n4. Script approaching klien ideal\n5. Case study: dari Rp 500k/logo ke Rp 5jt/project',
            isTextarea: true
          },
          {
            id: 'produk_cta', label: 'Produk / Penawaran di Akhir (jika ada)',
            placeholder: 'Contoh: Kelas Freelance Design Academy seharga Rp 997.000 — diskon khusus peserta webinar hari ini Rp 497.000 (hanya 24 jam)',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buat materi webinar + script presenter yang siap dipresentasikan:

JUDUL: ${i.judul || '—'}
TIPE: ${i.tipe || 'Webinar gratis'}
DURASI: ${i.durasi || '90 menit'}
TARGET PESERTA: ${i.target_peserta || '—'}
POIN MATERI: ${i.poin_utama || '—'}
PRODUK / CTA: ${i.produk_cta || 'Tidak ada penawaran khusus'}

Hasilkan slide deck outline + script lengkap:

═══════════════════════════════════════════
SLIDE DECK OUTLINE + SCRIPT PRESENTER
Total: [sesuaikan dengan durasi]
═══════════════════════════════════════════

[Untuk SETIAP slide, gunakan format:]

---
SLIDE [Nomor] — [NAMA SECTION]
Judul slide: [teks yang muncul di slide]
Visual yang direkomendasikan: [deskripsi gambar/ilustrasi/data]

🎙️ SCRIPT PRESENTER:
"[Teks yang diucapkan presenter — natural, conversational, bukan dibaca]"

[Durasi: ~X menit]
[Transisi ke slide berikutnya: "Nah, sekarang kita masuk ke..."]
---

Struktur slide yang harus dibuat:

PEMBUKA (Slide 1–4, ~5–8 menit):
1. TITLE SLIDE — judul + tagline + nama presenter
   Script: Hook pembuka yang langsung menarik (JANGAN "Selamat datang, nama saya...") — mulai dengan pertanyaan, statistik, atau mini-story yang relatable

2. AGENDA — roadmap materi hari ini + "apa yang akan kamu dapatkan"
   Script: Set ekspektasi dengan excitement

3. SIAPA KAMU / KREDENSIAL (singkat, maks 1 slide)
   Script: Kredensial berbasis hasil, bukan gelar

4. "APAKAH INI UNTUKMU?" — identifikasi masalah yang dirasakan peserta
   Script: Buat peserta merasa "ini tentang saya" — agitasi pain point

KONTEN UTAMA (Slide 5 sampai sebelum penutup, sesuai durasi):
[Buat slide per poin materi yang diberikan — setiap poin bisa 2–4 slide]
[Sisipkan: slide storytelling/case study, slide "AHA moment", slide insight mengejutkan]

BRIDGING KE PENAWARAN (jika webinar gratis, slide terakhir sebelum Q&A):
[SLIDE TRANSISI HALUS — dari materi ke solusi lanjutan]
Script: "Sekarang kamu sudah tahu [apa yang dipelajari]. Pertanyaannya adalah bagaimana mengimplementasikan ini dengan lebih cepat dan dengan guidance langsung. Ijinkan saya share sesuatu..."

PENAWARAN (jika ada):
[SLIDE PRODUK — nama, manfaat spesifik, harga normal vs harga spesial, deadline]
[SLIDE BONUS — apa yang dapat peserta yang daftar hari ini]
[SLIDE GUARANTEE / JAMINAN — kurangi risiko pembeli]
[SLIDE CTA — cara daftar yang simpel]

PENUTUP & Q&A:
[SLIDE Q&A + terima kasih]
Script penutup yang memorable

═══════════════════════════════════════════
PANDUAN TEKNIS WEBINAR
═══════════════════════════════════════════

- Setup audio/video yang optimal
- Platform yang direkomendasikan
- Cara handle technical issues
- Tips engagement: polling, Q&A, chat aktif
- Checklist H-1 dan H-0 sebelum webinar`)}
        outputFormat={t(`MATERI WEBINAR LENGKAP:
- Slide deck outline (semua slide dengan script presenter)
- Hook pembuka yang kuat
- Script transisi antar slide
- Script penawaran (jika webinar gratis)
- Panduan teknis & checklist`)}
      />;

    case 'workbook-latihan':
      return <GenericGenerator
        toolId={toolId}
        title="Workbook & Lembar Kerja Peserta"
        description="Buat workbook interaktif untuk peserta kelas/workshop — reflection questions, action plan, latihan implementasi, dan template siap isi."
        badge="Kreator"
        tips={[
          "Workbook yang baik mengubah pengetahuan pasif menjadi tindakan aktif — setiap halaman harus ada 'ruang untuk mengisi', bukan hanya teks.",
          "Desain untuk 'completeness bias': buat peserta ingin menyelesaikan setiap bagian karena terasa sayang kalau setengah-setengah.",
          "Workbook bisa jadi produk tersendiri yang dijual terpisah atau sebagai upsell — desain dengan kualitas premium."
        ]}
        fields={[
          {
            id: 'nama_kelas', label: 'Nama Kelas / Workshop / Program',
            placeholder: 'Contoh: Bootcamp Personal Branding di LinkedIn',
            isTextarea: false
          },
          {
            id: 'durasi_program', label: 'Durasi Program',
            placeholder: 'Contoh: 4 minggu / 8 sesi / 1 hari workshop',
            isTextarea: false
          },
          {
            id: 'modul', label: 'Modul / Sesi / Topik yang Harus Ada Workbook-nya',
            placeholder: 'Contoh:\nModul 1: Temukan Personal Brand Story\nModul 2: Optimalkan Profil LinkedIn\nModul 3: Strategi Konten Mingguan\nModul 4: Networking yang Tidak Awkward',
            isTextarea: true
          },
          {
            id: 'aktivitas', label: 'Tipe Aktivitas / Latihan yang Diinginkan',
            type: 'select', placeholder: '',
            options: [
              { value: 'Campuran: refleksi + isian + action plan + checklist', label: 'Campuran: refleksi + isian + action plan + checklist' },
              { value: 'Fokus latihan praktis (isi langsung, bisa diterapkan)', label: 'Fokus latihan praktis (isi langsung, bisa diterapkan)' },
              { value: 'Fokus refleksi mendalam (journaling-style)', label: 'Fokus refleksi mendalam (journaling-style)' },
              { value: 'Template & framework siap isi (canvas, matrix, dll.)', label: 'Template & framework siap isi (canvas, matrix, dll.)' },
            ]
          },
          {
            id: 'output_peserta', label: 'Output Nyata Peserta Setelah Workbook Selesai',
            placeholder: 'Contoh: Peserta punya: bio LinkedIn yang kuat, 30 ide konten, jadwal posting 4 minggu, dan 10 orang target networking yang sudah di-approach',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Buat workbook peserta yang lengkap dan interaktif untuk program berikut:

NAMA KELAS/WORKSHOP: ${i.nama_kelas || '—'}
DURASI PROGRAM: ${i.durasi_program || '—'}
MODUL/SESI: ${i.modul || '—'}
TIPE AKTIVITAS: ${i.aktivitas || 'Campuran'}
OUTPUT PESERTA: ${i.output_peserta || '—'}

Hasilkan workbook lengkap dengan format berikut:

═══════════════════════════════════════════
HALAMAN DEPAN WORKBOOK
═══════════════════════════════════════════

COVER:
[NAMA KELAS/WORKSHOP]
Workbook Peserta
"[Tagline motivasional]"

Nama Peserta: ___________________________
Tanggal Mulai: ___________________________
Komitmen Saya: ___________________________
[Kotak untuk tanda tangan/commitment statement]

KATA PENGANTAR (150 kata):
[Pesan dari trainer/instruktur — mengapa workbook ini penting, bagaimana cara terbaik menggunakannya]

PANDUAN PENGGUNAAN WORKBOOK:
□ Isi setiap bagian segera setelah sesi/modul selesai
□ Tidak ada jawaban benar atau salah — ini tentang perspektifmu
□ [3–4 panduan praktis lainnya]

═══════════════════════════════════════════
ISI WORKBOOK PER MODUL/SESI
═══════════════════════════════════════════

[Untuk SETIAP modul/sesi, buat halaman workbook dengan struktur:]

---
◆ MODUL [Nomor]: [JUDUL MODUL]

📌 YANG AKAN KUPELAJARI DI MODUL INI:
[3 learning outcome — peserta isi ekspektasi mereka]
1. ___________________________
2. ___________________________
3. ___________________________

📖 CATATAN KUNCI SESI:
[Area kosong bergaris untuk peserta mencatat — buat 10–15 baris kosong dengan panduan pertanyaan di tepi]
Insight terpenting: ___________________________
Konsep baru yang saya pelajari: ___________________________

🔍 REFLEKSI MENDALAM:
[3–5 pertanyaan refleksi yang thought-provoking — bukan "apa yang kamu pelajari?" tapi lebih dalam]
1. [Pertanyaan refleksi spesifik untuk modul ini]
   Jawabanku: ___________________________

2. [...]

✏️ LATIHAN / PRAKTIK:
[1–2 latihan konkret yang bisa diselesaikan dalam 15–30 menit]
[Template/framework siap isi jika relevan: tabel, canvas, matrix, dll.]

✅ ACTION PLAN:
"Dari modul ini, saya akan melakukan:"
| Tindakan | Deadline | Ukuran Keberhasilan | Status |
| ________ | ________ | ___________________ | □ |
| ________ | ________ | ___________________ | □ |
| ________ | ________ | ___________________ | □ |

📊 SELF-CHECK:
Skala 1–5, seberapa yakin kamu dengan materi modul ini?
☐ 1  ☐ 2  ☐ 3  ☐ 4  ☐ 5
Apa yang masih perlu aku perjelas? ___________________________

---

[Ulangi untuk semua modul]

═══════════════════════════════════════════
HALAMAN TERAKHIR: BLUEPRINT AKHIR
═══════════════════════════════════════════

REKAP OUTPUT AKHIRKU:
[Tabel/framework untuk merangkum semua output nyata yang sudah dibuat]
[Sesuaikan dengan output peserta yang dijanjikan program ini]

KOMITMEN 30 HARI KE DEPAN:
[Template action plan pasca program — apa yang akan terus dilakukan]

TESTIMONIAL & FEEDBACK:
"Perubahan terbesar yang saya alami setelah program ini:"
___________________________

Rating program (1–10): ___
Yang paling bermanfaat: ___________________________
Yang bisa ditingkatkan: ___________________________`)}
        outputFormat={t(`WORKBOOK PESERTA LENGKAP:
- Halaman cover + kata pengantar + panduan
- Halaman per modul (catatan + refleksi + latihan + action plan)
- Blueprint akhir + komitmen 30 hari
- Halaman feedback`)}
      />;

    case 'sales-page-kelas':
      return <GenericGenerator
        toolId={toolId}
        title="Sales Page & Copywriting Kelas Online"
        description="Tulis halaman penjualan kelas online yang mengkonversi — headline kuat, pain point, manfaat, social proof, FAQ, dan CTA. Struktur AIDA + PAS."
        badge="Jualan"
        tips={[
          "Sales page yang konversi bukan yang paling panjang, tapi yang paling relevan. Setiap kalimat harus menjawab: 'So what? Apa untungnya untuk saya?'",
          "Testimonial adalah senjata paling kuat — bukan 'kelas bagus', tapi 'Setelah kelas ini saya dapat klien pertama dalam 2 minggu dan bayar Rp 3 juta.'",
          "Jangan sembunyikan harga — calon pembeli yang cocok tidak akan kabur karena harga. Yang kabur bukan target pasar kamu."
        ]}
        fields={[
          {
            id: 'nama_produk', label: 'Nama Kelas / Produk',
            placeholder: 'Contoh: Freelance Design Academy\natau: Bootcamp LinkedIn Personal Branding',
            isTextarea: false
          },
          {
            id: 'tagline', label: 'Tagline / Janji Utama',
            placeholder: 'Contoh: Dari 0 ke Klien Pertama dalam 30 Hari — Dijamin atau Uang Kembali',
            isTextarea: false,
            hint: 'Janji yang spesifik, terukur, dan berani selalu lebih kuat dari yang generik.'
          },
          {
            id: 'target', label: 'Target Pembeli (sangat spesifik)',
            placeholder: 'Contoh: Desainer grafis yang sudah bisa desain tapi belum tahu cara dapat klien — bukan yang masih belajar software.',
            isTextarea: false
          },
          {
            id: 'masalah', label: 'Masalah / Pain Point Terbesar Target',
            placeholder: 'Contoh:\n- Sudah buat portofolio tapi tidak ada yang hubungi\n- Takut charge mahal, akhirnya dibayar murah\n- Bingung harus cari klien di mana\n- Sudah coba apply tapi selalu di-ghosting',
            isTextarea: true
          },
          {
            id: 'manfaat', label: 'Manfaat Konkret yang Didapat (bukan fitur)',
            placeholder: 'Contoh:\n- Tahu persis cara pitch ke klien tanpa terasa desperate\n- Punya sistem follow-up yang tidak awkward\n- Bisa set harga 3x lipat dengan percaya diri\n- Dapat framework screening klien yang cocok',
            isTextarea: true
          },
          {
            id: 'isi_produk', label: 'Isi / Kurikulum Produk (ringkas)',
            placeholder: 'Contoh:\n- 8 modul video on-demand\n- Komunitas Discord eksklusif\n- Template pitch deck siap pakai\n- Live Q&A mingguan 4 minggu',
            isTextarea: true
          },
          {
            id: 'harga', label: 'Harga Normal & Harga Spesial (jika ada)',
            placeholder: 'Contoh: Normal Rp 1.500.000 — Promo Rp 797.000 (hanya sampai [tanggal])',
            isTextarea: false
          },
          {
            id: 'garansi', label: 'Garansi (jika ada)',
            placeholder: 'Contoh: Garansi uang kembali 7 hari tanpa syarat\natau: Garansi hasil: dapat klien dalam 30 hari atau kami bantu 1-on-1 sampai berhasil',
            isTextarea: false
          }
        ]}
        taskTemplate={i => t(`Tulis sales page kelas online yang profesional dan mengkonversi dengan struktur copywriting AIDA + PAS:

NAMA PRODUK: ${i.nama_produk || '—'}
TAGLINE: ${i.tagline || '—'}
TARGET: ${i.target || '—'}
MASALAH/PAIN POINT: ${i.masalah || '—'}
MANFAAT: ${i.manfaat || '—'}
ISI PRODUK: ${i.isi_produk || '—'}
HARGA: ${i.harga || '—'}
GARANSI: ${i.garansi || '—'}

Tulis sales page lengkap dengan urutan berikut:

═══════════════════════════════════════════
SALES PAGE: ${(i.nama_produk || 'NAMA KELAS').toUpperCase()}
═══════════════════════════════════════════

[HEADLINE UTAMA — H1]
[Satu kalimat yang langsung menyentuh pain point atau janji besar. Variasikan 3 opsi:]
Opsi 1: [Formula: Hasil Konkret + Waktu + Tanpa/Meski + Hambatan]
Opsi 2: [Formula: Pertanyaan yang langsung relevan]
Opsi 3: [Formula: Bold statement / Kontradiksi]

[SUBHEADLINE — H2]
[Perjelas siapa ini untuk, apa yang didapat, dan mengapa sekarang]

---

[SECTION 1: AGITASI MASALAH — "Apakah kamu relate?"]

[Buka dengan skenario sangat spesifik yang relatable untuk target pembeli:]
"Bayangkan situasi ini: ..."

[Daftar pain point dengan bullet bergaya empatis — bukan menghakimi:]
Kamu mungkin sedang di sini:
• [Pain point 1 — sangat spesifik]
• [Pain point 2]
• [Pain point 3]
• [Pain point 4]

"Kalau kamu angguk-angguk baca ini, kamu di tempat yang tepat."

---

[SECTION 2: MEMPERKENALKAN SOLUSI]

[Transisi dari masalah ke solusi — jangan langsung jualan produk]
"Masalahnya bukan karena kamu kurang berbakat atau kurang kerja keras. Masalahnya adalah..."

[Perkenalkan produk dengan positioning yang kuat:]
"Memperkenalkan: **[NAMA PRODUK]**"
[Deskripsi 2–3 kalimat yang fokus pada transformation, bukan fitur]

---

[SECTION 3: MANFAAT (BUKAN FITUR)]

Di dalam [NAMA PRODUK], kamu akan:
✅ [Manfaat 1 — spesifik, terukur, berorientasi hasil]
✅ [Manfaat 2]
✅ [Manfaat 3]
✅ [Manfaat 4]
✅ [Manfaat 5]

---

[SECTION 4: APA YANG KAMU DAPATKAN (Isi Produk)]

[Breakdown isi produk dengan framing value — bukan sekadar daftar:]

📦 [NAMA KOMPONEN 1]
[Deskripsi 1–2 kalimat yang menonjolkan nilai/manfaat, bukan hanya deskripsi]

📦 [NAMA KOMPONEN 2]
[...]

[BONUS — jika ada]
🎁 BONUS #1: [Nama bonus]
[Nilai bonus: senilai Rp X — gratis untuk yang daftar sebelum [tanggal]]

---

[SECTION 5: UNTUK SIAPA & BUKAN UNTUK SIAPA]

Kelas ini TEPAT untukmu jika:
✅ [Kriteria 1]
✅ [Kriteria 2]
✅ [Kriteria 3]

Kelas ini BUKAN untukmu jika:
❌ [Kriteria eksklusi 1 — jujur, ini membangun kepercayaan]
❌ [Kriteria eksklusi 2]

---

[SECTION 6: SOCIAL PROOF]

[Template testimoni — 3 format berbeda:]

FORMAT A — HASIL KONKRET:
⭐⭐⭐⭐⭐
"[Testimoni yang menyebut hasil spesifik, angka, waktu]"
— [Nama, profesi/kota]

FORMAT B — PERUBAHAN MINDSET:
"[Testimoni tentang perubahan cara pikir, bukan hanya hasil]"
— [...]

FORMAT C — UNTUK YANG SKEPTIS:
"[Testimoni dari orang yang tadinya ragu/skeptis]"
— [...]

---

[SECTION 7: TENTANG INSTRUKTUR — singkat, berbasis hasil]

[Bukan daftar gelar panjang, tapi track record dan relevansi:]
"[Nama Instruktur] adalah [jabatan] yang telah [hasil konkret yang relevan]..."

---

[SECTION 8: HARGA & PENAWARAN]

💰 INVESTASI

[Framing harga dengan perbandingan nilai:]
"Kalau kamu hiring konsultan untuk hal yang sama, bisa habis Rp X. Kalau kamu trial and error sendiri, berapa waktu dan biaya yang terbuang?"

~~Harga normal: Rp [harga normal]~~
Harga spesial hari ini: **Rp [harga promo]**
[Jika ada deadline: "Harga ini berlaku sampai [tanggal/jam]"]

[Breakdown cicilan jika ada]

---

[SECTION 9: GARANSI]

🛡️ [NAMA GARANSI]
[Jelaskan garansi dengan detail dan tunjukkan keyakinan:]
"Kami sangat yakin dengan kualitas program ini sehingga..."

---

[SECTION 10: FAQ — 6–8 pertanyaan yang paling sering]

❓ [Pertanyaan yang muncul dari keberatan terbesar]
[Jawaban yang meyakinkan — 2–4 kalimat]

[Lanjutkan 6–8 FAQ]

---

[SECTION 11: FINAL CTA]

🚀 SIAP MULAI?

[Reminder manfaat utama dalam 3 bullet]
[Reminder scarcity/deadline jika ada]

[TOMBOL CTA — teks yang action-oriented, bukan "Beli Sekarang" yang generik:]
→ "YA, SAYA MAU [HASIL YANG DIJANJIKAN]!"
→ atau: "DAFTARKAN SAYA SEKARANG"

[Reassurance di bawah tombol: ikon keamanan, garansi singkat, metode bayar]`)}
        outputFormat={t(`SALES PAGE LENGKAP (11 section):
- Headline (3 variasi) + subheadline
- Agitasi masalah → solusi → manfaat
- Isi produk + bonus
- Social proof templates
- Harga + garansi framing
- FAQ (6–8 pertanyaan) + Final CTA`)}
      />;

    // ── FALLBACK ─────────────────────────────────────────────────────────────
    default:
      return <GenericGenerator
        toolId={toolId}
        title={`Tool: ${toolId.replace(/-/g, ' ')}`}
        description="Alat ini sedang dalam pengembangan. Gunakan form di bawah untuk membuat prompt custom."
        fields={[
          {
            id: 'input', label: 'Informasi / Konteks',
            placeholder: 'Masukkan detail yang Anda butuhkan...',
            isTextarea: true,
          }
        ]}
        taskTemplate={i => `Bantu saya dengan topik berikut:\n${i.input || '—'}`}
      />;
  }
}
