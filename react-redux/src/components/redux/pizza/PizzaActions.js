import { ORDER_PIZZA } from "./PizzaTypes";

export const orderPizza = (payload) => {
  return {
    type: ORDER_PIZZA,
    payload,
  };
};
