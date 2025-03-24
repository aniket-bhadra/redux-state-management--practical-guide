const ORDER_PIZZA = "ORDER_PIZZA";
const redux = require("redux");
const createStore = redux.createStore;

function orderPizza() {
  return {
    type: ORDER_PIZZA,
    shop_name: "Pizza Shop",
  };
}
const initialState = {
  pizzaBase: 100,
  toppings: ["cheese", "capsicum"],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "ORDER_PIZZA":
      return {
        ...state,
        pizzaBase: state.pizzaBase - 1,
      };
    default:
      return state;
  }
};

//holding the application state
const store = createStore(reducer);

const unsubscribe = store.subscribe(() =>
  console.log("state updated ", store.getState())
);

console.log("initial state ", store.getState());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
unsubscribe();
store.dispatch(orderPizza());
