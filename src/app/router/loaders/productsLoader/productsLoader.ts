import { productsAPI } from '@/shared';

export const productsLoader = async () => {
  return await productsAPI.getAllProducts();
};
