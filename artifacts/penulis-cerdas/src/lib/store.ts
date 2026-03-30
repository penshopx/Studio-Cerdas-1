import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type PersonaDepth, DEFAULT_DEPTH } from './personas';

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
  // Dosen — Hibah
  JUDUL_HIBAH: 'judul_hibah',
  SKEMA_HIBAH: 'skema_hibah',
  // Dosen — PKM
  JUDUL_PKM: 'judul_pkm',
  MITRA_PKM: 'mitra_pkm',
  // Dosen — Pengajaran
  MATA_KULIAH: 'mata_kuliah',
  // Kreator & Trainer
  TOPIK_KELAS: 'topik_kelas',
  // Buku
  PREMIS_BUKU: 'premis_buku',
  OUTLINE_BUKU: 'outline_buku',
} as const;

// Which toolIds can lock which decision
export const TOOL_LOCK_MAP: Record<string, { key: string; label: string; btnLabel: string }[]> = {
  // ── SKRIPSI ──────────────────────────────────────────────────────────────
  'wizard-ide':       [{ key: 'topik',       label: 'Topik Penelitian',          btnLabel: '🔒 Kunci sebagai Topik' }],
  'gap-analysis':     [{ key: 'gap',         label: 'Problem & Gap Analysis',    btnLabel: '🔒 Kunci sebagai Gap Statement' }],
  'rq-builder':       [{ key: 'rq',          label: 'Research Questions',        btnLabel: '🔒 Kunci sebagai RQ & Tujuan' }],
  'rancang-metode':   [{ key: 'metode',      label: 'Rancangan Metodologi',      btnLabel: '🔒 Kunci sebagai Metodologi' }],
  'operasional-var':  [{ key: 'metode',      label: 'Variabel & Operasionalisasi', btnLabel: '🔒 Kunci sebagai Metode' }],
  'kalkulator-sampel':[{ key: 'metode',      label: 'Sampling & Populasi',       btnLabel: '🔒 Kunci sebagai Sampling' }],
  'outline-bab1-5':   [{ key: 'outline',     label: 'Outline Skripsi Bab 1–5',  btnLabel: '🔒 Kunci sebagai Outline' }],
  'outline-bab1':     [{ key: 'outline',     label: 'Outline Bab 1 Detail',      btnLabel: '🔒 Kunci sebagai Outline Bab 1' }],
  // ── JURNAL ───────────────────────────────────────────────────────────────
  'jurnal-topik':     [{ key: 'topik',       label: 'Topik Jurnal',              btnLabel: '🔒 Kunci sebagai Topik Jurnal' }],
  'jurnal-gap':       [{ key: 'gap',         label: 'Literature Gap',            btnLabel: '🔒 Kunci sebagai Literature Gap' }],
  'imrad-intro':      [{ key: 'rq',          label: 'Research Objective',        btnLabel: '🔒 Kunci sebagai Objective' }],
  'imrad-methods':    [{ key: 'metode',      label: 'Research Methods',          btnLabel: '🔒 Kunci sebagai Methods' }],
  // ── PROPOSAL ─────────────────────────────────────────────────────────────
  'proposal-latar':   [{ key: 'topik',       label: 'Latar Belakang & Urgensi', btnLabel: '🔒 Kunci sebagai Latar Belakang' }],
  'proposal-gap':     [{ key: 'gap',         label: 'Research Gap & Novelty',    btnLabel: '🔒 Kunci sebagai Gap & Novelty' }],
  // ── DOSEN — HIBAH ────────────────────────────────────────────────────────
  'proposal-hibah':   [
    { key: 'judul_hibah', label: 'Judul Proposal Hibah',  btnLabel: '🔒 Kunci sebagai Judul Hibah' },
    { key: 'skema_hibah', label: 'Skema & Ruang Lingkup', btnLabel: '🔒 Kunci sebagai Skema Hibah' },
  ],
  'roadmap-penelitian':    [{ key: 'topik',       label: 'Roadmap Penelitian',      btnLabel: '🔒 Kunci sebagai Roadmap' }],
  'justifikasi-anggaran-hibah': [{ key: 'skema_hibah', label: 'Skema Anggaran Hibah', btnLabel: '🔒 Kunci sebagai Skema Anggaran' }],
  // ── DOSEN — PKM ──────────────────────────────────────────────────────────
  'proposal-pkm':     [
    { key: 'judul_pkm',  label: 'Judul PKM',              btnLabel: '🔒 Kunci sebagai Judul PKM' },
    { key: 'mitra_pkm',  label: 'Profil Mitra PKM',       btnLabel: '🔒 Kunci sebagai Mitra PKM' },
  ],
  'analisis-mitra-pkm': [{ key: 'mitra_pkm', label: 'Analisis Mitra PKM',        btnLabel: '🔒 Kunci sebagai Profil Mitra' }],
  // ── DOSEN — PENGAJARAN ────────────────────────────────────────────────────
  'rps-generator':    [{ key: 'mata_kuliah', label: 'Mata Kuliah & RPS',          btnLabel: '🔒 Kunci sebagai Mata Kuliah' }],
  'rps-silabus':      [{ key: 'mata_kuliah', label: 'Mata Kuliah & RPS',          btnLabel: '🔒 Kunci sebagai Mata Kuliah' }],
  'rpp-modul':        [{ key: 'mata_kuliah', label: 'Mata Kuliah & RPP',          btnLabel: '🔒 Kunci sebagai Mata Kuliah' }],
  'generator-soal':   [{ key: 'mata_kuliah', label: 'Mata Kuliah & Soal Ujian',   btnLabel: '🔒 Kunci sebagai Mata Kuliah' }],
  'buku-ajar':        [{ key: 'outline',     label: 'Outline Buku Ajar',          btnLabel: '🔒 Kunci sebagai Outline Buku Ajar' }],
  // ── KREATOR & TRAINER ─────────────────────────────────────────────────────
  'silabus-kelas-online': [{ key: 'topik_kelas', label: 'Topik & Silabus Kelas', btnLabel: '🔒 Kunci sebagai Topik Kelas' }],
  'ebook-populer':        [{ key: 'topik_kelas', label: 'Topik Ebook',           btnLabel: '🔒 Kunci sebagai Topik Ebook' }],
  // ── FIKSI ─────────────────────────────────────────────────────────────────
  'generator-premis': [{ key: 'premis',      label: 'Premis Cerita',             btnLabel: '🔒 Kunci sebagai Premis' }],
  'logline-builder':  [{ key: 'premis',      label: 'Logline',                   btnLabel: '🔒 Kunci sebagai Logline' }],
  'profil-tokoh':     [{ key: 'karakter',    label: 'Profil Tokoh Utama',        btnLabel: '🔒 Kunci sebagai Profil Tokoh' }],
  'struktur-3babak':  [{ key: 'outline',     label: 'Struktur 3 Babak',          btnLabel: '🔒 Kunci sebagai Struktur Cerita' }],
  // ── BUKU ──────────────────────────────────────────────────────────────────
  'konsep-buku':      [{ key: 'premis_buku', label: 'Konsep & Premis Buku',      btnLabel: '🔒 Kunci sebagai Konsep Buku' }],
  'outline-buku':     [{ key: 'outline_buku',label: 'Outline Buku',              btnLabel: '🔒 Kunci sebagai Outline Buku' }],
};

