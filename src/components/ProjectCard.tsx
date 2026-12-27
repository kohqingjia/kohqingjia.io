import { Link } from 'react-router';
import type { Project } from '../data/types';
import { statusLabel } from '../data/site';
import { projectPeriod } from '../lib/projects';
import { rankOf, suitOf } from '../lib/deck';
import CardIndex from './CardIndex';
import Sprite from './Sprite';
/** A project's full card in the deck. The whole card links to its page. */
export default function ProjectCard({ project: p }: { project: Project }) {
  const suit = suitOf[p.kind];
  return (
    <article className="card project-card" data-suit={suit} style={{ viewTransitionName: `card-${p.slug}` }}>
      <div className="project-card__top">
        <CardIndex rank={rankOf(p)} suit={suit} />
        <p>
          {p.status === 'building' && <strong>{statusLabel.building}</strong>}
          {projectPeriod(p)}
        </p>
      </div>
      <div className="project-card__art">
        {p.cover ? (
          <img
            src={p.cover.src}
            alt=""
            width={p.cover.width}
            height={p.cover.height}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <Sprite slug={p.slug} file={p.sprite} size={128} />
        )}
      </div>
      <h2>
        <Link to={`/${p.slug}`} viewTransition>
          {p.title}
        </Link>
      </h2>
      <p className="project-card__tagline">{p.tagline}</p>
    </article>
  );
}
