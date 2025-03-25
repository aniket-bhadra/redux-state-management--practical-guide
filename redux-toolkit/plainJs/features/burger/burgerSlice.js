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
});

// console.log(burgerSlice)
module.exports = {
  burgerReducer: burgerSlice.reducer,
  burgerActionCreator: burgerSlice.actions,
};
