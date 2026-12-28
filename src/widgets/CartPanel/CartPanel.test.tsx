import { describe, expect, it } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { CartItem } from './CartItem/CartItem';
import { CartPanel } from './CartPanel';
import { EmptyCartMessage } from './EmptyCartMessage/EmptyCartMessage';
import { CartSummary } from '@/widgets/CartSummary/CartSummary';
import { useCartStore } from '@/features/stores/cartStore';
import { product1, product2, renderWithProviders, setupComponentTests } from '@/test/test-utils';

setupComponentTests();

describe('EmptyCartMessage', () => {
  it('renders empty cart message', () => {
    renderWithProviders(<EmptyCartMessage />);

    expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
    expect(
      screen.getByText(/Looks like you haven’t added any items to your cart yet./iu),
    ).toBeInTheDocument();
  });
});

describe('CartItem', () => {
  it('renders product information and item total', () => {
    renderWithProviders(
      <ul>
        <CartItem item={{ product: product1, quantity: 2 }} />
      </ul>,
    );

    expect(screen.getByRole('img', { name: product1.title })).toBeInTheDocument();
    expect(screen.getByText(product1.title)).toBeInTheDocument();
    expect(screen.getByText('$59.98')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('removes product from cart when remove button is clicked', () => {
    useCartStore.getState().addItem(product1);

    renderWithProviders(
      <ul>
        <CartItem item={{ product: product1, quantity: 1 }} />
      </ul>,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: `Remove ${product1.title} from cart`,
      }),
    );

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('increases quantity through the quantity counter', () => {
    useCartStore.getState().addItem(product1);

    renderWithProviders(
      <ul>
        <CartItem item={{ product: product1, quantity: 1 }} />
      </ul>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Increase quantity' }));

    expect(useCartStore.getState().items[0]?.quantity).toBe(2);
  });
});

describe('CartPanel', () => {
  it('renders empty state when cart has no items', () => {
    renderWithProviders(<CartPanel />);

    expect(screen.getByRole('heading', { name: 'Shopping Cart' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
  });

  it('renders cart items and total price', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product2);

    renderWithProviders(<CartPanel />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Second Product')).toBeInTheDocument();
    expect(screen.getByText('Total Price')).toBeInTheDocument();
    expect(screen.getByText('$75.48')).toBeInTheDocument();
  });

  it('clears all cart items when Clear Cart is clicked', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product2);

    renderWithProviders(<CartPanel />);

    fireEvent.click(screen.getByRole('button', { name: 'Clear Cart' }));

    expect(useCartStore.getState().items).toHaveLength(0);
    expect(screen.getByRole('heading', { name: 'Your cart is empty' })).toBeInTheDocument();
  });

  it('closes the cart when close button is clicked', () => {
    useCartStore.getState().toggleCartOpen();

    renderWithProviders(<CartPanel />);

    fireEvent.click(screen.getByRole('button', { name: 'Close cart' }));

    expect(useCartStore.getState().cartOpen).toBe(false);
  });
});

describe('CartSummary', () => {
  it('renders item count for an empty cart', () => {
    renderWithProviders(<CartSummary />);

    expect(screen.getByRole('button', { name: 'Cart, 0 items' })).toBeInTheDocument();
  });

  it('renders total quantity rather than number of product types', () => {
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product1);
    useCartStore.getState().addItem(product2);

    renderWithProviders(<CartSummary />);

    expect(screen.getByRole('button', { name: 'Cart, 3 items' })).toBeInTheDocument();
  });

  it('uses singular item label when quantity is one', () => {
    useCartStore.getState().addItem(product1);

    renderWithProviders(<CartSummary />);

    expect(screen.getByRole('button', { name: 'Cart, 1 item' })).toBeInTheDocument();
  });

  it('opens and closes cart panel', () => {
    renderWithProviders(<CartSummary />);

    const cartButton = screen.getByRole('button', { name: 'Cart, 0 items' });

    fireEvent.click(cartButton);

    expect(cartButton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { name: 'Shopping Cart' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Close cart' }));

    expect(cartButton).toHaveAttribute('aria-expanded', 'false');
  });
});
