import type { Position } from './types';
import { positionPnl } from './portfolio';

export const XP_RULES = { entry: 10, honoredStop: 20, review: 15, reviewedLoss: 15 } as const;

export function scoreReview(pos: Position): number {
  let xp = XP_RULES.review;
  if (pos.adherence?.stopHonored) xp += XP_RULES.honoredStop;
  const pnl = positionPnl(pos, undefined);
  if (pnl !== null && pnl < 0) xp += XP_RULES.reviewedLoss;
  return xp;
}

// Level n starts at total XP 100 * n * (n - 1) / 2: level 2 at 100, level 3 at 300.
export function levelFor(xp: number): { level: number; intoLevel: number; nextAt: number } {
  let level = 1;
  while (100 * (level + 1) * level / 2 <= xp) level++;
  const start = 100 * level * (level - 1) / 2;
  const nextAt = 100 * (level + 1) * level / 2;
  return { level, intoLevel: xp - start, nextAt };
}

export function streakAfter(lastLogDate: string | undefined, today: string, current: number): number {
  if (lastLogDate === today) return current;
  if (lastLogDate === undefined) return 1;
  const diff = (Date.parse(today) - Date.parse(lastLogDate)) / 86400000;
  return diff === 1 ? current + 1 : 1;
}
