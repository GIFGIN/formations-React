import React, { useState } from 'react';

function MyComponent(){

  const [name, setName ] = useState('AlchimisteMystique');
  const [age, setAge] = useState(0);
  const [isEmployed, setIsEmployed] = useState(false);

  const UpdateName = () => {
    setName('Alchimiste');
      /*name = "Alchimiste";
      console.log(name);*/ 
  }
  const UpdateAge = () => {
    setAge(age + 1);
  }
  const UpdateEmployed = () =>{
    setIsEmployed(!isEmployed);
    
  }

  return(
      <>
        <div>
              <p>Name : {name}</p>
              <button onClick={UpdateName}>Set name</button>
        </div>
        <div>
              <p>Age: {age}</p>
              <button onClick={UpdateAge}>Set age</button>
        </div>
          <div>
              <p>Employed: {isEmployed ? "Yes" : "No"}</p>
              <button onClick={UpdateEmployed}>Set age</button>
        </div>


        </>
      );
}
export default MyComponent;