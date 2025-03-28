import { useEffect } from "react";
import Burger from "./features/burgers/Burger";
import Pizza from "./features/pizzas/Pizza";
import { useDispatch, useSelector } from "react-redux";
import fetchProducts from "./features/products/productSlice";

function App() {
  const product = useSelector((state) => state.product.products);
  // console.log(product);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  return (
    <>
      <Pizza />
      <Burger />
      <div>
        {product?.map((item) => (
          <div key={item}>
            <span>{item}</span> <br />
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
