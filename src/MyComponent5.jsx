import React, { useState, useEffect } from 'react';

function MyComponent5(){

  const [count, setCount] = useState(0);
  const [color, setColor] = useState('green');

  useEffect(()=> {
    document.title = `Count : ${count} ${color}`;
    return ()=>{
      
    }
  } , [count, color]);

  function addCount(){
    setCount(c => c + 1)
  }
  function subTractCount(){
    setCount(c => c - 1)
  }
  function updateColor(){
      setColor(c => c === 'green' ? 'red' : 'green')
  }
  return(<>
          <p style={{color: color}}>Count : {count} </p>
          <button onClick={addCount} className="btn">Add</button>
          <button onClick={subTractCount} >Soustrac</button><br />

          <button onClick={updateColor} onChange>Change color</button>
        </>);
}
export default MyComponent5;