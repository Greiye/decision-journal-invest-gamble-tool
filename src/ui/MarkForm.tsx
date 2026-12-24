import { useState, type FormEvent } from 'react';
import type { Mark } from '../domain/types';

export default function MarkForm({ onSubmit }: { onSubmit: (m: Mark) => void }) {
  const [symbol, setSymbol] = useState('');
  const [value, setValue] = useState('');
  const [source, setSource] = useState('');

  function handle(e: FormEvent) {
    e.preventDefault();
    if (!symbol.trim() || !(Number(value) > 0) || !source.trim()) return;
    onSubmit({ asset: 'realestate', symbol: symbol.trim(), value: Number(value),
      date: new Date().toISOString().slice(0, 10), source: source.trim() });
    setSymbol(''); setValue(''); setSource('');
  }

  return (
    <form onSubmit={handle} aria-label="Real estate mark">
      <h2>Update a real estate mark</h2>
      <label>Property<input value={symbol} onChange={(e) => setSymbol(e.target.value)} /></label>
      <label>Value<input type="number" step="any" value={value} onChange={(e) => setValue(e.target.value)} /></label>
      <label>Source (appraisal, listing, Zillow)<input value={source} onChange={(e) => setSource(e.target.value)} /></label>
      <button type="submit">Save mark</button>
    </form>
  );
}
