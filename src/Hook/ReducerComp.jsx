import React, { useReducer } from "react";
const ReducerComp = () => {
  const initialValue = {
    count: 0
  };

  const reducer = (state, action) => {
    switch (action.type) {
      case "Increment":
        return { count: state.count + 1 };
      case "Decrement":
        return { count: state.count - 1 };
      case "IncrementByFive":
        return { count: state.count + 5 };
      case "DecrementByFive":
        return { count: state.count - 5 };
      case "Reset":
        return { count: 0 };

      default:
        return state;
    }
  };

  // usereducer hook do argument pass kerte hai 1 to function dusra initialvalue
  //reducer jo function hota hai 2 argument pass kerta hai (state, action)

  const [state, dispatch] = useReducer(reducer, initialValue);

  return (
    <div>
      <h3>
        count :{state.count}
      </h3>
      <button onClick={() => dispatch({ type: "Increment" })}>Increment</button>
      <br />
      <br />
      <button onClick={() => dispatch({ type: "Decrement" })}>Decrement</button>
      <br />
      <br />
      <button onClick={() => dispatch({ type: "IncrementByFive" })}>
        IncrementByFive
      </button>
      <br />
      <br />
      <button onClick={() => dispatch({ type: "DecrementByFive" })}>
        DecrementByFive
      </button>
      <br />
      <br />
      <button onClick={() => dispatch({ type: "Reset" })}>Reset</button>
    </div>
  );
};

export default ReducerComp;
