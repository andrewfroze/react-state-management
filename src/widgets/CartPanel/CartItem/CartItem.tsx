import { type CartItem as CartItemType, useCartStore } from '@/features/stores/cartStore.ts';
import styles from './CartItem.module.css';
import { calculateItemTotal } from '@/utils/calculateCartUtil.ts';
import { QuantityCounter } from '@/shared/ui/QuantityCounter/QuantityCounter.tsx';
import { useShallow } from 'zustand/react/shallow';
import removeItemIcon from '@/shared/assets/remove-item.svg?no-inline';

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
    <li className={`${styles.cartItem} weathered-surface`}>
      <img src={item.product.image} alt={item.product.title} className={styles.productImage} />
      <span className={styles.productTitle} title={item.product.title}>
        {item.product.title}
      </span>
      <div className={styles.quantityControls}>
        <QuantityCounter item={item} />
      </div>
      <div className={styles.cartItemFooter}>
        <span className={styles.itemTotal}>${calculateItemTotal(item)}</span>
        <button
          className={styles.removeButton}
          onClick={() => removeItem(item.product.id)}
          aria-label={`Remove ${item.product.title} from cart`}
          type="button"
        >
          <svg className={styles.removeIcon} viewBox="0 0 24 24" aria-hidden="true">
            <use href={`${removeItemIcon}#remove-item`} />
          </svg>
        </button>
      </div>
    </li>
  );
};
