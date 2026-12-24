import { type CartItem as CartItemType, useCartStore } from '@/stores/cartStore.ts';
import styles from './CartItem.module.css';
import { calculateItemTotal } from '@/utils/calculateCartUtil.ts';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';
import { useShallow } from 'zustand/react/shallow';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = ({ item }: CartItemProps) => {
  const { removeItem } = useCartStore(
    useShallow((state) => ({
      removeItem: state.removeItem,
    })),
  );

  return (
    <li className={styles.cartItem}>
      <img src={item.product.image} alt={item.product.title} className={styles.productImage} />
      <span>{item.product.title}</span>
      <QuantityCounter item={item} />
      <span>${calculateItemTotal(item)}</span>
      <button onClick={() => removeItem(item.product.id)}>Remove</button>
    </li>
  );
};
