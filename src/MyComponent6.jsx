import React, {useState , useEffect} from 'react';

function MyComponent6(){

   const [width, setWitdh] = useState(window.innerWidth);
   const [height, setHeight] = useState(window.innerHeight);

   useEffect(()=>{
        window.addEventListener('resize', handleResize );
        console.log("EVENT LISTERNER ADDED");

   return ()=>{
        window.removeEventListener("resize", handleResize);
        console.log("EVENT LISTERNER REMOVED");
   }
   }, []);

   useEffect(()=>{
       document.title = `size ${width} x ${height}`;
   }, [width, height])

   

   function handleResize(){
      setWitdh(window.innerWidth);
      setHeight(window.innerWidth);
   }

  return(<>
              <p>window width: {width}px</p>
              <p>window height: {height}px</p>
         </>);
}
export default MyComponent6;