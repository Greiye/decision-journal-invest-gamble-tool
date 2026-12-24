import { openPosition, closePosition } from './store';
import { emptyState } from './data/storage';
import type { EntryInput } from './domain/types';

const now = new Date('2026-12-02T12:00:00Z');
const input: EntryInput = {
  asset: 'crypto', symbol: 'bitcoin', direction: 'long', size: 10, entry: 100,
  stop: 90, target: 120, thesis: 'Halving cycle',
};

test('opening deducts cost and awards entry XP', () => {
  const { state } = openPosition(emptyState(), input, now);
  expect(state.cash).toBe(9000);
  expect(state.xp).toBe(10);
  expect(state.positions).toHaveLength(1);
  expect(state.positions[0].status).toBe('open');
});

test('closing at 120 returns proceeds and awards review XP', () => {
  const { state } = openPosition(emptyState(), input, now);
  const id = state.positions[0].id;
  const after = closePosition(state, id, 120, { stopHonored: true, thesisChecked: true, exitPerPlan: true }, 'ok', now);
  expect(after.cash).toBe(10200);
  expect(after.xp).toBe(10 + 20 + 15);
});

test('closing twice throws', () => {
  const { state } = openPosition(emptyState(), input, now);
  const id = state.positions[0].id;
  const once = closePosition(state, id, 120, { stopHonored: true, thesisChecked: true, exitPerPlan: true }, '', now);
  expect(() => closePosition(once, id, 120, { stopHonored: true, thesisChecked: true, exitPerPlan: true }, '', now)).toThrow();
});

test('blank thesis throws on open', () => {
  expect(() => openPosition(emptyState(), { ...input, thesis: ' ' }, now)).toThrow(/Thesis/);
});
