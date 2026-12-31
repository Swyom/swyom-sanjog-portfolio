import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import { routeHref } from '../../data/site';
import { assetUrl } from '../../lib/assets';
import type { Project } from '../../types';
import { BrandIcon } from '../ui/BrandIcon';
import { Dialog } from '../ui/Dialog';
import { TechChip } from '../ui/TechChip';

export const ProjectDialog = ({ project, onClose }: { project: Project; onClose: () => void }) => (
  <Dialog title={project.title} subtitle={`${project.context}, ${project.date}`} onClose={onClose}>
    {project.image && (
      <img
        src={assetUrl(`assets/projects/${project.image}-1200.webp`)}
        width={1200}
        height={750}
        alt={project.imageAlt ?? `${project.title} mobile app interface preview`}
        className="aspect-[16/10] w-full rounded-control object-cover"
      />
    )}
    <p className="mt-6 max-w-[68ch] text-lg">{project.longDescription}</p>

    <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-line py-5 sm:grid-cols-3">
      {project.metrics.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-sm text-mute">{label}</dt>
          <dd className="mt-1 text-lg font-semibold">{value}</dd>
        </div>
      ))}
    </dl>

    <h3 className="mt-8 text-lg font-semibold tracking-tight">Key features</h3>
    <ul className="mt-3 max-w-[68ch] space-y-2.5">
      {project.features.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5">
          <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
          {feature}
        </li>
      ))}
    </ul>

    <h3 className="mt-8 text-lg font-semibold tracking-tight">Technologies used</h3>
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
      {project.tech.map((name) => (
        <TechChip key={name} name={name} />
      ))}
    </ul>
    <p className="mt-4 text-mute">{project.tags.join(', ')}</p>

    <div className="mt-8 flex flex-wrap gap-3">
      <a href={routeHref(`/projects/${project.id}/`)} className="btn btn-primary group">
        Full case study
        <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
      </a>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
          Live demo
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <BrandIcon name="GitHub" className="size-4 shrink-0" />
          View GitHub repository
        </a>
      )}
    </div>
  </Dialog>
);
