import { EDUCATION, EXPERIENCE } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { TechChip } from '../ui/TechChip';

const ROW = 'reveal grid gap-x-10 gap-y-3 border-t border-line py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]';

export const Experience = () => (
  <section id="experience" className="section">
    <div className="container-page">
      <SectionHeading title="Experience and education">
        Freelance React Native delivery alongside remote mobile and web development internships.
      </SectionHeading>

      <ol>
        {EXPERIENCE.map((item) => (
          <li key={item.id} className={ROW}>
            <div>
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.role}</h3>
              <p className="mt-2">
                {item.company}, {item.location.toLowerCase()}
              </p>
              <p className="text-mute">{item.period}</p>
            </div>
            <div>
              <ul className="list-disc space-y-2 pl-5 text-mute marker:text-brand">
                {item.highlights.map((point) => (
                  <li key={point} className="pl-1">
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2" aria-label="Technologies used">
                {item.stack.map((tech) => (
                  <TechChip key={tech} name={tech} />
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="reveal mt-10 mb-6 text-2xl font-semibold tracking-tight">Education</h3>
      <ul className="border-b border-line">
        {EDUCATION.map((edu) => (
          <li key={edu.degree} className={ROW}>
            <h4 className="text-lg leading-snug font-semibold tracking-tight">{edu.degree}</h4>
            <div>
              <p>{edu.institution}</p>
              <p className="text-mute">{edu.period}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
