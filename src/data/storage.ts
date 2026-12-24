import type { JournalState } from '../domain/types';

export const STORAGE_KEY = 'decision-journal:v1';
export const START_CASH = 10000;

export function emptyState(over: Partial<JournalState> = {}): JournalState {
  return {
    version: 1, cash: START_CASH, xp: 0, streakDays: 0,
    positions: [], marks: [], badges: [], events: [], ...over,
  };
}

export function loadState(storage: Pick<Storage, 'getItem'>): JournalState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return emptyState();
    const parsed = JSON.parse(raw) as JournalState;
    if (parsed.version !== 1) return emptyState();
    return parsed;
  } catch {
    return emptyState();
  }
}

export function saveState(storage: Pick<Storage, 'setItem'>, state: JournalState): void {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}
