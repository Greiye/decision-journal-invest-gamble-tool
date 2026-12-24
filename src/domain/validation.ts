import type { EntryInput, Position } from './types';

export function validateEntry(input: EntryInput): string[] {
  const errors: string[] = [];
  if (input.thesis.trim() === '') errors.push('Thesis is required before opening a position.');
  if (!(input.size > 0)) errors.push('Size must be greater than 0.');
  if (!(input.entry > 0)) errors.push('Entry price must be greater than 0.');
  if (input.direction === 'long' && input.stop >= input.entry) {
    errors.push('For a long, stop must be below entry.');
  }
  if (input.direction === 'short' && input.stop <= input.entry) {
    errors.push('For a short, stop must be above entry.');
  }
  return errors;
}

export function validateClose(pos: Position, exit: number): string[] {
  const errors: string[] = [];
  if (pos.status === 'closed') errors.push('Position is already closed.');
  if (!(exit > 0)) errors.push('Exit price must be greater than 0.');
  return errors;
}
