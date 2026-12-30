// Tipe inti portofolio Windows 98 Mirza Maulana.
// Bentuknya mengikuti data asli di src/data/translations.ts.

export type Language = 'id' | 'en' | 'es' | 'ja';

export type WindowId =
  | 'fast-cv'
  | 'projects'
  | 'skills'
  | 'terminal'
  | 'about'
  | 'contact'
  | 'media-player';

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  icon: string;
}

export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'backend' | 'tools' | 'opensource';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, 'all'>;
  tags: string[];
  metrics: string;
  featured: boolean;
  version: string;
  lastUpdated: string;
  highlights: string[];
  githubUrl?: string;
  demoUrl?: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
  level: number;
  experience: string;
  details: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  driverVersion: string;
  status: string;
  skills: Skill[];
}

export interface CareerExperience {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  badgeId: string;
}

export interface DesktopShortcut {
  id: WindowId;
  title: string;
  icon: string;
  badge?: string;
  badgeColor?: 'blue' | 'green' | 'yellow' | 'red';
  position: { x: number; y: number };
  description: string;
}

export interface ClippyKnowledgeItem {
  keywords: string[];
  response: string;
}
