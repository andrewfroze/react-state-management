import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { renderWithProviders, setupComponentTests } from '@/test/test-utils';
import { Header } from '@/widgets';

setupComponentTests();

describe('Header', () => {
  it('renders theme-specific branding', () => {
    renderWithProviders(<Header />);

    expect(screen.getByRole('heading', { name: 'ATOMIC SHOP' })).toBeInTheDocument();

    expect(screen.getByText("TOMORROW'S TECHNOLOGY")).toBeInTheDocument();
  });

  it('hides catalog navigation link on home screen', () => {
    renderWithProviders(<Header />);

    expect(screen.queryByRole('link', { name: 'Catalog' })).not.toBeInTheDocument();
  });

  it('renders catalog navigation link on product details page', () => {
    renderWithProviders(<Header />, {
      initialEntries: ['/product/1'],
    });

    expect(screen.getByRole('link', { name: 'Catalog' })).toHaveAttribute('href', '/');
  });

  it('renders theme switch and cart button', () => {
    renderWithProviders(<Header />);

    expect(screen.getByRole('switch', { name: 'Dark theme' })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Cart, 0 items' })).toBeInTheDocument();
  });

  it('changes branding when theme is toggled', () => {
    renderWithProviders(<Header />);

    fireEvent.click(screen.getByRole('switch', { name: 'Dark theme' }));

    expect(screen.getByRole('heading', { name: 'WASTELAND' })).toBeInTheDocument();

    expect(screen.getByText('VAULT TERMINAL // 2077')).toBeInTheDocument();
  });
});
