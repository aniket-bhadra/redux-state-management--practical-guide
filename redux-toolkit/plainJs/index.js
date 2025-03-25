const { store } = require("./app/store");
const { burgerActionCreator } = require("./features/burger/burgerSlice");
const { pizzaActions } = require("./features/pizza/pizzaSlice");

console.log("initial state ", store.getState());

const unsubscribe = store.subscribe(() => {
//   console.log("state updated ", store.getState());
});
const { pizza_order } = pizzaActions;
const { order_burger } = burgerActionCreator;

store.dispatch(pizza_order());
store.dispatch(order_burger());

unsubscribe();
