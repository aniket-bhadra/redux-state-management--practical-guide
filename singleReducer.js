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






// useReducer vs redux
// With useReducer in React: When you dispatch an action, it goes straight to your reducer function.
// With Redux: When you dispatch an action, it first goes to the store. The store sends it through any middleware you have set up. Then it passes the action to all your reducers.  Each reducer runs & checks if the action is meant for it. If yes, it updates its part of the state. If no, it just returns its current state unchanged.The store then merges all reducer outputs


// In Redux, we can dispatch actions directly, but using action creators automates the process, reducing errors by avoiding manual action type. Instead of remembering action types,we just call a function with a payload. They keep your action creation code in one place,You can reuse them in different components