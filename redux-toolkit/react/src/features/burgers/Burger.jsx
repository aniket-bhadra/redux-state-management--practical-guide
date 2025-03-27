import React from "react";
import { useDispatch, useSelector } from "react-redux";
import config from "./burgeSlice";

const Burger = () => {
  const burgerBuns = useSelector((state) => state.burger.burgerBuns);
  const dispatch = useDispatch();
  return (
    <>
      <h1>Burger Buns- {burgerBuns}</h1>
      <button
        onClick={() => {
          dispatch(config.burgerActions.order_burger());
        }}
      >
        order Burger
      </button>
    </>
  );
};

export default Burger;
