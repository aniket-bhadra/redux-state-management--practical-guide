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
  },
});

const config = {
  pizzaReducer: pizzaSlice.reducer,
  pizzaActions: pizzaSlice.actions,
};

export default config;
