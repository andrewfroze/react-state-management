import { useQuery } from '@tanstack/react-query';
import { productsAPI } from './productsAPI';

export const useProductDetails = (id: number) => {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => productsAPI.getProductById(id),
  });
};
