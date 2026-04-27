import { render, screen } from '@testing-library/react';
import App from './App';

test('renders library management system login', () => {
  render(<App />);
  const headingElement = screen.getByText(/Library Management System/i);
  expect(headingElement).toBeInTheDocument();
});
