import { GenericGenerator } from "./GenericGenerator";
import { WizardIde } from "./WizardIde";
import { EvaluasiRubrik } from "./EvaluasiRubrik";

// A registry mapping tool IDs to their specific UI implementations or generic configurations
export function renderTool(toolId: string) {
  switch (toolId) {
    case 'wizard-ide':
      return <WizardIde toolId={toolId} />;
    
    case 'evaluasi-rubrik':
      return <EvaluasiRubrik toolId={toolId} />;

    case 'gap-analysis':
      return <GenericGenerator 
        toolId={toolId}
        title="Problem & Gap Analysis"
        description="Rumuskan masalah penelitian berdasarkan kesenjangan antara teori/harapan dan realita."
        fields={[
          { id: 'harapan', label: 'Harapan / Das Sollen (Teori/Aturan)', placeholder: 'Contoh: UU mengharuskan X, atau teori menyatakan Y', isTextarea: true },
          { id: 'kenyataan', label: 'Kenyataan / Das Sein (Realita lapangan)', placeholder: 'Contoh: Pada praktiknya masyarakat melakukan Z...', isTextarea: true }
        ]}
        taskTemplate={(i) => `Tolong buatkan deskripsi "Research Gap" atau rumusan masalah yang tajam berdasarkan:\nKondisi Ideal: ${i.harapan}\nKondisi Realita: ${i.kenyataan}\n\nBuat dalam 3 paragraf naratif yang kohesif.`}
      />;

    case 'outline-bab1-5':
      return <GenericGenerator 
        toolId={toolId}
        title="Outline Skripsi Lengkap"
        description="Buat kerangka daftar isi dari Bab 1 hingga Bab 5 yang terstruktur."
        fields={[
          { id: 'fokus', label: 'Fokus/Pendekatan Utama', placeholder: 'Contoh: Studi komparatif, atau analisis regresi berganda', isTextarea: false }
        ]}
        taskTemplate={(i) => `Buatkan outline/daftar isi lengkap untuk skripsi dari Bab 1 (Pendahuluan) sampai Bab 5 (Penutup). Fokus penelitian ini adalah: ${i.fokus}. Sesuaikan sub-bab dengan standar akademis universitas pada umumnya.`}
      />;
      
    case 'draft-bab1':
      return <GenericGenerator 
        toolId={toolId}
        title="Drafting Latar Belakang (Bab 1)"
        description="Ubah poin-poin ide Anda menjadi paragraf latar belakang yang mengalir dan akademis."
        fields={[
          { id: 'poin', label: 'Poin-poin Utama (Bullet points)', placeholder: '- Poin 1: Pentingnya isu X\n- Poin 2: Data terbaru masalah Y\n- Poin 3: Alasan meneliti Z', isTextarea: true }
        ]}
        taskTemplate={(i) => `Tuliskan DRAF AWAL bagian "Latar Belakang Penelitian" sepanjang 4-5 paragraf berdasarkan poin-poin berikut:\n${i.poin}\n\nPastikan transisi antar paragraf mulus (gunakan piramida terbalik: dari isu umum ke masalah spesifik).`}
      />;

    case 'simulasi-sidang':
      return <GenericGenerator 
        toolId={toolId}
        title="Simulasi Pertanyaan Sidang"
        description="Dapatkan daftar pertanyaan jebakan penguji beserta cara menjawabnya."
        fields={[
          { id: 'kelemahan', label: 'Apa kelemahan/keterbatasan penelitian Anda?', placeholder: 'Contoh: Sampel terlalu kecil, instrumen tidak diuji validitas', isTextarea: true }
        ]}
        taskTemplate={(i) => `Simulasikan sidang akhir. Saya mengakui penelitian saya memiliki keterbatasan: ${i.kelemahan}.\nBerikan 7 pertanyaan paling sulit/jebakan yang mungkin ditanyakan dosen penguji terkait keterbatasan tersebut, lalu sertakan strategi cara saya (mahasiswa) harus menjawabnya agar tetap terlihat kompeten.`}
      />;

    // Fallback for any tool not specifically mapped yet
    default:
      return <GenericGenerator 
        toolId={toolId}
        title={`Generator: ${toolId}`}
        description="Alat ini sedang dalam versi beta generik."
        fields={[
          { id: 'input', label: 'Informasi Kunci', placeholder: 'Masukkan detail yang dibutuhkan...', isTextarea: true }
        ]}
        taskTemplate={(i) => `Bantu saya membuat konten untuk bagian ${toolId} berdasarkan informasi ini: ${i.input}`}
      />;
  }
}
