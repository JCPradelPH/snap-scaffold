import { AuthRepositoryImpl } from "../../data/repositories/AuthRepositoryImpl";
import { LoginUseCase } from "../../domain/usecases/LoginUseCase";
import { LogoutUseCase } from "../../domain/usecases/LogoutUseCase";
import { GetCurrentUserUseCase } from "../../domain/usecases/GetCurrentUserUseCase";
import type { AuthRepository } from "../../domain/repositories/AuthRepository";

let authRepositoryInstance: AuthRepository | null = null;

export function makeAuthRepository(): AuthRepository {
  if (!authRepositoryInstance) {
    authRepositoryInstance = new AuthRepositoryImpl();
  }
  return authRepositoryInstance;
}

export function makeLoginUseCase(): LoginUseCase {
  return new LoginUseCase(makeAuthRepository());
}

export function makeLogoutUseCase(): LogoutUseCase {
  return new LogoutUseCase(makeAuthRepository());
}

export function makeGetCurrentUserUseCase(): GetCurrentUserUseCase {
  return new GetCurrentUserUseCase(makeAuthRepository());
}

