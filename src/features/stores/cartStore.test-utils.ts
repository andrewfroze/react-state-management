import { afterEach, beforeEach } from 'vitest';
import type { Product } from '@/shared';
import { useCartStore, type CartItem } from './cartStore';

export const STORAGE_KEY = 'mini-shop_shoping-cart';

export const createProduct = (id: number): Product =>
  ({
    id,
    title: `Product ${id}`,
    description: `Description for product ${id}`,
    category: 'electronics',
    image: `https://example.com/product-${id}.jpg`,
    price: 100 * id,
    rating: { rate: 4.5, count: 10 },
  }) satisfies Product;

export const product1 = createProduct(1);
export const product2 = createProduct(2);
export const product3 = createProduct(3);

export const createCart = (...items: CartItem[]): CartItem[] => items;

export const getCartItems = (): CartItem[] => useCartStore.getState().items;

interface PersistedCartState {
  items: CartItem[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isProduct = (value: unknown): value is Product =>
  isRecord(value) &&
  typeof value.id === 'number' &&
  typeof value.title === 'string' &&
  typeof value.description === 'string' &&
  typeof value.category === 'string' &&
  typeof value.image === 'string' &&
  typeof value.price === 'number' &&
  isRecord(value.rating) &&
  typeof value.rating.rate === 'number' &&
  typeof value.rating.count === 'number';

const isCartItem = (value: unknown): value is CartItem =>
  isRecord(value) && isProduct(value.product) && typeof value.quantity === 'number';

export const getPersistedState = (): PersistedCartState | null => {
  const storedValue = localStorage.getItem(STORAGE_KEY);

  if (!storedValue) {
    return null;
  }

  const parsed: unknown = JSON.parse(storedValue);

  if (!isRecord(parsed) || !isRecord(parsed.state)) {
    return null;
  }

  const { items } = parsed.state;

  if (!Array.isArray(items) || !items.every((item) => isCartItem(item))) {
    return null;
  }

  return { items };
};

const resetCartStore = () => {
  useCartStore.setState({
    items: [],
    cartOpen: false,
  });

  useCartStore.persist.clearStorage();
};

export const setupCartStoreTests = () => {
  beforeEach(resetCartStore);
  afterEach(resetCartStore);
};
