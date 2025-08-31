import React, {useState} from 'react'

function Food(){

  const [foods, setFoods] = useState(["Apple","Orange","Banane"])
    
  function handleAddFood(){
    const newfood = document.getElementById("foodInput").value;
    document.getElementById("foodInput").value = "";

    setFoods(f => [...f, newfood]);
  }

  function handleRemoveFood(index){
    setFoods(foods.filter((_s, i)=> i !== index));
  }
  return(
  <div>
    <h2>List of Food</h2>
    <ul>
       {foods.map((food, index)=> 
       <li key={index} > 
        {food}<button onClick={()=> handleRemoveFood(index)}>Remove</button>
       </li>)}
    </ul>

    <input type="text" id="foodInput" placeholder="Enter food name"/>
    <button onClick={handleAddFood}>Add Food</button>
  </div>
);

}
export default Food;