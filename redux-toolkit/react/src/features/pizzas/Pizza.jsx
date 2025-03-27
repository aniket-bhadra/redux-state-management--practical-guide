import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import config from "./pizzaSlice";

const Pizza = () => {
  const pizzaBase = useSelector((state) => state.pizza.pizzaBase);
  const [number, setNumber] = useState(1);
  const dispatch = useDispatch();
  return (
    <>
      <h1>pizzaBase- {pizzaBase}</h1>
      <input
        type="text"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <br />
      <br />
      <button
        onClick={() => {
          dispatch(config.pizzaActions.customer_choice(number));
        }}
      >
        customer
      </button>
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
