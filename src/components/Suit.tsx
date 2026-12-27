import type { SuitName } from '../lib/deck';
const paths: Record<SuitName, string> = {
  spade: 'M7 1h2v2h2v2h2v2h2v5h-2v1h-3v-1H9v2h2v1H5v-1h2v-2H6v1H3v-1H1V7h2V5h2V3h2z',
  heart: 'M3 2h3v1h1v1h2V3h1V2h3v1h2v6h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1V3h2z',
  club: 'M6 1h4v1h2v4h-2v1h3v1h2v4h-2v1h-3v-1H9v2h2v1H5v-1h2v-2H6v1H3v-1H1V8h2V7h3V6H4V2h2z',
  diamond: 'M7 1h2v2h1v2h2v2h1v2h-1v2h-2v2H9v2H7v-2H6v-2H4V9H3V7h1V5h2V3h1z',
  joker: 'M7 1h2v4h6v2h-2v2h-2v2h1v4h-2v-1H9v-1H7v1H6v1H4v-4h1V9H3V7H1V5h6z',
};
export default function Suit({ name }: { name: SuitName }) {
  return (
    <svg className="suit" data-suit={name} viewBox="0 0 16 16" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="currentColor" d={paths[name]} />
    </svg>
  );
}
