import React, {useState} from 'react'

function MyComponent2(){

  const [name, setName] = useState("bonjour");
  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState("");
  const [payment, setPayment]= useState("");
  const [shipping, setShipping] = useState("Ford mustang");

    function handleNameChange(event){
          setName(event.target.value);
    }
    function handleQuantityChange(event){
      setQuantity(event.target.value);
    }
    function handleCommentChange(event){
      setComment(event.target.value);
    }
    function handlePaymentChange(event){
      setPayment(event.target.value);
    }
    function handleShippingChange(event){
      setShipping(event.target.value);
    }

  return(<div>
              <input  
                value={name}
                onChange={handleNameChange}
                type="text" />
                <p>name :{name}</p>

                <input  
                value={quantity}
                onChange={handleQuantityChange}
                type="number" />
                <p>Quantity :{quantity}</p>

                <textarea
                value={comment}
                onChange={handleCommentChange}
                placeholder="please enter the text" />
                <p>Comment :{comment}</p>

                <select 
                value={payment}
                onChange={handlePaymentChange}>
                  <option value="">Select an option </option>
                  <option value="Visa">Visa</option>
                  <option value="MasterCard">MasterCard</option>
                  <option value="GifCard">GifCard</option>
                </select>
                <p>payement : {payment}</p>

                <label>
                  <input type="radio" value="Pick Up" 
                         checked={shipping === "pick Up"}
                         onChange={handleShippingChange}/>
                  Pick Up
                </label><br />
                <label>
                  <input type="radio"  value="Ford mustang" 
                         checked={shipping === "Ford mustang"}
                         onChange={handleShippingChange}/>
                  Ford mustang
                </label>
                <p>Shipping : {shipping}</p>
        </div>);
}
export default MyComponent2;