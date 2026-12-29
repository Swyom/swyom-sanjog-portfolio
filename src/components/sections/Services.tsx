import { useState } from 'react';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { FREELANCE_PROCESS, SERVICES } from '../../data/portfolioData';
import { stagger } from '../../lib/motion';
import { Icon } from '../ui/Icon';
import { TechChip } from '../ui/TechChip';

export const Services = () => {
  const [openId, setOpenId] = useState<string | null>(SERVICES[0].id);

  return (
    <section id="services" className="section section-band">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <div className="reveal self-start lg:sticky lg:top-28">
            <h2 className="text-title leading-[1.08] font-semibold tracking-[-0.03em] text-balance">What I can build for you</h2>
            <p className="mt-4 max-w-[46ch] text-lg text-mute">
              Bring an idea, a Figma file or an app that needs work. You deal with one developer from the first conversation to delivery.
            </p>
            <a href="#contact" className="btn btn-primary group mt-7">
              Discuss your project
              <ArrowRight className="size-[1.125rem] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>

          <ul className="border-y border-line">
            {SERVICES.map((service, index) => {
              const isOpen = openId === service.id;
              return (
                <li key={service.id} className="reveal border-line not-first:border-t" style={stagger(index)}>
                  <h3>
                    <button
                      type="button"
                      id={`${service.id}-button`}
                      aria-expanded={isOpen}
                      aria-controls={`${service.id}-panel`}
                      onClick={() => setOpenId(isOpen ? null : service.id)}
                      className="service-row"
                    >
                      <Icon name={service.icon} className="size-6 shrink-0 text-brand" />
                      <span className="text-xl font-semibold tracking-tight sm:text-2xl">{service.title}</span>
                      <span className="plus-minus" aria-hidden="true" />
                      <span className="col-start-2 text-base font-normal text-mute">{service.shortDesc}</span>
                    </button>
                  </h3>
                  <div id={`${service.id}-panel`} role="region" aria-labelledby={`${service.id}-button`} data-open={isOpen} className="accordion">
                    <div>
                      <div className="pb-8 sm:pl-10">
                        <p className="max-w-[60ch]">{service.fullDesc}</p>
                        <h4 className="mt-6 font-semibold">What you’ll receive</h4>
                        <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-6 flex items-center gap-2.5 text-mute">
                          <Clock className="size-4 shrink-0" aria-hidden="true" />
                          Usually takes {service.timeline}
                        </p>
                        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Tools">
                          {service.tools.map((tool) => (
                            <TechChip key={tool} name={tool} />
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <h3 className="reveal mt-16 text-2xl font-semibold tracking-tight sm:mt-20">How a project runs</h3>
        <ol className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FREELANCE_PROCESS.map(({ icon, title, desc }, index) => (
            <li key={title} className="reveal border-t-2 border-line pt-5" style={stagger(index)}>
              <h4 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
                <Icon name={icon} className="size-5 shrink-0 text-brand" />
                {index + 1}. {title}
              </h4>
              <p className="mt-2 text-mute">{desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
