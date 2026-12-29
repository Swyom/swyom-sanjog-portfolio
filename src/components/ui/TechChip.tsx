import { TECH_ICONS } from '../../data/portfolioData';
import type { TechName } from '../../types';
import { TechIcon } from './TechIcon';

/** Technology name with its logo; names without a logo, such as "REST APIs", show as text. */
export const TechChip = ({ name }: { name: string }) => (
  <li className="flex items-center gap-2 text-sm font-medium">
    {name in TECH_ICONS && <TechIcon name={name as TechName} size={18} />}
    {name}
  </li>
);
