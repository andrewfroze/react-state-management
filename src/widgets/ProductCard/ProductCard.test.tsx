import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { useCartStore } from '@/features/stores/cartStore';
import { product1, renderWithProviders, setupComponentTests } from '@/test/test-utils';
import { ProductCard } from '@/widgets';

setupComponentTests();

describe('ProductCard', () => {
  it('renders product information', () => {
    renderWithProviders(<ProductCard product={product1} addToCart={vi.fn()} />);

    expect(screen.getByRole('article')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: product1.title })).toBeInTheDocument();

    expect(screen.getByRole('link', { name: product1.title })).toHaveAttribute(
      'href',
      '/product/1',
    );

    expect(screen.getByText('$29.99')).toBeInTheDocument();
    expect(screen.getByText('PRODUCT #001')).toBeInTheDocument();
    expect(screen.getByText('STATUS: IN STOCK')).toBeInTheDocument();
  });

  it('calls addToCart when purchase button is clicked', () => {
    const addToCart = vi.fn();

    renderWithProviders(<ProductCard product={product1} addToCart={addToCart} />);

    fireEvent.click(screen.getByRole('button', { name: 'BUY NOW' }));

    expect(addToCart).toHaveBeenCalledOnce();
  });

  it('renders quantity counter when product is already in cart', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);

    renderWithProviders(<ProductCard product={product1} addToCart={vi.fn()} />);

    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'BUY NOW' })).not.toBeInTheDocument();
  });

  it('renders rating information', () => {
    renderWithProviders(<ProductCard product={product1} addToCart={vi.fn()} />);

    expect(screen.getByLabelText('Rating: 4.5 out of 5')).toBeInTheDocument();

    expect(screen.getByText('(120)')).toBeInTheDocument();
  });
});
