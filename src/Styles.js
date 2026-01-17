import { styled } from "@mui/material/styles";
import { Button, Card, Typography } from "@mui/material";

// Main container with no margins and padding to prevent overlap with fixed AppBar
export const ContainerDiv = styled("div")(({ theme }) => ({
  margin: 0,
  paddingTop: theme.spacing(10), // Ensures content starts below the fixed AppBar
  backgroundColor: "#f5f5f5",
  width: "100vw",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
}));

// Styled Button
export const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: "20px",
  padding: theme.spacing(1, 3),
  textTransform: "none",
  fontWeight: "bold",
}));

// Styled Card positioned directly below the buttons
export const StyledCard = styled(Card)(() => ({
  maxWidth: 400,
  borderRadius: "10px",
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  marginTop: "20px", // Space between buttons and card
}));

// Styled Typography
export const StyledTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.primary,
  margin: 0,
}));
