import type { EntryInput, JournalState } from './types';
import { portfolioValue } from './portfolio';

export const CONCENTRATION_LIMIT = 0.4;
export const COOLDOWN_MINUTES = 60;

// Warnings only. Nothing here blocks an entry.
export function checkGuardrails(
  state: JournalState,
  candidate: EntryInput & { positionValue: number },
  now: Date,
  prices: Record<string, number | undefined>,
): string[] {
  const warnings: string[] = [];
  const total = portfolioValue(state.cash, state.positions, prices);
  if (total > 0 && candidate.positionValue / total > CONCENTRATION_LIMIT) {
    warnings.push(`Concentration: this position would be over ${CONCENTRATION_LIMIT * 100}% of your portfolio.`);
  }
  const recentLoss = state.positions.some((p) => {
    if (p.status !== 'closed' || p.closedAt === undefined || p.exit === undefined) return false;
    const pnl = (p.direction === 'long' ? p.exit - p.entry : p.entry - p.exit) * p.size;
    const minutes = (now.getTime() - Date.parse(p.closedAt)) / 60000;
    return pnl < 0 && minutes >= 0 && minutes <= COOLDOWN_MINUTES;
  });
  if (recentLoss) {
    warnings.push(`Cooldown: you closed a losing position in the last ${COOLDOWN_MINUTES} minutes. Review it before trading again.`);
  }
  return warnings;
}
