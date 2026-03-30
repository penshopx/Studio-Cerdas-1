import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type StudioTrack = 'akademik' | 'fiksi' | 'profesional';
export type PresetAkademik = 'skripsi' | 'jurnal' | 'proposal' | 'tesis' | 'dosen';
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

export interface LockedDecision {
  key: string;
  label: string;
  content: string;
  toolId: string;
  lockedAt: number;
}

// Lock key constants
export const LOCK_KEYS = {
  TOPIK: 'topik',
  GAP: 'gap',
  RQ: 'rq',
  METODE: 'metode',
  OUTLINE: 'outline',
  PREMIS: 'premis',
  KARAKTER: 'karakter',
} as const;

// Which toolIds can lock which decision
export const TOOL_LOCK_MAP: Record<string, { key: string; label: string; btnLabel: string }[]> = {
  'wizard-ide':      [{ key: 'topik',  label: 'Topik Penelitian',          btnLabel: '🔒 Kunci sebagai Topik' }],
  'gap-analysis':    [{ key: 'gap',    label: 'Problem & Gap Analysis',    btnLabel: '🔒 Kunci sebagai Gap Statement' }],
  'rq-builder':      [{ key: 'rq',     label: 'Research Questions',        btnLabel: '🔒 Kunci sebagai RQ & Tujuan' }],
  'rancang-metode':  [{ key: 'metode', label: 'Rancangan Metodologi',      btnLabel: '🔒 Kunci sebagai Metodologi' }],
  'operasional-var': [{ key: 'metode', label: 'Variabel & Operasionalisasi', btnLabel: '🔒 Kunci sebagai Metode' }],
  'kalkulator-sampel':[{ key: 'metode',label: 'Sampling & Populasi',       btnLabel: '🔒 Kunci sebagai Sampling' }],
  'outline-bab1-5':  [{ key: 'outline',label: 'Outline Skripsi Bab 1–5',  btnLabel: '🔒 Kunci sebagai Outline' }],
  'outline-bab1':    [{ key: 'outline',label: 'Outline Bab 1 Detail',      btnLabel: '🔒 Kunci sebagai Outline Bab 1' }],
  // Jurnal
  'jurnal-topik':    [{ key: 'topik',  label: 'Topik Jurnal',              btnLabel: '🔒 Kunci sebagai Topik Jurnal' }],
  'jurnal-gap':      [{ key: 'gap',    label: 'Literature Gap',            btnLabel: '🔒 Kunci sebagai Literature Gap' }],
  'imrad-intro':     [{ key: 'rq',     label: 'Research Objective',        btnLabel: '🔒 Kunci sebagai Objective' }],
  'imrad-methods':   [{ key: 'metode', label: 'Research Methods',          btnLabel: '🔒 Kunci sebagai Methods' }],
  // Proposal
  'proposal-latar':  [{ key: 'topik',  label: 'Latar Belakang & Urgensi', btnLabel: '🔒 Kunci sebagai Latar Belakang' }],
  'proposal-gap':    [{ key: 'gap',    label: 'Research Gap & Novelty',    btnLabel: '🔒 Kunci sebagai Gap & Novelty' }],
  // Fiksi
  'generator-premis':[{ key: 'premis', label: 'Premis Cerita',             btnLabel: '🔒 Kunci sebagai Premis' }],
  'logline-builder': [{ key: 'premis', label: 'Logline',                   btnLabel: '🔒 Kunci sebagai Logline' }],
  'profil-tokoh':    [{ key: 'karakter','label': 'Profil Tokoh Utama',     btnLabel: '🔒 Kunci sebagai Profil Tokoh' }],
  'struktur-3babak': [{ key: 'outline', label: 'Struktur 3 Babak',         btnLabel: '🔒 Kunci sebagai Struktur Cerita' }],
};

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

  // Locked Decisions (agentic state machine)
  lockedDecisions: Record<string, LockedDecision>;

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
  lockDecision: (key: string, label: string, content: string, toolId: string) => void;
  unlockDecision: (key: string) => void;
  clearAllLocks: () => void;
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
      lockedDecisions: {},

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
          const updated = [newEntry, ...existing].slice(0, 3);
          return { savedOutputs: { ...state.savedOutputs, [toolId]: updated } };
        }),
      clearSavedOutputs: (toolId) =>
        set((state) => {
          const { [toolId]: _, ...rest } = state.savedOutputs;
          return { savedOutputs: rest };
        }),
      lockDecision: (key, label, content, toolId) =>
        set((state) => ({
          lockedDecisions: {
            ...state.lockedDecisions,
            [key]: { key, label, content, toolId, lockedAt: Date.now() }
          }
        })),
      unlockDecision: (key) =>
        set((state) => {
          const { [key]: _, ...rest } = state.lockedDecisions;
          return { lockedDecisions: rest };
        }),
      clearAllLocks: () => set({ lockedDecisions: {} }),
    }),
    {
      name: 'penulis-cerdas-storage',
    }
  )
);
