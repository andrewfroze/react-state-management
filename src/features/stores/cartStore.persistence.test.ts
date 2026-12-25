import { describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';
import { getPersistedState, product1, product2, setupCartStoreTests } from './cartStore.test-utils';

setupCartStoreTests();

describe('persistence: addItem', () => {
  it('should persist items after adding a product', () => {
    // Arrange
    const { addItem } = useCartStore.getState();

    // Act
    addItem(product1);

    // Assert
    expect(getPersistedState()?.items).toEqual([{ product: product1, quantity: 1 }]);
  });

  it('should persist updated quantity after adding an existing product', () => {
    // Arrange
    useCartStore.setState({
      items: [{ product: product1, quantity: 2 }],
    });

    const { addItem } = useCartStore.getState();

    // Act
    addItem(product1);

    // Assert
    expect(getPersistedState()?.items[0]?.quantity).toBe(3);
  });
});

describe('persistence: item removal', () => {
  it('should persist updated quantity after decreasing it', () => {
    // Arrange
    useCartStore.setState({
      items: [{ product: product1, quantity: 3 }],
    });
    const { decreaseItemQuantity } = useCartStore.getState();

    // Act
    decreaseItemQuantity(product1.id);

    // Assert
    expect(getPersistedState()?.items).toEqual([{ product: product1, quantity: 2 }]);
  });

  it('should persist updated items after removing a product', () => {
    // Arrange
    useCartStore.setState({
      items: [
        { product: product1, quantity: 2 },
        { product: product2, quantity: 1 },
      ],
    });
    const { removeItem } = useCartStore.getState();

    // Act
    removeItem(product1.id);

    // Assert
    expect(getPersistedState()?.items).toEqual([{ product: product2, quantity: 1 }]);
  });

  it('should persist an empty cart after clearing it', () => {
    // Arrange
    useCartStore.setState({
      items: [
        { product: product1, quantity: 2 },
        { product: product2, quantity: 3 },
      ],
    });
    const { clearCart } = useCartStore.getState();

    // Act
    clearCart();

    // Assert
    expect(getPersistedState()?.items).toEqual([]);
  });
});

describe('persistence: cart visibility', () => {
  it('should persist items but not cart visibility', () => {
    // Arrange
    useCartStore.setState({ items: [{ product: product1, quantity: 2 }] });
    const { toggleCartOpen } = useCartStore.getState();

    // Act
    toggleCartOpen();

    // Assert

    expect(getPersistedState()?.items).toEqual([{ product: product1, quantity: 2 }]);
    expect(getPersistedState()).not.toHaveProperty('cartOpen');
  });
});
