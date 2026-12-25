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
  return (
    <section className={styles.catalogCards}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} addToCart={() => addItemToCart(product)} />
      ))}
    </section>
  );
};
