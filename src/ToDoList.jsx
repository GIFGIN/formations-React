import React, { useState } from 'react';

function ToDoList (){

  const [tasks, setTasks] = useState([" Eat Breakfast","Take a Shower","walk the dog"]);
  const [newTask, setNewTask] = useState("");

  function handleInputChange(event){
    setNewTask(event.target.value);
  }

  function addTask(){
    if(newTask.trim()!== ""){
      setTasks(tasks => [...tasks, newTask]);
      setNewTask("");
    }
  }
  function deleteTask(index){
    const updateTasks = tasks.filter((_, i)=> i !== index);
    setTasks(updateTasks);
 }

  function moveTaskUp(index){
     if(index >  0){
      const updateTasks = [...tasks];
      [updateTasks[index], updateTasks[index - 1]] = 
      [updateTasks[index - 1], updateTasks[index]];
      setTasks(updateTasks);
     }
  }

  function moveTaskDown(index){
       if(index < tasks.length - 1){
          const updateTasks = [...tasks];
          [updateTasks[index], updateTasks[index + 1]] = 
          [updateTasks[index + 1], updateTasks[index]];
          setTasks(updateTasks);
  }
  
  }
  return(
 <div className="to-do-list">

            <h1>TO-DO-List</h1>

            <div>
                <input type="text"
                 placeholder="Enter a tas..."
                 value={newTask}
                 onChange={handleInputChange}
                 />
                 <button className="add-button" onClick={addTask}>Add</button>
            </div>

            <ol>
              {tasks.map((task,index) => 
               <li key={index}>
                   <span className="text">{task}</span>
                      <button className="delete-button"
                       onClick={()=> deleteTask(index)}>
                        Delete 
                      </button>

                       <button className="Move-button"
                       onClick={()=> moveTaskUp(index)}>
                        like
                      </button>
                       <button className="Move-button"
                       onClick={()=> moveTaskDown(index)}>
                        DOWN 
                      </button>
                      
               </li>
              )}
            </ol>
        </div>);
}
export default ToDoList;