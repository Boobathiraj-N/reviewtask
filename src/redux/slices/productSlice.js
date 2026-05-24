import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  loading: false,
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {

    setProducts: (state, action) => {
      state.items = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

  },
});

export const { setProducts, setLoading } = productSlice.actions;

export default productSlice.reducer;