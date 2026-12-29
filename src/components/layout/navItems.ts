import { Award, BriefcaseBusiness, Cpu, FolderKanban, History, Mail, Newspaper, User } from 'lucide-react';

/** Page sections in the order they appear. */
export const NAV_ITEMS = [
  { label: 'Projects', id: 'work', icon: FolderKanban },
  { label: 'Services', id: 'services', icon: BriefcaseBusiness },
  { label: 'About', id: 'about', icon: User },
  { label: 'Experience', id: 'experience', icon: History },
  { label: 'Tech stack', id: 'skills', icon: Cpu },
  { label: 'Certificates', id: 'certificates', icon: Award },
  { label: 'Blog', id: 'blog', icon: Newspaper },
  { label: 'Contact', id: 'contact', icon: Mail },
];
