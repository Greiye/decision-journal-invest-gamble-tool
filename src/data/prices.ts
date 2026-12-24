import type { AssetClass } from '../domain/types';

export interface PriceQuote { price: number; asOf: string; stale: boolean }
export interface PriceProvider {
  quote(asset: AssetClass, symbol: string): Promise<PriceQuote | null>;
}

type FetchFn = (url: string) => Promise<{ ok: boolean; json(): Promise<unknown>; text(): Promise<string> }>;

export function createPriceProvider(fetchFn: FetchFn, cache: Map<string, PriceQuote>): PriceProvider {
  async function fetchPrice(asset: AssetClass, symbol: string): Promise<number | null> {
    if (asset === 'realestate') return null;
    if (asset === 'crypto') {
      const res = await fetchFn(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(symbol)}&vs_currencies=usd`);
      if (!res.ok) throw new Error('crypto feed failed');
      const body = (await res.json()) as Record<string, { usd?: number }>;
      return body[symbol]?.usd ?? null;
    }
    if (asset === 'forex') {
      const base = symbol.slice(0, 3);
      const quote = symbol.slice(3, 6);
      const res = await fetchFn(`https://api.frankfurter.app/latest?from=${base}&to=${quote}`);
      if (!res.ok) throw new Error('forex feed failed');
      const body = (await res.json()) as { rates?: Record<string, number> };
      return body.rates?.[quote] ?? null;
    }
    const res = await fetchFn(`https://stooq.com/q/l/?s=${encodeURIComponent(symbol)}.us&f=sd2c&h&e=csv`);
    if (!res.ok) throw new Error('stock feed failed');
    const [header, data] = (await res.text()).trim().split('\n');
    const cols = header?.split(',') ?? [];
    const idx = cols.indexOf('Close');
    const close = data && idx >= 0 ? Number(data.split(',')[idx]) : NaN;
    return Number.isFinite(close) ? close : null;
  }

  return {
    async quote(asset, symbol) {
      const key = `${asset}:${symbol}`;
      try {
        const price = await fetchPrice(asset, symbol);
        if (price === null) return null;
        const q = { price, asOf: new Date().toISOString(), stale: false };
        cache.set(key, q);
        return q;
      } catch {
        const cached = cache.get(key);
        return cached ? { ...cached, stale: true } : null;
      }
    },
  };
}
