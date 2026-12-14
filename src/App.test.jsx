import { render, screen } from '@testing-library/react';
import App from './App';

test('shows the welcome screen when logged out', () => {
  render(<App />);
  expect(screen.getByText(/we are not facebook/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
});
