import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem
} from "@mui/material";

export default function TaskForm({ open, handleClose, handleSave }) {

  const [task, setTask] = useState({
    taskName: "",
    assignedTo: "",
    dueDate: "",
    priority: "Medium",
    status: "Pending"
  });

  const save = () => {
    handleSave(task);

    setTask({
      taskName: "",
      assignedTo: "",
      dueDate: "",
      priority: "Medium",
      status: "Pending"
    });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth>

      <DialogTitle>Add Task</DialogTitle>

      <DialogContent>

        <TextField
          label="Task"
          fullWidth
          margin="dense"
          value={task.taskName}
          onChange={(e)=>setTask({...task,taskName:e.target.value})}
        />

        <TextField
          label="Assigned To"
          fullWidth
          margin="dense"
          value={task.assignedTo}
          onChange={(e)=>setTask({...task,assignedTo:e.target.value})}
        />

        <TextField
          type="date"
          fullWidth
          margin="dense"
          InputLabelProps={{shrink:true}}
          value={task.dueDate}
          onChange={(e)=>setTask({...task,dueDate:e.target.value})}
        />

        <TextField
          select
          fullWidth
          margin="dense"
          label="Priority"
          value={task.priority}
          onChange={(e)=>setTask({...task,priority:e.target.value})}
        >
          <MenuItem value="High">High</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
        </TextField>

      </DialogContent>

      <DialogActions>

        <Button onClick={handleClose}>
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