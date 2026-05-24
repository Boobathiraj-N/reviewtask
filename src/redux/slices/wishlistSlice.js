
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  wishlistItems: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {

    //  SET WISHLIST
    setWishlist: (state, action) => {

      state.wishlistItems =
        action.payload;
    },

    clearWishlist: (state) => {

      state.wishlistItems = [];
    },

    //  ADD TO WISHLIST
    addToWishlist: (state, action) => {

      const existingItem =
        state.wishlistItems.find(
          (item) =>
            item.id === action.payload.id
        );

      if (!existingItem) {

        state.wishlistItems.push(
          action.payload
        );
      }
    },

    //  REMOVE
    removeFromWishlist: (
      state,
      action
    ) => {

      state.wishlistItems =
        state.wishlistItems.filter(
          (item) =>
            item.id !== action.payload
        );
    },
  },
});

export const {
  setWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;