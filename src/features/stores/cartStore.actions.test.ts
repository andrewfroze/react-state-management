import { describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';
import { getCartItems, product1, product2, setupCartStoreTests } from './cartStore.test-utils';

setupCartStoreTests();

describe('addItem', () => {
  it('should add a product to an empty cart', () => {
    // Arrange
    const { addItem } = useCartStore.getState();

    // Act
    addItem(product1);

    // Assert
    expect(getCartItems()).toEqual([{ product: product1, quantity: 1 }]);
  });

  it('should add a new product to a non-empty cart', () => {
    // Arrange
    useCartStore.setState({
      items: [{ product: product1, quantity: 2 }],
    });

    const { addItem } = useCartStore.getState();

    // Act
    addItem(product2);

    // Assert
    expect(getCartItems()).toEqual([
      { product: product1, quantity: 2 },
      { product: product2, quantity: 1 },
    ]);
  });

  it('should increase quantity when adding an existing product', () => {
    // Arrange
    useCartStore.setState({
      items: [{ product: product1, quantity: 2 }],
    });

    const { addItem } = useCartStore.getState();

    // Act
    addItem(product1);

    // Assert
    expect(getCartItems()).toEqual([{ product: product1, quantity: 3 }]);
  });
});

describe('toggleCartOpen', () => {
  it('should open a closed cart', () => {
    // Arrange
    const { toggleCartOpen } = useCartStore.getState();

    // Act
    toggleCartOpen();

    // Assert
    expect(useCartStore.getState().cartOpen).toBe(true);
  });

  it('should close an open cart', () => {
    // Arrange
    useCartStore.setState({ cartOpen: true });

    const { toggleCartOpen } = useCartStore.getState();

    // Act
    toggleCartOpen();

    // Assert
    expect(useCartStore.getState().cartOpen).toBe(false);
  });
});
