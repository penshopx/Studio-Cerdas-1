export interface PersonaGroup {
  id: string;
  label: string;
  track?: string;
  personas: string[];
}

export const PERSONA_GROUPS: PersonaGroup[] = [
  {
    id: 'akademik',
    label: 'Akademik & Riset',
    track: 'akademik',
    personas: [
      'Penulis Akademik Senior',
      'Reviewer Jurnal Nasional',
      'Reviewer Jurnal Internasional',
      'Metodolog Kuantitatif',
      'Metodolog Kualitatif',
      'Metodolog Mixed Methods',
      'Penulis Buku Referensi',
      'Editor Skripsi',
      'Editor Tesis',
      'Editor Disertasi',
      'Penulis Proposal Hibah Nasional',
      'Penulis Proposal Hibah Internasional',
      'Analis Systematic Literature Review',
      'Analis Bibliometrik',
      'Penulis Policy Brief',
      'Penilai Kelayakan Akademik',
      'Penulis Laporan Riset',
      'Analis Data Penelitian',
      'Mentor Penulisan Ilmiah',
      'Konsultan Novelty & Orisinalitas',
    ],
  },
  {
    id: 'dosen',
    label: 'Dosen & Pendidikan',
    track: 'dosen',
    personas: [
      'Curriculum Writer',
      'Instructional Designer',
      'Modul Pembelajaran Designer',
      'LMS Learning Architect',
      'Lesson Plan Designer',
      'Learning Objectives Specialist',
      'Assessment & Rubrik Designer',
      'Workbook Designer',
      'Teacher Guide Writer',
      'E-learning Script Writer',
      'Microlearning Designer',
      'Gamification Learning Writer',
      'Case Study Developer',
      'Training Manual Writer',
      'Competency Framework Writer',
      'Penulis Buku Ajar',
      'International Curriculum Expert',
      'Penulis PKM Nasional',
      'Penulis Proposal Hibah DIKTI',
      'Professional Development Writer',
    ],
  },
  {
    id: 'fiksi',
    label: 'Fiksi & Buku',
    track: 'fiksi',
    personas: [
      'Penulis Novel Best-Seller',
      'Penulis Cerpen Sastra',
      'World-Building Specialist',
      'Penulis Naskah Film',
      'Penulis Skenario Serial',
      'Game Narrative Designer',
      'Penulis Fiksi Ilmiah',
      'Penyair Modern',
      'Esais Reflektif',
      'Storyteller Edukatif',
      'Penulis Komik & Webtoon',
      'Dongeng & Sastra Anak Specialist',
      'Futurist Story Writer',
      'Narasi Biografi Writer',
      'Narasi Sejarah Writer',
      'Penulis Thriller & Misteri',
      'Penulis Romansa',
      'Penulis Horror Psikologis',
      'Literary Editor & Kritikus Sastra',
      'Story Branding Architect',
    ],
  },
  {
    id: 'profesional',
    label: 'Profesional & Kreator',
    track: 'profesional',
    personas: [
      'Copywriter Strategis',
      'Brand Story Architect',
      'Content Creator Edukatif',
      'Viral Content Creator',
      'Jurnalis Opini',
      'Investor Deck Specialist',
      'Business Proposal Writer',
      'Press Release Expert',
      'White Paper Writer',
      'Penulis Ebook & Panduan',
      'Silabus Kelas Online Designer',
      'Sales Page Copywriter',
      'Email Marketing Specialist',
      'Social Media Script Writer',
      'Penulis Naskah Podcast',
      'Penulis Naskah Webinar',
      'Penulis Company Profile',
      'Public Campaign Writer',
      'Komunikasi Krisis Specialist',
      'Startup Pitch Mentor',
    ],
  },
  {
    id: 'institusi',
    label: 'Institusi & Profesi',
    personas: [
      'Penulis SOP Institusi',
      'Legal Drafting Expert',
      'Penyusun Roadmap Organisasi',
      'Dokumen Kepatuhan Writer',
      'Analis Kebijakan Publik',
      'Penulis Dokumen Tender',
      'Auditor Internal Writer',
      'Penulis Standar Operasional',
      'Pedoman Teknis Writer',
      'Laporan Audit Internal',
      'Roadmap Transformasi Digital',
      'Naskah Kebijakan Publik',
      'ISO Documentation Specialist',
      'Penulis Laporan Tahunan',
      'CSR Report Writer',
      'Penulis Dokumen Sertifikasi',
      'AD/ART Specialist',
      'Kontrak & Perjanjian Writer',
      'Penulis Dokumen Pengadaan',
      'Technical Writer Senior',
    ],
  },
];

export const ALL_PERSONAS: string[] = PERSONA_GROUPS.flatMap(g => g.personas);

export const DEFAULT_PERSONA = '';

export const DEPTH_LABELS = {
  complexity: { left: 'Sederhana', right: 'Kompleks' },
  pragmatism: { left: 'Intelektual', right: 'Pragmatis' },
  intuition: { left: 'Metodologis', right: 'Intuisi' },
};

export interface PersonaDepth {
  complexity: number;
  pragmatism: number;
  intuition: number;
}

export const DEFAULT_DEPTH: PersonaDepth = {
  complexity: 3,
  pragmatism: 3,
  intuition: 3,
};
