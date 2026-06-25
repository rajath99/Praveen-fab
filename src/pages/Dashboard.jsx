import { useEffect, useState } from "react";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";

import {

Grid,
Paper,
Typography,
Table,
TableHead,
TableBody,
TableRow,
TableCell,
Chip

} from "@mui/material";

import { getData } from "../services/storage";

export default function Dashboard(){

const [buyers,setBuyers]=useState([]);
const [tasks,setTasks]=useState([]);
const [checklist,setChecklist]=useState([]);

useEffect(()=>{

setBuyers(getData("buyers"));
setTasks(getData("tasks"));
setChecklist(getData("checklist"));

},[]);

const completed = checklist.filter(x=>x.completed).length;

const progress =

checklist.length===0

?0

:Math.round((completed/checklist.length)*100);

return(

<Layout>

<Typography
variant="h4"
mb={3}
fontWeight="bold"
>

Dashboard

</Typography>

<Grid container spacing={3}>

<Grid item xs={3}>

<StatCard

title="Total Buyers"

value={buyers.length}

/>

</Grid>

<Grid item xs={3}>

<StatCard

title="Open Tasks"

value={tasks.length}

color="#FB8C00"

/>

</Grid>

<Grid item xs={3}>

<StatCard

title="Checklist"

value={`${progress}%`}

color="#43A047"

/>

</Grid>

<Grid item xs={3}>

<StatCard

title="Followups"

value={buyers.length}

color="#E53935"

/>

</Grid>

</Grid>

<Paper sx={{mt:4,p:3}}>

<Typography
variant="h6"
mb={2}
>

Recent Buyers

</Typography>

<Table>

<TableHead>

<TableRow>

<TableCell>Buyer</TableCell>

<TableCell>Company</TableCell>

<TableCell>Status</TableCell>

</TableRow>

</TableHead>

<TableBody>

{

buyers.slice(0,5).map((buyer,index)=>(

<TableRow key={index}>

<TableCell>{buyer.buyerName}</TableCell>

<TableCell>{buyer.company}</TableCell>

<TableCell>

<Chip

label={buyer.status}

color="primary"

/>

</TableCell>

</TableRow>

))

}

</TableBody>

</Table>

</Paper>

</Layout>

);

}