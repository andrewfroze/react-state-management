import { productsAPI } from '@/shared';

export const productsLoader = async () => {
  const products = await productsAPI.getAllProducts();

  if (!products || products.length === 0) {
    throw new Error('No products found');
  }

  return products;
};
