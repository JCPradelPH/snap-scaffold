"use client";

import { Typography } from "@mui/material";
import { StyledContainer } from "./ErrorState.styles";

interface ErrorStateProps {
  message?: string;
}

export function ErrorState({ message = "An error occurred" }: ErrorStateProps) {
  return (
    <StyledContainer>
      <Typography variant="h6" color="error">
        {message}
      </Typography>
    </StyledContainer>
  );
}

