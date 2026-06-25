import {
Table,
TableHead,
TableBody,
TableRow,
TableCell,
Chip,
Button
} from "@mui/material";

export default function TaskTable({tasks,deleteTask}){

return(

<Table>

<TableHead>

<TableRow>

<TableCell>Task</TableCell>

<TableCell>Owner</TableCell>

<TableCell>Due Date</TableCell>

<TableCell>Priority</TableCell>

<TableCell>Status</TableCell>

<TableCell>Action</TableCell>

</TableRow>

</TableHead>

<TableBody>

{

tasks.map((task,index)=>(

<TableRow key={index}>

<TableCell>{task.taskName}</TableCell>

<TableCell>{task.assignedTo}</TableCell>

<TableCell>{task.dueDate}</TableCell>

<TableCell>

<Chip

label={task.priority}

color={task.priority==="High"?"error":"primary"}

/>

</TableCell>

<TableCell>

<Chip

label={task.status}

color="success"

/>

</TableCell>

<TableCell>

<Button

color="error"

onClick={()=>deleteTask(index)}

>

Delete

</Button>

</TableCell>

</TableRow>

))

}

</TableBody>

</Table>

);

}