import { Link } from 'react-router';
import type { Education, Role } from '../data/types';
import CardFace from './CardFace';
import { period, projectBySlug } from '../lib/projects';

interface Entry {
  org: string;
  title: string;
  when: string;
  where: string;
  points: string[];
  project?: string;
}

function Entries({ items }: { items: Entry[] }) {
  return (
    <ol className="career-list">
      {items.map((e) => {
        const project = projectBySlug(e.project);
        return (
          <li key={e.org + e.title}>
            <div className="career-when">
              <p>{e.when}</p>
              <p>{e.where}</p>
              {project && (
                <Link className="career-card" to={`/${project.slug}`} viewTransition tabIndex={-1} aria-hidden="true">
                  <CardFace project={project} />
                </Link>
              )}
            </div>
            <div>
              <h3>{e.org}</h3>
              <p className="career-title">{e.title}</p>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {project && (
                <Link className="text-link" to={`/${project.slug}`} viewTransition>
                  See the {e.org} project
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Career({ experience, education }: { experience: Role[]; education: Education[] }) {
  return (
    <>
      <section id="experience" className="home-section page-width" aria-labelledby="exp-title">
        <h2 id="exp-title">Experience</h2>
        <Entries items={experience.map((r) => ({ ...r, when: period(r.start, r.end), where: r.location }))} />
      </section>
      <section id="education" className="home-section page-width" aria-labelledby="edu-title">
        <h2 id="edu-title">Education</h2>
        <Entries
          items={education.map((e) => ({
            org: e.school,
            title: e.degree,
            when: period(e.start, e.end),
            where: e.location,
            points: e.points,
          }))}
        />
      </section>
    </>
  );
}
