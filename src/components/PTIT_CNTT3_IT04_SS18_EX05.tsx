import { useReducer } from "react";

type State = {
  text: string;
};

export default function InputText() {
 
  const initialState: State = {
    text: "",
  };

  const textReducer = (state: State, action: any) => {
    switch (action.type) {
      case "CHANGE":
        return { text: action.payload };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(textReducer, initialState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    dispatch({ type: "CHANGE", payload: e.target.value });
  };

  return (
    <div>
      <h1>{state.text}</h1>
      <input
        type="text"
        placeholder="Nhập dữ liệu"
        onChange={handleChange}
      />
    </div>
  );
}
