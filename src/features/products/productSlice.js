import { createSlice } from "@reduxjs/toolkit";
import productsData from "../../data/products.json";

const initialState = {
  products: productsData
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.products.push(action.payload);
    }
  }
});

export const { addProduct } = productSlice.actions;

export default productSlice.reducer;