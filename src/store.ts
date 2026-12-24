import { useCallback, useEffect, useState } from 'react';
import type { EntryInput, JournalState, Mark, Position, Adherence } from './domain/types';
import { validateClose, validateEntry } from './domain/validation';
import { positionPnl } from './domain/portfolio';
import { scoreReview, XP_RULES, streakAfter } from './domain/xp';
import { evaluateBadges } from './domain/badges';
import { checkGuardrails } from './domain/guardrails';
import { loadState, saveState } from './data/storage';

const dayOf = (d: Date) => d.toISOString().slice(0, 10);
const logEvent = (s: JournalState, now: Date, text: string) => [...s.events, { at: now.toISOString(), text }];

export function openPosition(
  state: JournalState,
  input: EntryInput,
  now: Date,
): { state: JournalState; warnings: string[] } {
  const errors = validateEntry(input);
  if (errors.length) throw new Error(errors.join(' '));
  const cost = input.entry * input.size;
  const pos: Position = {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    ...input, openedAt: now.toISOString(), status: 'open', reviewed: false,
  };
  const warnings = checkGuardrails(state, { ...input, positionValue: cost }, now, {});
  const today = dayOf(now);
  const next: JournalState = {
    ...state,
    cash: state.cash - cost,
    xp: state.xp + XP_RULES.entry,
    streakDays: streakAfter(state.lastLogDate, today, state.streakDays),
    lastLogDate: today,
    positions: [...state.positions, pos],
    events: logEvent(state, now, `Opened ${input.direction} ${input.symbol}`),
  };
  next.badges = evaluateBadges(next);
  return { state: next, warnings };
}

export function closePosition(
  state: JournalState,
  id: string,
  exit: number,
  adherence: Adherence,
  lessons: string,
  now: Date,
): JournalState {
  const pos = state.positions.find((p) => p.id === id);
  if (!pos) throw new Error('Position not found.');
  const errors = validateClose(pos, exit);
  if (errors.length) throw new Error(errors.join(' '));
  const closed: Position = {
    ...pos, status: 'closed', exit, closedAt: now.toISOString(), adherence, lessons, reviewed: true,
  };
  const pnl = positionPnl(closed, undefined) ?? 0;
  const proceeds = pos.entry * pos.size + pnl;
  const next: JournalState = {
    ...state,
    cash: state.cash + proceeds,
    xp: state.xp + scoreReview(closed),
    positions: state.positions.map((p) => (p.id === id ? closed : p)),
    events: logEvent(state, now, `Closed ${pos.symbol} at ${exit}`),
  };
  next.badges = evaluateBadges(next);
  return next;
}

export function setMark(state: JournalState, mark: Mark): JournalState {
  const others = state.marks.filter((m) => m.symbol !== mark.symbol);
  return { ...state, marks: [...others, mark] };
}


export function useJournal() {
  const [state, setState] = useState<JournalState>(() => loadState(localStorage));
  const [warnings, setWarnings] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { saveState(localStorage, state); }, [state]);

  const open = useCallback((input: EntryInput) => {
    try {
      const r = openPosition(state, input, new Date());
      setState(r.state);
      setWarnings(r.warnings);
      setError(null);
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  }, [state]);

  const close = useCallback((id: string, exit: number, adherence: Adherence, lessons: string) => {
    try {
      setState(closePosition(state, id, exit, adherence, lessons, new Date()));
      setError(null);
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  }, [state]);

  const mark = useCallback((m: Mark) => setState((s) => setMark(s, m)), []);

  return { state, warnings, error, open, close, mark };
}
