import { type Product, RatingSection } from '@/shared';

import styles from './ProductCard.module.css';
import { useCartStore } from '@/features/stores';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';
import { Link } from 'react-router-dom';
import { useTheme } from '@/features/theme';

interface ProductCardProps {
  product: Product;
  addToCart: () => void;
}

export const ProductCard = ({ product, addToCart }: ProductCardProps) => {
  const { getThemeText } = useTheme();
  const cartItem = useCartStore((state) =>
    state.items.find((item) => item.product.id === product.id),
  );

  return (
    <article className={`${styles.productCard} weathered-surface`}>
      <div className={styles.productRecord}>
        <div className={styles.productImageFrame}>
          <img className={styles.productImage} src={product.image} alt={product.title} />
        </div>
        <p className={styles.productCode}>
          {getThemeText('productIdPrefix')} #{String(product.id).padStart(3, '0')}
        </p>
        <Link className={styles.productLink} to={`/product/${product.id}`}>
          {product.title}
        </Link>
        <div className={styles.purchaseRow}>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <div className={styles.cartControls}>
            {cartItem ? (
              <QuantityCounter item={cartItem} disableDecrease={false} />
            ) : (
              <button className={styles.addToCartButton} onClick={addToCart}>
                {getThemeText('purchaseLabel')}
              </button>
            )}
          </div>
        </div>
      </div>
      <footer className={styles.cardFooter}>
        <RatingSection rating={product.rating} className={styles.rating} />
        <span className={styles.productStatus}>{getThemeText('productStatus')}</span>
      </footer>
    </article>
  );
};
