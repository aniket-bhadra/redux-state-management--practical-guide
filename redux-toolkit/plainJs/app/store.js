const { configureStore } = require("@reduxjs/toolkit");
const pizzaReducer = require("../features/pizza/pizzaSlice");

const configStore = require("@reduxjs/toolkit").configureStore;

const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
  },
});
module.exports = {store};
