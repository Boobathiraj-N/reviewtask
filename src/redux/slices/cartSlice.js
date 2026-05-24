import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {

    setCart: (state, action) => {

      state.cartItems = action.payload;
    },

    addToCartRedux: (state, action) => {

      const existingItem =
        state.cartItems.find(
          (item) =>
            item.id === action.payload.id
        );

      if (existingItem) {

        existingItem.quantity += 1;

      } else {

        state.cartItems.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    removeFromCartRedux: (
      state,
      action
    ) => {

      state.cartItems =
        state.cartItems.filter(
          (item) =>
            item.id !== action.payload
        );
    },

    increaseQuantity: (
      state,
      action
    ) => {

      const item =
        state.cartItems.find(
          (product) =>
            product.id === action.payload
        );

      if (item) {

        item.quantity += 1;
      }
    },

    decreaseQuantity: (
      state,
      action
    ) => {

      const item =
        state.cartItems.find(
          (product) =>
            product.id === action.payload
        );

      if (
        item &&
        item.quantity > 1
      ) {

        item.quantity -= 1;
      }
    },

    clearCart: (state) => {

      state.cartItems = [];
    },

  },
});

export const {
  setCart,
  addToCartRedux,
  removeFromCartRedux,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;