import { gql } from "@apollo/client";
import {
  clearStoredAuth,
  getAuthToken,
  getStoredUser,
  storeAuthPayload,
} from "./authStore";
import type { User } from "../types/user";
import { apolloClient } from "../queries/apollo";

type AuthResponse = {
  token: string;
  user: {
    _id: string;
    username: string;
    email: string;
  };
};

type AuthResult = { success: boolean; user?: User; error?: string };
type AuthOptions = { demo?: boolean };

const LOGIN_MUTATION = gql`
  mutation Login($usernameOrEmail: String!, $password: String!) {
    login(usernameOrEmail: $usernameOrEmail, password: $password) {
      token
      user {
        _id
        username
        email
      }
    }
  }
`;

const REGISTER_MUTATION = gql`
  mutation RegisterUser($input: RegisterInput!) {
    registerUser(input: $input) {
      token
      user {
        _id
        username
        email
      }
    }
  }
`;

const DEMO_USERNAME = import.meta.env.VITE_DEMO_USERNAME?.trim();
const DEMO_EMAIL = import.meta.env.VITE_DEMO_EMAIL?.trim();
const DEMO_PASSWORD = import.meta.env.VITE_DEMO_PASSWORD?.trim();
const DEMO_IDENTIFIER =
  import.meta.env.VITE_DEMO_IDENTIFIER?.trim() || DEMO_EMAIL || DEMO_USERNAME;

function mapUser(user: AuthResponse["user"]): User {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
  };
}

function getDemoCredentials():
  | { username: string; email: string; identifier: string; password: string }
  | null {
  const username = DEMO_USERNAME;
  const password = DEMO_PASSWORD;
  if (!username || !password) {
    return null;
  }
  const email = DEMO_EMAIL || `${username}@example.com`;
  const identifier = DEMO_IDENTIFIER || email || username;
  return { username, email, identifier, password };
}

export function getCurrentUser(): User | null {
  return getStoredUser();
}

export async function login(
  usernameOrEmail: string,
  password: string,
  opts?: AuthOptions
): Promise<AuthResult> {
  try {
    const { data, errors } = await apolloClient.mutate<
      { login: AuthResponse },
      { usernameOrEmail: string; password: string }
    >({
      mutation: LOGIN_MUTATION,
      variables: { usernameOrEmail, password },
      fetchPolicy: "no-cache",
    });

    if (errors?.length) {
      throw new Error(errors[0].message ?? "Login failed");
    }

    const login = data?.login;
    if (!login) {
      throw new Error("Login failed");
    }

    const authUser = mapUser(login.user);
    storeAuthPayload({ token: login.token, user: authUser, demo: opts?.demo });
    return { success: true, user: authUser };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message ?? "Login failed",
    };
  }
}

export async function register(
  username: string,
  email: string,
  password: string,
  opts?: AuthOptions
): Promise<AuthResult> {
  try {
    const { data, errors } = await apolloClient.mutate<
      { registerUser: AuthResponse },
      { input: { username: string; email: string; password: string } }
    >({
      mutation: REGISTER_MUTATION,
      variables: { input: { username, email, password } },
      fetchPolicy: "no-cache",
    });

    if (errors?.length) {
      throw new Error(errors[0].message ?? "Registration failed");
    }

    const registerUser = data?.registerUser;
    if (!registerUser) {
      throw new Error("Registration failed");
    }

    const authUser = mapUser(registerUser.user);
    storeAuthPayload({
      token: registerUser.token,
      user: authUser,
      demo: opts?.demo,
    });
    return { success: true, user: authUser };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message ?? "Registration failed",
    };
  }
}

export function logout(): void {
  clearStoredAuth();
  void apolloClient.clearStore().catch(() => apolloClient.resetStore());
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}

export function hasActiveSession(): boolean {
  return Boolean(getAuthToken());
}

export async function demoLogin(): Promise<AuthResult> {
  const creds = getDemoCredentials();
  if (!creds) {
    return {
      success: false,
      error: "Demo user is not configured. Set VITE_DEMO_* in .env.",
    };
  }

  const loginResult = await login(creds.identifier, creds.password, {
    demo: true,
  });
  if (loginResult.success) {
    return loginResult;
  }

  const registerResult = await register(
    creds.username,
    creds.email,
    creds.password,
    { demo: true }
  );
  if (registerResult.success) {
    return registerResult;
  }

  return {
    success: false,
    error:
      registerResult.error ??
      loginResult.error ??
      "Demo login failed. Try again later.",
  };
}

export { type User };
