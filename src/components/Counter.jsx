import { useReducer } from 'react'; 
const reducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1};
    case 'DECREMENT':
      return { count: state.count - 1};
    default:
      break;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}> + </button>
      <h2>Count {state.count}</h2>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
};
export default Counter;