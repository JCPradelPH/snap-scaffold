"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TextField, Typography } from "@mui/material";
import { useAuthStore } from "../../../state/auth/authStore";
import {
  StyledForm,
  StyledFormContainer,
  StyledErrorText,
  StyledSubmitButton,
} from "./LoginForm.styles";

export function LoginForm() {
  const router = useRouter();
  const { login, status, error } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    // Check store state after login completes
    const currentStatus = useAuthStore.getState().status;
    if (currentStatus === "authenticated") {
      router.push("/dashboard");
    }
  };

  return (
    <StyledFormContainer>
      <Typography variant="h4" gutterBottom>
        Login
      </Typography>
      <StyledForm onSubmit={handleSubmit}>
        <TextField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          fullWidth
          margin="normal"
        />
        {error && (
          <StyledErrorText color="error" variant="body2">
            {error}
          </StyledErrorText>
        )}
        <StyledSubmitButton
          type="submit"
          variant="contained"
          fullWidth
          disabled={status === "loading"}
        >
          {status === "loading" ? "Logging in..." : "Login"}
        </StyledSubmitButton>
      </StyledForm>
    </StyledFormContainer>
  );
}

