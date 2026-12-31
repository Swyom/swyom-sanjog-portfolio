import type { Project } from '../types';
import {
  DEVTO_URL,
  FAQS,
  GITHUB_URL,
  LINKEDIN_URL,
  PROFILE,
  PROJECTS,
  X_URL,
} from './portfolioData';
import {
  canonicalUrl,
  LAST_MODIFIED,
  OG_IMAGE_URL,
  PERSON_ID,
  PORTRAIT_IMAGE_URL,
  SITE_URL,
  TWITTER_HANDLE,
  WEBSITE_ID,
} from './site';

export interface PageMeta {
  route: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType: 'profile' | 'article' | 'website';
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  jsonLd?: Record<string, unknown>;
}

const personEntity = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PROFILE.name,
  alternateName: [PROFILE.alternateName, 'P Swyom Sanjog'],
  jobTitle: 'Software Engineer and Mobile Application Developer',
  description:
    'Computer Science undergraduate pursuing B.Tech in CSE at Synergy Institute of Engineering & Technology, Dhenkanal (affiliated with BPUT, expected 2027), specializing in React Native, Expo, JavaScript, Python, Django, REST APIs, Supabase, PostgreSQL, Firebase, and mobile application development.',
  url: canonicalUrl('/'),
  image: PORTRAIT_IMAGE_URL,
  email: `mailto:${PROFILE.email}`,
  telephone: '+91-8018072417',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Angul',
    addressRegion: 'Odisha',
    addressCountry: 'IN',
  },
  alumniOf: [
    {
      '@type': 'CollegeOrUniversity',
      name: 'Synergy Institute of Engineering & Technology, Dhenkanal, Odisha',
      parentOrganization: {
        '@type': 'CollegeOrUniversity',
        name: 'Biju Patnaik University of Technology (BPUT)',
      },
    },
    {
      '@type': 'HighSchool',
      name: 'Kendriya Vidyalaya No. 1, Angul, Odisha',
    },
  ],
  knowsAbout: [
    'Software Engineering',
    'Mobile Application Development',
    'React Native',
    'Expo',
    'JavaScript',
    'TypeScript',
    'Python',
    'Django',
    'REST APIs',
    'Supabase',
    'PostgreSQL',
    'Firebase',
    'SQL',
    'React',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Android',
    'iOS',
    'Figma',
    'Git',
    'GitHub',
  ],
  sameAs: [LINKEDIN_URL, GITHUB_URL, X_URL, DEVTO_URL],
});

const websiteEntity = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: canonicalUrl('/'),
  name: PROFILE.name,
  alternateName: `${PROFILE.alternateName} Portfolio`,
  description:
    'Official portfolio of Swyom Sanjog — Software Engineer, Mobile Application Developer, and React Native Developer.',
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
});

const projectSchema = (project: Project) => {
  const url = canonicalUrl(`/projects/${project.id}/`);
  const schema: Record<string, unknown> = {
    '@type': 'SoftwareApplication',
    '@id': `${url}#app`,
    name: project.title,
    description: project.longDescription,
    url,
    applicationCategory: project.applicationCategory,
    operatingSystem: project.operatingSystem,
    author: { '@id': PERSON_ID },
  };
  if (project.image) {
    schema.image = `${SITE_URL}/assets/projects/${project.image}-1200.webp`;
  }
  if (project.githubUrl) {
    schema.codeRepository = project.githubUrl;
    schema.sameAs = project.githubUrl;
  }
  return schema;
};

const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

const faqSchema = () => ({
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});

const trimDescription = (text: string, maxLength = 158): string => {
  if (text.length <= maxLength) return text;
  const trimmed = text.slice(0, maxLength).replace(/\s+\S*$/, '').replace(/[.,;:\-–—\s]+$/, '');
  return `${trimmed}.`;
};

export const getHomeMeta = (): PageMeta => {
  const url = canonicalUrl('/');
  return {
    route: '/',
    title: 'Swyom Sanjog — Software Engineer & Mobile App Developer',
    description:
      'Swyom Sanjog (P. Swyom Sanjog) — Software Engineer & React Native Developer building Expo, Supabase, PostgreSQL, Firebase, and Django apps.',
    canonical: url,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'profile',
    ogImage: OG_IMAGE_URL,
    ogImageAlt:
      'Swyom Sanjog, Software Engineer and React Native mobile app developer, portrait and name on a charcoal and orange background',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': `${url}#profile`,
          url,
          name: 'Swyom Sanjog — Software Engineer & Mobile App Developer',
          description:
            'Official portfolio of Swyom Sanjog (P. Swyom Sanjog), a Software Engineer, Mobile Application Developer, and React Native Developer from Odisha, India.',
          inLanguage: 'en',
          dateModified: LAST_MODIFIED,
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
          about: { '@id': PERSON_ID },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: OG_IMAGE_URL,
            width: 1200,
            height: 630,
          },
          hasPart: { '@id': `${url}#projects` },
        },
        personEntity(),
        websiteEntity(),
        {
          '@type': 'ItemList',
          '@id': `${url}#projects`,
          name: 'Mobile App Projects by Swyom Sanjog',
          numberOfItems: PROJECTS.length,
          itemListElement: PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: canonicalUrl(`/projects/${project.id}/`),
            item: projectSchema(project),
          })),
        },
        faqSchema(),
      ],
    },
  };
};

