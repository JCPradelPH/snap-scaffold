"use client";

import { AppBar, Container, Toolbar, Typography } from "@mui/material";
import { StyledAppBar, StyledContainer, StyledToolbar } from "./AppShell.styles";

interface AppShellProps {
  children: React.ReactNode;
  title?: string;
}

export function AppShell({ children, title = "App" }: AppShellProps) {
  return (
    <>
      <StyledAppBar position="static">
        <StyledToolbar>
          <Typography variant="h6" component="div">
            {title}
          </Typography>
        </StyledToolbar>
      </StyledAppBar>
      <StyledContainer>{children}</StyledContainer>
    </>
  );
}
