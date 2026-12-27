import { useState } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router';
import { site } from '../data/site';
import type { ProjectKind } from '../data/types';
import { allProjects } from '../lib/projects';
import { byKind, kindLabel, kinds, suitOf } from '../lib/deck';
import ProjectCard from '../components/ProjectCard';
import Suit from '../components/Suit';
import { useTitle } from '../lib/useTitle';

const wholeDeck = kinds.flatMap(byKind);

export default function ProjectsPage() {
  useTitle(`Projects · ${site.name}`);
  const navigate = useNavigate();
  const [kind, setKind] = useState<ProjectKind | null>(null);
  const shown = kind ? byKind(kind) : wholeDeck;

  // The browser slides each card to its new place; without support it just swaps.
  function sort(next: ProjectKind | null) {
    if (next === kind) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !document.startViewTransition) setKind(next);
    else document.startViewTransition(() => flushSync(() => setKind(next)));
  }
  function draw() {
    const card = shown[Math.floor(Math.random() * shown.length)];
    navigate(`/${card.slug}`, { viewTransition: true });
  }

  return (
    <div className="page-width projects-page">
      <header className="page-head">
        <h1>Every project, one deck</h1>
        <p>Everything I've built or am building, sorted by suit. The jokers are research, where the answer is still open.</p>
      </header>
      <div className="suits">
        <div role="group" aria-label="Show projects by kind" className="suits__filter">
          <button type="button" aria-pressed={!kind} onClick={() => sort(null)}>
            All <span>{allProjects.length}</span>
          </button>
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => sort(k)}>
              <Suit name={suitOf[k]} />
              {kindLabel[k]} <span>{byKind(k).length}</span>
            </button>
          ))}
        </div>
        <button type="button" className="button" onClick={draw}>
          Draw one for me
        </button>
      </div>
      <ul className="deck-grid">
        {shown.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
