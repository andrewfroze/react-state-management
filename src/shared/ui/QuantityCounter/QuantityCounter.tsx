import { type CartItem, useCartStore } from '@/features/stores';

import styles from './QuantityCounter.module.css';
import { useShallow } from 'zustand/react/shallow';

interface QuantityCounterProps {
  item: CartItem;
  disableDecrease?: boolean;
}

export const QuantityCounter = ({ item, disableDecrease = true }: QuantityCounterProps) => {
  const { decreaseItemQuantity, addItem } = useCartStore(
    useShallow((state) => ({
      decreaseItemQuantity: state.decreaseItemQuantity,
      addItem: state.addItem,
    })),
  );

  return (
    <div className={styles.quantityCounter}>
      <button
        aria-label="Decrease quantity"
        className={styles.quantityButton}
        onClick={() => decreaseItemQuantity(item.product.id)}
        disabled={disableDecrease && item.quantity <= 1}
      >
        -
      </button>
      <span aria-label="Quantity" className={styles.quantityDisplay}>
        {item.quantity}
      </span>
      <button
        aria-label="Increase quantity"
        className={styles.quantityButton}
        onClick={() => addItem(item.product)}
      >
        +
      </button>
    </div>
  );
};
