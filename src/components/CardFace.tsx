import type { Project } from '../data/types';
import { rankOf, suitOf } from '../lib/deck';
import CardIndex from './CardIndex';
import Sprite from './Sprite';
/** A project's card as held in the hand: corners, sprite and name. */
export default function CardFace({
  project: p,
  showTitle = true,
  eager = false,
}: {
  project: Project;
  showTitle?: boolean;
  eager?: boolean;
}) {
  const suit = suitOf[p.kind];
  const rank = rankOf(p);
  return (
    <span className="card card-face" data-suit={suit}>
      <CardIndex rank={rank} suit={suit} />
      <Sprite slug={p.slug} file={p.sprite} size={64} eager={eager} />
      {showTitle ? (
        <span className="card-face__title">{p.title}</span>
      ) : (
        <CardIndex rank={rank} suit={suit} flipped />
      )}
    </span>
  );
}
