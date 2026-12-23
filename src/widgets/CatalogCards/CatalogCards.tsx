import type { Product } from '@/shared';
import { ProductCard } from '@/widgets';

import styles from './CatalogCards.module.css';

interface CatalogProps {
  products: Product[];
}

export const CatalogCards = ({ products }: CatalogProps) => {
  return (
    <section className={styles.catalogCards}>
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </section>
  );
};
