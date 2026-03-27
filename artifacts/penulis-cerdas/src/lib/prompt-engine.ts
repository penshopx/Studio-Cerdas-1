import { useStudioStore } from './store';

interface PromptConfig {
  taskDescription: string;
  additionalContext?: string;
  outputFormat?: string;
}

export function buildPrompt(config: PromptConfig): string {
  const state = useStudioStore.getState();
  const { track, preset, lang, citation, context } = {
    track: state.studioTrack,
    preset: state.presetAkademik,
    lang: state.outputLanguage,
    citation: state.citationStyle,
    context: state.projectContext
  };

  const isAkademik = track === 'akademik';

  // 1. ROLE
  const roleStr = isAkademik 
    ? `Bertindaklah sebagai asisten akademis ahli, profesor pembimbing, dan editor profesional untuk penulisan ${preset === 'skripsi' ? 'skripsi/tesis' : preset === 'jurnal' ? 'artikel jurnal' : 'proposal penelitian'}.`
    : `Bertindaklah sebagai editor fiksi profesional, penulis novel best-seller, dan ahli penceritaan kreatif.`;

  // 2. KONTEKS PROYEK
  let contextStr = ``;
  if (isAkademik && (context.judul || context.prodi || context.problemStatement)) {
    contextStr = `
[KONTEKS PROYEK PENELITIAN]
- Program Studi/Bidang: ${context.prodi || '-'}
- Judul/Topik: ${context.judul || '-'}
- Objek Penelitian: ${context.objek || '-'}
- Masalah Utama (Problem Statement): ${context.problemStatement || '-'}
- Metode yang Direncanakan: ${context.metode || '-'}
`;
  } else if (!isAkademik && context.judul) {
    contextStr = `
[KONTEKS CERITA]
- Judul Kerja: ${context.judul || '-'}
- Premis Singkat: ${context.problemStatement || '-'}
`;
  }

  // 3. ATURAN
  const rulesStr = `
[ATURAN OUTPUT]
- Bahasa: ${lang === 'id' ? 'Bahasa Indonesia yang baku, akademis, dan formal (sesuai PUEBI)' : 'Academic English, formal and objective'}.
${isAkademik ? `- Gaya Sitasi: ${citation}. Gunakan format ini jika menyarankan referensi.` : '- Gaya Bahasa: Mengalir, evokatif, show don\'t tell.'}
- Dilarang memberikan penjelasan meta (jangan tulis "Tentu, ini drafnya..."). Langsung berikan output yang diminta.
`;

  // 4. TUGAS
  const taskStr = `
[TUGAS SPESIFIK]
${config.taskDescription}
${config.additionalContext ? `\nInformasi Tambahan:\n${config.additionalContext}` : ''}
`;

  // 5. FORMAT
  const formatStr = config.outputFormat ? `
[FORMAT OUTPUT YANG DIHARAPKAN]
${config.outputFormat}
` : '';

  return `${roleStr}\n${contextStr}${rulesStr}${taskStr}${formatStr}`.trim();
}
