import React, {useState}  from 'react';

function Counter(){

  const [count, setCount] = useState(0);

  const incrementer = () => {
    setCount(count + 1);
  }
  const decrementer = () => {
    setCount(count - 1);
  }

  const reset = () => {
    setCount(0);
  }
  

  return(

  <div className="counter-container">
        <p className="count-display">{count}</p>
        <button className="counter-button" onClick={decrementer}>decrementer</button>
        <button className="counter-button" onClick={reset}>reset</button>
        <button className="counter-button" onClick={incrementer}>incrementer</button>
  </div>
  );
}
export default Counter;