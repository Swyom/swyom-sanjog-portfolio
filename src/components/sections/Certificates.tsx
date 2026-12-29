import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { CERTIFICATES, RECOGNITION } from '../../data/portfolioData';
import { assetUrl } from '../../lib/assets';
import { stagger } from '../../lib/motion';
import type { Certificate } from '../../types';
import { Icon } from '../ui/Icon';
import { SectionHeading } from '../ui/SectionHeading';

export const Certificates = ({ onSelect }: { onSelect: (certificate: Certificate) => void }) => {
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // The arrows disable at either end, tracked by watching the first and last cards
  useEffect(() => {
    const list = listRef.current;
    const first = list?.firstElementChild;
    const last = list?.lastElementChild;
    if (!list || !first || !last) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          if (target === first) setAtStart(intersectionRatio > 0.95);
          if (target === last) setAtEnd(intersectionRatio > 0.95);
        }
      },
      { root: list, threshold: [0, 0.95, 1] }
    );
    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const list = listRef.current;
    const card = list?.querySelector('li');
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({ left: direction * (card.offsetWidth + gap) });
  };

  return (
    <section id="certificates" className="section section-band">
      <div className="container-page">
        <SectionHeading
          title="Certificates"
          aside={
            <div className="flex gap-2">
              <button
                type="button"
                className="icon-button border border-line-strong"
                aria-label="Previous certificate"
                disabled={atStart}
                onClick={() => scrollByCard(-1)}
              >
                <ChevronLeft className="size-5 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button border border-line-strong"
                aria-label="Next certificate"
                disabled={atEnd}
                onClick={() => scrollByCard(1)}
              >
                <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          }
        />

        <div className="reveal">
          <ul ref={listRef} className="certificate-row">
            {CERTIFICATES.map((certificate) => {
              const image = `assets/certificates/${certificate.image}`;
              return (
                <li key={certificate.image} className="w-[min(84vw,22.5rem)] shrink-0 snap-start">
                  <article className="card card-interactive group">
                    <div className="relative bg-canvas p-3">
                      <img
                        src={assetUrl(`${image}-560.webp`)}
                        srcSet={`${assetUrl(`${image}-560.webp`)} 560w, ${assetUrl(`${image}.webp`)} ${certificate.width}w`}
                        sizes="(min-width: 480px) 340px, 78vw"
                        width={certificate.width}
                        height={certificate.height}
                        loading="lazy"
                        decoding="async"
                        alt={`${certificate.title} certificate from ${certificate.issuer} (${certificate.date})`}
                        className="aspect-[7/5] w-full rounded object-contain"
                      />
                      <span className="certificate-zoom" aria-hidden="true">
                        <Maximize2 className="size-4 shrink-0" />
                      </span>
                    </div>
                    <div className="flex grow flex-col p-5">
                      <h3 className="line-clamp-2 min-h-[2.6em] text-lg leading-[1.3] font-semibold">
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          className="cursor-pointer text-left outline-none after:absolute after:inset-0"
                          onClick={() => onSelect(certificate)}
                        >
                          {certificate.title}
                        </button>
                      </h3>
                      <p className="mt-auto flex flex-wrap justify-between gap-x-4 gap-y-1 pt-3 text-sm text-mute">
                        <span>{certificate.issuer}</span>
                        <span className="tabular-nums">{certificate.date}</span>
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        <h3 className="reveal mt-14 text-2xl font-semibold tracking-tight">Achievements and recognition</h3>
        <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {RECOGNITION.map(({ icon, title, detail }, index) => (
            <li key={detail} className="reveal" style={stagger(index)}>
              <div className="flex gap-4 border-t-2 border-line pt-5">
                <Icon name={icon} className="size-6 shrink-0 text-brand" />
                <p>
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-mute">{detail}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
