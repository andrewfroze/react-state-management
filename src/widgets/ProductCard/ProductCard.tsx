import type { Product } from '@/shared';
import { RatingLabel } from '@/shared';

import styles from './ProductCard.module.css';

export const ProductCard = (product: Product) => {
  return (
    <article className={styles.productCard}>
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <h3>${product.price}</h3>
      <section className={styles.ratingSection}>
        <RatingLabel rate={product.rating.rate} />
        <label>({product.rating.count})</label>
      </section>
    </article>
  );
};
