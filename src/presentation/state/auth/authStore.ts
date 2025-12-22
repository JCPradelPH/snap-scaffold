"use client";

import { create } from "zustand";
import type { User } from "../../../domain/entities/User";
import {
  makeLoginUseCase,
  makeLogoutUseCase,
  makeGetCurrentUserUseCase,
} from "../../../core/config/di";

interface AuthState {
  user: User | null;
  status: "idle" | "loading" | "authenticated" | "unauthenticated" | "error";
  error?: string;
  init: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: "idle",
  error: undefined,

  init: async () => {
    set({ status: "loading" });
    try {
      const getCurrentUserUseCase = makeGetCurrentUserUseCase();
      const user = await getCurrentUserUseCase.execute();
      if (user) {
        set({ user, status: "authenticated" });
      } else {
        set({ status: "unauthenticated" });
      }
    } catch (error) {
      set({
        status: "error",
        error: error instanceof Error ? error.message : "Failed to initialize auth",
      });
    }
  },

  login: async (email: string, password: string) => {
    set({ status: "loading", error: undefined });
    try {
      const loginUseCase = makeLoginUseCase();
      const user = await loginUseCase.execute(email, password);
      set({ user, status: "authenticated" });
    } catch (error) {
      set({
        status: "error",
        error: error instanceof Error ? error.message : "Login failed",
      });
    }
  },

  logout: async () => {
    set({ status: "loading" });
    try {
      const logoutUseCase = makeLogoutUseCase();
      await logoutUseCase.execute();
      set({ user: null, status: "unauthenticated" });
    } catch (error) {
      set({
        status: "error",
        error: error instanceof Error ? error.message : "Logout failed",
      });
    }
  },
}));

