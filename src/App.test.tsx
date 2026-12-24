import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the app heading and entry form', () => {
  render(<App />);
  expect(screen.getByText('Decision Journal')).toBeInTheDocument();
  expect(screen.getByRole('form', { name: 'Open position' })).toBeInTheDocument();
});
