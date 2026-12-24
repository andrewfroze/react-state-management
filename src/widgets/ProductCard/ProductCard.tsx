import { type Product, RatingSection } from '@/shared';

import styles from './ProductCard.module.css';
import { useCartStore } from '@/stores';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';

interface ProductCardProps {
  product: Product;
  addToCart: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}

export const ProductCard = ({ product, addToCart, onClick }: ProductCardProps) => {
  const cartStore = useCartStore();
  const cartItem = cartStore.items.find((item) => item.product.id === product.id);

  return (
    <button className={styles.productCard} onClick={onClick}>
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <h3>${product.price}</h3>
      {cartItem ? (
        <QuantityCounter item={cartItem} disableDecrease={false} />
      ) : (
        <button className={styles.addToCartButton} onClick={addToCart}>
          Add to cart
        </button>
      )}
      <RatingSection rating={product.rating} />
    </button>
  );
};
