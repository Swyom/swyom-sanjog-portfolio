import {
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Dumbbell,
  GitBranch,
  Globe,
  GraduationCap,
  Handshake,
  HardHat,
  type LucideIcon,
  Medal,
  MessageSquareText,
  Palette,
  PenTool,
  ReceiptText,
  Rocket,
  Server,
  Smartphone,
  Sprout,
  Trophy,
  Utensils,
  Wallet,
  Wrench,
} from 'lucide-react';

/** Icons that portfolioData.ts refers to by name. */
const ICONS = {
  bookOpen: BookOpen,
  briefcase: BriefcaseBusiness,
  code: Code2,
  dumbbell: Dumbbell,
  gitBranch: GitBranch,
  globe: Globe,
  graduation: GraduationCap,
  handshake: Handshake,
  hardhat: HardHat,
  medal: Medal,
  messageSquare: MessageSquareText,
  palette: Palette,
  penTool: PenTool,
  receipt: ReceiptText,
  rocket: Rocket,
  server: Server,
  smartphone: Smartphone,
  sprout: Sprout,
  trophy: Trophy,
  utensils: Utensils,
  wallet: Wallet,
  wrench: Wrench,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export const Icon = ({ name, className = 'size-5 shrink-0' }: { name: IconName; className?: string }) => {
  const Component = ICONS[name];
  return <Component className={className} strokeWidth={1.75} aria-hidden="true" />;
};
