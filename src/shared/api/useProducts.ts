import { useQuery } from '@tanstack/react-query';
import { productsAPI } from './productsAPI';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: productsAPI.getAllProducts,
  });
};
