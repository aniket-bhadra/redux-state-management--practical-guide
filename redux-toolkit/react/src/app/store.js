import { configureStore } from "@reduxjs/toolkit";
import config2 from "../features/pizzas/pizzaSlice";
import config from "../features/burgers/burgeSlice";
import { productReducer } from "../features/products/productSlice";

const store = configureStore({
  reducer: {
    pizza: config2.pizzaReducer,
    burger: config.burgerReducer,
    product: productReducer,
  },
});
export default store;
