import React from 'react';
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react';
import App from './App';

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { cleanup(); vi.useRealTimers(); });

function showForm() {
  render(<App />);
  expect(screen.getByText(/no Databases/i)).toBeInTheDocument();
  act(() => { vi.advanceTimersByTime(3000); });
}

test('shows the form after the loading screen', () => {
  showForm();
  expect(screen.getByText('FLAMES')).toBeInTheDocument();
  expect(screen.getByLabelText('Your Name')).toBeInTheDocument();
});

test('asks for both names when one is missing', () => {
  showForm();
  fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'Ravi' } });
  fireEvent.click(screen.getByText('Go'));
  expect(screen.getByText(/Enter both of your names/i)).toBeInTheDocument();
});

test('computes a FLAMES result', () => {
  showForm();
  fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'abc' } });
  fireEvent.change(screen.getByLabelText("Your Crush's Name"), { target: { value: 'xyz' } });
  fireEvent.click(screen.getByText('Go'));
  expect(screen.getByText(/Friends|Lovers|Attraction|Married|Enemies|Sister/)).toBeInTheDocument();
});
