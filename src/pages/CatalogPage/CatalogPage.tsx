import { CatalogCards } from '@/widgets/CatalogCards';
import { useProducts } from '@/shared';
import { LoadingIndicator } from '@/shared';

export const CatalogPage = () => {
  const { data, isPending, isError } = useProducts();

  if (isError) {
    throw new Error('Failed to fetch products.');
  }

  if (isPending) {
    return <LoadingIndicator />;
  }

  return <CatalogCards products={data} />;
};
