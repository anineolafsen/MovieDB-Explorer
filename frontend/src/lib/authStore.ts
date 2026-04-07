import type { User } from "../types/user";

const AUTH_STORAGE_KEY = "movie_app_auth_user";

export type StoredAuthState = {
  token: string | null;
  user: User | null;
  demo?: boolean;
};

function parseStoredAuth(value: string | null): StoredAuthState | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value);
    if (parsed && typeof parsed === "object") {
      if ("token" in parsed || "user" in parsed) {
        return {
          token:
            typeof parsed.token === "string" && parsed.token.length > 0
              ? parsed.token
              : null,
          user:
            parsed.user && typeof parsed.user === "object"
              ? normalizeUser(parsed.user)
              : null,
          demo: Boolean(parsed.demo),
        };
      }
      // Legacy format stored only the user object
      if (typeof parsed.id === "string") {
        return {
          token: null,
          user: normalizeUser(parsed),
        };
      }
    }
  } catch {
    /* ignore */
  }
  return null;
}

function normalizeUser(value: any): User | null {
  if (!value || typeof value !== "object") return null;
  const id = typeof value.id === "string" ? value.id : value._id;
  if (!id || typeof id !== "string") return null;
  const username =
    typeof value.username === "string" ? value.username : undefined;
  const email = typeof value.email === "string" ? value.email : undefined;
  if (!username || !email) return null;
  return { id, username, email };
}

export function getStoredAuth(): StoredAuthState | null {
  if (typeof window === "undefined") return null;
  return parseStoredAuth(window.localStorage.getItem(AUTH_STORAGE_KEY));
}

export function setStoredAuth(state: StoredAuthState | null): void {
  if (typeof window === "undefined") return;
  if (!state) {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    return;
  }
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
}

export function storeAuthPayload(opts: {
  token: string;
  user: User;
  demo?: boolean;
}): void {
  const { token, user, demo } = opts;
  setStoredAuth({
    token,
    user,
    demo: Boolean(demo),
  });
}

export function clearStoredAuth(): void {
  setStoredAuth(null);
}

export function getAuthToken(): string | null {
  return getStoredAuth()?.token ?? null;
}

export function getStoredUser(): User | null {
  return getStoredAuth()?.user ?? null;
}
