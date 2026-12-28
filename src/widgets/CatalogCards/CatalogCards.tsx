import type { Product } from '@/shared';
import { ProductCard } from '@/widgets';

import styles from './CatalogCards.module.css';
import { useCartStore } from '@/features/stores/cartStore.ts';

interface CatalogProps {
  products: Product[];
}

const addItemToCart = (product: Product) => {
  useCartStore.getState().addItem(product);
};

export const CatalogCards = ({ products }: CatalogProps) => {
  if (products.length === 0) {
    return (
      <section className={styles.emptyCatalog} aria-labelledby="empty-catalog-title">
        <h2 id="empty-catalog-title">No products available</h2>
        <p>There are currently no products to display. Please check back later.</p>
      </section>
    );
  }

  return (
    <section className={styles.catalogCards} aria-label="Product catalog">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={() => addItemToCart(product)} />
      ))}
    </section>
  );
};
