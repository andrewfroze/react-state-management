import { useLoaderData } from 'react-router-dom';
import { type Product, RatingSection } from '@/shared';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter';
import { useCartStore } from '@/features/stores';
import { useTheme } from '@/features/theme';

import styles from './ProductDetailsPage.module.css';

export const ProductDetailsPage = () => {
  const product = useLoaderData<Product>();
  const { getThemeText } = useTheme();
  const cartItem = useCartStore((state) =>
    state.items.find((item) => item.product.id === product.id),
  );
  const addItem = useCartStore((state) => state.addItem);

  return (
    <article className={`${styles.productDetailsContainer} weathered-surface`}>
      <div className={styles.productImageFrame}>
        <img className={styles.productImage} src={product.image} alt={product.title} />
      </div>
      <div className={styles.productDetailsInfo}>
        <div className={styles.productDetailsRating}>
          <RatingSection rating={product.rating} />
        </div>
        <div className={styles.productCopy}>
          <h2>{product.title}</h2>
          <p>{product.description}</p>
        </div>
        <div className={styles.purchaseRow}>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          {cartItem ? (
            <QuantityCounter item={cartItem} disableDecrease={false} />
          ) : (
            <button className={styles.purchaseButton} onClick={() => addItem(product)}>
              {getThemeText('purchaseLabel')}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
