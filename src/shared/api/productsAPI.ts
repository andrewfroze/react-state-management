import type { Product } from '@/shared';

export const productsAPI = {
  getAllProducts: (): Promise<Product[]> => {
    return fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .catch(() => {
        throw new Error(`Failed to fetch products.`);
      });
  },

  getProductById: (id: number): Promise<Product | null> => {
    return fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .catch(() => {
        throw new Error(`Failed to fetch product with id ${id}.`);
      });
  },
};
