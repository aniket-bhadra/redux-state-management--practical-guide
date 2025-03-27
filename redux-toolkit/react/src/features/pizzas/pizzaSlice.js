import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pizzaBase: 50,
};

const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {
    order_pizza: (state) => {
      state.pizzaBase--;
    },
    customer_choice: (state, action) => {
      state.pizzaBase = state.pizzaBase - action.payload;
    },
  },
});

const config = {
  pizzaReducer: pizzaSlice.reducer,
  pizzaActions: pizzaSlice.actions,
};

export default config;
