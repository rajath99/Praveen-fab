import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import {
  Typography,
  Paper,
  Checkbox,
  FormControlLabel,
  LinearProgress,
  Box
} from "@mui/material";

import { getData, saveData } from "../services/storage";

const defaultChecklist = [
  { id: 1, task: "Call Buyers", completed: false },
  { id: 2, task: "Follow-up Existing Clients", completed: false },
  { id: 3, task: "Share Quotation", completed: false },
  { id: 4, task: "Update Buyer FMS", completed: false },
  { id: 5, task: "Collect Purchase Order", completed: false }
];

export default function Checklist() {

  const [items, setItems] = useState([]);

  useEffect(() => {

    const saved = getData("checklist");

    if(saved.length === 0){

      saveData("checklist", defaultChecklist);

      setItems(defaultChecklist);

    }else{

      setItems(saved);

    }

  }, []);

  const toggleItem = (id) => {

    const updated = items.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    );

    setItems(updated);

    saveData("checklist", updated);

  };

  const completed = items.filter(i => i.completed).length;

  const percentage =
    items.length === 0
      ? 0
      : Math.round((completed / items.length) * 100);

  return (

    <Layout>

      <Typography variant="h4" mb={3}>
        Daily Checklist
      </Typography>

      <Paper sx={{ p:3 }}>

        <Typography mb={2}>
          Progress : {percentage}%
        </Typography>

        <LinearProgress
          variant="determinate"
          value={percentage}
          sx={{ mb:3 }}
        />

        {

          items.map(item=>(

            <FormControlLabel

              key={item.id}

              control={

                <Checkbox

                  checked={item.completed}

                  onChange={()=>toggleItem(item.id)}

                />

              }

              label={item.task}

            />

          ))

        }

      </Paper>

    </Layout>

  );

}