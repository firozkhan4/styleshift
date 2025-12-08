export const authSlice = (state, setState) => ({
  user: state.user,

  setUser: (user) =>
    setState((prev) => ({
      ...prev,
      user,
    })),

  logout: () =>
    setState((prev) => ({
      ...prev,
      user: null,
    })),

  isAuthenticated: () =>
    state.user !== null || localStorage.getItem("token") !== null,
});
