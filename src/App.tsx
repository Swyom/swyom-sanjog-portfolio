import { useState } from 'react';
import { CertificateDialog } from './components/dialogs/CertificateDialog';
import { ProjectDialog } from './components/dialogs/ProjectDialog';
import { ResumeDialog } from './components/dialogs/ResumeDialog';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About } from './components/sections/About';
import { Blog } from './components/sections/Blog';
import { Certificates } from './components/sections/Certificates';
import { Contact } from './components/sections/Contact';
import { Experience } from './components/sections/Experience';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Services } from './components/sections/Services';
import { Skills } from './components/sections/Skills';
import { useScrollReveal } from './hooks/useScrollReveal';
import type { Certificate, Project } from './types';

type OpenDialog =
  | { type: 'resume' }
  | { type: 'project'; project: Project }
  | { type: 'certificate'; certificate: Certificate };

export const App = () => {
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  useScrollReveal();
  const closeDialog = () => setDialog(null);

  return (
    <ErrorBoundary>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero onOpenResume={() => setDialog({ type: 'resume' })} />
        <Projects onSelect={(project) => setDialog({ type: 'project', project })} />
        <Services />
        <About />
        <Experience />
        <Skills />
        <Certificates onSelect={(certificate) => setDialog({ type: 'certificate', certificate })} />
        <Blog />
        <Contact />
      </main>
      <Footer />

      {dialog?.type === 'resume' && <ResumeDialog onClose={closeDialog} />}
      {dialog?.type === 'project' && <ProjectDialog project={dialog.project} onClose={closeDialog} />}
      {dialog?.type === 'certificate' && <CertificateDialog certificate={dialog.certificate} onClose={closeDialog} />}
    </ErrorBoundary>
  );
};
