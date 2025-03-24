import "./app.css";
import PizzaBox from "./components/PizzaBox";
import { Provider } from "react-redux";
import store from "./components/redux/store";
import HookContainer from "./components/redux/pizza/HookContainer";
function App() {
  return (
    <Provider store={store}>
      {/* <PizzaBox show={"true"} />
       */}
      <HookContainer />
    </Provider>
  );
}

export default App;
