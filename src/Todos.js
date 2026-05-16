import React, { useState } from 'react';

function Todos() {
    const[task,SetTask]=useState("");
    const[list,setList]=useState([]);
    const[editid,setEditid]=useState(null);

    function addTask(){
        if(task.trim()===""){
            alert("enter the task")
            return;

        }
        if(editid != null){
            const updatelist=list.map((item)=>
                item.id === editid ?{...list,text:task}:item
            );
            setList(updatelist);
            setEditid(null);
        }
        else{
            const newTask={
                id:Date.now(),
                text:task,
            };
            setList([...list,newTask]);
        }
                SetTask("");

    }
    function deleteTask(id){
        const newList=list.filter((item)=>item.id !== id);
        setList(newList)
    }
    function editTask(item){
        SetTask(item.text)
        setEditid(item.id)

    
    }
  return (
    <div style={{textAlign:"center"}}>
        <h2>Todos App</h2>
        <input
        type="task"
        placeholder="enter the task"
        value={task}
        onChange={(e)=>SetTask(e.target.value)} 
        />

        <button onClick={addTask}>
                    {editid !== null ? "Update" : "Add"}

        </button>

        <ul>
            {list.map((item)=>
            <li key={item.id}>
                {item.text}
                <button onClick={()=>{editTask(item)}}>Edit</button>
                <button onClick={(e)=>{deleteTask(item.id)}}>Delete</button>

            </li>
            )}
        </ul>

    </div>
  );
}
export default Todos;

