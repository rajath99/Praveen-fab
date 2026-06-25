import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  MenuItem
} from "@mui/material";

export default function BuyerForm({
  open,
  handleClose,
  handleSave
}) {

  const [buyer,setBuyer]=useState({

    buyerName:"",
    company:"",
    city:"",
    fabric:"",
    quantity:"",
    status:"New Inquiry"

  });

  const save=()=>{

    handleSave(buyer);

    setBuyer({

      buyerName:"",
      company:"",
      city:"",
      fabric:"",
      quantity:"",
      status:"New Inquiry"

    });

  };

  return(

<Dialog
open={open}
onClose={handleClose}
fullWidth
maxWidth="sm"
>

<DialogTitle>

Add Buyer

</DialogTitle>

<DialogContent>

<TextField

margin="dense"
label="Buyer Name"
fullWidth

value={buyer.buyerName}

onChange={(e)=>setBuyer({...buyer,buyerName:e.target.value})}

/>

<TextField

margin="dense"
label="Company"
fullWidth

value={buyer.company}

onChange={(e)=>setBuyer({...buyer,company:e.target.value})}

/>

<TextField

margin="dense"
label="City"
fullWidth

value={buyer.city}

onChange={(e)=>setBuyer({...buyer,city:e.target.value})}

/>

<TextField

margin="dense"
label="Fabric"
fullWidth

value={buyer.fabric}

onChange={(e)=>setBuyer({...buyer,fabric:e.target.value})}

/>

<TextField

margin="dense"
label="Quantity"
fullWidth

value={buyer.quantity}

onChange={(e)=>setBuyer({...buyer,quantity:e.target.value})}

/>

<TextField

select

margin="dense"
label="Status"
fullWidth

value={buyer.status}

onChange={(e)=>setBuyer({...buyer,status:e.target.value})}

>

<MenuItem value="New Inquiry">New Inquiry</MenuItem>

<MenuItem value="Negotiation">Negotiation</MenuItem>

<MenuItem value="Sample Sent">Sample Sent</MenuItem>

<MenuItem value="Quotation Shared">Quotation Shared</MenuItem>

<MenuItem value="Converted">Converted</MenuItem>

</TextField>

</DialogContent>

<DialogActions>

<Button
onClick={handleClose}
>

Cancel

</Button>

<Button

variant="contained"

onClick={save}

>

Save

</Button>

</DialogActions>

</Dialog>

);

}