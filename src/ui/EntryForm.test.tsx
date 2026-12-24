import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import EntryForm from './EntryForm';

test('blank thesis shows an error and does not submit', () => {
  const onSubmit = vi.fn();
  render(<EntryForm onSubmit={onSubmit} />);
  fireEvent.change(screen.getByLabelText('Size'), { target: { value: '1' } });
  fireEvent.change(screen.getByLabelText('Entry'), { target: { value: '100' } });
  fireEvent.change(screen.getByLabelText('Stop'), { target: { value: '90' } });
  fireEvent.change(screen.getByLabelText('Target'), { target: { value: '120' } });
  fireEvent.click(screen.getByRole('button', { name: 'Open position' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Thesis is required');
  expect(onSubmit).not.toHaveBeenCalled();
});
