import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/shared';

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  cartOpen: boolean;
  toggleCartOpen: () => void;
  addItem: (product: Product) => void;
  decreaseItemQuantity: (productId: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}

const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      cartOpen: false,

      toggleCartOpen: () => set((state) => ({ cartOpen: !state.cartOpen })),

      addItem: (product: Product) =>
        set((state: CartState) => {
          const existingItem = state.items.find((item) => item.product.id === product.id);
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }
          return { items: [...state.items, { product, quantity: 1 }] };
        }),

      removeItem: (productId: number) =>
        set((state: CartState) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),

      decreaseItemQuantity: (productId: number) =>
        set((state: CartState) => {
          const existingItem = state.items.find((item) => item.product.id === productId);
          if (existingItem && existingItem.quantity > 1) {
            return {
              items: state.items.map((item) =>
                item.product.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
              ),
            };
          }
          return { items: state.items.filter((item) => item.product.id !== productId) };
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'mini-shop_shoping-cart',
      partialize: (state) => ({
        items: state.items,
      }),
    },
  ),
);

export { useCartStore, type CartItem };
