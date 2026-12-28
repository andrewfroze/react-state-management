import { renderWithProviders, setupComponentTests } from '@/test/test-utils.tsx';
import { describe, expect, it } from 'vitest';
import { LoadingIndicator } from '@/shared';
import { screen } from '@testing-library/react';

setupComponentTests();

describe('LoadingIndicator', () => {
  it('renders loading content', () => {
    renderWithProviders(<LoadingIndicator />);

    expect(screen.getByRole('heading', { name: 'PLEASE WAIT...' })).toBeInTheDocument();
    expect(screen.getByText('Atomic reactor is running')).toBeInTheDocument();
  });

  it('renders light theme content', () => {
    renderWithProviders(<LoadingIndicator />, {
      initialTheme: 'light',
    });

    expect(screen.getByText('Atomic reactor is running')).toBeInTheDocument();
  });

  it('renders dark theme content', () => {
    renderWithProviders(<LoadingIndicator />, {
      initialTheme: 'dark',
    });

    expect(screen.getByText('PLEASE WAIT, VAULT DWELLER')).toBeInTheDocument();
  });
});
