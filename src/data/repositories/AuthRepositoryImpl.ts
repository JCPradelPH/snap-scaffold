import type { AuthRepository } from "../../domain/repositories/AuthRepository";
import type { User } from "../../domain/entities/User";
import { AuthLocalDataSource } from "../datasources/AuthLocalDataSource";

export class AuthRepositoryImpl implements AuthRepository {
  private readonly dataSource: AuthLocalDataSource;

  constructor() {
    this.dataSource = new AuthLocalDataSource();
  }

  async login(email: string, password: string): Promise<User> {
    return this.dataSource.login(email, password);
  }

  async logout(): Promise<void> {
    return this.dataSource.logout();
  }

  async getCurrentUser(): Promise<User | null> {
    return this.dataSource.getCurrentUser();
  }
}

