import { type CartItem as CartItemType, useCartStore } from '@/stores/cartStore.ts';
import styles from './CartItem.module.css';
import { calculateItemTotal } from '@/utils/calculateCartUtil.ts';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
  const cartStore = useCartStore();

  return (
    <li className={styles.cartItem}>
      <img src={item.product.image} alt={item.product.title} className={styles.productImage} />
      <span>{item.product.title}</span>
      <QuantityCounter item={item} />
      <span>${calculateItemTotal(item)}</span>
      <button
        onClick={() => {
          cartStore.removeItem(item.product.id);
        }}
      >
        Remove
      </button>
    </li>
  );
};
