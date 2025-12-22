"use client";

import { Box, CircularProgress } from "@mui/material";
import { StyledContainer } from "./LoadingState.styles";

export function LoadingState() {
  return (
    <StyledContainer>
      <CircularProgress />
    </StyledContainer>
  );
}
