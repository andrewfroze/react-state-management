import { afterEach, describe, expect, it, vi } from 'vitest';
import { productsAPI } from '@/shared';
import { createLoaderArgs, product1 } from '@/test/test-utils';
import { productDetailsLoader } from './productDetailsLoader';

describe('productDetailsLoader', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });
  it('returns the product received from API', async () => {
    const getProductByIdSpy = vi.spyOn(productsAPI, 'getProductById').mockResolvedValue(product1);
    const result = await productDetailsLoader(createLoaderArgs({ productId: '1' }));

    expect(result).toEqual(product1);
    expect(getProductByIdSpy).toHaveBeenCalledExactlyOnceWith(1);
  });
  it('throws an error when product ID is missing', async () => {
    const getProductByIdSpy = vi.spyOn(productsAPI, 'getProductById');
    await expect(productDetailsLoader(createLoaderArgs({}))).rejects.toThrow(
      'No product ID provided',
    );
    expect(getProductByIdSpy).not.toHaveBeenCalled();
  });
  it.each(['abc', '0', '-1', '1.5'])(
    'throws an error when product ID is invalid: %s',
    async (productId) => {
      const getProductByIdSpy = vi.spyOn(productsAPI, 'getProductById');

      await expect(productDetailsLoader(createLoaderArgs({ productId }))).rejects.toThrow(
        'Invalid product ID provided',
      );

      expect(getProductByIdSpy).not.toHaveBeenCalled();
    },
  );
  it('throws an error when product is not found', async () => {
    const getProductByIdSpy = vi.spyOn(productsAPI, 'getProductById').mockResolvedValue(null);

    await expect(productDetailsLoader(createLoaderArgs({ productId: '999' }))).rejects.toThrow(
      'No such product found',
    );

    expect(getProductByIdSpy).toHaveBeenCalledExactlyOnceWith(999);
  });
  it('propagates API errors', async () => {
    const error = new Error('Failed to fetch product');

    vi.spyOn(productsAPI, 'getProductById').mockRejectedValue(error);

    await expect(productDetailsLoader(createLoaderArgs({ productId: '1' }))).rejects.toThrow(error);
  });
});
