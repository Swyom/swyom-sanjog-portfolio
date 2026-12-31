import { useState } from 'react';
import { CertificateDialog } from './components/dialogs/CertificateDialog';
import { ProjectDialog } from './components/dialogs/ProjectDialog';
import { ResumeDialog } from './components/dialogs/ResumeDialog';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AboutPage } from './components/pages/AboutPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { ProjectPage } from './components/pages/ProjectPage';
import { About } from './components/sections/About';
import { Blog } from './components/sections/Blog';
import { Certificates } from './components/sections/Certificates';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Faq } from './components/sections/Faq';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Services } from './components/sections/Services';
import { Skills } from './components/sections/Skills';
import { PROJECTS } from './data/portfolioData';
import { normalizeRoute } from './data/site';
import { useScrollReveal } from './hooks/useScrollReveal';
import type { Certificate, Project } from './types';

type OpenDialog =
  | { type: 'resume' }
  | { type: 'project'; project: Project }
  | { type: 'certificate'; certificate: Certificate };

const findProjectByRoute = (route: string): Project | undefined => {
  const match = route.match(/^\/projects\/([^/]+)\/$/);
  if (!match) return undefined;
  return PROJECTS.find((project) => project.id === match[1]);
};

export const App = ({ initialRoute }: { initialRoute?: string }) => {
  const route = normalizeRoute(initialRoute ?? (typeof window !== 'undefined' ? window.location.pathname : '/'));
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  useScrollReveal();
  const closeDialog = () => setDialog(null);

  const projectPage = findProjectByRoute(route);
  const isHome = route === '/';
  const isAbout = route === '/about/';

  return (
    <ErrorBoundary>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header route={route} />
      <main id="main" tabIndex={-1} className="outline-none">
        {isHome && (
          <>
            <Hero onOpenResume={() => setDialog({ type: 'resume' })} />
            <Projects onSelect={(project) => setDialog({ type: 'project', project })} />
            <Services />
            <About />
            <Experience />
            <Skills />
            <Certificates onSelect={(certificate) => setDialog({ type: 'certificate', certificate })} />
            <Blog />
            <Faq showAboutLink />
            <Contact />
          </>
        )}
        {isAbout && <AboutPage />}
        {projectPage && <ProjectPage project={projectPage} />}
        {!isHome && !isAbout && !projectPage && <NotFoundPage />}
      </main>
      <Footer route={route} />

      {dialog?.type === 'resume' && <ResumeDialog onClose={closeDialog} />}
      {dialog?.type === 'project' && <ProjectDialog project={dialog.project} onClose={closeDialog} />}
      {dialog?.type === 'certificate' && <CertificateDialog certificate={dialog.certificate} onClose={closeDialog} />}
    </ErrorBoundary>
  );
};
