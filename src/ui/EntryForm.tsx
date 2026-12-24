import { useState, type FormEvent } from 'react';
import type { AssetClass, Direction, EntryInput } from '../domain/types';
import { validateEntry } from '../domain/validation';

const ASSETS: AssetClass[] = ['crypto', 'forex', 'stock', 'realestate'];

interface Props { onSubmit: (input: EntryInput) => void; }

export default function EntryForm({ onSubmit }: Props) {
  const [asset, setAsset] = useState<AssetClass>('crypto');
  const [symbol, setSymbol] = useState('');
  const [direction, setDirection] = useState<Direction>('long');
  const [size, setSize] = useState('');
  const [entry, setEntry] = useState('');
  const [stop, setStop] = useState('');
  const [target, setTarget] = useState('');
  const [thesis, setThesis] = useState('');
  const [errors, setErrors] = useState<string[]>([]);

  function handle(e: FormEvent) {
    e.preventDefault();
    const input: EntryInput = {
      asset, symbol: symbol.trim(), direction, size: Number(size), entry: Number(entry),
      stop: Number(stop), target: Number(target), thesis,
    };
    const errs = validateEntry(input);
    setErrors(errs);
    if (errs.length === 0) onSubmit(input);
  }

  return (
    <form onSubmit={handle} aria-label="Open position">
      <h2>Open a position</h2>
      <label>Asset class
        <select value={asset} onChange={(e) => setAsset(e.target.value as AssetClass)}>
          {ASSETS.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
      </label>
      <label>Symbol or address
        <input value={symbol} onChange={(e) => setSymbol(e.target.value)} />
      </label>
      <label>Direction
        <select value={direction} onChange={(e) => setDirection(e.target.value as Direction)}>
          <option value="long">long</option>
          <option value="short">short</option>
        </select>
      </label>
      <label>Size<input type="number" step="any" value={size} onChange={(e) => setSize(e.target.value)} /></label>
      <label>Entry<input type="number" step="any" value={entry} onChange={(e) => setEntry(e.target.value)} /></label>
      <label>Stop<input type="number" step="any" value={stop} onChange={(e) => setStop(e.target.value)} /></label>
      <label>Target<input type="number" step="any" value={target} onChange={(e) => setTarget(e.target.value)} /></label>
      <label>Thesis (why, before you open)
        <textarea value={thesis} onChange={(e) => setThesis(e.target.value)} />
      </label>
      {errors.length > 0 && (
        <ul role="alert">{errors.map((er) => <li key={er}>{er}</li>)}</ul>
      )}
      <button type="submit">Open position</button>
    </form>
  );
}
