import { useLoaderData } from 'react-router-dom';
import type { Product } from '@/shared';
import ProductCard from '@/widgets/ProductCard/ProductCard.tsx';

const CatalogPage = () => {
  const products = useLoaderData<Product[]>();

  return (
    <>
      <h2>Catalog Page</h2>
      <section className="catalog">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </section>
    </>
  );
};

export default CatalogPage;
