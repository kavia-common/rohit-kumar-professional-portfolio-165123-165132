import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Rohit Kumar hero title', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /Rohit Kumar/i });
  expect(heading).toBeInTheDocument();
});

test('has navigation links', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: /About/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Projects/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Experience/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Contact/i })).toBeInTheDocument();
});
