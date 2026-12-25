import { afterEach, describe, expect, it, vi } from 'vitest';
import { productsAPI } from '@/shared';
import { product1, product2 } from '@/test/test-utils';
import { productsLoader } from './productsLoader';

describe('productsLoader', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns products received from API', async () => {
    vi.spyOn(productsAPI, 'getAllProducts').mockResolvedValue([product1, product2]);

    await expect(productsLoader()).resolves.toEqual([product1, product2]);
  });

  it('returns an empty array when API returns no products', async () => {
    vi.spyOn(productsAPI, 'getAllProducts').mockResolvedValue([]);

    await expect(productsLoader()).resolves.toEqual([]);
  });

  it('propagates API errors', async () => {
    const error = new Error('Failed to fetch products.');

    vi.spyOn(productsAPI, 'getAllProducts').mockRejectedValue(error);

    await expect(productsLoader()).rejects.toThrow(error);
  });
});
