import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ABOUT,
  EDUCATION,
  EXPERIENCE,
  GITHUB_URL,
  LINKEDIN_URL,
  PROFILE,
  PROJECTS,
  RECOGNITION,
  SKILL_GROUPS,
} from '../../data/portfolioData';
import { routeHref } from '../../data/site';
import { assetUrl } from '../../lib/assets';
import { SocialLinks } from '../layout/SocialLinks';
import { Faq } from '../sections/Faq';
import { Icon } from '../ui/Icon';
import { TechIcon } from '../ui/TechIcon';

export const AboutPage = () => (
  <div className="pt-16">
    <section className="section pb-10">
      <div className="container-page">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-mute">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a href={routeHref('/')} className="hover:text-brand">
                Home
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-paper">
              About
            </li>
          </ol>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <img
            src={assetUrl('assets/images/about-800.webp')}
            srcSet={`${assetUrl('assets/images/about-480.webp')} 480w, ${assetUrl('assets/images/about-800.webp')} 800w`}
            sizes="(min-width: 1280px) 473px, (min-width: 1024px) 38vw, 92vw"
            width={800}
            height={1067}
            fetchPriority="high"
            alt="Illustration of Swyom Sanjog planning mobile and web applications at a desk"
            className="aspect-square w-full rounded-card object-cover object-[50%_30%] sm:aspect-[16/10] lg:aspect-[4/5]"
          />

          <div>
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">About</p>
            <h1 className="mt-3 text-title leading-[1.06] font-bold tracking-[-0.035em] text-balance">
              About {PROFILE.name}
            </h1>
            <p className="mt-3 text-lg font-medium text-paper sm:text-xl">
              {PROFILE.role}
            </p>
            <p className="mt-1 text-sm text-mute">
              Also known as {PROFILE.alternateName} · {PROFILE.location}
            </p>

            <div className="mt-6 space-y-4 text-mute">
              {ABOUT.bio.map((paragraph) => (
                <p key={paragraph} className="max-w-[66ch] text-base leading-relaxed sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`${routeHref('/')}#contact`} className="btn btn-primary group">
                Get in touch
                <ArrowRight className="size-[1.125rem] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a href={routeHref('/')} className="btn btn-secondary">
                <ArrowLeft className="size-[1.125rem] shrink-0" aria-hidden="true" />
                Back to portfolio
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <SocialLinks />
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-mute">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex items-center gap-1">
                  LinkedIn profile
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="link-quiet inline-flex items-center gap-1">
                  GitHub (@Swyom)
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section section-band">
      <div className="container-page">
        <h2 className="text-title leading-[1.08] font-semibold tracking-[-0.03em]">Education</h2>
        <ul className="mt-8 border-y border-line">
          {EDUCATION.map((edu) => (
            <li
              key={edu.degree}
              className="grid gap-x-10 gap-y-2 border-line py-7 not-first:border-t lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">{edu.degree}</h3>
              <div>
                <p>{edu.institution}</p>
                <p className="text-mute">{edu.period}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-title leading-[1.08] font-semibold tracking-[-0.03em]">Experience</h2>
        <ol className="mt-8 border-y border-line">
          {EXPERIENCE.map((item) => (
            <li
              key={item.id}
              className="grid gap-x-10 gap-y-3 border-line py-7 not-first:border-t lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <div>
                <h3 className="text-xl font-semibold tracking-tight">{item.role}</h3>
                <p className="mt-1">
                  {item.company}, {item.location}
                </p>
                <p className="text-mute">{item.period}</p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-mute marker:text-brand">
                {item.highlights.map((point) => (
                  <li key={point} className="pl-1">
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="section">
      <div className="container-page">
        <h2 className="text-title leading-[1.08] font-semibold tracking-[-0.03em]">Technical expertise</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {SKILL_GROUPS.map((group) => (
            <li
              key={group.name}
              className={group.skills.length > 3 ? 'sm:max-lg:col-span-2 lg:col-span-3' : 'lg:col-span-2'}
            >
              <div className="card p-5 sm:p-7">
                <h3 className="text-lg font-semibold tracking-tight">{group.name}</h3>
                {group.detail && <p className="text-sm text-mute">{group.detail}</p>}
                <ul className={`mt-5 grid gap-x-3 gap-y-4 max-sm:grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] ${group.skills.length > 3 ? 'sm:grid-cols-2' : ''}`}>
                  {group.skills.map((name) => (
                    <li key={name} className="flex items-center gap-2.5 font-medium">
                      <TechIcon name={name} size={24} />
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-semibold tracking-tight">Recognition and cohorts</h2>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {RECOGNITION.map(({ icon, title, detail }) => (
            <li key={detail} className="flex gap-4 border-t-2 border-line pt-5">
              <Icon name={icon} className="size-6 shrink-0 text-brand" />
              <p>
                <span className="block font-semibold">{title}</span>
                <span className="block text-mute">{detail}</span>
              </p>
            </li>
          ))}
        </ul>

        <h2 className="mt-16 text-2xl font-semibold tracking-tight">Project case studies</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <li key={project.id}>
              <a
                href={routeHref(`/projects/${project.id}/`)}
                className="card card-interactive group p-5 transition-colors"
              >
                <p className="flex items-center gap-2 text-sm text-mute">
                  <Icon name={project.icon} className="size-4 shrink-0 text-brand" />
                  {project.context} · {project.date}
                </p>
                <h3 className="mt-2 font-semibold transition-colors group-hover:text-brand">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-mute">{project.solution}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <Faq />
  </div>
);
