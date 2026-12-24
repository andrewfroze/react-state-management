import { CartPanel } from '@/widgets/CartPanel/CartPanel.tsx';
import { useCartStore } from '@/stores/cartStore.ts';
import { calculateCartItemCount } from '@/utils/calculateCartUtil.ts';

export const CartSummary = () => {
  const { items, cartOpen, toggleCartOpen } = useCartStore();

  return (
    <>
      <button onClick={toggleCartOpen}>Cart ({calculateCartItemCount(items)})</button>
      {cartOpen && <CartPanel />}
    </>
  );
};
