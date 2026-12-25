import { render, screen } from '@testing-library/react';
import { App } from './App.tsx';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see docs/TASK.md, Feature 8).
describe('App', () => {
  it.each([
    {
      theme: 'light',
      title: 'ATOMIC SHOP',
    },
    {
      theme: 'dark',
      title: 'WASTELAND',
    },
  ] as const)('renders correctly with %s theme', async ({ theme, title }) => {
    localStorage.setItem('mini-shop-theme', JSON.stringify(theme));

    render(<App />);

    expect(
      await screen.getByRole('heading', { name: new RegExp(title, 'iu') }),
    ).toBeInTheDocument();

    expect(document.documentElement).toHaveAttribute('data-theme', theme);
  });
});
