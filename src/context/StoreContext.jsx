import { createContext, useContext, useState } from "react";
import { cartSlice } from "./cartSlice";
import { wishListSlice } from "./wishListSlice";
import { authSlice } from "./authSlice";

export const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [state, setState] = useState({
    cart: [],
    wishList: [],
    user: null,
  });

  // merge slices into one store
  const store = {
    ...state,
    ...cartSlice(state, setState),
    ...wishListSlice(state, setState),
    ...authSlice(state, setState),
  };

  return (
    <StoreContext.Provider value={store}>
      {children}
    </StoreContext.Provider>
  );
};

// optional helper hook
export const useStore = () => useContext(StoreContext);
