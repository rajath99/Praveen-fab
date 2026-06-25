import Layout from "../components/Layout";
import BuyerForm from "../components/BuyerForm";
import BuyerTable from "../components/BuyerTable";
import { useEffect, useState } from "react";
import { Typography, Paper, Button } from "@mui/material";
import { getData, saveData } from "../services/storage";

export default function BuyerFMS(){

const[buyers,setBuyers]=useState([]);

const[open,setOpen]=useState(false);

useEffect(()=>{

setBuyers(getData("buyers"));

},[]);

const addBuyer=(buyer)=>{

const updated=[...buyers,buyer];

setBuyers(updated);

saveData("buyers",updated);

setOpen(false);

};

const deleteBuyer=(index)=>{

const updated=buyers.filter((_,i)=>i!==index);

setBuyers(updated);

saveData("buyers",updated);

};

return(

<Layout>

<Typography
variant="h4"
mb={3}
fontWeight="bold"
>

Buyer Follow-up Management

</Typography>

<Button

variant="contained"

onClick={()=>setOpen(true)}

>

Add Buyer

</Button>

<Paper sx={{mt:3,p:2}}>

<BuyerTable

buyers={buyers}

deleteBuyer={deleteBuyer}

/>

</Paper>

<BuyerForm

open={open}

handleClose={()=>setOpen(false)}

handleSave={addBuyer}

/>

</Layout>

);

}
