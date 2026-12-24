import { createPriceProvider, type PriceQuote } from './prices';

const ok = (body: unknown) => async () => ({ ok: true, json: async () => body, text: async () => '' });
const fail = async () => { throw new Error('offline'); };

test('crypto quote parses CoinGecko response', async () => {
  const p = createPriceProvider(ok({ bitcoin: { usd: 50000 } }) as never, new Map());
  const q = await p.quote('crypto', 'bitcoin');
  expect(q?.price).toBe(50000);
  expect(q?.stale).toBe(false);
});

test('failed fetch returns cached quote marked stale', async () => {
  const cache = new Map<string, PriceQuote>([['crypto:bitcoin', { price: 42, asOf: 'x', stale: false }]]);
  const p = createPriceProvider(fail as never, cache);
  const q = await p.quote('crypto', 'bitcoin');
  expect(q?.price).toBe(42);
  expect(q?.stale).toBe(true);
});

test('failed fetch with no cache returns null', async () => {
  const p = createPriceProvider(fail as never, new Map());
  expect(await p.quote('crypto', 'bitcoin')).toBeNull();
});

test('real estate returns null without fetching', async () => {
  let called = false;
  const p = createPriceProvider((async () => { called = true; throw new Error('x'); }) as never, new Map());
  expect(await p.quote('realestate', '123 Main')).toBeNull();
  expect(called).toBe(false);
});

test('stock CSV close is parsed', async () => {
  const csv = 'Symbol,Date,Time,Open,High,Low,Close\nAAPL.US,2026-12-01,22:00,1,2,0.5,187.5';
  const p = createPriceProvider((async () => ({ ok: true, json: async () => ({}), text: async () => csv })) as never, new Map());
  expect((await p.quote('stock', 'AAPL'))?.price).toBe(187.5);
});
