const { configureStore } = require("@reduxjs/toolkit");
const pizzaReducer = require("../features/pizza/pizzaSlice");
const { burgerReducer } = require("../features/burger/burgerSlice");

const configStore = require("@reduxjs/toolkit").configureStore;
const reduxLogger = require("redux-logger");
const { productReducer } = require("../features/product/productSlice");
const logger = reduxLogger.createLogger();

const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
    product: productReducer,
  }, //this line by defualt add soem middleware to that store, so if we want add our wonr middlware then we have to append to the list,we use middleware to the store incrases its pwoer and features
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
module.exports = { store };
