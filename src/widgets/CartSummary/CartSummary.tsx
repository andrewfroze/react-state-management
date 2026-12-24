import { CartPanel } from '@/widgets/CartPanel/CartPanel.tsx';
import { useCartStore } from '@/features/stores/cartStore.ts';
import { calculateCartItemCount } from '@/utils/calculateCartUtil.ts';
import { useShallow } from 'zustand/react/shallow';
import styles from './CartSummary.module.css';
import { useTheme } from '@/features/theme';

export const CartSummary = () => {
  const { getThemeAsset } = useTheme();
  const { items, cartOpen, toggleCartOpen } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      cartOpen: state.cartOpen,
      toggleCartOpen: state.toggleCartOpen,
    })),
  );
  const itemCount = calculateCartItemCount(items);
  const countLabel = itemCount === 1 ? 'item' : 'items';

  return (
    <>
      <button
        className={styles.cartButton}
        onClick={toggleCartOpen}
        type="button"
        aria-label={`Cart, ${itemCount} ${countLabel}`}
        aria-expanded={cartOpen}
      >
        <img src={getThemeAsset('cartMark')} alt="" aria-hidden="true" />
        <span className={styles.cartCount} aria-hidden="true">
          {itemCount}
        </span>
      </button>
      {cartOpen && <CartPanel />}
    </>
  );
};
