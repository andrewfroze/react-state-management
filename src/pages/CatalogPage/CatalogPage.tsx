import { useLoaderData } from 'react-router-dom';
import type { Product } from '@/shared';
import { CatalogCards } from '@/widgets/CatalogCards';

export const CatalogPage = () => {
  const products = useLoaderData<Product[]>();

  return <CatalogCards products={products} />;
};
