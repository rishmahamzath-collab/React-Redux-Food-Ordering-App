import { configureStore } from "@reduxjs/toolkit";
import FoodReducer from "./slices/foodSlice";
import CartReducer from "./slices/cartSlice";
import OrderReducer from "./slices/orderSlice";

const store = configureStore({
  reducer: {
    FoodReducer,
    CartReducer,
    OrderReducer,
  },
});

export default store;
