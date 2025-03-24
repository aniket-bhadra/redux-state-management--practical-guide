import { createStore } from "redux";
import PizzaReducer from "./pizza/PizzaReducer";

const store = createStore(PizzaReducer);
export default store;
