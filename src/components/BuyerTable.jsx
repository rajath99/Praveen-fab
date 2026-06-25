import {

Table,
TableBody,
TableCell,
TableHead,
TableRow,
Chip,
Button

} from "@mui/material";

export default function BuyerTable({

buyers,

deleteBuyer

}){

return(

<Table>

<TableHead>

<TableRow>

<TableCell>Buyer</TableCell>

<TableCell>Company</TableCell>

<TableCell>City</TableCell>

<TableCell>Fabric</TableCell>

<TableCell>Status</TableCell>

<TableCell>Action</TableCell>

</TableRow>

</TableHead>

<TableBody>

{

buyers.map((buyer,index)=>(

<TableRow key={index}>

<TableCell>

{buyer.buyerName}

</TableCell>

<TableCell>

{buyer.company}

</TableCell>

<TableCell>

{buyer.city}

</TableCell>

<TableCell>

{buyer.fabric}

</TableCell>

<TableCell>

<Chip

label={buyer.status}

color="primary"

/>

</TableCell>

<TableCell>

<Button

color="error"

onClick={()=>deleteBuyer(index)}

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