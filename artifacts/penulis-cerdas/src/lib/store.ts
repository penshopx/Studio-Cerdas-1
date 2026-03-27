import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type StudioTrack = 'akademik' | 'fiksi' | 'profesional';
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

export interface SavedOutput {
  prompt: string;
  timestamp: number;
  toolTitle?: string;
}

interface StudioState {
  // Settings
  studioTrack: StudioTrack;
  presetAkademik: PresetAkademik;
  outputLanguage: OutputLanguage;
  citationStyle: CitationStyle;
  projectContext: ProjectContext;

  // Progress Tracking
  completedTools: Record<string, boolean>;

  // Saved Output History (max 3 per tool)
  savedOutputs: Record<string, SavedOutput[]>;

  // Actions
  setStudioTrack: (track: StudioTrack) => void;
  setPresetAkademik: (preset: PresetAkademik) => void;
  setOutputLanguage: (lang: OutputLanguage) => void;
  setCitationStyle: (style: CitationStyle) => void;
  updateProjectContext: (context: Partial<ProjectContext>) => void;
  toggleToolCompletion: (toolId: string, completed: boolean) => void;
  resetProgress: () => void;
  addSavedOutput: (toolId: string, prompt: string, toolTitle?: string) => void;
  clearSavedOutputs: (toolId: string) => void;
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
      savedOutputs: {},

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
      addSavedOutput: (toolId, prompt, toolTitle) =>
        set((state) => {
          const existing = state.savedOutputs[toolId] || [];
          const newEntry: SavedOutput = { prompt, timestamp: Date.now(), toolTitle };
          const updated = [newEntry, ...existing].slice(0, 3); // max 3
          return { savedOutputs: { ...state.savedOutputs, [toolId]: updated } };
        }),
      clearSavedOutputs: (toolId) =>
        set((state) => {
          const { [toolId]: _, ...rest } = state.savedOutputs;
          return { savedOutputs: rest };
        }),
    }),
    {
      name: 'penulis-cerdas-storage',
    }
  )
);
