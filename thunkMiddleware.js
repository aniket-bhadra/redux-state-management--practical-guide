// Middleware in Redux
// Middleware runs after an action is dispatched but before it reaches the reducer, allowing async operations like API calls.
const FETCH_REQUEST = "FETCH_REQUEST";
const FETCH_SUCCESS = "FETCH_SUCCESS";
const FETCH_ERROR = "FETCH_ERROR";

const redux = require("redux");
const createStore = redux.createStore;
const applyMiddleware = redux.applyMiddleware;
const thunk = require("redux-thunk").thunk;
const axios = require("axios");

const initialState = {
  loading: false,
  products: [],
  error: false,
};

function fetchRequest() {
  return {
    type: FETCH_REQUEST,
  };
}

function fetchSuccess(products) {
  return {
    type: FETCH_SUCCESS,
    payload: products,
  };
}

function fetchError() {
  return {
    type: FETCH_ERROR,
  };
}

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case FETCH_SUCCESS:
      return {
        ...state,
        loading: false,
        products: action.payload,
      };
    case FETCH_ERROR:
      return {
        ...state,
        loading: false,
        error: true,
      };
    default:
      return state;
  }
};

//thunk action creator
//returns an function instead of an action, this function does not need to be pure
const fetchProducts = () => {
  return async function (dispatch) {
    dispatch(fetchRequest());
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      const data = response.data.map((product) => product.title);
      dispatch(fetchSuccess(data));
    } catch (error) {
      dispatch(fetchError());
    }
  };
};

const store = createStore(reducer, applyMiddleware(thunk));
store.subscribe(() => console.log(store.getState()));
store.dispatch(fetchProducts());
