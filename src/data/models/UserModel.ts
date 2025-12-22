import type { User } from "../../domain/entities/User";

export interface UserModelData {
  id: string;
  name: string;
  email: string;
}

export function fromDomain(user: User): UserModelData {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export function toDomain(data: UserModelData): User {
  return {
    id: data.id,
    name: data.name,
    email: data.email,
  };
}

