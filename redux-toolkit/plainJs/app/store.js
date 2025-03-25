const { configureStore } = require("@reduxjs/toolkit");
const pizzaReducer = require("../features/pizza/pizzaSlice");
const { burgerReducer } = require("../features/burger/burgerSlice");

const configStore = require("@reduxjs/toolkit").configureStore;

const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
  },
});
module.exports = { store };
