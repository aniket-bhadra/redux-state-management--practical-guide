const ORDER_PIZZA = "ORDER_PIZZA";
const ORDER_BURGER = "ORDER_BURGER";
const redux = require("redux");
const createStore = redux.createStore;
const combineReducers = redux.combineReducers;
const applyMiddleware = redux.applyMiddleware;
const reduxLogger = require("redux-logger");
const logger = reduxLogger.createLogger();

function orderPizza() {
  return {
    type: ORDER_PIZZA,
    shop_name: "Pizza Shop",
  };
}
function orderBurger() {
  return {
    type: ORDER_BURGER,
  };
}
const initialStateForPizza = {
  pizzaBase: 100,
};
const initialStateForBurger = {
  burgerBuns: 80,
};

const reducerPizza = (state = initialStateForPizza, action) => {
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
const reducerBurger = (state = initialStateForBurger, action) => {
  switch (action.type) {
    case "ORDER_BURGER":
      return {
        ...state,
        burgerBuns: state.burgerBuns - 1,
      };
    default:
      return state;
  }
};

const rootReducer = combineReducers({
  pizza: reducerPizza,
  burger: reducerBurger,
});

//holding the application state
const store = createStore(rootReducer, applyMiddleware(logger));

const unsubscribe = store.subscribe(() => {
  // console.log("state updated ", store.getState());
});

// console.log("initial state ", store.getState());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderPizza());
store.dispatch(orderBurger());
store.dispatch(orderBurger());
store.dispatch(orderBurger());
store.dispatch(orderBurger());
unsubscribe();
store.dispatch(orderPizza());
