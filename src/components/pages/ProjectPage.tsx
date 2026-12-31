import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { routeHref } from '../../data/site';
import { assetUrl } from '../../lib/assets';
import type { Project } from '../../types';
import { BrandIcon } from '../ui/BrandIcon';
import { Icon } from '../ui/Icon';
import { TechChip } from '../ui/TechChip';

export const ProjectPage = ({ project }: { project: Project }) => {
  const related = PROJECTS.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <article className="pt-16">
      <section className="section pb-12">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <a href={routeHref('/')} className="hover:text-brand">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href={`${routeHref('/')}#work`} className="hover:text-brand">
                  Projects
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-paper">
                {project.title}
              </li>
            </ol>
          </nav>

          <p className="flex items-center gap-2.5 text-sm font-medium text-brand">
            <Icon name={project.icon} className="size-5 shrink-0" />
            <span>{project.context}</span>
            <span className="text-mute">· {project.date}</span>
          </p>

          <h1 className="mt-3 max-w-4xl text-title leading-[1.06] font-bold tracking-[-0.035em] text-balance">
            {project.title}
          </h1>

          <p className="mt-5 max-w-[68ch] text-lg leading-relaxed text-mute sm:text-xl">
            {project.longDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                Live demo
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <BrandIcon name="GitHub" className="size-4 shrink-0" />
                View source on GitHub
              </a>
            )}
            <a href={`${routeHref('/')}#work`} className="btn btn-secondary">
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              All projects
            </a>
          </div>

          {project.image && (
            <figure className="mt-10 overflow-hidden rounded-card border border-line bg-graphite">
              <img
                src={assetUrl(`assets/projects/${project.image}-1200.webp`)}
                srcSet={`${assetUrl(`assets/projects/${project.image}-640.webp`)} 640w, ${assetUrl(`assets/projects/${project.image}-1200.webp`)} 1200w`}
                sizes="(min-width: 1280px) 1200px, 92vw"
                width={1200}
                height={750}
                fetchPriority="high"
                alt={project.imageAlt ?? `${project.title} mobile app interface preview`}
                className="aspect-[16/10] w-full object-cover"
              />
            </figure>
          )}

          <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-3">
            {project.metrics.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-mute">{label}</dt>
                <dd className="mt-1 text-xl font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section-band">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Problem statement</h2>
              <p className="mt-3 max-w-[66ch] text-mute">{project.problemStatement}</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Development contribution</h2>
              <p className="mt-3 max-w-[66ch] text-mute">{project.contribution}</p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Key features</h2>
              <ul className="mt-4 max-w-[66ch] space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Implementation details</h2>
              <ul className="mt-4 max-w-[66ch] list-disc space-y-2.5 pl-5 text-mute marker:text-brand">
                {project.implementation.map((detail) => (
                  <li key={detail} className="pl-1">
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="card p-6 sm:p-7">
              <h2 className="text-lg font-semibold tracking-tight">Technologies used</h2>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                {project.tech.map((name) => (
                  <TechChip key={name} name={name} />
                ))}
              </ul>
              <p className="mt-4 text-sm text-mute">{project.tags.join(' · ')}</p>

              <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-mute">Category</dt>
                  <dd className="text-right font-medium">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-mute">Platform</dt>
                  <dd className="text-right font-medium">{project.operatingSystem}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-mute">Year</dt>
                  <dd className="text-right font-medium">{project.date}</dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-line pt-5 text-sm text-mute">
                <p>
                  Built by{' '}
                  <a href={routeHref('/about/')} className="link-quiet font-medium text-paper">
                    Swyom Sanjog
                  </a>
                  . Explore{' '}
                  <a href={`${routeHref('/')}#skills`} className="link-quiet font-medium text-paper">
                    full technical skills
                  </a>{' '}
                  or{' '}
                  <a href={`${routeHref('/')}#contact`} className="link-quiet font-medium text-paper">
                    get in touch
                  </a>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">More projects</h2>
            <a href={routeHref('/about/')} className="link group">
              About Swyom Sanjog
              <ArrowRight className="link-arrow" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <a href={routeHref(`/projects/${item.id}/`)} className="card card-interactive group p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-sm text-mute">
                    <Icon name={item.icon} className="size-4 shrink-0 text-brand" />
                    {item.context} · {item.date}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold transition-colors group-hover:text-brand">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-mute">{item.solution}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
};
