import { CartPanel } from '@/widgets/CartPanel/CartPanel.tsx';
import { useCartStore } from '@/stores/cartStore.ts';
import { calculateCartItemCount } from '@/utils/calculateCartUtil.ts';
import { useShallow } from 'zustand/react/shallow';

export const CartSummary = () => {
  const { items, cartOpen, toggleCartOpen } = useCartStore(
    useShallow((state) => ({
      items: state.items,
      cartOpen: state.cartOpen,
      toggleCartOpen: state.toggleCartOpen,
    })),
  );

  return (
    <>
      <button onClick={toggleCartOpen}>Cart ({calculateCartItemCount(items)})</button>
      {cartOpen && <CartPanel />}
    </>
  );
};
