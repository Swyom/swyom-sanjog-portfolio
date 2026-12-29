import { TECH_ICONS } from '../../data/portfolioData';
import { assetUrl } from '../../lib/assets';
import type { TechName } from '../../types';

export const TechIcon = ({ name, size, className = '' }: { name: TechName; size: number; className?: string }) => (
  <img
    src={assetUrl(`assets/tech/${TECH_ICONS[name]}.svg`)}
    alt=""
    width={size}
    height={size}
    loading="lazy"
    decoding="async"
    className={`shrink-0 object-contain ${className}`.trim()}
    style={{ width: size, height: size }}
  />
);
