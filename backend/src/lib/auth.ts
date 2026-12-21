import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { Request, Response, NextFunction } from "express";

const JWT_SECRET = process.env.JWT_SECRET || "lich-viet-gia-le-secret-key-2026";

export interface AuthPayload {
  userId: string;
  email: string;
  role: string;
}

export interface AuthRequest extends Request {
  auth?: AuthPayload;
  guestKey?: string;
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: AuthPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "30d" });
}

export function verifyToken(token: string): AuthPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthPayload;
  } catch {
    return null;
  }
}

export function attachIdentity(req: AuthRequest, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.slice(7);
    const decoded = verifyToken(token);
    if (decoded) {
      req.auth = decoded;
    }
  }
  const guestHeader = req.headers["x-guest-key"];
  if (typeof guestHeader === "string" && guestHeader.trim().length > 0) {
    req.guestKey = guestHeader.trim().slice(0, 64);
  } else {
    req.guestKey = "default-guest";
  }
  next();
}

export function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void {
  if (!req.auth) {
    res.status(401).json({ error: "Vui lòng đăng nhập để thực hiện thao tác này." });
    return;
  }
  next();
}

export function getScopeFilter(req: AuthRequest): { userId: string } | { guestKey: string } {
  if (req.auth?.userId) {
    return { userId: req.auth.userId };
  }
  return { guestKey: req.guestKey || "default-guest" };
}
