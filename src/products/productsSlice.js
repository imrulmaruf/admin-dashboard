// src/products/productsSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },

    updateProduct: (state, action) => {
      const index = state.products.findIndex(
        p => p.id === action.payload.id
      );
      if (index !== -1) {
        state.products[index] = {
          ...state.products[index],
          ...action.payload,
        };
      }
    },

    deleteProduct: (state, action) => {
      state.products = state.products.filter(
        p => p.id !== action.payload
      );
    },
  },
});

export const { setProducts, updateProduct, deleteProduct } =
  productsSlice.actions;

export default productsSlice.reducer;
