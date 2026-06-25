import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";

const drawerWidth = 240;

const menus = [
  {
    title: "Dashboard",
    path: "/",
  },
  {
    title: "Buyer FMS",
    path: "/buyers",
  },
  {
    title: "Delegation",
    path: "/delegation",
  },
  {
    title: "Checklist",
    path: "/checklist",
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          background: "#1E293B",
          color: "#fff",
        },
      }}
    >
      <Toolbar>
        <Typography variant="h6" fontWeight="bold">
          Praveens Fab
        </Typography>
      </Toolbar>

      <List>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.title}
            component={Link}
            to={menu.path}
            selected={location.pathname === menu.path}
            sx={{
              "&.Mui-selected": {
                background: "#1976d2",
              },
            }}
          >
            <ListItemText primary={menu.title} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}