export const getAboutMeta = (): PageMeta => {
  const url = canonicalUrl('/about/');
  return {
    route: '/about/',
    title: 'About Swyom Sanjog — Software Engineer & React Native Developer',
    description:
      'Biography, B.Tech CSE education (SIET Dhenkanal, BPUT, 2027), internships, freelance experience, technical skills, and FAQ for Swyom Sanjog (P. Swyom Sanjog).',
    canonical: url,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'profile',
    ogImage: OG_IMAGE_URL,
    ogImageAlt: 'About Swyom Sanjog, Software Engineer and React Native developer from Odisha, India',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${url}#about`,
          url,
          name: 'About Swyom Sanjog',
          description:
            'About Swyom Sanjog (P. Swyom Sanjog): education, experience, mobile and backend skills, recognition, and frequently asked questions.',
          inLanguage: 'en',
          dateModified: LAST_MODIFIED,
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: { '@id': PERSON_ID },
        },
        personEntity(),
        websiteEntity(),
        breadcrumbSchema([
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'About', url },
        ]),
        faqSchema(),
      ],
    },
  };
};

const PROJECT_DESCRIPTIONS: Record<string, string> = {
  'ama-bhasa':
    'Ama Bhasa Android app helping Santhali, Ho, and Juang speaking students learn Odia, with a Supabase-backed teacher CMS panel by Swyom Sanjog.',
  'smart-agriculture':
    'Smart Agriculture mobile app delivering real-time agricultural data to farmers using React Native, Expo, REST APIs, and Supabase by Swyom Sanjog.',
  'hse-safety-app':
    'HSE Safety App built for the BPUT Hackathon with quick incident reporting, emergency SOS alerts, and field safety guidelines by Swyom Sanjog.',
  'food-pre-ordering':
    'Freelance React Native & Expo food pre-ordering app with pickup time slots, recurring daily meal plans, and Supabase backend by Swyom Sanjog.',
  'digital-shop-billing':
    'Freelance Digital Shop Billing app built with React Native, Expo, and Supabase for automatic billing and emailed receipts by Swyom Sanjog.',
  abhyas:
    'Abhyas daily habit tracker built with React Native, Expo, and Supabase for daily check-offs and streak consistency tracking by Swyom Sanjog.',
  'finverse-expense-tracker':
    'FinVerse personal expense tracker built with React Native, Expo, and Firebase featuring UPI QR scanning, charts, and secure storage by Swyom Sanjog.',
};

export const getProjectMeta = (project: Project): PageMeta => {
  const url = canonicalUrl(`/projects/${project.id}/`);
  const ogImage = project.image ? `${SITE_URL}/assets/projects/${project.image}-1200.webp` : OG_IMAGE_URL;
  return {
    route: `/projects/${project.id}/`,
    title: `${project.title} | Swyom Sanjog`,
    description: PROJECT_DESCRIPTIONS[project.id] ?? trimDescription(`${project.problem} ${project.solution}`, 158),
    canonical: url,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType: 'article',
    ogImage,
    ogImageAlt: project.imageAlt ?? `${project.title} built by Swyom Sanjog`,
    ogImageWidth: project.image ? 1200 : 1200,
    ogImageHeight: project.image ? 750 : 630,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: `${project.title} — Swyom Sanjog`,
          description: project.longDescription,
          inLanguage: 'en',
          dateModified: LAST_MODIFIED,
          isPartOf: { '@id': WEBSITE_ID },
          about: { '@id': `${url}#app` },
          author: { '@id': PERSON_ID },
        },
        projectSchema(project),
        personEntity(),
        websiteEntity(),
        breadcrumbSchema([
          { name: 'Home', url: canonicalUrl('/') },
          { name: 'Projects', url: `${canonicalUrl('/')}#work` },
          { name: project.title, url },
        ]),
      ],
    },
  };
};

export const getNotFoundMeta = (): PageMeta => ({
  route: '/404.html',
  title: 'Page Not Found — Swyom Sanjog',
  description: 'The requested page could not be found on Swyom Sanjog’s portfolio.',
  canonical: canonicalUrl('/'),
  robots: 'noindex, follow',
  ogType: 'website',
  ogImage: OG_IMAGE_URL,
  ogImageAlt: 'Swyom Sanjog portfolio',
  ogImageWidth: 1200,
  ogImageHeight: 630,
});

export const getAllIndexablePages = (): PageMeta[] => [
  getHomeMeta(),
  getAboutMeta(),
  ...PROJECTS.map(getProjectMeta),
];

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** Generates the exact SEO, Open Graph, Twitter, and JSON-LD head block for any prerendered route. */
export const renderSeoHead = (meta: PageMeta): string => {
  const lines = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="author" content="${escapeHtml(PROFILE.name)}" />`,
    `<meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtml(PROFILE.name)}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `<meta property="og:image:type" content="${meta.ogImage.endsWith('.webp') ? 'image/webp' : 'image/jpeg'}" />`,
    `<meta property="og:image:width" content="${meta.ogImageWidth}" />`,
    `<meta property="og:image:height" content="${meta.ogImageHeight}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`,
    ...(meta.ogType === 'profile'
      ? [
          `<meta property="profile:first_name" content="Swyom" />`,
          `<meta property="profile:last_name" content="Sanjog" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="${TWITTER_HANDLE}" />`,
    `<meta name="twitter:creator" content="${TWITTER_HANDLE}" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(meta.ogImageAlt)}" />`,
  ];

  if (meta.jsonLd) {
    // Prevent premature closing script tags inside JSON-LD.
    const json = JSON.stringify(meta.jsonLd, null, 2).replace(/</g, '\\u003c');
    lines.push(`<script type="application/ld+json">\n${json}\n</script>`);
  }

  return lines.join('\n    ');
};
