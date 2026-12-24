import type { JournalState } from './types';

export const BADGES = [
  { id: 'diversified', name: 'Diversified', description: 'Positions across 3 or more asset classes' },
  { id: 'reviewer10', name: 'Reviewer', description: '10 reviewed closed positions' },
  { id: 'patient', name: 'Patient Hand', description: 'Held a position 30 or more days' },
] as const;

const DAY_MS = 86400000;

export function evaluateBadges(state: JournalState): string[] {
  const earned: string[] = [];
  const classes = new Set(state.positions.map((p) => p.asset));
  if (classes.size >= 3) earned.push('diversified');
  if (state.positions.filter((p) => p.status === 'closed' && p.reviewed).length >= 10) {
    earned.push('reviewer10');
  }
  const held = state.positions.some(
    (p) => p.status === 'closed' && p.closedAt !== undefined &&
      (Date.parse(p.closedAt) - Date.parse(p.openedAt)) / DAY_MS >= 30,
  );
  if (held) earned.push('patient');
  return earned;
}
