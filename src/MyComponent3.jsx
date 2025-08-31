import react, {useState} from 'react';

function MyComponent3(){

      const [car, setCar] = useState({ /*year: 2024, 
                                       make: "toyota",
                                       model: "starlet" */ });

      function handleChangeYear(event){
         setCar( car =>({...car, year: event.target.value}));
      }
      function handleChangeMake(event){
         setCar( car =>({...car, make: event.target.value}));
      }
      function handleChangeModel(event){
         setCar( car =>({...car, model: event.target.value}));
      }
  return(<div>
              <p> Your favorite car is : {car.make} {car.model} {car.year} </p>

              <input type="number" value={car.year} placeholder="Entrez year" onChange={handleChangeYear}/><br/>
              <input type="text" value={car.make} placeholder="Enrez make" onChange={handleChangeMake}/><br/>
              <input type="text" value={car.model} placeholder="model" onChange={handleChangeModel}/><br/>
         </div>);
}
export default MyComponent3;