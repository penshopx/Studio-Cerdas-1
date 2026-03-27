import { Lightbulb, Settings2, FileText, PenTool, CheckSquare, GraduationCap, BookOpen, User, Globe, LayoutList, MessageSquare, Scissors } from "lucide-react";

export interface ToolDef {
  id: string;
  title: string;
  description: string;
  type: 'wizard' | 'standard' | 'rubric';
  placeholder?: string;
}

export interface ModeDef {
  id: string;
  title: string;
  icon: any;
  tools: ToolDef[];
}

export const akademikSkripsiModes: ModeDef[] = [
  {
    id: "m1-ide",
    title: "Ide & Premis",
    icon: Lightbulb,
    tools: [
      { id: "wizard-ide", title: "Wizard Ide", description: "Temukan topik skripsi dari minat dan akses data Anda.", type: "wizard" },
      { id: "gap-analysis", title: "Problem & Gap Analysis", description: "Rancang rumusan masalah yang tajam.", type: "standard" },
      { id: "rq-builder", title: "Research Question Builder", description: "Buat pertanyaan penelitian terstruktur.", type: "standard" }
    ]
  },
  {
    id: "m2-metode",
    title: "Metodologi",
    icon: Settings2,
    tools: [
      { id: "rancang-metode", title: "Perancangan Metode", description: "Tentukan pendekatan Kuantitatif/Kualitatif/Mixed.", type: "standard" },
      { id: "operasional-var", title: "Operasionalisasi Variabel", description: "Jabarkan variabel ke dalam indikator terukur.", type: "standard" }
    ]
  },
  {
    id: "m3-outline",
    title: "Outline",
    icon: LayoutList,
    tools: [
      { id: "outline-bab1-5", title: "Outline Skripsi Full", description: "Struktur lengkap Bab 1 sampai 5.", type: "standard" },
      { id: "outline-bab1", title: "Outline Bab 1 Detail", description: "Struktur per paragraf untuk Latar Belakang.", type: "standard" }
    ]
  },
  {
    id: "m4-drafting",
    title: "Drafting",
    icon: PenTool,
    tools: [
      { id: "draft-bab1", title: "Bab 1 - Pendahuluan", description: "Tulis draf lengkap Bab 1.", type: "standard" },
      { id: "draft-bab2", title: "Bab 2 - Tinjauan Pustaka", description: "Sintesis literatur dan kerangka teori.", type: "standard" },
      { id: "draft-bab3", title: "Bab 3 - Metodologi", description: "Jabarkan prosedur penelitian.", type: "standard" }
    ]
  },
  {
    id: "m5-editor",
    title: "Editor & Reviewer",
    icon: CheckSquare,
    tools: [
      { id: "revisi-teks", title: "Revisi & Perbaikan", description: "Perbaiki tata bahasa dan alur paragraf.", type: "standard" },
      { id: "evaluasi-rubrik", title: "Evaluasi Rubrik", description: "Nilai kualitas tulisan Anda 1-10.", type: "rubric" }
    ]
  },
  {
    id: "m6-final",
    title: "Finalisasi",
    icon: GraduationCap,
    tools: [
      { id: "simulasi-sempro", title: "Simulasi Sempro", description: "Prediksi pertanyaan penguji & strategi jawaban.", type: "standard" },
      { id: "simulasi-sidang", title: "Simulasi Sidang", description: "Persiapan mental dan materi untuk sidang akhir.", type: "standard" }
    ]
  }
];

export const fiksiModes: ModeDef[] = [
  {
    id: "f1-premis",
    title: "Premis & Konsep",
    icon: BookOpen,
    tools: [
      { id: "generator-premis", title: "Generator Premis", description: "Cari ide cerita yang unik.", type: "standard" },
      { id: "logline-builder", title: "Logline Builder", description: "Rangkum cerita dalam satu kalimat menarik.", type: "standard" }
    ]
  },
  {
    id: "f2-karakter",
    title: "Karakter",
    icon: User,
    tools: [
      { id: "profil-tokoh", title: "Profil Tokoh Utama", description: "Gali motivasi, kelemahan, dan arc karakter.", type: "standard" },
      { id: "antagonis", title: "Antagonis & Konflik", description: "Rancang oposisi yang tangguh.", type: "standard" }
    ]
  },
  {
    id: "f3-dunia",
    title: "Dunia & Setting",
    icon: Globe,
    tools: [
      { id: "world-building", title: "World Building", description: "Aturan sihir, politik, dan geografi.", type: "standard" }
    ]
  }
];

export function getModesForTrack(track: string, preset: string): ModeDef[] {
  if (track === 'fiksi') return fiksiModes;
  // Currently simplifying all akademik presets to use the robust Skripsi list for demonstration
  // In a full massive app, we would have distinct lists for jurnal and proposal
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
