import { AppBar, Toolbar, Typography, Avatar, Box } from "@mui/material";

export default function Header() {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        bgcolor: "#fff",
        color: "#000",
        width: "calc(100% - 240px)",
        ml: "240px",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold">
          Praveens Fab Operations
        </Typography>

        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body2">
            Welcome, Admin
          </Typography>

          <Avatar sx={{ bgcolor: "#1976d2" }}>
            A
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}