import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type StudioTrack = 'akademik' | 'fiksi';
export type PresetAkademik = 'skripsi' | 'jurnal' | 'proposal';
export type OutputLanguage = 'id' | 'en';
export type CitationStyle = 'APA' | 'IEEE' | 'Chicago' | 'Vancouver';

export interface ProjectContext {
  nama: string;
  prodi: string;
  judul: string;
  objek: string;
  metode: string;
  problemStatement: string;
  researchQuestion: string;
  variabel: string;
}

interface StudioState {
  // Settings
  studioTrack: StudioTrack;
  presetAkademik: PresetAkademik;
  outputLanguage: OutputLanguage;
  citationStyle: CitationStyle;
  projectContext: ProjectContext;
  
  // Progress Tracking (Record<toolId, boolean>)
  completedTools: Record<string, boolean>;
  
  // Actions
  setStudioTrack: (track: StudioTrack) => void;
  setPresetAkademik: (preset: PresetAkademik) => void;
  setOutputLanguage: (lang: OutputLanguage) => void;
  setCitationStyle: (style: CitationStyle) => void;
  updateProjectContext: (context: Partial<ProjectContext>) => void;
  toggleToolCompletion: (toolId: string, completed: boolean) => void;
  resetProgress: () => void;
}

const defaultContext: ProjectContext = {
  nama: '',
  prodi: '',
  judul: '',
  objek: '',
  metode: '',
  problemStatement: '',
  researchQuestion: '',
  variabel: '',
};

export const useStudioStore = create<StudioState>()(
  persist(
    (set) => ({
      studioTrack: 'akademik',
      presetAkademik: 'skripsi',
      outputLanguage: 'id',
      citationStyle: 'APA',
      projectContext: defaultContext,
      completedTools: {},

      setStudioTrack: (track) => set({ studioTrack: track }),
      setPresetAkademik: (preset) => set({ presetAkademik: preset }),
      setOutputLanguage: (lang) => set({ outputLanguage: lang }),
      setCitationStyle: (style) => set({ citationStyle: style }),
      updateProjectContext: (context) => 
        set((state) => ({ projectContext: { ...state.projectContext, ...context } })),
      toggleToolCompletion: (toolId, completed) =>
        set((state) => ({
          completedTools: { ...state.completedTools, [toolId]: completed }
        })),
      resetProgress: () => set({ completedTools: {} }),
    }),
    {
      name: 'penulis-cerdas-storage',
    }
  )
);
