import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find((item) => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    removeCartItem: (state, action) =>
      state.filter((item) => item.id !== action.payload),
    incrementCart: (state, action) => {
      const item = state.find((food) => food.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementCart: (state, action) => {
      const item = state.find((food) => food.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    emptyCart: () => [],
  },
});

export const {
  addToCart,
  removeCartItem,
  incrementCart,
  decrementCart,
  emptyCart,
} = cartSlice.actions;

export default cartSlice.reducer;
