import type { AssetClass, Position } from './types';

export const ASSET_CLASSES: AssetClass[] = ['crypto', 'forex', 'stock', 'realestate'];

export function positionPnl(pos: Position, price: number | undefined): number | null {
  const px = pos.status === 'closed' ? pos.exit : price;
  if (px === undefined) return null;
  return pos.direction === 'long'
    ? (px - pos.entry) * pos.size
    : (pos.entry - px) * pos.size;
}

export function positionValue(pos: Position, price: number | undefined): number | null {
  const pnl = positionPnl(pos, price);
  if (pnl === null) return null;
  return pos.entry * pos.size + pnl;
}

export function portfolioValue(
  cash: number,
  positions: Position[],
  prices: Record<string, number | undefined>,
): number {
  return positions
    .filter((p) => p.status === 'open')
    .reduce((sum, p) => sum + (positionValue(p, prices[p.id]) ?? p.entry * p.size), cash);
}

export function allocation(
  positions: Position[],
  prices: Record<string, number | undefined>,
): Record<AssetClass, number> {
  const totals: Record<AssetClass, number> = { crypto: 0, forex: 0, stock: 0, realestate: 0 };
  for (const p of positions) {
    if (p.status !== 'open') continue;
    totals[p.asset] += positionValue(p, prices[p.id]) ?? p.entry * p.size;
  }
  const sum = ASSET_CLASSES.reduce((s, a) => s + totals[a], 0);
  for (const a of ASSET_CLASSES) totals[a] = sum === 0 ? 0 : totals[a] / sum;
  return totals;
}
