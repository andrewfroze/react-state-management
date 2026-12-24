import { type Product, RatingSection } from '@/shared';

import styles from './ProductCard.module.css';
import { useCartStore } from '@/stores';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  addToCart: () => void;
}

export const ProductCard = ({ product, addToCart }: ProductCardProps) => {
  const cartItem = useCartStore((state) =>
    state.items.find((item) => item.product.id === product.id),
  );

  return (
    <article className={styles.productCard}>
      <img src={product.image} alt={product.title} />
      <h2>
        <Link className={styles.productLink} to={`/product/${product.id}`}>
          {product.title}
        </Link>
      </h2>
      <h3>${product.price}</h3>
      <div className={styles.cartControls}>
        {cartItem ? (
          <QuantityCounter item={cartItem} disableDecrease={false} />
        ) : (
          <button className={styles.addToCartButton} onClick={addToCart}>
            Add to cart
          </button>
        )}
      </div>
      <RatingSection rating={product.rating} />
    </article>
  );
};
