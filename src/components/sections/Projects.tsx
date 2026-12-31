import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { GITHUB_URL, PROJECTS } from '../../data/portfolioData';
import { routeHref } from '../../data/site';
import { assetUrl } from '../../lib/assets';
import { stagger } from '../../lib/motion';
import type { Project } from '../../types';
import { BrandIcon } from '../ui/BrandIcon';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/SectionHeading';
import { TechChip } from '../ui/TechChip';

const HOME_PROJECTS = PROJECTS.filter((project) => project.showOnHome !== false);
const CATEGORIES = ['All', ...new Set(HOME_PROJECTS.map((project) => project.category))];

const ProjectCard = ({ project, onSelect }: { project: Project; onSelect: (project: Project) => void }) => {
  const image = (width: number) => assetUrl(`assets/projects/${project.image}-${width}.webp`);

  return (
    <article className="card card-interactive group">
      {project.image && (
        <img
          src={image(640)}
          srcSet={`${image(640)} 640w, ${image(1200)} 1200w`}
          sizes="(min-width: 1280px) 586px, (min-width: 768px) 46vw, 92vw"
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          alt={project.imageAlt ?? `${project.title} mobile app interface preview`}
          className="aspect-[16/10] w-full object-cover"
        />
      )}

      <div className="flex grow flex-col p-5 sm:p-7">
        <p className="flex items-center gap-2.5 text-sm text-mute">
          <Icon name={project.icon} className="size-5 shrink-0 text-brand" />
          {project.context}
          <span className="ml-auto">{project.date}</span>
        </p>
        <h3 className="mt-3 text-2xl leading-tight font-semibold tracking-tight text-balance">
          {/* The ::after layer makes the whole card clickable with a single tab stop */}
          <button
            type="button"
            aria-haspopup="dialog"
            className="cursor-pointer text-left outline-none after:absolute after:inset-0"
            onClick={() => onSelect(project)}
          >
            {project.title}
          </button>
        </h3>

        <dl className="mt-5 grid gap-4 lg:grid-cols-2 lg:gap-6">
          <div>
            <dt className="text-sm font-semibold">The problem</dt>
            <dd className="mt-1 text-mute">{project.problem}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold">What the app does</dt>
            <dd className="mt-1 text-mute">{project.solution}</dd>
          </div>
        </dl>

        <ul className="mt-6 mb-6 flex flex-wrap gap-x-5 gap-y-2" aria-label="Technologies">
          {project.tech.map((name) => (
            <TechChip key={name} name={name} />
          ))}
        </ul>

        <div className="mt-auto flex min-h-16 items-end justify-between gap-3 border-t border-line pt-5">
          <span className="inline-flex h-11 items-center gap-2 font-semibold transition-colors duration-200 group-hover:text-brand" aria-hidden="true">
            View details
            <ArrowRight className="size-[1.125rem] shrink-0 text-brand transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
          <span className="relative z-10 flex gap-2">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-compact" aria-label={`Live demo of ${project.title}`}>
                <ExternalLink className="size-[1.125rem] shrink-0" aria-hidden="true" />
                Live demo
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-compact" aria-label={`${project.title} on GitHub`}>
                <BrandIcon name="GitHub" className="size-[1.125rem] shrink-0" />
                GitHub
              </a>
            )}
          </span>
        </div>
      </div>
    </article>
  );
};

export const Projects = ({ onSelect }: { onSelect: (project: Project) => void }) => {
  const [category, setCategory] = useState('All');
  const visible = category === 'All' ? HOME_PROJECTS : HOME_PROJECTS.filter((project) => project.category === category);

  return (
    <section id="work" className="section">
      <div className="container-page">
        <SectionHeading
          title="Selected work"
          aside={
            <a className="link group" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              All GitHub projects
              <ArrowUpRight className="link-arrow" aria-hidden="true" />
            </a>
          }
        >
          Six featured mobile apps: three delivered to freelance clients, and three for language learning, farming and field safety.
        </SectionHeading>

        <div className="mb-8 flex flex-wrap gap-x-6 gap-y-1" role="group" aria-label="Filter projects">
          {CATEGORIES.map((name) => (
            <button key={name} type="button" className="filter" aria-pressed={category === name} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {visible.map((project, index) => (
            <li key={project.id} className="reveal" style={stagger(index % 2)}>
              <ProjectCard project={project} onSelect={onSelect} />
            </li>
          ))}
        </ul>

        <div className="reveal mt-10 border-t border-line pt-6">
          <p className="text-sm font-semibold text-mute">Full project case studies</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {PROJECTS.map((project) => (
              <li key={project.id}>
                <a href={routeHref(`/projects/${project.id}/`)} className="link-quiet text-mute">
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
