import { useReducer } from 'react'

export default function PTIT_CNTT3_IT04_SS18_EX01() {
    const initialState={
        count:0
    }
    const countReducer = (state: typeof initialState, action: any) => {
        console.log("action", action);
        if (action.type === "INCREASE") {
          return { count: state.count + 1 };
        }
        return state;
      };
      const [state, dispatch] = useReducer(countReducer, initialState);

  const increase = () => {
    dispatch({ type: "INCREASE", payload: 3 });
  };

    return (
        <div>
            <p>count:{state.count}</p>
            <button onClick={increase}>increase</button>
        </div>
    )
}
