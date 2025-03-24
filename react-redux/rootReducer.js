import { combineReducers } from "redux";
import PizzaReducer from "./src/components/redux/pizza/PizzaReducer";
import burgerReducer from "./src/components/redux/burger/BurgerReducer";

const rootReducer = combineReducers({
  pizza: PizzaReducer,
  burger: burgerReducer,
});
export default rootReducer;