interface StudioState {
  // Settings
  studioTrack: StudioTrack;
  presetAkademik: PresetAkademik;
  outputLanguage: OutputLanguage;
  citationStyle: CitationStyle;
  projectContext: ProjectContext;

  // Persona & Writing Depth (Julycia AI system)
  activePersona: string;
  personaDepth: PersonaDepth;
  recentPersonas: string[];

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
  setActivePersona: (persona: string) => void;
  setPersonaDepth: (depth: Partial<PersonaDepth>) => void;
  clearRecentPersonas: () => void;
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
      activePersona: '',
      personaDepth: DEFAULT_DEPTH,
      recentPersonas: [],
      completedTools: {},
      savedOutputs: {},
      lockedDecisions: {},

      setStudioTrack: (track) => set({ studioTrack: track }),
      setPresetAkademik: (preset) => set({ presetAkademik: preset }),
      setOutputLanguage: (lang) => set({ outputLanguage: lang }),
      setCitationStyle: (style) => set({ citationStyle: style }),
      updateProjectContext: (context) =>
        set((state) => ({ projectContext: { ...state.projectContext, ...context } })),
      setActivePersona: (persona) =>
        set((state) => {
          const recents = persona
            ? [persona, ...state.recentPersonas.filter(p => p !== persona)].slice(0, 5)
            : state.recentPersonas;
          return { activePersona: persona, recentPersonas: recents };
        }),
      setPersonaDepth: (depth) =>
        set((state) => ({ personaDepth: { ...state.personaDepth, ...depth } })),
      clearRecentPersonas: () => set({ recentPersonas: [] }),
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
