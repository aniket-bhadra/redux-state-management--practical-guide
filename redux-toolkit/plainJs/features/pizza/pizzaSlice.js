const createSlice = require("@reduxjs/toolkit").createSlice;
const initialState = {
  pizzaBase: 250,
};

const pizzaSlice = createSlice({
  name: "pizza",
  initialState,
  reducers: {
    pizza_order: (state, action) => {
      state.pizzaBase--;
    },
  },
});
// console.log(pizzaSlice);
module.exports = pizzaSlice.reducer;
module.exports.pizzaActions = pizzaSlice.actions;
