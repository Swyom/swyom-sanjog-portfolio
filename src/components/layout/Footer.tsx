import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { routeHref } from '../../data/site';
import { NAV_ITEMS } from './navItems';
import { SocialLinks } from './SocialLinks';

export const Footer = ({ route = '/' }: { route?: string }) => {
  const isHome = route === '/';
  const hrefFor = (id: string) => (id === 'about' ? routeHref('/about/') : isHome ? `#${id}` : `${routeHref('/')}#${id}`);

  return (
    <footer className="border-t border-line">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <p className="text-xl font-semibold tracking-tight">{PROFILE.name}</p>
            <p className="mt-1 text-mute">{PROFILE.role}</p>
            <a className="link-quiet mt-3" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
              {NAV_ITEMS.map(({ id, label }) => (
                <li key={id}>
                  <a href={hrefFor(id)} className="block py-2.5 text-mute transition-colors duration-200 hover:text-brand">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          {/* The year comes from build time in the prerendered HTML and updates on hydration */}
          <p className="text-sm text-mute" suppressHydrationWarning>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.alternateName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <SocialLinks />
            <a href={isHome ? '#home' : '#main'} className="icon-button border border-line" aria-label="Back to top" title="Back to top">
              <ArrowUp className="size-5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
