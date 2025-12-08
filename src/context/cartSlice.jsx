export const cartSlice = (state, setState) => ({
  cart: state.cart,

  addToCart: (product) =>
    setState((prev) => ({
      ...prev,
      cart: [...prev.cart, product],
    })),

  removeFromCart: (id) =>
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.id !== id),
    })),
});
