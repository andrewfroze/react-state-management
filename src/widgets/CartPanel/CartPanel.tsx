import { useCartStore } from '@/stores/cartStore';
import styles from './CartPanel.module.css';
import { EmptyCartMessage } from '@/widgets/CartPanel/EmptyCartMessage';
import { CartItem } from '@/widgets/CartPanel/CartItem';
import { calculateCartTotal } from '@/utils/calculateCartUtil';

export const CartPanel = () => {
  const { items, clearCart } = useCartStore();

  return (
    <div className={styles.cartPanel}>
      <h2>Shopping Cart</h2>
      {items.length === 0 ? (
        <EmptyCartMessage />
      ) : (
        <>
          <ul className={styles.cartItemList}>
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </ul>
          <div className={styles.totalPrice}>
            Total Price: ${calculateCartTotal(items).toFixed(2)}
          </div>
          <button onClick={clearCart}>Clear Cart</button>
        </>
      )}
      <button
        className={styles.closeButton}
        onClick={() => useCartStore.getState().toggleCartOpen()}
      >
        ✖
      </button>
    </div>
  );
};
