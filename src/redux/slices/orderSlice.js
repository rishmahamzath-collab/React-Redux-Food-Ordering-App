import { createSlice, nanoid } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    placeOrder: {
      reducer: (state, action) => {
        state.unshift(action.payload);
      },
      prepare: (orderDetails) => ({
        payload: {
          id: nanoid(8).toUpperCase(),
          items: orderDetails.items,
          total: orderDetails.total,
          placedAt: new Date().toISOString(),
          status: "Confirmed",
        },
      }),
    },
    clearOrders: () => [],
  },
});

export const { placeOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;
