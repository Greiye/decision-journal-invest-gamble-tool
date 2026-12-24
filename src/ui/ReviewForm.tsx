import { useState, type FormEvent } from 'react';
import type { Adherence, Position } from '../domain/types';

interface Props {
  position: Position;
  onSubmit: (exit: number, adherence: Adherence, lessons: string) => void;
  onCancel: () => void;
}

export default function ReviewForm({ position, onSubmit, onCancel }: Props) {
  const [exit, setExit] = useState('');
  const [stopHonored, setStopHonored] = useState(false);
  const [thesisChecked, setThesisChecked] = useState(false);
  const [exitPerPlan, setExitPerPlan] = useState(false);
  const [lessons, setLessons] = useState('');

  function handle(e: FormEvent) {
    e.preventDefault();
    onSubmit(Number(exit), { stopHonored, thesisChecked, exitPerPlan }, lessons);
  }

  return (
    <form onSubmit={handle} aria-label="Close and review">
      <h2>Close {position.symbol}</h2>
      <label>Exit price<input type="number" step="any" value={exit} onChange={(e) => setExit(e.target.value)} /></label>
      <label><input type="checkbox" checked={stopHonored} onChange={(e) => setStopHonored(e.target.checked)} /> I honored my stop</label>
      <label><input type="checkbox" checked={thesisChecked} onChange={(e) => setThesisChecked(e.target.checked)} /> I checked my thesis against the outcome</label>
      <label><input type="checkbox" checked={exitPerPlan} onChange={(e) => setExitPerPlan(e.target.checked)} /> I exited according to plan</label>
      <label>What I learned<textarea value={lessons} onChange={(e) => setLessons(e.target.value)} /></label>
      <button type="submit">Save review</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}
