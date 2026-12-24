export type AssetClass = 'crypto' | 'forex' | 'stock' | 'realestate';
export type Direction = 'long' | 'short';

export interface Adherence {
  stopHonored: boolean;
  thesisChecked: boolean;
  exitPerPlan: boolean;
}

export interface Position {
  id: string;
  asset: AssetClass;
  symbol: string;
  direction: Direction;
  size: number;
  entry: number;
  stop: number;
  target: number;
  thesis: string;
  openedAt: string;
  status: 'open' | 'closed';
  exit?: number;
  closedAt?: string;
  adherence?: Adherence;
  lessons?: string;
  reviewed: boolean;
}

export interface Mark {
  asset: 'realestate';
  symbol: string;
  value: number;
  date: string;
  source: string;
}

export interface JournalEvent {
  at: string;
  text: string;
}

export interface JournalState {
  version: 1;
  cash: number;
  xp: number;
  streakDays: number;
  lastLogDate?: string;
  positions: Position[];
  marks: Mark[];
  badges: string[];
  events: JournalEvent[];
}

export interface EntryInput {
  asset: AssetClass;
  symbol: string;
  direction: Direction;
  size: number;
  entry: number;
  stop: number;
  target: number;
  thesis: string;
}
