import React from "react";
import { useDispatch, useSelector } from "react-redux";
import config from "./pizzaSlice";

const Pizza = () => {
  const pizzaBase = useSelector((state) => state.pizza.pizzaBase);
  const dispatch = useDispatch();
  return (
    <>
      <h1>pizzaBase- {pizzaBase}</h1>
      <button
        onClick={() => {
          dispatch(config.pizzaActions.order_pizza());
        }}
      >
        order pizza
      </button>
    </>
  );
};

export default Pizza;
