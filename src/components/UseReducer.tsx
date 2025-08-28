import { useReducer } from "react";

export default function UseReducer() {
  const initialState = {
    count: 0,
  };

  const countReducer = (state: typeof initialState, action: any) => {
    console.log("action", action);
    if (action.type === "INCREASE") {
      return { count: state.count + action.payload };
    } else if (action.type === "DECREASE") {
      return { count: state.count - action.payload };
    }
    return state;
  };
  const [state, dispatch] = useReducer(countReducer, initialState);

  const increase = () => {
    dispatch({ type: "INCREASE", payload: 3 });
  };

  const decrease = () => {
    dispatch({ type: "DECREASE", payload: 2 });
  };

  return (
    <div>
      <h3>UseReducer Example</h3>
      <p>Giá trị count: {state.count}</p>
      <button onClick={increase}>Tăng</button>
      <button onClick={decrease}>Giảm</button>
    </div>
  );
}
