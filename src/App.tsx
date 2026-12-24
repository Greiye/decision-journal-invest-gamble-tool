import { useState } from 'react';
import { useJournal } from './store';
import Dashboard from './ui/Dashboard';
import EntryForm from './ui/EntryForm';
import PositionList from './ui/PositionList';
import ReviewForm from './ui/ReviewForm';
import MarkForm from './ui/MarkForm';

export default function App() {
  const j = useJournal();
  const [reviewId, setReviewId] = useState<string | null>(null);
  const reviewing = j.state.positions.find((p) => p.id === reviewId);

  return (
    <main>
      <h1>Decision Journal</h1>
      <p><em>Practice money only. Rewards process, not profit.</em></p>
      <Dashboard state={j.state} />
      {j.warnings.map((w) => <p key={w} role="status">{w}</p>)}
      {j.error && <p role="alert">{j.error}</p>}
      <EntryForm onSubmit={(input) => j.open(input)} />
      {reviewing ? (
        <ReviewForm
          position={reviewing}
          onCancel={() => setReviewId(null)}
          onSubmit={(exit, adherence, lessons) => {
            if (j.close(reviewing.id, exit, adherence, lessons)) setReviewId(null);
          }}
        />
      ) : null}
      <h2>Positions</h2>
      <PositionList positions={j.state.positions} onClose={setReviewId} />
      <MarkForm onSubmit={j.mark} />
    </main>
  );
}
