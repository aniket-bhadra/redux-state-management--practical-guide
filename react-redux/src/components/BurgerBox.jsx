import React from "react";
import { connect } from "react-redux";
import { orderBurger } from "./redux/burger/BurgerActions";

const BurgerBox = (props) => {
  console.log(props);
  return (
    <div className="container">
      <h2 className="text">
        Number of BurgerBase available-{props.burgerBuns}
      </h2>
      <button className="btn" onClick={() => props.orderBurger()}>
        Order Pizza
      </button>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    burgerBuns: state.burger.burgerBuns,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    orderBurger: () => dispatch(orderBurger()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(BurgerBox);
