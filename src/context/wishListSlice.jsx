export const wishListSlice = (state, setState) => ({
  wishList: state.wishList,

  addInWishList: (product) =>
    setState((prev) => ({
      ...prev,
      wishList: [...prev.wishList, product],
    })),

  removeInWishList: (id) =>
    setState((prev) => ({
      ...prev,
      wishList: prev.wishList.filter((i) => i !== id),
    })),
});
