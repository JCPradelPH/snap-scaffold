import { styled } from "@mui/material/styles";
import { Box, Typography, Button } from "@mui/material";

export const StyledFormContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  maxWidth: "400px",
  width: "100%",
  padding: theme.spacing(3),
}));

export const StyledForm = styled("form")({
  width: "100%",
  display: "flex",
  flexDirection: "column",
});

export const StyledErrorText = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
}));

export const StyledSubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
}));

