import { describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';
import {
  createCart,
  getCartItems,
  product1,
  product2,
  product3,
  setupCartStoreTests,
} from './cartStore.test-utils';

setupCartStoreTests();

const removeItemTestCases = [
  {
    description: 'the only product type',
    items: createCart({ product: product1, quantity: 1 }),
    productId: product1.id,
    expectedItems: createCart(),
  },
  {
    description: 'all quantities of a product',
    items: createCart({ product: product1, quantity: 5 }),
    productId: product1.id,
    expectedItems: createCart(),
  },
  {
    description: 'a product without affecting other products',
    items: createCart({ product: product1, quantity: 3 }, { product: product2, quantity: 2 }),
    productId: product1.id,
    expectedItems: createCart({ product: product2, quantity: 2 }),
  },
  {
    description: 'the last remaining product and leave other products',
    items: createCart({ product: product1, quantity: 1 }, { product: product2, quantity: 4 }),
    productId: product1.id,
    expectedItems: createCart({ product: product2, quantity: 4 }),
  },
  {
    description: 'nothing when the product does not exist',
    items: createCart({ product: product1, quantity: 2 }),
    productId: product3.id,
    expectedItems: createCart({ product: product1, quantity: 2 }),
  },
];

describe('removeItem', () => {
  it.each(removeItemTestCases)(
    'should remove $description',
    ({ items, productId, expectedItems }) => {
      // Arrange
      useCartStore.setState({ items });

      const { removeItem } = useCartStore.getState();

      // Act
      removeItem(productId);

      // Assert
      expect(getCartItems()).toEqual(expectedItems);
    },
  );
});

const decreaseItemQuantityTestCases = [
  {
    description: 'the only product when its quantity is 1',
    items: createCart({ product: product1, quantity: 1 }),
    productId: product1.id,
    expectedItems: createCart(),
  },
  {
    description: 'quantity when a product has multiple items',
    items: createCart({ product: product1, quantity: 3 }),
    productId: product1.id,
    expectedItems: createCart({ product: product1, quantity: 2 }),
  },
  {
    description: 'quantity without affecting other products',
    items: createCart({ product: product1, quantity: 3 }, { product: product2, quantity: 2 }),
    productId: product1.id,
    expectedItems: createCart(
      { product: product1, quantity: 2 },
      { product: product2, quantity: 2 },
    ),
  },
  {
    description: 'a product when its last item is decreased',
    items: createCart({ product: product1, quantity: 1 }, { product: product2, quantity: 4 }),
    productId: product1.id,
    expectedItems: createCart({ product: product2, quantity: 4 }),
  },
  {
    description: 'nothing when the product does not exist',
    items: createCart({ product: product1, quantity: 2 }),
    productId: product3.id,
    expectedItems: createCart({ product: product1, quantity: 2 }),
  },
];

describe('decreaseItemQuantity', () => {
  it.each(decreaseItemQuantityTestCases)(
    'should decrease $description',
    ({ items, productId, expectedItems }) => {
      // Arrange
      useCartStore.setState({ items });

      const { decreaseItemQuantity } = useCartStore.getState();

      // Act
      decreaseItemQuantity(productId);

      // Assert
      expect(getCartItems()).toEqual(expectedItems);
    },
  );
});

describe('clearCart', () => {
  it.each([
    {
      description: 'an empty cart',
      items: createCart(),
    },
    {
      description: 'a cart with one product',
      items: createCart({ product: product1, quantity: 1 }),
    },
    {
      description: 'a cart with multiple quantities',
      items: createCart({ product: product1, quantity: 5 }),
    },
    {
      description: 'a cart with multiple products',
      items: createCart(
        { product: product1, quantity: 2 },
        { product: product2, quantity: 3 },
        { product: product3, quantity: 1 },
      ),
    },
  ])('should clear $description', ({ items }) => {
    // Arrange
    useCartStore.setState({ items });

    const { clearCart } = useCartStore.getState();

    // Act
    clearCart();

    // Assert
    expect(getCartItems()).toEqual([]);
  });
});
