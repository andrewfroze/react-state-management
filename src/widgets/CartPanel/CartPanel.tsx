import { useCartStore } from '@/features/stores/cartStore';
import styles from './CartPanel.module.css';
import { EmptyCartMessage } from '@/widgets/CartPanel/EmptyCartMessage';
import { CartItem } from '@/widgets/CartPanel/CartItem';
import { calculateCartTotal } from '@/utils/calculateCartUtil';

export const CartPanel = () => {
  const clearCart = useCartStore((state) => state.clearCart);

  const items = useCartStore((state) => state.items);

  return (
    <section aria-label="Shopping Cart" className={`${styles.cartPanel} weathered-surface`}>
      <div className={styles.panelHeader}>
        <h2>Shopping Cart</h2>
        <button
          className={styles.closeButton}
          onClick={() => useCartStore.getState().toggleCartOpen()}
          aria-label="Close cart"
          type="button"
        >
          ✕
        </button>
      </div>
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
            <span>Total Price</span>
            <strong aria-label="Total Price">${calculateCartTotal(items).toFixed(2)}</strong>
          </div>
          <button className={styles.clearCartButton} onClick={clearCart}>
            Clear Cart
          </button>
        </>
      )}
    </section>
  );
};
