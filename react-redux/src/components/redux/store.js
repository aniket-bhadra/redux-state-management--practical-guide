import { createStore } from "redux";
import PizzaReducer from "./pizza/PizzaReducer";
import rootReducer from "../../../rootReducer";

const store = createStore(rootReducer);
export default store;
