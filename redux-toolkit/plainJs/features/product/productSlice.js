const createSlice = require("@reduxjs/toolkit").createSlice;
const createAsyncThunk = require("@reduxjs/toolkit").createAsyncThunk;
const axios = require("axios");

const initialState = {
  loading: false,
  products: [],
  error: "",
};
const fetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  const res = await axios.get("https://fakestoreapi.com/products");
  console.log(res.data.map((product) => product.title));
  return res.data.map((product) => product.title);
});

const productSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state, action) => {
      state.loading = true;
    });

    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
  },
});

// console.log(productSlice);
console.log(fetchProducts);
module.exports = {
  productReducer: productSlice.reducer,
  fetchProducts,
};

