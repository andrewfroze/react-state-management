import { describe, expect, it, vi } from 'vitest';
import { useCartStore } from './cartStore';
import { product1, product2, setupCartStoreTests, STORAGE_KEY } from './cartStore.test-utils';

setupCartStoreTests();

describe('default initialization', () => {
  it('should initialize with default state', () => {
    // Arrange
    const { items, cartOpen } = useCartStore.getState();

    // Assert
    expect(items).toEqual([]);
    expect(cartOpen).toBe(false);
  });
});

describe('LocalStorage initialization', () => {
  it('should restore items from LocalStorage on initialization', async () => {
    // Arrange
    const savedItems = [
      { product: product1, quantity: 2 },
      { product: product2, quantity: 3 },
    ];

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        state: { items: savedItems },
        version: 0,
      }),
    );

    // Act
    vi.resetModules();

    const { useCartStore: restoredStore } = await import('./cartStore');

    // Assert
    expect(restoredStore.getState().items).toEqual(savedItems);
    expect(restoredStore.getState().cartOpen).toBe(false);
  });
});
