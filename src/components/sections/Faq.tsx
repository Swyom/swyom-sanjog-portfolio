import { FAQS } from '../../data/portfolioData';
import { routeHref } from '../../data/site';

export const Faq = ({ showAboutLink = false }: { showAboutLink?: boolean }) => (
  <section id="faq" className="section section-band">
    <div className="container-page">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
        <div className="reveal self-start lg:sticky lg:top-28">
          <h2 className="text-title leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg text-mute">
            Quick, factual answers about my background, technical stack, mobile apps, and availability.
          </p>
          {showAboutLink && (
            <p className="mt-5 text-mute">
              Looking for the full biography?{' '}
              <a href={routeHref('/about/')} className="link-quiet font-medium text-paper">
                Visit the About page
              </a>
              .
            </p>
          )}
        </div>

        <div className="border-y border-line">
          {FAQS.map(({ question, answer }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group border-line not-first:border-t"
            >
              <summary className="service-row list-none [&::-webkit-details-marker]:hidden">
                <span className="text-sm font-semibold text-brand tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-lg font-semibold tracking-tight sm:text-xl">{question}</span>
                <span className="plus-minus group-open:[&::after]:rotate-0" aria-hidden="true" />
              </summary>
              <div className="pb-6 pl-0 sm:pl-10">
                <p className="max-w-[65ch] text-mute">{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  </section>
);
