import React, { useReducer } from "react";

const initialValue = {
  count: 0
};

// Reducer function
const myReducer = (state, action) => {
  switch (action.type) {
    case "increase":
      return { count: state.count + 1 };
    case "decrease":
      return { count: state.count > 0 ? state.count - 1 : state.count };
    case "increaseByFive":
      return { count: state.count + 5 };
    case "decreaseByFive":
      return { count: state.count >= 5 ? state.count - 5 : state.count };
    case "reset":
      return { count: 0 };

    default:
      return state;
  }
};

const Reducer = () => {
  const [counter, dispatch] = useReducer(myReducer, initialValue);

  return (
    <div className="m-5">
      <h3>UseReducer Hook </h3>
      <h2>
        Count Is Here: {counter.count}
      </h2>
      <hr />
      <button
        className="btn btn-primary mx-2"
        onClick={() => dispatch({ type: "increase" })}
      >
        Increase
      </button>
      <button
        className="btn btn-primary mx-2"
        onClick={() => dispatch({ type: "decrease" })}
      >
        Decrease
      </button>
      <button
        className="btn btn-primary mx-2"
        onClick={() => dispatch({ type: "increaseByFive" })}
      >
        Increase by Five
      </button>
      <button
        className="btn btn-primary mx-2"
        onClick={() => dispatch({ type: "decreaseByFive" })}
      >
        Decrease by Five
      </button>
      <button
        className="btn btn-primary mx-2"
        onClick={() => dispatch({ type: "reset" })}
      >
        Reset
      </button>
    </div>
  );
};

export default Reducer;
