import { useState, type CSSProperties } from 'react';
import { site } from '../data/site';
import type { SuitName } from '../lib/deck';
import CardIndex from './CardIndex';

const courts: { suit: SuitName; art: string }[] = [
  { suit: 'spade', art: 'king' },
  { suit: 'heart', art: 'queen' },
  { suit: 'club', art: 'jack' },
];

/** The name, with K, Q and J dealt as cards. Turning one over shows one of QJ's roles. */
export default function NameCards() {
  const [turned, setTurned] = useState([false, false, false]);
  return (
    <div className="name-cards">
      {site.name.split(' ').map((word, i) => {
        const { suit, art } = courts[i];
        const role = site.roles[i];
        return (
          <span className="name-cards__word" key={word} style={{ '--i': i } as CSSProperties}>
            <button
              type="button"
              className="court"
              data-turned={turned[i] || undefined}
              aria-label={turned[i] ? `${word[0]} card, turned over: ${role}` : `Turn over the ${word[0]} card`}
              onClick={() => setTurned((t) => t.map((v, j) => (j === i ? !v : v)))}
            >
              <span className="court__turn">
                <span className="card court__face" data-suit={suit}>
                  <CardIndex rank={word[0]} suit={suit} />
                  <img src={`/sprites/card-${art}.svg`} width="64" height="64" alt="" />
                </span>
                <span className="court__back" aria-hidden="true">
                  <span>{role}</span>
                </span>
              </span>
            </button>
            <span className="name-cards__rest" aria-hidden="true">
              {word.slice(1)}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function DeckMark() {
  return (
    <span className="deck-mark" aria-hidden="true">
      {['K', 'Q', 'J'].map((rank) => (
        <span key={rank}>{rank}</span>
      ))}
    </span>
  );
}
