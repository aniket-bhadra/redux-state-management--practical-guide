const { store } = require("./app/store");
const { pizzaActions } = require("./features/pizza/pizzaSlice");

console.log("initial state ", store.getState());

const unsubscribe = store.subscribe(() => {
  console.log("state updated ", store.getState());
});
const { pizza_order } = pizzaActions;

store.dispatch(pizza_order());
store.dispatch(pizza_order());
store.dispatch(pizza_order());
store.dispatch(pizza_order());
store.dispatch(pizza_order());
store.dispatch(pizza_order());

unsubscribe();
