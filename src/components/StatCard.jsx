import { Card, CardContent, Typography } from "@mui/material";

export default function StatCard({
  title,
  value,
  color = "#1976d2",
}) {
  return (
    <Card elevation={2}>
      <CardContent>
        <Typography
          variant="body2"
          color="text.secondary"
        >
          {title}
        </Typography>

        <Typography
          variant="h4"
          fontWeight="bold"
          sx={{ color, mt: 1 }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}