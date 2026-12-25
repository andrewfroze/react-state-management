import { renderWithProviders, setupComponentTests } from '@/test/test-utils.tsx';
import { describe, expect, it } from 'vitest';
import { ThemeToggle } from '@/shared';
import { fireEvent, screen } from '@testing-library/react';

setupComponentTests();

describe('ThemeToggle', () => {
  it('renders a switch with the current theme state', () => {
    renderWithProviders(<ThemeToggle />);

    expect(screen.getByRole('switch', { name: 'Dark theme' })).not.toBeChecked();
  });

  it('toggles the theme when clicked', () => {
    renderWithProviders(<ThemeToggle />);

    fireEvent.click(screen.getByRole('switch', { name: 'Dark theme' }));

    expect(screen.getByRole('switch', { name: 'Dark theme' })).toBeChecked();
  });
});
