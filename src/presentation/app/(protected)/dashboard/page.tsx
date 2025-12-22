"use client";

import { useRouter } from "next/navigation";
import { Button, Typography, Box, Paper } from "@mui/material";
import { AppShell } from "@/presentation/components/layout/AppShell/AppShell";
import { Guard } from "@/presentation/components/common/Guard/Guard";
import { useAuthStore } from "@/presentation/state/auth/authStore";
import {
  StyledPaper,
  StyledUserInfo,
  StyledButtonContainer,
} from "./page.styles";

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <Guard>
      <AppShell title="Dashboard">
        <StyledPaper>
          <Typography variant="h5" gutterBottom>
            Dashboard
          </Typography>
          <StyledUserInfo>
            <Typography variant="body1">
              <strong>ID:</strong> {user?.id}
            </Typography>
            <Typography variant="body1">
              <strong>Name:</strong> {user?.name}
            </Typography>
            <Typography variant="body1">
              <strong>Email:</strong> {user?.email}
            </Typography>
          </StyledUserInfo>
          <StyledButtonContainer>
            <Button variant="contained" color="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </StyledButtonContainer>
        </StyledPaper>
      </AppShell>
    </Guard>
  );
}

