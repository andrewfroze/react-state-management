import { type Product, RatingSection } from '@/shared';

import styles from './ProductCard.module.css';
import { Link } from 'react-router-dom';

export const ProductCard = (product: Product) => {
  return (
    <Link to={`/product/${product.id}`} className={styles.productCard}>
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <h3>${product.price}</h3>
      <RatingSection rating={product.rating} />
    </Link>
  );
};
