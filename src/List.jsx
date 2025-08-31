/*structure de App.jsx 

import List from "./List.jsx";

function App() {

  const fruits = [{id:1, name : "annas",calorie: 95}, 
                  {id:2,  name: "Orange",calorie: 25}, 
                  {id:3,  name: "citron",calorie: 30},
                  {id:4,  name: "Pamplemousse",calorie: 58},
                  {id:5,  name: "fraise",calorie: 56},
                  {id:6,  name: "dorade",calorie: 24}
                ];

  const fritrix = [{id:1, name : "annas",calorie: 95}, 
                  {id:2,  name: "Orange",calorie: 25}, 
                  {id:3,  name: "citron",calorie: 30},
                  {id:4,  name: "Pamplemousse",calorie: 58},
                  {id:5,  name: "fraise",calorie: 56},
                  {id:6,  name: "dorade",calorie: 24} ];

  return(
      <>
        {fruits.length > 0 ? <List items={fruits} category="Fruits"/> : null } 
       {fritrix.length > 0 ?  <List items={fritrix} category="Fritrix"/> : null}
      
      
      </>
   );
  
}
export default App;*/








import PropTypes from 'prop-types';

function List(props){

   
  /*const fruits = [{id:1, name : "annas",calorie: 95}, 
                  {id:2,  name: "Orange",calorie: 25}, 
                  {id:3,  name: "citron",calorie: 30},
                  {id:4,  name: "Pamplemousse",calorie: 58},
                  {id:5,  name: "fraise",calorie: 56},
                  {id:6,  name: "dorade",calorie: 24}
                ];*/

                /*La méthode sort() en JavaScript est utilisée pour trier 
                les éléments d'un tableau en place, c’est-à-dire qu’elle
                 modifie directement le tableau original. Elle trie les éléments 
                 selon l’ordre par défaut (qui est, pour des chaînes de caractères, 
                 l’ordre alphabétique selon le code Unicode), ou selon une 
                 fonction de comparaison que vous pouvez */
                 
                 
 // fruits.sort((a,b) => a.name.localeCompare(b.name));  //alphabet     
 // fruits.sort((a,b) => b.name.localeCompare(a.name));  //reverse salphabet   
 //fruits.sort((a,b) => a.calorie - b.calorie );  //alphabet 
 //fruits.sort((a,b) => b.calorie - a.calorie );  //reverse alphabet 



                 /* filter() en JavaScript permet de créer un nouveau 
                 tableau contenant uniquement les éléments d’un tableau
                  original qui remplissent une certaine condition. Elle
                   ne modifie pas le tableau initial, mais retourne un
                    nouveau tableau avec les éléments filtré */ 
  
  /*const lowCalFruits = fruits.filter(fruit => fruit.calorie < 50 );*/

                /* La méthode map() en JavaScript permet de transformer 
                un tableau en un autre tableau en appliquant une fonction 
                sur chaque élément. Elle ne modifie pas le tableau initial,
                 mais retourne un nouveau tableau contenant les résultats 
                 de cette transformation. */

 /* const listItems = lowCalFruits.map(lowCalFruits=> <li key={lowCalFruits.id}>
                                                  { lowCalFruits.name } :&nbsp;
                                             <b>{lowCalFruits.calorie}</b> </li>)*/
  const category = props.category;
  const itemList = props.items;

  const listItems = itemList.map(item => <li key={item.id}>
                                        {item.name } :&nbsp;
                                        <b>{item.calorie}</b> </li>);

  /*const listItems = fruits.map(fruit => <li key={fruits.id}>
                                        {fruit.name } :&nbsp;
                                        <b>{fruit.calorie}</b> </li>);*/

  return(
    <>
      <h3 className="list-category">{category}</h3>
      <ol className="list-items">{listItems}</ol>
    </>
  );
}
List.propTypes = {
  category:PropTypes.string,
  items:PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number,
                                            name: PropTypes.string,
                                            calorie: PropTypes.number
  })),
  /*arrayOf() en Kotlin
But : Créer un tableau contenant un ou plusieurs éléments */

/* shape() Elle permet de "connaître la forme" (la taille) 
d'une structure de données, comme un tableau, une matrice 
ou un tenseur. */


}
List.defaultProps ={ 
  category : "Category",
  items : [],
}
export default List;