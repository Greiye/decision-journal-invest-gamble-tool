import { allocation, positionPnl, portfolioValue } from './portfolio';
import type { Position } from './types';

const pos = (over: Partial<Position>): Position => ({
  id: 'a', asset: 'crypto', symbol: 'x', direction: 'long', size: 2, entry: 100,
  stop: 90, target: 120, thesis: 't', openedAt: '2026-01-01T00:00:00Z',
  status: 'open', reviewed: false, ...over,
});

test('long profit', () => {
  expect(positionPnl(pos({}), 110)).toBe(20);
});

test('short profit', () => {
  expect(positionPnl(pos({ direction: 'short', stop: 110 }), 90)).toBe(20);
});

test('missing price gives null', () => {
  expect(positionPnl(pos({}), undefined)).toBeNull();
});

test('closed position uses exit price', () => {
  expect(positionPnl(pos({ status: 'closed', size: 1, exit: 120, closedAt: '2026-02-01T00:00:00Z' }), 50)).toBe(20);
});

test('portfolio value adds cash and open positions', () => {
  const p = pos({ id: 'a' });
  expect(portfolioValue(1000, [p], { a: 110 })).toBe(1000 + 200 + 20);
});

test('allocation shares sum to 1 across open positions', () => {
  const a = pos({ id: 'a', asset: 'crypto', size: 1, entry: 100 });
  const b = pos({ id: 'b', asset: 'stock', size: 1, entry: 100 });
  const alloc = allocation([a, b], { a: 100, b: 100 });
  expect(alloc.crypto).toBeCloseTo(0.5);
  expect(alloc.stock).toBeCloseTo(0.5);
});
