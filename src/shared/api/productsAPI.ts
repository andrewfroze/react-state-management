import type { Product } from '@/shared';

export const productsAPI = {
  getAllProducts: (): Promise<Product[]> => {
    return fetch('https://fakestoreapi.com/products').then((response) => response.json());
  },

  getProductById: (id: number): Promise<Product> => {
    return fetch(`https://fakestoreapi.com/products/${id}`).then((response) => response.json());
  },
};
