import React, {useState}  from 'react';

function Counter(){

  const [count, setCount] = useState(0);

  function incrementer(){
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    
  };

  function decrementer(){
    setCount( count - 1);
    setCount( count - 1);
    setCount( count - 1);
  
  };

  function reset(){
    setCount(0);
    setCount(0);
    setCount(0);
    
  };

  return(

  <div >
        <p>Count : {count}</p>
        <button  onClick={decrementer}>decrementer</button>
        <button  onClick={reset}>reset</button>
        <button  onClick={incrementer}>incrementer</button>
  </div>
  );
}
export default Counter;