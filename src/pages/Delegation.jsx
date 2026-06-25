import {useState,useEffect} from "react";

import Layout from "../components/Layout";

import TaskForm from "../components/TaskForm";

import TaskTable from "../components/TaskTable";

import {Typography,Button,Paper} from "@mui/material";

import {getData,saveData} from "../services/storage";

export default function Delegation(){

const[tasks,setTasks]=useState([]);

const[open,setOpen]=useState(false);

useEffect(()=>{

setTasks(getData("tasks"));

},[]);

const addTask=(task)=>{

const updated=[...tasks,task];

setTasks(updated);

saveData("tasks",updated);

setOpen(false);

};

const deleteTask=(index)=>{

const updated=tasks.filter((_,i)=>i!==index);

setTasks(updated);

saveData("tasks",updated);

};

return(

<Layout>

<Typography
variant="h4"
mb={3}
fontWeight="bold"
>

Task Delegation

</Typography>

<Button

variant="contained"

onClick={()=>setOpen(true)}

>

Add Task

</Button>

<Paper sx={{mt:3,p:2}}>

<TaskTable

tasks={tasks}

deleteTask={deleteTask}

/>

</Paper>

<TaskForm

open={open}

handleClose={()=>setOpen(false)}

handleSave={addTask}

/>

</Layout>

);

}