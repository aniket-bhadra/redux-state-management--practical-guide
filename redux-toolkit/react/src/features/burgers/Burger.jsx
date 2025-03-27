import React from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import config from "./burgeSlice";

const Burger = ({ burger, order_burgers }) => {
  const burgerBuns = useSelector((state) => state.burger.burgerBuns);
  const dispatch = useDispatch();
  // console.log(burger)
  // console.log(order_burgers)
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
const mapStateToProps = (state) => {
  return {
    burger: state.burger.burgerBuns,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    order_burgers: () => dispatch(config.burgerActions.order_burger()),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(Burger);

// export default Burger;
