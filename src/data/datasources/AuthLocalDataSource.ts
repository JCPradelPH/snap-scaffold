import type { UserModelData } from "../models/UserModel";
import { toDomain } from "../models/UserModel";
import type { User } from "../../domain/entities/User";

const STORAGE_KEY = "mock_user";

export class AuthLocalDataSource {
  async login(email: string, password: string): Promise<User> {
    // Mock login - accept any email/password
    // In a real app, this would make an API call
    await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay

    const user: UserModelData = {
      id: `user_${Date.now()}`,
      name: email.split("@")[0],
      email,
    };

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    }

    return toDomain(user);
  }

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 200)); // Simulate network delay

    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  async getCurrentUser(): Promise<User | null> {
    if (typeof window === "undefined") {
      return null;
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return null;
    }

    try {
      const data: UserModelData = JSON.parse(stored);
      return toDomain(data);
    } catch {
      return null;
    }
  }
}

