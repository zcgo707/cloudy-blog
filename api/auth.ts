import jwt from "jsonwebtoken";

const SECRET = process.env.AUTH_SECRET || "cloudy-blog-secret-change-me";
const TOKEN_EXPIRY = "7d";

export interface JwtPayload {
  userId: number;
  username: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, SECRET, { expiresIn: TOKEN_EXPIRY });
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    return jwt.verify(token, SECRET) as JwtPayload;
  } catch {
    return null;
  }
}

export function hashPassword(password: string): string {
  const { createHash } = require("crypto");
  return createHash("sha256").update(password + SECRET).digest("hex");
}
