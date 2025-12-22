import { AuthRepositoryImpl } from "../../data/repositories/AuthRepositoryImpl";
import type { AuthRepository } from "../../domain/repositories/AuthRepository";
import { GetCurrentUserUseCase } from "../../domain/usecases/GetCurrentUserUseCase";
import { LoginUseCase } from "../../domain/usecases/LoginUseCase";
import { LogoutUseCase } from "../../domain/usecases/LogoutUseCase";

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
