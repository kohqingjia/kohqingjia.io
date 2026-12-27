import { Link } from 'react-router';
import { site } from '../data/site';
import { alsoParticipated, awards, education, experience, skills } from '../data/career';
import { allProjects, featuredProjects } from '../lib/projects';
import Career from '../components/Career';
import GithubActivity from '../components/GithubActivity';
import Hand from '../components/Hand';
import NameCards from '../components/NameCards';
import SkillIcon from '../components/SkillIcon';
import ScrollScene from '../components/visual/ScrollScene';
import { useTitle } from '../lib/useTitle';

export default function Home() {
  useTitle(site.name);
  return (
    <>
      <section className="hero page-width" aria-labelledby="hero-title">
        <h1 id="hero-title" className="sr-only">
          {site.name}
        </h1>
        <NameCards />
        <div className="hero__row">
          <p className="hero__intro">{site.intro}</p>
          <div className="hero__side">
            <p>
              {site.headline}, {site.location}
            </p>
            <p className="hero__actions">
              <a className="button button--primary" href="#projects">
                See my projects
              </a>
              <a className="button" href={site.links.resume}>
                Résumé (PDF)
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="home-section page-width" aria-labelledby="projects-title">
        <header className="split-heading">
          <h2 id="projects-title">Projects: pick a card</h2>
          <Link to="/projects" className="text-link">
            See all {allProjects.length} projects
          </Link>
        </header>
        <Hand projects={featuredProjects} />
      </section>

      <section id="about" className="home-section page-width" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        <div className="about-grid">
          <div className="card portrait">
            <img
              src={site.photo.portrait.src}
              alt={site.photo.alt}
              width={site.photo.portrait.width}
              height={site.photo.portrait.height}
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            {site.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <dl className="fact-grid">
              {site.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            className="about-workshop"
            src="/sprites/workshop.svg"
            width="264"
            height="200"
            alt="Pixel illustration of QJ at a laptop, with a desk lamp, a plant and two robot helpers"
            loading="lazy"
          />
        </div>
        <GithubActivity />
      </section>

      <Career experience={experience} education={education} />

      <section id="skills" className="home-section page-width" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills and tools</h2>
        <dl className="skills">
          {skills.map((g) => (
            <div key={g.name}>
              <dt>{g.name}</dt>
              <dd>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.name}>
                      <SkillIcon icon={s.icon} />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="awards" className="home-section page-width" aria-labelledby="awards-title">
        <h2 id="awards-title">Hackathons and awards</h2>
        <ul className="awards">
          {awards.map((a) => (
            <li key={a.title}>
              <h3>
                {a.project ? (
                  <Link className="text-link" to={`/${a.project}`}>
                    {a.title}
                  </Link>
                ) : (
                  a.title
                )}
              </h3>
              <p>{a.detail}</p>
            </li>
          ))}
        </ul>
        <p className="awards-notes">
          Also took part in{' '}
          {alsoParticipated.map((a, i) => (
            <span key={a.title}>
              {i > 0 && ' and '}
              {a.project ? (
                <Link className="text-link" to={`/${a.project}`}>
                  {a.title}
                </Link>
              ) : (
                a.title
              )}
            </span>
          ))}
          .
        </p>
      </section>

      <section id="contact" className="home-section page-width contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <p>
          {site.openTo}. Based in {site.location}.
        </p>
        <a className="contact__email" href={`mailto:${site.links.email}`}>
          {site.links.email}
        </a>
        <ul className="contact__links">
          <li>
            <a className="text-link" href={site.links.linkedin} rel="me">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="text-link" href={site.links.github} rel="me">
              GitHub
            </a>
          </li>
          <li>
            <a className="text-link" href={site.links.resume}>
              Résumé (PDF)
            </a>
          </li>
        </ul>
        <ScrollScene />
      </section>
    </>
  );
}
