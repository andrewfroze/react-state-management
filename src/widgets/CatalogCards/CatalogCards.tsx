import type { Product } from '@/shared';
import { ProductCard } from '@/widgets';

import styles from './CatalogCards.module.css';
import { useCartStore } from '@/stores/cartStore.ts';
import { useNavigate } from 'react-router-dom';

interface CatalogProps {
  products: Product[];
}

const addItemToCart = (product: Product) => {
  useCartStore.getState().addItem(product);
};

export const CatalogCards = ({ products }: CatalogProps) => {
  const navigate = useNavigate();
  const navigateToProductDetails = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <section className={styles.catalogCards}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={(e) => {
            e.stopPropagation();
            addItemToCart(product);
          }}
          onClick={() => navigateToProductDetails(product)}
        />
      ))}
    </section>
  );
};
