import { type CartItem, useCartStore } from '@/stores';

import styles from './QuantityCounter.module.css';

interface QuantityCounterProps {
  item: CartItem;
  disableDecrease?: boolean;
}

export const QuantityCounter = ({ item, disableDecrease = true }: QuantityCounterProps) => {
  const cartStore = useCartStore();

  return (
    <div className={styles.quantityCounter}>
      <button
        className={styles.quantityButton}
        onClick={() => {
          cartStore.decreaseItemQuantity(item.product.id);
        }}
        disabled={disableDecrease && item.quantity <= 1}
      >
        -
      </button>
      <span className={styles.quantityDisplay}>{item.quantity}</span>
      <button
        className={styles.quantityButton}
        onClick={() => {
          cartStore.addItem(item.product);
        }}
      >
        +
      </button>
    </div>
  );
};
