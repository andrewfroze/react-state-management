import { CartPanel } from '@/widgets/CartPanel/CartPanel.tsx';
import { useCartStore } from '@/stores/cartStore.ts';

export const CartSummary = () => {
  const { items, cartOpen, toggleCartOpen } = useCartStore();

  return (
    <>
      <button onClick={toggleCartOpen}>Cart ({items.length})</button>
      {cartOpen && <CartPanel />}
    </>
  );
};
