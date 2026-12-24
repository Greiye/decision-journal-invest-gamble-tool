import { checkGuardrails } from './guardrails';
import { emptyState } from '../data/storage';
import type { EntryInput, Position } from './types';

const candidate = (positionValue: number): EntryInput & { positionValue: number } => ({
  asset: 'crypto', symbol: 'bitcoin', direction: 'long', size: 1, entry: positionValue,
  stop: positionValue * 0.9, target: positionValue * 1.2, thesis: 't', positionValue,
});

const closedAt = (minsAgo: number, exit: number): Position => ({
  id: 'c', asset: 'crypto', symbol: 's', direction: 'long', size: 1, entry: 100,
  stop: 90, target: 120, thesis: 't', openedAt: '2026-12-01T00:00:00Z', status: 'closed',
  exit, closedAt: new Date(Date.UTC(2026, 11, 2, 12) - minsAgo * 60000).toISOString(),
  reviewed: false,
});

const now = new Date(Date.UTC(2026, 11, 2, 12));

test('large position triggers concentration warning', () => {
  const w = checkGuardrails(emptyState({ cash: 1000 }), candidate(500), now, {});
  expect(w.join(' ')).toMatch(/Concentration/);
});

test('losing close 10 minutes ago triggers cooldown', () => {
  const s = { ...emptyState({ cash: 10000 }), positions: [closedAt(10, 90)] };
  expect(checkGuardrails(s, candidate(10), now, {}).join(' ')).toMatch(/Cooldown/);
});

test('winning close 10 minutes ago does not trigger cooldown', () => {
  const s = { ...emptyState({ cash: 10000 }), positions: [closedAt(10, 120)] };
  expect(checkGuardrails(s, candidate(10), now, {}).join(' ')).not.toMatch(/Cooldown/);
});
