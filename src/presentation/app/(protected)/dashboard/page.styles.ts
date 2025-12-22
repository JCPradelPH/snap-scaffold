import { styled } from "@mui/material/styles";
import { Paper, Box } from "@mui/material";

export const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  maxWidth: "600px",
  margin: "0 auto",
}));

export const StyledUserInfo = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  "& > *": {
    marginBottom: theme.spacing(1),
  },
}));

export const StyledButtonContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(3),
  display: "flex",
  justifyContent: "flex-end",
}));

