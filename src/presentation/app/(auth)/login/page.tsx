"use client";

import { AppShell } from "@/presentation/components/layout/AppShell/AppShell";
import { LoginForm } from "@/presentation/components/auth/LoginForm/LoginForm";

export default function LoginPage() {
  return (
    <AppShell title="Login">
      <LoginForm />
    </AppShell>
  );
}

