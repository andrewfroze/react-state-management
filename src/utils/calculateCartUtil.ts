export const calculateCartTotal = (items: { product: { price: number }; quantity: number }[]) => {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
};

export const calculateCartItemCount = (items: { quantity: number }[]) => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

export const calculateItemTotal = (item: { product: { price: number }; quantity: number }) => {
  return item.product.price * item.quantity;
};
