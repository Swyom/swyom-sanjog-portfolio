import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { routeHref } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { assetUrl } from '../../lib/assets';
import { NAV_ITEMS } from './navItems';

const SECTION_IDS = ['home', ...NAV_ITEMS.map((item) => item.id)];

export const Header = ({ route = '/' }: { route?: string }) => {
  const isHome = route === '/';
  const activeSection = useActiveSection(isHome ? SECTION_IDS : []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const navHref = (id: string) => {
    if (id === 'about' && !isHome) return routeHref('/about/');
    return isHome ? `#${id}` : `${routeHref('/')}#${id}`;
  };

  const navCurrent = (id: string): 'true' | 'page' | undefined => {
    if (isHome) return activeSection === id ? 'true' : undefined;
    if (id === 'about' && route === '/about/') return 'page';
    if (id === 'work' && route.startsWith('/projects/')) return 'page';
    return undefined;
  };

  // The header turns solid once the marker at the very top of the page scrolls away
  useEffect(() => {
    const marker = topRef.current;
    if (!marker) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div ref={topRef} className="absolute top-0 h-3 w-px" aria-hidden="true" />
      <header ref={headerRef} data-solid={scrolled || menuOpen} className="site-header">
        <div className="container-page flex h-16 items-center justify-between">
          <a href={isHome ? '#home' : routeHref('/')} aria-label="Swyom Sanjog, back to home" className="-m-1.5 shrink-0 p-1.5 transition-opacity duration-200 hover:opacity-85" onClick={() => setMenuOpen(false)}>
            <img
              src={assetUrl('assets/images/logo.webp')}
              alt=""
              width={109}
              height={112}
              className="h-9 w-auto"
            />
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="icon-button -mr-2 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>

          <nav id="site-nav" aria-label="Primary" data-open={menuOpen} className="site-nav">
            <ul className="flex flex-col short:grid short:grid-cols-2 max-lg:px-[clamp(1rem,4vw,2.5rem)] max-lg:py-3 lg:flex-row lg:items-center lg:gap-6 xl:gap-7">
              {NAV_ITEMS.map(({ label, id, icon: ItemIcon }) => (
                <li key={id}>
                  <a
                    href={navHref(id)}
                    aria-current={navCurrent(id)}
                    className={id === 'contact' ? 'nav-link nav-cta' : 'nav-link'}
                    onClick={() => setMenuOpen(false)}
                  >
                    <ItemIcon className="size-5 shrink-0 lg:hidden" aria-hidden="true" />
                    <span className="nav-label">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>
    </>
  );
};
