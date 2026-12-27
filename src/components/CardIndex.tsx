import type { SuitName } from '../lib/deck';
import Suit from './Suit';
/** The rank and suit printed in a card's corner. Jokers carry only their star. */
export default function CardIndex({
  rank,
  suit,
  flipped = false,
}: {
  rank: string | null;
  suit: SuitName;
  flipped?: boolean;
}) {
  return (
    <span className={`card-index${flipped ? ' card-index--flipped' : ''}`} aria-hidden="true">
      {rank && <span>{rank}</span>}
      <Suit name={suit} />
    </span>
  );
}
