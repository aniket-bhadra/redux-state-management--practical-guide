# Redux Comprehensive Guide

## Table of Contents

1. [Core Concepts](#core-concepts)
   - [Redux Core Principles](#redux-core-principles)
   - [Core Components of Redux](#core-components-of-redux)
2. [Redux Workflow](#redux-workflow)
   - [State Modification Process](#state-modification-process)
   - [Behind-the-Scenes Workflow](#behind-the-scenes-workflow)
   - [Without Middleware](#without-middleware)
   - [With Middleware](#with-middleware)
3. [Redux vs Context API](#redux-vs-context-api)
   - [Context API Behavior](#context-api-behavior)
   - [React-Redux Behavior](#react-redux-behavior)
   - [The Key Difference](#the-key-difference)
   - [How Redux and Context API Are Similar](#how-redux-and-context-api-are-similar)
   - [Key Technical Differences](#key-technical-differences)
   - [Final Summary](#final-summary)
4. [Redux Implementation Details](#redux-implementation-details)
   - [Multiple Reducers](#multiple-reducers)
   - [useReducer vs Redux](#usereducer-vs-redux)
   - [Action Creators](#action-creators)
5. [Async Operations in Redux](#async-operations-in-redux)
   - [Where to Handle Async API Calls in Redux?](#where-to-handle-async-api-calls-in-redux)
   - [Middleware in Redux](#middleware-in-redux)
   - [Redux Thunk](#redux-thunk)
   - [Thunk Middleware Details](#thunk-middleware-details)
6. [React-Redux Integration](#react-redux-integration)
   - [Connecting React and Redux](#connecting-react-and-redux)
   - [Provider and Connect](#provider-and-connect)
   - [mapStateToProps & mapDispatchToProps](#mapstatetoprops--mapdispatchtoprops)
   - [useSelector](#useselector)
   - [useDispatch](#usedispatch)
7. [Redux Toolkit](#redux-toolkit)
   - [Redux vs Redux Toolkit](#redux-vs-redux-toolkit)
   - [Immer](#immer)
   - [createSlice()](#createslice)
   - [Structure](#structure)
   - [Store Configuration](#store-configuration)
   - [How to Use Redux Toolkit](#how-to-use-redux-toolkit)
   - [Using the Store](#using-the-store)
   - [Applying Middleware](#applying-middleware)
   - [Redux vs Redux Toolkit (Reducer Behavior)](#redux-vs-redux-toolkit-reducer-behavior)
   - [When to Use reducers vs. extraReducers](#when-to-use-reducers-vs-extrareducers)
8. [Async Thunks in Redux Toolkit](#async-thunks-in-redux-toolkit)
   - [Understanding Thunk Middleware in Redux](#understanding-thunk-middleware-in-redux)
   - [Working with createAsyncThunk](#working-with-createasyncthunk)
   - [Connecting the Reducer and Dispatching](#connecting-the-reducer-and-dispatching)
   - [How Does createAsyncThunk Work Behind the Scenes?](#how-does-createasyncthunk-work-behind-the-scenes)
   - [Why Do We Pass "product/fetchProducts" in createAsyncThunk?](#why-do-we-pass-productfetchproducts-in-createasyncthunk)
   - [Why Use extraReducers Instead of Normal reducers?](#why-use-extrareducers-instead-of-normal-reducers)
   - [What Exactly Does createAsyncThunk Return?](#what-exactly-does-createasyncthunk-return)
   - [Error Handling with createAsyncThunk](#error-handling-with-createasyncthunk)
9. [Testing in Redux](#testing-in-redux)
   - [How to Test Async Actions Created with createAsyncThunk?](#how-to-test-async-actions-created-with-createasyncthunk)
   - [What is redux-mock-store?](#what-is-redux-mock-store)
10. [Redux Thunk vs createAsyncThunk: Detailed Comparison](#redux-thunk-vs-createasyncthunk-detailed-comparison)
    - [Traditional Redux Thunk Behavior](#traditional-redux-thunk-behavior)
    - [Redux Toolkit's createAsyncThunk](#redux-toolkits-createasyncthunk)
    - [Key Differences](#key-differences)
    - [Promise Handling with createAsyncThunk](#promise-handling-with-createasyncthunk)
    - [Complete Workflow](#complete-workflow)
    - [Accessing thunkAPI](#accessing-thunkapi)
    - [Error Handling](#error-handling)
11. [RTK Query](#rtk-query)

---

## Core Concepts

### Redux Core Principles

Redux follows three core principles:

1. **Single Source of Truth** – The entire application state is stored in a single central store, making it easier to manage and debug.
2. **State is Read-Only** – Components cannot directly modify the state; they must dispatch actions, ensuring predictable updates.
3. **Changes are Made with Pure Functions** – Reducers take the current state and an action, then return a new state without mutating the existing one, making state changes predictable.

### Core Components of Redux

Redux has five core components:

1. **Store** – Holds the application state in a single place.
2. **Actions** – Plain JavaScript objects that describe what should change in the state.
3. **Reducers** – Pure functions that take the current state and an action, then return a new state.
4. **Dispatch** – A function used to send actions to the store.
5. **Selectors** – Functions that retrieve specific parts of the state from the store (a common pattern used alongside Redux rather than part of the core library).

## Redux Workflow

### State Modification Process

- To change state, components can't directly modify it
- They must send "action" messages to the central store
- The store then passes these actions through "reducer" functions
- Reducers decide how to update the state based on specific rules

### Behind-the-Scenes Workflow

1. Component triggers an action
2. Action goes to reducer
3. Reducer creates a new state copy
4. Store updates with new state
5. Components subscribed to that state get notified of changes

### Without Middleware

1. You create a plain action object (just a regular JavaScript object with a type)
2. You send (dispatch) this action object
3. This action goes directly into the store
4. Since there's no middleware, the action goes straight to the root reducer, which runs all the reducers
5. Each reducer checks if the action is for them (by looking at the action type)
6. If a reducer cares about this action, it creates a new state based on the action
7. If a reducer doesn't care about this action, it just returns its current state
8. The store combines all the results from the reducers into a new complete state

### With Middleware

1. You create a plain action object (just a regular JavaScript object with a type)
2. You send (dispatch) this action object
3. This action goes into the store first
4. Any middleware in the store looks at the action and can do things with it
5. If the middleware lets it pass through, the action continues to the root reducer, which runs all the reducers
6. Each reducer checks if the action is for them (by looking at the action type)
7. If a reducer cares about this action, it creates a new state based on the action
8. If a reducer doesn't care about this action, it just returns its current state
9. The store combines all the results from the reducers into a new complete state

## Redux vs Context API

### **Redux**

- Best for large, complex apps needing structured state, middleware, and dev tools.
- Enforces separation of concerns (actions, reducers) and relies on pure, immutable updates for predictable state (Redux Toolkit adds development-time checks that catch accidental mutation).
- Ideal for frequent state updates and preventing unnecessary re-renders in performance-critical apps.

### **Context API**

- Suitable for small to medium apps with simpler, less structured state management.
- Combines state and logic in providers, and has no built-in structure, middleware or dev tools, making scaling harder.
- Not ideal for frequent state updates, as it lacks selective subscriptions and may cause performance issues.

### Context API Behavior

- Imagine you have a **Context** with `{ loading, user, error }`.
- If you **change `user`**, the whole context **gets a new reference** (`{ loading, newUser, error }`).
- **All components using this context will re-render**, even if they only use `loading` or `error`.

### React-Redux Behavior

- Redux uses **one global store**, but when you use `useSelector`, it **only listens** to a specific part.
- If you **change `user`**, only components that use `user` will re-render.
- **Components using `loading` or `error` won't re-render** because they didn't subscribe to `user`.

### The Key Difference

✅ **Context API → All consumers of the context re-render when any part of its value changes** (unless you manually optimize, e.g. with multiple contexts).  
✅ **Redux → Only components using the changed state will re-render** (because `useSelector` ensures selective updates).

👉 **This is why Redux is better for large applications**, as it avoids unnecessary re-renders.

## How Redux and Context API Are Similar

- **Centralized State Storage:**  
  Both Redux and the Context API store state in a centralized location. In Redux, state is kept in a single store; in the Context API, state is maintained in a Provider (often with either `useState` or `useReducer`).

- **State Propagation:**  
  Both approaches use a Provider, enabling any component in the tree to access the state. (Under the hood, React-Redux's `<Provider>` uses React Context to pass down the **store object**, which is a stable reference, not the state itself. That is why a state change doesn't re-render every consumer.)

## Key Technical Differences

1. **State Management Structure**
   - **Redux:**
     - Uses a single global store.
     - Components pull only the pieces of state they need using hooks like `useSelector`.
   - **Context API:**
     - Stores state within a Provider using either `useState` or `useReducer`.
     - Although the state is centralized, it does not inherently support selective updates—every state change updates the context's value.

2. **Component Re-renders**
   - **Redux:**
     - With `useSelector`, only components that rely on the updated state slice will re-render.
     - Unrelated components remain unaffected when other parts of the store update.
   - **Context API:**
     - When using `useState` or `useReducer` in a Provider, any state update creates a new context value reference.
     - **Important:** This means that every time the state is updated, the entire context value's reference changes, triggering a re-render in all consuming components—even if they only depend on a small part of the state.
     - To mitigate this, developers can use optimizations like `useMemo` or split the context into multiple contexts to reduce unnecessary re-renders.

3. **Optimizations**
   - **Redux:**
     - Leverages subscription-based updates to prevent unnecessary re-renders.
     - `useSelector` compares the selected value by reference (`===`) and only re-renders when it changes. For derived data, use memoized selectors (e.g., `createSelector` from Reselect, included in Redux Toolkit), and `React.memo` where useful.
   - **Context API:**
     - Does not have built-in optimizations for selective re-rendering.
     - As a result, any update in the Provider will force all consumers to update unless you apply custom optimizations.

## Final Summary

Both Redux and the Context API centralize state and distribute it via a Provider. The key difference is that Redux is designed to optimize updates so that only components dependent on the specific changed state re-render. In contrast, the Context API will cause all consumers to re-render whenever the state changes—because every update creates a new context value reference—unless you implement optimizations like `useMemo` or restructure your context.

## Redux Implementation Details

### Multiple Reducers

```javascript
const rootReducer = combineReducers({
  pizza: reducerPizza,
  burger: reducerBurger,
});
```

When an action is dispatched, all reducers run but update state only if the type matches. Matching reducers modify state, while others return it unchanged. Store merges updates.

**Why Multiple Reducers?**
Each reducer is a pure function responsible for updating a specific part of the state based on the dispatched action. Using one reducer per feature makes the code modular, easier to manage, and less error-prone.

### useReducer vs Redux

- **With useReducer in React:** When you dispatch an action, it goes straight to your reducer function.
- **With Redux:** When you dispatch an action, it first goes to the store. The store sends it through any middleware you have set up. Then it passes the action to your root reducer, which runs all your reducers. Each reducer runs & checks if the action is meant for it. If yes, it updates its part of the state. If no, it just returns its current state unchanged. The store then merges all reducer outputs.

### Action Creators

In Redux, we can dispatch actions directly, but using action creators automates the process, reducing errors by avoiding manual action type. Instead of remembering action types, we just call a function with a payload. They keep your action creation code in one place. You can reuse them in different components.

## Async Operations in Redux

### Where to Handle Async API Calls in Redux?

- Not inside reducers because they are pure functions and cannot have side effects.
- Redux store only handles synchronous actions, so async operations must happen outside reducers.
- Doing it inside components works but mixes data-fetching logic with UI and makes it harder to reuse and test.

### Middleware in Redux

Middleware runs after an action is dispatched but before it reaches the reducer, allowing async operations like API calls.

### Redux Thunk

In Redux, we usually **dispatch an action**, which is just a plain JavaScript object. But if we use **Redux Thunk middleware**, we can **dispatch a thunk function instead of an action**.

Here's what happens when we dispatch a thunk function:

1. Redux Thunk **checks** if we are dispatching a function.
2. If it's a function, Redux Thunk **executes** that function and **automatically passes `dispatch` and `getState` to it**.
3. Inside this function, we can **write side effects** like API calls.
4. After getting a response, we can **dispatch actions** based on the result:
   - If data is received → dispatch a **success** action.
   - If there's an error → dispatch an **error** action.

This makes it easy to handle **async operations** separately from reducers and components. To use this with plain Redux, we just need to **import Redux Thunk and apply it as middleware** when creating the store (Redux Toolkit's `configureStore` already includes it).

**Example of a thunk function:**

```javascript
// Action creator that returns a thunk function
const fetchUserData = (userId) => {
  return (dispatch, getState) => {
    // This thunk function is executed by Redux Thunk middleware
    dispatch({ type: "FETCH_USER_PENDING" });

    fetch(`/api/users/${userId}`)
      .then((response) => response.json())
      .then((data) => dispatch({ type: "FETCH_USER_SUCCESS", payload: data }))
      .catch((error) =>
        dispatch({ type: "FETCH_USER_ERROR", payload: error.message }),
      );
  };
};

// Dispatching the thunk
store.dispatch(fetchUserData(123));
```

Usually, we **dispatch an action creator function** that returns an action (a plain JS object). But with Redux Thunk, we can also **dispatch an action creator function that returns a thunk function** instead of an action.

### Thunk Middleware Details

When you set up middleware with `applyMiddleware` in Redux, ALL dispatched actions will first pass through the middleware before reaching the reducer.

For normal synchronous actions:

- The action goes through middleware
- Then reaches the reducer
- Reducer processes the action and updates the state

For asynchronous actions with redux-thunk:

- When you dispatch a function (not a plain action object)
- The thunk middleware intercepts this function
- The thunk middleware executes the function
- It passes `dispatch` and `getState` as arguments to that function
- Inside this function, you can perform async operations
- When ready, you can manually dispatch regular action objects
- Those action objects then go through the normal middleware → reducer flow

The thunk middleware:

- Executes the function inside itself
- Provides the ability to dispatch multiple actions
- Handles async logic within that function
- Ensures every dispatched action goes through middleware first before reaching the reducer

Each action dispatched inside the thunk function follows the same middleware → reducer path, regardless of when or how it's dispatched. The thunk middleware acts like a special handler that allows you to run complex logic and dispatch multiple actions as needed, while maintaining the standard Redux action flow.

When you set up thunk middleware, normal action objects that are not functions will simply pass through the thunk middleware without being stopped or handled by it.

Thunk middleware specifically looks for actions that are functions. If the dispatched action is a plain object, thunk middleware will just pass it along to the next middleware in the chain (or directly to the reducer if no other middleware exists).

## React-Redux Integration

### Connecting React and Redux

React is a **UI library**, and Redux is a **state management library**—both are independent.

To connect them, we use **React-Redux**, which allows React to interact with Redux and implement Redux concepts in a React app. So create the UI with React then create the state management setup with Redux (today via `configureStore` from Redux Toolkit; the older `createStore` is deprecated), and these two we can connect with react-redux.

### Provider and Connect

`<Provider store={store}>` makes the Redux store available to all components in your application.

The `connect` function (the older, class-era API; the hooks `useSelector` and `useDispatch` below are the recommended way in modern code):

1. Creates a new component that wraps your original component
2. Subscribes this wrapper component to the specific parts of the store you select via `mapStateToProps`
3. Re-renders only when those specific selected pieces of state change (not when any state changes)

This selective subscription is one of Redux's key performance features, as it prevents unnecessary re-renders when unrelated parts of the state tree change.

### mapStateToProps & mapDispatchToProps

To use `mapStateToProps` and `mapDispatchToProps`, wrap the existing component like this:

```jsx
const mapStateToProps = (state) => {
  return {
    pizzaBase: state.pizzaBase,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    orderPizza: () => dispatch(orderPizza()),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(PizzaBox);
```

- In `mapStateToProps`, we get the **application state**, and whatever field we expose there, that field becomes available in this component's props (on top of existing props).
- In `mapDispatchToProps`, we get access to the `dispatch` function, and we can return an object where, in the function field, we **dispatch any action we want**.

So `mapStateToProps` is for exposing state to the component, and `mapDispatchToProps` is for dispatching actions that the component can call whenever needed, like onClick or inside `useEffect` when the component mounts.

`connect(mapStateToProps, mapDispatchToProps)` → returns a function  
`(...)(PizzaBox)` → calls that function with PizzaBox, this is function chaining

### useSelector

- `useSelector` takes a function as an argument (a selector function).
- That function receives the entire Redux store state as its argument.
- Whatever the function returns is the value that `useSelector` provides to the component.
- Re-renders happen only if the selected value changes (compared with `===`).
- If `useSelector` returns a specific part (e.g., `state.pizzaBase`) → The component only re-renders when pizzaBase changes.
- If `useSelector` returns the entire state → The component re-renders on any state change, even if the part it actually uses didn't change.
- Avoid returning a **new object/array** from the selector on every call (e.g., `state => ({ a: state.a })`), because a new reference counts as a change and causes a re-render every time.

This makes `useSelector` efficient because it avoids unnecessary re-renders! 🚀

**Comparison:**

- `mapStateToProps` (used in connect) → Maps state to props, so the component gets state via props.
- `useSelector` → Gives direct access to the state inside the component, without needing props.

### useDispatch

`useDispatch` gives a reference to the Redux store's dispatch function. You use it to send actions to the Redux store.

## Redux Toolkit

### Redux vs Redux Toolkit

- **Redux Toolkit** reduces repetitive boilerplate code.
- No need to install separate packages like `redux-thunk` or `immer`—they come bundled with it, so it has built-in middleware support for async logic and uses `immer` for immutability.
- Comes with good defaults (thunk, Redux DevTools, and development-time checks for accidental mutation and non-serializable values).
- Reduces complexity, increases readability, and allows writing concise, efficient, and less error-prone code.

### Immer

The Immer library allows us to update the state in a mutable way, but behind the scenes, it converts those changes into immutable updates.

This means developers don't need to manually ensure immutability—we can update the state as if it's mutable, and Immer handles the immutable updates automatically.

(This "mutating" style is safe only inside `createSlice` / `createReducer` reducers, where you are editing an Immer draft. In each reducer, either mutate the draft **or** return a new value, not both.)

### createSlice()

- Automatically creates **action types, action creators, and reducers** in one place.
- Organizes all related logic in a single file, making it easier to read and maintain.
- Eliminates the need for switch-case statements inside reducers.
- Allows writing **shorter, cleaner, and more readable** mutable-like code using `immer`.

### Structure

- In classic Redux, action types, action creators, and reducers are usually kept in separate files.
- In Redux Toolkit, **each feature gets a slice** (e.g., `pizzaSlice.js`) that contains everything related to that feature in a single file using `createSlice()`.

### Store Configuration

`configureStore()` **automatically combines multiple reducers**, adds `thunk` middleware (plus development-time checks), and enables Redux DevTools.

### How to Use Redux Toolkit

1. **Create a folder** for each state you want to manage.
2. **Use `createSlice()`**, passing:
   - `name`
   - `initialState`
   - `reducers`  
     This returns an object containing the slice's **`reducer`** function and its **`actions`** (action creators; each one also carries its action type).
3. **Export the action creators (`slice.actions`) and the reducer (`slice.reducer`).**
4. **Create a store using `configureStore()`**, which:
   - Automatically combines multiple reducers
   - Automatically adds `thunk` middleware
   - Automatically enables Redux DevTools

#### Example:

```javascript
const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
  },
});
```

### Using the Store

```javascript
const { store } = require("./app/store");
const { burgerActions } = require("./features/burger/burgerSlice");
const { pizzaActions } = require("./features/pizza/pizzaSlice");

console.log("Initial state:", store.getState());

const unsubscribe = store.subscribe(() => {
  console.log("State updated:", store.getState());
});

const { pizza_order } = pizzaActions;
const { order_burger } = burgerActions;

store.dispatch(pizza_order());
store.dispatch(order_burger());

unsubscribe();
```

### Applying Middleware

- `configureStore()` automatically adds some middleware.
- To add custom middleware, use:

```javascript
const store = configureStore({
  reducer: {
    pizza: pizzaReducer,
    burger: burgerReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
```

This extends the default middleware while adding **custom middleware** like `logger`. If using default middleware like `thunk`, we don't need to do anything. We only call `getDefaultMiddleware()` when adding custom middleware that is not in the default list. In that case, this method is used to append the custom middleware to the existing middleware list. (If you return your own array without `getDefaultMiddleware()`, the defaults, including thunk, are replaced and lost.)

### Redux vs Redux Toolkit (Reducer Behavior)

- In **Redux**, when you dispatch an action, **all reducers run** and check if they match the action type. The one that matches updates the state, while others return the existing state.
- In **Redux Toolkit**, the same thing still happens at the store level (the combined root reducer runs every slice reducer). The difference is that the reducers inside the `reducers` field of `createSlice()` **only define cases for actions created within the same slice**. The `createSlice()` function automatically generates **reducers and action creators** that are linked.
- If you want a slice to respond to **actions from another slice or external actions**, you must use `extraReducers` inside `createSlice()`.

### When to Use `reducers` vs. `extraReducers`

- If an action is **handled only by its own slice**, define it inside `reducers`.
- If an action **should also be handled by other slices** or you need to respond to **external actions** (like those from `createAsyncThunk` or other slices), define it inside `extraReducers`.

#### Example:

```javascript
const initialState = {
  burgerBuns: 600,
};

const burgerSlice = createSlice({
  name: "burger",
  initialState,
  reducers: {
    order_burger: (state) => {
      state.burgerBuns--; // Runs only when burgerSlice actions are dispatched
    },
  },
  extraReducers: (builder) => {
    builder.addCase(pizzaActions.pizza_order, (state) => {
      state.burgerBuns--; // Runs when a pizza is ordered
    });
  },
});
```

`extraReducers` field: Only adds cases to the reducer but does not generate new actions. (Use the `builder` callback form shown above; the older object form was removed in Redux Toolkit 2.0.)

Since `extraReducers` doesn't modify the slice structure, `console.log(burgerSlice)` will look the same whether you define `extraReducers` or not.

### Summary:

- By default, reducers in the `reducers` field handle **only their own slice's actions**.
- To make a reducer **respond to actions from other slices or external sources**, use `extraReducers`.

## Async Thunks in Redux Toolkit

### Understanding Thunk Middleware in Redux

- In Redux, when we set up **thunk middleware**, we dispatch **normal actions**, which are plain JavaScript objects.
- The **thunk middleware** sees a plain object, ignores it, and passes it to the next middleware or reducer.
- When we dispatch a **thunk function**, it again goes to the first middleware, where **thunk identifies it as a function** and executes it.
- Thunk handles this function execution by passing `dispatch` and `getState` to it.
- Inside that function, we can dispatch **normal actions** to update the state.
- This is how thunk handles **asynchronous operations** in Redux.

### Working with `createAsyncThunk`

Just like other Redux Toolkit features, we **first create a slice** with its `initialState`.  
Then, we call `createAsyncThunk`, passing:

1. An **action type** (e.g., `"product/fetchProducts"`)
2. A **payload creator function** where we perform the async operation (like an API call).

`createAsyncThunk` **automatically generates 3 action creators**:

1. **pending** - dispatched when the async function starts
2. **fulfilled** (success) - dispatched when the async function succeeds
3. **rejected** (error) - dispatched when the async function fails

In `createSlice`, inside `extraReducers`, we add cases for these 3 action creators and manually define how the state changes when each one fires.

**Example:**

```javascript
const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (arg, thunkAPI) => {
    // arg: any arguments passed when dispatching
    // thunkAPI: object containing dispatch, getState, rejectWithValue, etc.
    const response = await fetch("https://api.example.com/products");
    const data = await response.json();
    return data; // This becomes the payload of the fulfilled action
  },
);
```

### Connecting the Reducer and Dispatching

After defining `extraReducers`, we **extract**:

1. The **reducer** from the slice and put it into the store.
2. The **async thunk action creator** (e.g., `fetchProducts`) returned by `createAsyncThunk`.

Then, we dispatch it:

```js
// Dispatching returns a promise
const resultAction = await store.dispatch(fetchProducts());

// After the promise resolves, state is already updated
console.log("Final state after update", store.getState());
```

This ensures we see the **updated state after the async operation completes**.

### How Does `createAsyncThunk` Work Behind the Scenes?

1. We pass a **payload creator function** that performs a **side effect operation** (e.g., fetching data).
2. `createAsyncThunk` **returns an async thunk action creator**; calling it (`fetchProducts()`) gives a thunk function, which is what we dispatch.
3. When dispatched, the **thunk automatically generates and dispatches actions** (`pending`, `fulfilled`, `rejected`) at the appropriate times.
4. Since we add these actions inside `builder.addCase` in `extraReducers`, our state updates accordingly.

### Why Do We Pass `"product/fetchProducts"` in `createAsyncThunk`?

- That string acts as a **type prefix** to differentiate different async thunks in Redux.
- Redux Toolkit uses this **action type prefix** to automatically generate action types:
  - `product/fetchProducts/pending`
  - `product/fetchProducts/fulfilled`
  - `product/fetchProducts/rejected`
- If we had another async function (e.g., `fetchOrders`), it would have a **different type prefix**, ensuring Redux knows which async function corresponds to which actions.

### Why Use extraReducers Instead of Normal reducers?

In Redux Toolkit, reducers in the `reducers` field only respond to actions generated from the same slice.

`createAsyncThunk` creates action creators externally, meaning those action creators are not part of the slice directly.

Since reducers inside `createSlice` only respond to its own generated actions, they won't recognize the actions created by `createAsyncThunk`.

So, if we want our slice to respond to those externally created actions, we need to use `extraReducers`.

`extraReducers` is where we manually define how the slice should update its state when the async thunk action creator (`createAsyncThunk`) fires its pending, fulfilled, or rejected actions.

This is why we cannot put async-related reducers inside the reducers field—they wouldn't work because the actions are not generated from that slice.

### What Exactly Does `createAsyncThunk` Return?

- `createAsyncThunk` **returns an async thunk action creator function**, but **functions in JavaScript can also have properties**.
- Redux Toolkit **attaches extra properties** (`.pending`, `.fulfilled`, `.rejected`, `.typePrefix`) to this function.
- This allows us to **both dispatch it as a function** (`store.dispatch(fetchProducts())`) **and access its action creators as properties** (`fetchProducts.fulfilled`).
- This is possible because **JavaScript functions are also objects** and can store additional properties.

### Error Handling with createAsyncThunk

`createAsyncThunk` automatically handles errors, including custom errors thrown inside the defined async function.

If an error is thrown (either from the axios call or your custom throw):

- It will automatically dispatch the rejected action
- The error will be available in `action.error.message` in the rejected case of `extraReducers`

Example:

```javascript
const fetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  if (some_condition) {
    throw new Error("Custom error message");
  }
  const res = await axios.get("https://fakestoreapi.com/products");
  return res.data.map((product) => product.title);
});
```

> **Note:** `axios` rejects on HTTP error statuses (like 404/500), but plain `fetch` does **not**. With `fetch`, check `response.ok` and `throw` an error yourself, otherwise a failed request will still end up in the `fulfilled` case.

## Testing in Redux

### How to Test Async Actions Created with createAsyncThunk?

1. **Mock API Calls** – Use Jest, msw, or another mocking tool to simulate API responses.
2. **Dispatch the Thunk** – Call the async thunk using `store.dispatch()`.
3. **Check Dispatched Actions** – Use `store.getActions()` (if using redux-mock-store) or check the actual store state to verify if pending, fulfilled, or rejected actions were fired.

### What is redux-mock-store?

Redux Mock Store is a testing utility used to test Redux actions and middleware without needing a real Redux store.

- It stores dispatched actions instead of modifying state.
- Used with Jest to verify if correct actions were dispatched.
- Helps test async thunks by checking pending, fulfilled, and rejected actions.

> **Note:** The Redux team now generally recommends testing with a **real store** (created with `configureStore`) and asserting on the resulting state, since that tests behavior rather than implementation details. `redux-mock-store` is an older, community-maintained tool.

## Redux Thunk vs createAsyncThunk: Detailed Comparison

### Traditional Redux Thunk Behavior

In Redux, we dispatch a **thunk function**, which goes to the thunk middleware. The middleware executes this function, passing `dispatch` and `getState` to it. Inside that function, we manually dispatch actions at each stage of the async process:

**Example:**

```javascript
const fetchUser = (userId) => {
  return (dispatch, getState) => {
    // Manually dispatch pending action
    dispatch({ type: "FETCH_USER_PENDING" });

    fetch(`/api/users/${userId}`)
      .then((response) => response.json())
      .then((data) => {
        // Manually dispatch success action
        dispatch({ type: "FETCH_USER_SUCCESS", payload: data });
      })
      .catch((error) => {
        // Manually dispatch error action
        dispatch({ type: "FETCH_USER_ERROR", payload: error.message });
      });
  };
};
```

In the reducer, we define how the state should change when those actions are dispatched:

- When the thunk function manually dispatches actions, Redux matches them in the reducer and updates state accordingly
- This enables step-by-step state updates as the async process moves from pending to success/failure

### Redux Toolkit's createAsyncThunk

With `createAsyncThunk`, when you do `store.dispatch(fetchProducts())`:

1. The async thunk is dispatched
2. Thunk middleware intercepts it and executes the generated thunk function, which runs your payload creator function
3. Behind the scenes, `createAsyncThunk` **automatically dispatches actions**:
   - Dispatches the `pending` action immediately
   - Executes your async function
   - Automatically dispatches `fulfilled` (on success) or `rejected` (on error) based on the result
4. The dispatch call **returns a promise** that resolves after the async operation completes

**Example:**

```javascript
const fetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  const response = await fetch("https://api.example.com/products");
  return response.json();
});

// When dispatched, it returns a promise
const resultAction = await store.dispatch(fetchProducts());
// resultAction contains the fulfilled or rejected action
```

### Key Differences

| Traditional Thunk                                                                 | createAsyncThunk                                         |
| --------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Returns a thunk function that receives dispatch & getState                        | Returns an async thunk action creator                    |
| Manual action dispatch for pending/success/error                                  | Automatic action dispatch for pending/fulfilled/rejected |
| No built-in action creators                                                       | Built-in pending/fulfilled/rejected action creators      |
| Dispatch returns whatever your thunk returns (a promise only if you `return` one) | Dispatch always returns a promise                        |

### Promise Handling with createAsyncThunk

```javascript
const resultAction = await store.dispatch(fetchProducts());
```

**Success Flow:**

1. `pending` action dispatched → state updates immediately
2. Async function executes and fetches data
3. `fulfilled` action dispatched with data as payload → state updates
4. Promise resolves with the fulfilled action

**Error Flow:**

1. `pending` action dispatched → state updates immediately
2. Async function executes and throws/rejects
3. `rejected` action dispatched with error → state updates
4. Promise resolves with the rejected action (note: it doesn't reject by itself; call `.unwrap()` on the returned promise if you want it to return the payload on success or throw on failure)

**Important:**
The dispatch promise resolves **AFTER** state updates:

- Success: `pending` action → state updates → async operation completes → `fulfilled` action → state updates → promise resolves
- Error: `pending` action → state updates → async operation fails → `rejected` action → state updates → promise resolves

### Complete Workflow

1. `store.dispatch(fetchProducts())` called
2. Thunk middleware intercepts the async thunk
3. Middleware automatically dispatches `pending` action
4. State updates (loading = true, typically)
5. Async payload creator function executes
6. On completion, middleware dispatches `fulfilled` or `rejected` action
7. State updates with the result
8. The promise returned by dispatch resolves

### Accessing thunkAPI

`createAsyncThunk` provides a `thunkAPI` object as the second parameter to the payload creator:

```javascript
const fetchProducts = createAsyncThunk(
  "product/fetchProducts",
  async (searchQuery, thunkAPI) => {
    // thunkAPI contains:
    // - dispatch: to dispatch other actions
    // - getState: to access current state
    // - rejectWithValue: to return a custom error payload
    // - fulfillWithValue: to return a custom success payload
    // - signal: AbortController signal for cancellation

    try {
      const state = thunkAPI.getState();
      const response = await fetch(`/api/products?q=${searchQuery}`);
      const data = await response.json();
      return data; // Automatically wrapped in fulfilled action
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
```

### Error Handling

```javascript
const fetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  if (some_condition) {
    throw new Error("Custom error message");
  }
  const res = await axios.get("https://fakestoreapi.com/products");
  return res.data.map((product) => product.title);
});
```

- Automatically handles thrown errors
- Rejected action contains error at `action.error.message`
- Available in `extraReducers` cases
- Can use `thunkAPI.rejectWithValue()` for custom error payloads (the value then arrives in `action.payload` in the rejected case)

---

## RTK Query

**RTK Query** is a data-fetching tool built into Redux Toolkit. It writes the `pending / fulfilled / rejected` logic, loading flags and caching for you, so you don't need a `createAsyncThunk` + `extraReducers` for every API call.

```javascript
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://fakestoreapi.com/" }),
  endpoints: (builder) => ({
    getProducts: builder.query({ query: () => "products" }),
  }),
});

// A hook is generated automatically for each endpoint
export const { useGetProductsQuery } = productApi;
```

Add it to the store:

```javascript
const store = configureStore({
  reducer: { [productApi.reducerPath]: productApi.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productApi.middleware),
});
```

Use it in a component:

```jsx
const { data, isLoading, error } = useGetProductsQuery();
```

**Why it's handy:** loading and error states come ready-made, and repeated requests for the same data are cached.
