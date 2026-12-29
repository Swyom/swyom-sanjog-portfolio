import { SOCIALS } from '../../data/portfolioData';
import { BrandIcon } from '../ui/BrandIcon';

export const SocialLinks = () => (
  <ul className="flex gap-2">
    {SOCIALS.map(({ name, url }) => (
      <li key={name}>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="icon-button border border-line"
        >
          <BrandIcon name={name} className="size-[1.125rem] shrink-0" />
        </a>
      </li>
    ))}
  </ul>
);
