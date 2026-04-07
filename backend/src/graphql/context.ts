import type { Request } from "express";
import {
  type AuthenticatedUser,
  verifyAuthToken,
} from "./utils/auth.js";

export type GraphQLContext = {
  requestId: string;
  currentUser: AuthenticatedUser | null;
};

type CreateContextOptions = { req?: Request };

function getTokenFromHeader(req?: Request): string | null {
  // Accepts both "Bearer <token>" and raw token values for flexibility
  const header = req?.headers?.authorization;
  if (!header) return null;
  if (header.startsWith("Bearer ")) {
    return header.slice("Bearer ".length).trim() || null;
  }
  return header.trim() || null;
}

export async function createContext(
  opts?: CreateContextOptions
): Promise<GraphQLContext> {
  const token = getTokenFromHeader(opts?.req);
  const currentUser = token ? verifyAuthToken(token) : null;

  return {
    // Not a UUID, but a lightweight trace id useful for logging
    requestId: Math.random().toString(36).slice(2),
    currentUser,
  };
}
