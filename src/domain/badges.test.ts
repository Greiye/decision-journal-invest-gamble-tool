import { evaluateBadges } from './badges';
import { emptyState } from '../data/storage';
import type { Position } from './types';

const p = (over: Partial<Position>): Position => ({
  id: over.id ?? 'x', asset: 'crypto', symbol: 's', direction: 'long', size: 1, entry: 1,
  stop: 0.5, target: 2, thesis: 't', openedAt: '2026-01-01T00:00:00Z',
  status: 'open', reviewed: false, ...over,
});

test('three asset classes earns diversified', () => {
  const s = { ...emptyState(), positions: [p({ id: '1', asset: 'crypto' }), p({ id: '2', asset: 'forex' }), p({ id: '3', asset: 'stock' })] };
  expect(evaluateBadges(s)).toContain('diversified');
});

test('no reviewed trades excludes reviewer', () => {
  expect(evaluateBadges(emptyState())).not.toContain('reviewer10');
});

test('31-day hold earns patient', () => {
  const s = { ...emptyState(), positions: [p({ status: 'closed', closedAt: '2026-02-01T00:00:00Z', reviewed: true })] };
  expect(evaluateBadges(s)).toContain('patient');
});
