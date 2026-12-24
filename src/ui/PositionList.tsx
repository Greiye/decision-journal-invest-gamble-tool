import type { Position } from '../domain/types';
import { positionPnl } from '../domain/portfolio';

interface Props { positions: Position[]; onClose: (id: string) => void; }

export default function PositionList({ positions, onClose }: Props) {
  if (positions.length === 0) return <p>No positions yet.</p>;
  return (
    <ul aria-label="Positions">
      {positions.map((p) => {
        const pnl = positionPnl(p, undefined);
        return (
          <li key={p.id}>
            <strong>{p.symbol}</strong> {p.asset} {p.direction} size {p.size} @ {p.entry} · {p.status}
            {pnl !== null && p.status === 'closed' && <> · P&amp;L {pnl.toFixed(2)}</>}
            <blockquote>{p.thesis}</blockquote>
            {p.status === 'open' && <button onClick={() => onClose(p.id)}>Close and review</button>}
          </li>
        );
      })}
    </ul>
  );
}
