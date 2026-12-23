import { useLoaderData } from 'react-router-dom';
import { type Product, RatingSection } from '@/shared';

import styles from './ProductDetailsPage.module.css';

export const ProductDetailsPage = () => {
  const product = useLoaderData<Product>();
  return (
    <article className={styles.productDetailsContainer}>
      <img className={styles.productImage} src={product.image} alt={product.title} />
      <div className={styles.productDetailsInfo}>
        <RatingSection className="self-align-end" rating={product.rating} />
        <div>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
        </div>
        <h3>${product.price}</h3>
      </div>
    </article>
  );
};
