import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { useCartStore } from '@/features/stores/cartStore';
import { product1, product2, renderWithProviders, setupComponentTests } from '@/test/test-utils';
import { CatalogCards } from '@/widgets';

setupComponentTests();

describe('CatalogCards', () => {
  it('renders a card for every product', () => {
    renderWithProviders(<CatalogCards products={[product1, product2]} />);

    expect(screen.getByRole('link', { name: product1.title })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: product2.title })).toBeInTheDocument();
  });

  it('renders an empty state when products array is empty', () => {
    renderWithProviders(<CatalogCards products={[]} />);

    expect(screen.getByRole('heading', { name: 'No products available' })).toBeInTheDocument();

    expect(
      screen.getByText('There are currently no products to display. Please check back later.'),
    ).toBeInTheDocument();
  });

  it('adds the selected product to cart', () => {
    renderWithProviders(<CatalogCards products={[product1]} />);

    fireEvent.click(screen.getByRole('button', { name: 'BUY NOW' }));

    expect(useCartStore.getState().items).toEqual([{ product: product1, quantity: 1 }]);
  });
});
