import { useDispatch, useSelector } from "react-redux";
import { orderPizza } from "./PizzaActions";

const HookContainer = (props) => {
  const pizzaBase = useSelector((state) => state.pizza.pizzaBase);
  const dispatch = useDispatch();

  return (
    <div className="container">
      <h2 className="text">Number of PizzaBase available-{pizzaBase}</h2>
      <button
        className="btn"
        onClick={() => {
          dispatch(orderPizza(5));
        }}
      >
        Order Pizza
      </button>
    </div>
  );
};

export default HookContainer;
