import React from "react";
import { useState } from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import './To-Do_List.css';

function ToDoList(){

    const [tasks,setTasks] = useState([]);
    const [input,setInput] = useState("");

    const addTask=()=>{
        if(input.trim()==="") 
            return;
        setTasks([...tasks,{ id : Date.now(),text : input }]);
        setInput("");
    };

    const removeTask=(id)=>{
        setTimeout(()=>{
            const updatedTasks = tasks.filter((task)=>task.id !== id);
            setTasks(updatedTasks);
        });
    }

    return (
        <div className="head-container">
            <h1 className="heading">To-Do List</h1>
            <div className="div-input">
                <input className="input-text" type="text" placeholder="Enter Task" value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={(e) => {if (e.key === "Enter") addTask();}}/>
                <button className="add-btn" onClick={addTask} title="Add Task"><i className="bi bi-send-fill"></i></button>
            </div>
            <div className="div-ul">
                <ul className="ul-list">
                    {
                        tasks.map((task)=>(
                            <li className="list" key={task.id}>
                                <input className="input-checkbox" type="checkbox" onChange={()=>removeTask(task.id)}/>
                                {task.text}
                            </li>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}
export default ToDoList;