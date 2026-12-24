import type { JournalState } from '../domain/types';
import { levelFor } from '../domain/xp';
import { BADGES } from '../domain/badges';

export default function Dashboard({ state }: { state: JournalState }) {
  const lv = levelFor(state.xp);
  const earned = BADGES.filter((b) => state.badges.includes(b.id));
  return (
    <section aria-label="Dashboard">
      <p>Cash: {state.cash.toFixed(2)}</p>
      <p>Level {lv.level} · XP {state.xp} (next at {lv.nextAt})</p>
      <p>Streak: {state.streakDays} day(s)</p>
      <p>Badges: {earned.length ? earned.map((b) => b.name).join(', ') : 'none yet'}</p>
    </section>
  );
}
