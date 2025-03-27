import { createSlice } from "@reduxjs/toolkit";
import pizza from "../pizzas/pizzaSlice";

const initialState = {
  burgerBuns: 80,
};

const burgerSlice = createSlice({
  name: "burger",
  initialState,
  reducers: {
    order_burger: (state, action) => {
      state.burgerBuns--;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(pizza.pizzaActions.order_pizza, (state, action) => {
      state.burgerBuns--;
    });
  },
});
const config = {
  burgerReducer: burgerSlice.reducer,
  burgerActions: burgerSlice.actions,
};
export default config;
