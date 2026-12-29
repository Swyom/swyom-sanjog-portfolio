import type { IconName } from './components/ui/Icon';
import type { TECH_ICONS } from './data/portfolioData';

export type TechName = keyof typeof TECH_ICONS;

export interface About {
  heading: string;
  bio: string[];
  features: { icon: IconName; title: string; desc: string }[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  /** Who or what the project was for. */
  context: string;
  date: string;
  problem: string;
  solution: string;
  longDescription: string;
  image: string;
  icon: IconName;
  tech: TechName[];
  /** Topics that are not technologies with an icon. */
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
  features: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Freelance' | 'Internship';
  stack: string[];
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface ProcessStep {
  icon: IconName;
  title: string;
  desc: string;
}

export interface Service {
  id: string;
  icon: IconName;
  title: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  tools: string[];
  timeline: string;
}

export interface SkillGroup {
  name: string;
  detail?: string;
  skills: TechName[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  width: number;
  height: number;
}

export interface Recognition {
  icon: IconName;
  title: string;
  detail: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  /** Null when DEV.to returned no usable link. */
  url: string | null;
}
