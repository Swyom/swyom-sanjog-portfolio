/** Canonical site identity and URL helpers shared by the app, SEO head tags, and prerender script. */
export const SITE_URL = 'https://swyom.github.io/swyom-sanjog-portfolio';
export const BASE_PATH = '/swyom-sanjog-portfolio/';
export const LAST_MODIFIED = '2026-12-31';
export const LAST_MODIFIED_ISO = '2026-12-31T00:00:00+05:30';
export const TWITTER_HANDLE = '@SwyomSanjog';

export const OG_IMAGE_URL = `${SITE_URL}/assets/og-image.jpg`;
export const PORTRAIT_IMAGE_URL = `${SITE_URL}/assets/images/portrait-880.webp`;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Builds an app-relative href that works under GitHub Pages' project sub-path. */
export const routeHref = (route: string): string => {
  const clean = route.replace(/^\/+/, '');
  if (!clean) return BASE_PATH;
  return `${BASE_PATH}${clean.endsWith('/') ? clean : `${clean}/`}`;
};

/** Builds an absolute canonical URL for a route (always with trailing slash for GitHub Pages directories). */
export const canonicalUrl = (route: string): string => {
  const clean = route.replace(/^\/+/, '');
  if (!clean) return `${SITE_URL}/`;
  return `${SITE_URL}/${clean.endsWith('/') ? clean : `${clean}/`}`;
};

/** Normalizes a browser or SSR pathname to a clean route key (e.g. '/', '/about/', '/projects/ama-bhasa/'). */
export const normalizeRoute = (pathname: string): string => {
  let path = pathname.split('?')[0].split('#')[0];
  if (path.startsWith(BASE_PATH)) path = `/${path.slice(BASE_PATH.length)}`;
  else if (path === BASE_PATH.slice(0, -1)) path = '/';
  if (path === '/index.html') return '/';
  if (path.endsWith('/index.html')) path = path.slice(0, -'index.html'.length);
  if (!path.startsWith('/')) path = `/${path}`;
  if (path !== '/' && !path.endsWith('/')) path = `${path}/`;
  return path;
};
