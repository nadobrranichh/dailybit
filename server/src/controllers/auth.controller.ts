import type { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import prisma from "../config/database.js";
import argon2 from "argon2";
import jwt from "jsonwebtoken";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET!;
const MAX_COOKIE_AGE = 24 * 60 * 60 * 1000;
const isProd = process.env.NODE_ENV === "production";

function setAuthCookie(res: Response, token: String) {
  res.cookie("token", token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: MAX_COOKIE_AGE,
  });
}

export async function login(req: Request, res: Response, next: NextFunction) {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const isPasswordValid = await argon2.verify(user.passwordHash, password);
  if (!isPasswordValid)
    return res.status(400).json({ message: "Invalid credentials" });

  const accessToken = jwt.sign({ id: user.id }, JWT_SECRET, {
    expiresIn: "1d",
  });

  setAuthCookie(res, accessToken);

  res.json({
    user: { name: user.name, email: user.email },
  });
}

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { name, email, password } = req.body;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ message: "User already exists" });

  const passwordHash = await argon2.hash(password);
  const user = await prisma.user.create({
    data: { name, email, passwordHash },
  });

  const accessToken = jwt.sign({ id: user.id }, JWT_SECRET, {
    expiresIn: "1d",
  });

  setAuthCookie(res, accessToken);

  res.json({
    user: { name: user.name, email: user.email },
  });
}
