import jwt from "jsonwebtoken";
import type { UserDocument } from "../../models/User.js";

// Represents an authenticated user (without sensitive info)
export type AuthenticatedUser = {
  id: string;
  username: string;
  email: string;
};

// Payload structure for json web token
// (used internally for signing and verifying tokens)
// (sub is the user id)
type JwtPayload = {
  sub: string;
  username: string;
  email: string;
};

const JWT_EXPIRY = "7d";

// Retrieves the JWT secret from environment variables
// (used for signing and verifying tokens)
// (should be a long, random string in production)
function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }
  return secret;
}

// Converts a UserDocument to an AuthenticatedUser
// (removing sensitive info like password hash)
export function toAuthUser(user: UserDocument): AuthenticatedUser {
  return {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
  };
}

// Signs and returns a json web token for the given user
// (containing user id, username and email)
export function signAuthToken(user: AuthenticatedUser): string {
  return jwt.sign(
    {
      username: user.username,
      email: user.email,
    },
    getJwtSecret(),
    {
      subject: user.id,
      expiresIn: JWT_EXPIRY,
    }
  );
}

// Verifies the json web token
// if valid : returns the authenticated user info
export function verifyAuthToken(token: string): AuthenticatedUser | null {
  if (!token) return null;
  try {
    const payload = jwt.verify(token, getJwtSecret()) as JwtPayload;
    return {
      id: payload.sub,
      username: payload.username,
      email: payload.email,
    };
  } catch (err) {
    return null;
  }
}
