const { pizzaActions } = require("../pizza/pizzaSlice");

const createSlice = require("@reduxjs/toolkit").createSlice;
const initialState = {
  burgerBuns: 600,
};

burgerSlice = createSlice({
  name: "burger",
  initialState,
  reducers: {
    order_burger: (state, action) => {
      state.burgerBuns--;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(pizzaActions.pizza_order, (state, action) => {
      state.burgerBuns--;
      state.free = "sale, sale!!!";
    });
  },
});

// console.log(burgerSlice)
module.exports = {
  burgerReducer: burgerSlice.reducer,
  burgerActionCreator: burgerSlice.actions,
};
