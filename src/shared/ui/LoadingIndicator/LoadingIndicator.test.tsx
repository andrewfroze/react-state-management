import { renderWithProviders, setupComponentTests } from '@/test/test-utils.tsx';
import { describe, expect, it } from 'vitest';
import { LoadingIndicator } from '@/shared';
import { screen } from '@testing-library/react';

setupComponentTests();

describe('LoadingIndicator', () => {
  it('does not render when loading is false', () => {
    renderWithProviders(<LoadingIndicator isLoading={false} />);

    expect(screen.queryByRole('heading', { name: 'PLEASE WAIT...' })).not.toBeInTheDocument();

    expect(screen.queryByText('Atomic reactor is running')).not.toBeInTheDocument();
  });

  it('renders loading content when loading is true', () => {
    renderWithProviders(<LoadingIndicator isLoading={true} />);

    expect(screen.getByRole('heading', { name: 'PLEASE WAIT...' })).toBeInTheDocument();
    expect(screen.getByText('Atomic reactor is running')).toBeInTheDocument();
  });

  it('renders light theme content', () => {
    renderWithProviders(<LoadingIndicator isLoading />, {
      initialTheme: 'light',
    });

    expect(screen.getByText('Atomic reactor is running')).toBeInTheDocument();
  });

  it('renders dark theme content', () => {
    renderWithProviders(<LoadingIndicator isLoading />, {
      initialTheme: 'dark',
    });

    expect(screen.getByText('PLEASE WAIT, VAULT DWELLER')).toBeInTheDocument();
  });
});
