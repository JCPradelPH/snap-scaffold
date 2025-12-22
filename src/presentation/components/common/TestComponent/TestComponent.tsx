"use client";

import { Box, Typography } from "@mui/material";
import { StyledContainer } from "./TestComponent.styles";

interface TestComponentProps {
  message?: string;
}

export function TestComponent({ message = "Hello from TestComponent!" }: TestComponentProps) {
  return (
    <StyledContainer>
      <Typography variant="h6">{message}</Typography>
      <Typography variant="body2" color="text.secondary">
        This is a test component to verify Storybook story generation.
      </Typography>
    </StyledContainer>
  );
}
