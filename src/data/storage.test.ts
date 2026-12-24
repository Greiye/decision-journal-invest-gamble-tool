import { emptyState, loadState, saveState, STORAGE_KEY } from './storage';

function memory(): Storage {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    setItem: (k: string, v: string) => { m.set(k, v); },
  } as unknown as Storage;
}

test('empty storage loads starting cash', () => {
  expect(loadState(memory()).cash).toBe(10000);
});

test('corrupt JSON falls back to empty state', () => {
  const s = memory();
  s.setItem(STORAGE_KEY, '{bad json');
  expect(loadState(s)).toEqual(emptyState());
});

test('wrong version falls back to empty state', () => {
  const s = memory();
  s.setItem(STORAGE_KEY, JSON.stringify({ version: 2 }));
  expect(loadState(s)).toEqual(emptyState());
});

test('save then load round-trips', () => {
  const s = memory();
  const st = emptyState({ xp: 45 });
  saveState(s, st);
  expect(loadState(s)).toEqual(st);
});
