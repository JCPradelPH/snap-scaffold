"use client";

import { LoginForm } from "@/presentation/components/auth/LoginForm/LoginForm";
import { AppShell } from "@/presentation/components/layout/AppShell/AppShell";

export default function LoginPage() {
  return (
    <AppShell title="Login">
      <LoginForm />
    </AppShell>
  );
}
