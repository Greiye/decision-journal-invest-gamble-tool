import { levelFor, scoreReview, streakAfter } from './xp';
import type { Position } from './types';

const closed = (over: Partial<Position>): Position => ({
  id: '1', asset: 'crypto', symbol: 'x', direction: 'long', size: 1, entry: 100,
  stop: 90, target: 120, thesis: 't', openedAt: '2026-01-01T00:00:00Z',
  status: 'closed', exit: 90, closedAt: '2026-01-05T00:00:00Z', reviewed: true, ...over,
});

test('reviewed losing trade with honored stop scores 50', () => {
  expect(scoreReview(closed({ adherence: { stopHonored: true, thesisChecked: true, exitPerPlan: true } }))).toBe(50);
});

test('reviewed winning trade without honored stop scores 15', () => {
  expect(scoreReview(closed({ exit: 120 }))).toBe(15);
});

test('levels step at 100 and 300', () => {
  expect(levelFor(0).level).toBe(1);
  expect(levelFor(100).level).toBe(2);
  expect(levelFor(299).level).toBe(2);
  expect(levelFor(300).level).toBe(3);
});

test('streak same day, next day, and gap', () => {
  expect(streakAfter('2026-12-01', '2026-12-01', 4)).toBe(4);
  expect(streakAfter('2026-12-01', '2026-12-02', 4)).toBe(5);
  expect(streakAfter('2026-12-01', '2026-12-03', 4)).toBe(1);
});
