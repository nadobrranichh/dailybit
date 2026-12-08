import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function authenticateToken(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.cookies?.token || null;
  if (!token) return res.status(401).json({ message: "Not authenticated" });

  jwt.verify(token, process.env.JWT_SECRET!, async (err: any, decoded: any) => {
    if (err || !decoded?.id) {
      return res.status(401).json({ message: "Invalid token" });
    }
    req.user = { id: decoded.id };
    next();
  });
}
