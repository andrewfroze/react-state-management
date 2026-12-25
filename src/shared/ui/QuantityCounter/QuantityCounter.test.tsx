import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';
import { useCartStore } from '@/features/stores/cartStore.ts';
import { product1, renderWithProviders, setupComponentTests } from '@/test/test-utils.tsx';

setupComponentTests();

describe('QuantityCounter', () => {
  it('renders the current quantity', () => {
    renderWithProviders(<QuantityCounter item={{ product: product1, quantity: 3 }} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });
  it('increases item quantity when plus is clicked', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);

    renderWithProviders(<QuantityCounter item={{ product: product1, quantity: 2 }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));

    expect(useCartStore.getState().items[0]?.quantity).toBe(3);
  });
  it('decreases item quantity when minus is clicked', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);

    renderWithProviders(<QuantityCounter item={{ product: product1, quantity: 2 }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Decrease quantity' }));

    expect(useCartStore.getState().items[0]?.quantity).toBe(1);
  });
  it('disables decrease when quantity is one and disableDecrease is true', () => {
    renderWithProviders(
      <QuantityCounter item={{ product: product1, quantity: 1 }} disableDecrease={true} />,
    );

    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeDisabled();
  });
  it('allows decrease when disableDecrease is false', () => {
    renderWithProviders(
      <QuantityCounter item={{ product: product1, quantity: 1 }} disableDecrease={false} />,
    );

    expect(screen.getByRole('button', { name: 'Decrease quantity' })).toBeEnabled();
  });
});
