import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import type { Project } from '../data/types';
import { statusLabel } from '../data/site';
import { projectPeriod } from '../lib/projects';
import { kindLabel } from '../lib/deck';
import CardFace from './CardFace';

/** The featured projects as a hand of cards. Picking one plays it onto the table above. */
export default function Hand({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  // The first project is already on the table, so only later picks animate.
  const [played, setPlayed] = useState(false);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects[index];
  const mid = (projects.length - 1) / 2;

  function pick(i: number) {
    if (i === index) return;
    setPlayed(true);
    setIndex(i);
  }
  function onKey(e: KeyboardEvent) {
    const last = projects.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick(next);
    cards.current[next]?.focus();
  }

  return (
    <div className="hand">
      <div
        className="stage"
        role="tabpanel"
        id="stage"
        aria-labelledby={`hand-${p.slug}`}
        data-played={played || undefined}
      >
        {p.cover && (
          <Link
            key={p.slug}
            className="stage__shot"
            to={`/${p.slug}`}
            viewTransition
            tabIndex={-1}
            aria-hidden="true"
          >
            <img
              src={p.cover.src}
              alt=""
              width={p.cover.width}
              height={p.cover.height}
              loading="lazy"
              decoding="async"
            />
          </Link>
        )}
        <div className="stage__copy">
          <p className="meta">
            <span className="status" data-status={p.status}>
              {statusLabel[p.status]}
            </span>
            <span>{kindLabel[p.kind]}</span>
            <span>{projectPeriod(p)}</span>
          </p>
          <h3>{p.title}</h3>
          <p className="stage__tagline">{p.tagline}</p>
          {p.highlights.length > 0 && (
            <dl className="figures">
              {p.highlights.slice(0, 2).map((h) => (
                <div key={h.label}>
                  <dt>{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="stage__links">
            <Link className="button button--primary" to={`/${p.slug}`} viewTransition>
              Read about it<span className="sr-only">: {p.title}</span>
            </Link>
            {p.links.map((l) => (
              <a key={l.href} className="text-link" href={l.href} rel="noopener">
                {l.label}
              </a>
            ))}
          </p>
        </div>
      </div>
      <div className="hand__cards" role="tablist" aria-label="Featured projects" onKeyDown={onKey}>
        {projects.map((q, i) => (
          <button
            key={q.slug}
            ref={(el) => {
              cards.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`hand-${q.slug}`}
            className="hand__card"
            aria-selected={i === index}
            aria-controls="stage"
            tabIndex={i === index ? 0 : -1}
            style={{ '--fan': i - mid, '--drop': (i - mid) ** 2 } as CSSProperties}
            onClick={() => pick(i)}
            onPointerEnter={() => {
              if (q.cover) new Image().src = q.cover.src;
            }}
          >
            <CardFace project={q} />
          </button>
        ))}
      </div>
    </div>
  );
}
