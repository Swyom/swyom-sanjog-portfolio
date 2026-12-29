import { SKILL_GROUPS } from '../../data/portfolioData';
import { stagger } from '../../lib/motion';
import { SectionHeading } from '../ui/SectionHeading';
import { TechIcon } from '../ui/TechIcon';

export const Skills = () => (
  <section id="skills" className="section">
    <div className="container-page">
      <SectionHeading title="Technologies I use">
        What I work with across client projects, internships and hackathons.
      </SectionHeading>
      {/* Groups of four or more take half the row, smaller ones a third */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
        {SKILL_GROUPS.map((group, index) => (
          <li
            key={group.name}
            className={`reveal ${group.skills.length > 3 ? 'sm:max-lg:col-span-2 lg:col-span-3' : 'lg:col-span-2'}`}
            style={stagger(index % 3)}
          >
            <div className="card p-5 sm:p-7">
              <h3 className="text-lg font-semibold tracking-tight">{group.name}</h3>
              {group.detail && <p className="text-sm text-mute">{group.detail}</p>}
              <ul className={`mt-6 grid gap-x-3 gap-y-5 max-sm:grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] ${group.skills.length > 3 ? 'sm:grid-cols-2' : ''}`}>
                {group.skills.map((name) => (
                  <li key={name} className="flex items-center gap-2.5 font-medium sm:gap-3">
                    <TechIcon name={name} size={28} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
