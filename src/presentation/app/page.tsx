"use client";

import Link from "next/link";
import { Button, Typography } from "@mui/material";
import { StyledContainer, StyledButtonContainer } from "./page.styles";

export default function Home() {
  return (
    <StyledContainer>
      <Typography variant="h3" gutterBottom>
        Welcome
      </Typography>
      <Typography variant="body1" gutterBottom>
        This is a Clean Architecture scaffold for Next.js + React.
      </Typography>
      <StyledButtonContainer>
        <Link href="/login" passHref legacyBehavior>
          <Button variant="contained" component="a">
            Login
          </Button>
        </Link>
        <Link href="/dashboard" passHref legacyBehavior>
          <Button variant="outlined" component="a">
            Dashboard
          </Button>
        </Link>
      </StyledButtonContainer>
    </StyledContainer>
  );
}

