const { store } = require("./app/store");
const { burgerActionCreator } = require("./features/burger/burgerSlice");
const { pizzaActions } = require("./features/pizza/pizzaSlice");
const { fetchProducts } = require("./features/product/productSlice");

console.log("initial state ", store.getState());

const unsubscribe = store.subscribe(() => {
  //   console.log("state updated ", store.getState());
});
const { pizza_order } = pizzaActions;
const { order_burger } = burgerActionCreator;

// store.dispatch(pizza_order());
// store.dispatch(order_burger());

await store.dispatch(fetchProducts());
console.log("final state after update ", store.getState());
unsubscribe();
