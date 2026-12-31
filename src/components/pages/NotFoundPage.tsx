import { ArrowLeft, Compass } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { routeHref } from '../../data/site';

export const NotFoundPage = () => (
  <section className="section pt-32 pb-24">
    <div className="container-page max-w-3xl">
      <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-brand uppercase">
        <Compass className="size-4 shrink-0" aria-hidden="true" />
        Error 404
      </p>
      <h1 className="mt-3 text-title leading-[1.06] font-bold tracking-[-0.035em]">
        Page not found
      </h1>
      <p className="mt-4 max-w-[56ch] text-lg text-mute">
        The link you followed doesn’t exist on Swyom Sanjog’s portfolio. You can return to the homepage, read the About page, or open one of the project case studies below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={routeHref('/')} className="btn btn-primary">
          <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
          Back to home
        </a>
        <a href={routeHref('/about/')} className="btn btn-secondary">
          About Swyom Sanjog
        </a>
        <a href={`${routeHref('/')}#contact`} className="btn btn-secondary">
          Contact
        </a>
      </div>

      <h2 className="mt-12 text-lg font-semibold tracking-tight">Project case studies</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          <li key={project.id}>
            <a href={routeHref(`/projects/${project.id}/`)} className="link-quiet text-mute">
              {project.title}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
