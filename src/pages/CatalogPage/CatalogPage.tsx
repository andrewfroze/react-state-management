import { useLoaderData } from 'react-router-dom';
import type { Product } from '@/shared';
import { CatalogCards } from '@/widgets/CatalogCards';

export const CatalogPage = () => {
  const products = useLoaderData<Product[]>();

  return (
    <>
      <h2>Catalog Page</h2>
      <CatalogCards products={products} />
    </>
  );
};
