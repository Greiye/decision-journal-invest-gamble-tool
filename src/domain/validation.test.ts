import { validateClose, validateEntry } from './validation';
import type { EntryInput, Position } from './types';

const base: EntryInput = {
  asset: 'crypto', symbol: 'bitcoin', direction: 'long',
  size: 1, entry: 100, stop: 90, target: 120, thesis: 'Halving cycle',
};

const openPos: Position = {
  id: '1', asset: 'crypto', symbol: 'bitcoin', direction: 'long', size: 1,
  entry: 100, stop: 90, target: 120, thesis: 'x', openedAt: '2026-12-01T00:00:00Z',
  status: 'open', reviewed: false,
};

test('valid long has no errors', () => {
  expect(validateEntry(base)).toEqual([]);
});

test('blank thesis is rejected', () => {
  expect(validateEntry({ ...base, thesis: '   ' })).toContain('Thesis is required before opening a position.');
});

test('non-positive size and entry are rejected', () => {
  expect(validateEntry({ ...base, size: 0 })).toContain('Size must be greater than 0.');
  expect(validateEntry({ ...base, entry: -1 })).toContain('Entry price must be greater than 0.');
});

test('stop on the wrong side is rejected', () => {
  expect(validateEntry({ ...base, stop: 105 })).toContain('For a long, stop must be below entry.');
  expect(validateEntry({ ...base, direction: 'short', stop: 90 })).toContain('For a short, stop must be above entry.');
});

test('close rejects closed positions and bad exit', () => {
  expect(validateClose({ ...openPos, status: 'closed' }, 110)).toContain('Position is already closed.');
  expect(validateClose(openPos, 0)).toContain('Exit price must be greater than 0.');
  expect(validateClose(openPos, 110)).toEqual([]);
});
