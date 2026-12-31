import { ArrowRight } from 'lucide-react';
import { ABOUT } from '../../data/portfolioData';
import { routeHref } from '../../data/site';
import { assetUrl } from '../../lib/assets';
import { stagger } from '../../lib/motion';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/SectionHeading';

const [LEAD, ...DETAILS] = ABOUT.bio;

export const About = () => (
  <section id="about" className="section">
    <div className="container-page">
      <SectionHeading
        title={ABOUT.heading}
        aside={
          <a href={routeHref('/about/')} className="link group">
            Full About page
            <ArrowRight className="link-arrow" aria-hidden="true" />
          </a>
        }
      />
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <img
          src={assetUrl('assets/images/about-480.webp')}
          srcSet={`${assetUrl('assets/images/about-480.webp')} 480w, ${assetUrl('assets/images/about-800.webp')} 800w`}
          sizes="(min-width: 1280px) 473px, (min-width: 1024px) 38vw, 92vw"
          width={800}
          height={1067}
          loading="lazy"
          decoding="async"
          alt="Illustration of Swyom Sanjog planning a mobile app at a desk with code on the monitors"
          className="reveal aspect-square w-full rounded-card object-cover object-[50%_30%] sm:aspect-[16/10] lg:aspect-[4/5]"
        />
        <div>
          <p className="reveal text-xl leading-normal font-medium text-pretty sm:text-2xl">{LEAD}</p>
          <div className="reveal mt-6 space-y-4 text-mute">
            {DETAILS.map((paragraph) => (
              <p key={paragraph} className="max-w-[66ch]">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {ABOUT.features.map(({ icon, title, desc }, index) => (
              <li key={title} className="reveal" style={stagger(index % 2)}>
                <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                  <Icon name={icon} className="size-5 shrink-0 text-brand" />
                  {title}
                </h3>
                <p className="mt-2 text-mute">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
