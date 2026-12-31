import { Fragment } from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { PROFILE, STATS } from '../../data/portfolioData';
import { assetUrl } from '../../lib/assets';
import { stagger } from '../../lib/motion';
import { SocialLinks } from '../layout/SocialLinks';

const portrait = (width: number, format: string) =>
  `${assetUrl(`assets/images/portrait-${width}.${format}`)} ${width}w`;
const PORTRAIT_SIZES = '(min-width: 1024px) 464px, (min-width: 480px) 400px, 92vw';

export const Hero = ({ onOpenResume }: { onOpenResume: () => void }) => (
  <section id="home" className="hero overflow-x-clip pt-16">
    <div className="container-page grid items-center gap-x-12 gap-y-12 pt-10 pb-14 short:grid-cols-[1.25fr_1fr] short:items-start short:gap-x-8 short:pt-6 short:pb-10 lg:grid-cols-[1.25fr_1fr] lg:pt-14 lg:pb-20">
      <div>
        <h1 className="text-display leading-[0.94] font-bold tracking-[-0.045em]">
          <span className="hero-line">
            <span style={stagger(0)}>Swyom</span>
          </span>{' '}
          <span className="hero-line">
            <span style={stagger(1)}>Sanjog</span>
          </span>
        </h1>
        <p className="enter mt-6 text-lg font-semibold tracking-tight text-balance sm:text-2xl short:text-xl" style={stagger(2)}>
          {/* Keeps hyphenated or pipe-separated terms cleanly aligned */}
          {PROFILE.role.split(' ').map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              {index > 0 && ' '}
              <span className={word === '|' ? 'text-brand' : 'whitespace-nowrap'}>{word}</span>
            </Fragment>
          ))}
        </p>
        <p className="enter enter-solid mt-4 max-w-[54ch] text-lg text-mute">{PROFILE.bio}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="btn btn-primary enter group" style={stagger(4)}>
            View my work
            <ArrowRight className="size-[1.125rem] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <button type="button" className="btn btn-secondary enter" style={stagger(5)} onClick={onOpenResume}>
            <FileText className="size-[1.125rem] shrink-0" aria-hidden="true" />
            Resume
          </button>
        </div>

        <div className="enter mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 short:flex-col short:items-start" style={stagger(6)}>
          <SocialLinks />
          <p className="flex items-baseline gap-2.5 text-sm text-mute">
            <span className="size-2 shrink-0 rounded-full bg-available" aria-hidden="true" />
            {PROFILE.availability}
          </p>
        </div>
      </div>

      <div className="hero-figure mx-auto w-full max-w-[25rem] lg:max-w-[29rem]">
        <picture>
          <source type="image/avif" srcSet={`${portrait(480, 'avif')}, ${portrait(880, 'avif')}`} sizes={PORTRAIT_SIZES} />
          <img
            src={assetUrl('assets/images/portrait-880.webp')}
            srcSet={`${portrait(480, 'webp')}, ${portrait(880, 'webp')}`}
            sizes={PORTRAIT_SIZES}
            width={880}
            height={890}
            fetchPriority="high"
            alt="Portrait of Swyom Sanjog, Software Engineer and React Native mobile app developer"
          />
        </picture>
      </div>
    </div>

    <div className="bg-graphite">
      <dl className="container-page grid gap-y-3 py-7 sm:grid-cols-3 sm:gap-x-8">
        {STATS.map(({ value, label }) => (
          <div key={label} className="flex items-baseline gap-3">
            <dt className="order-2 text-mute">{label}</dt>
            <dd className="min-w-12 shrink-0 text-3xl font-semibold tracking-tight whitespace-nowrap sm:min-w-0">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
