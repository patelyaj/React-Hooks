// simple usecase to fastly understand useReducer

// import React, { useReducer } from "react";

// const initialState = 0;

// const reducer = (state, action) => {
//   switch (action) {
//     case "increment":
//       return state + 1;
//     case "decrement":
//       return state - 1;
//     case "reset":
//       return initialState;
//     default:
//       return state;
//   }
// };

// function CounterOne() {
//   const [count, dispatch] = useReducer(reducer, initialState);

//   return (
//     <div>
//       <div>Count - {count}</div>

//       <button onClick={() => dispatch("increment")}>Increment</button>
//       <button onClick={() => dispatch("decrement")}>Decrement</button>
//       <button onClick={() => dispatch("reset")}>Reset</button>
//     </div>
//   );
// }

// export default CounterOne;



// useReducer usecase for realtime complex and easy to understand why to use useReduce over useState
// same code with useState it is possible but we have to initialise 4 useState hooks so useReducer is better

import React, { useReducer } from "react";

/* ---------- Initial State ---------- */
const initialState = {
  count: 0,
  isLoading: false,
  error: null,
  data: null
};

/* ---------- Reducer ---------- */
function reducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return {
        ...state,
        isLoading: true,
        error: null
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        isLoading: false,
        data: action.payload,
        count: state.count + 1
      };

    case "FETCH_ERROR":
      return {
        ...state,
        isLoading: false,
        error: action.payload
      };

    default:
      return state;
  }
}

/* ---------- Component ---------- */
export default function Example() {
  const [state, dispatch] = useReducer(reducer, initialState);

  async function fetchData() {
    dispatch({ type: "FETCH_START" });

    try {
      // fake API call
      const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
      const result = await response.json();

      dispatch({
        type: "FETCH_SUCCESS",
        payload: result
      });
    } catch (err) {
        console.log(err);
      dispatch({
        type: "FETCH_ERROR",
        payload: "Something went wrong"
      });
    }
  }

  return (
    <div>
      <h2>Fetch Count: {state.count}</h2>

      <button onClick={fetchData}>Fetch Data</button>

      {state.isLoading && <p>Loading...</p>}
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state.data && (
        <pre>{JSON.stringify(state.data, null, 2)}</pre>
      )}
    </div>
  );
}
