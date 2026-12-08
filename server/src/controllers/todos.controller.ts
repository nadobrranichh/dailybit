import type { NextFunction, Request, Response } from "express";
import prisma from "../config/database.js";

export async function getTodos(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const allowed = ["todo", "in progress", "done"] as const;
  type Status = (typeof allowed)[number];

  const raw = req.query.status;
  const status =
    typeof raw === "string" && (allowed as readonly string[]).includes(raw)
      ? (raw as Status)
      : undefined;

  const todos = await prisma.todo.findMany({
    where: { userId: req.user.id, ...(status && { status }) },
  });

  return res.json({ todos });
}

export async function createTodo(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.user) return res.status(401).json({ messsage: "Not authenticated" });
  const { title, description, status } = req.body;

  const created = await prisma.todo.create({
    data: { title, description, status, userId: req.user.id },
  });
  return res.status(201).json({ todo: created });
}

export async function updateTodo(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const todoId = req.params.id as string;
  const { title, description, status } = req.body;
  if (!title && !description && !status)
    return res.status(400).json({ message: "No data provided to update" });

  const todo = await prisma.todo.findUnique({ where: { id: todoId } });
  if (!todo) return res.status(404).json({ message: "Todo does not exist" });
  if (todo.userId !== req.user.id)
    return res.status(403).json({ message: "Todo belongs to another user" });

  const data: Record<string, string> = {};
  if (title) data.title = title;
  if (description) data.description = description;
  if (status) data.status = status;

  const updated = await prisma.todo.update({
    where: { id: todoId },
    data,
  });

  res.json({ todo: updated });
}

export async function deleteTodo(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const todoId = req.params.id as string;
  const todo = await prisma.todo.findUnique({ where: { id: todoId } });
  if (!todo) return res.status(404).json({ message: "Todo does not exist" });
  if (todo.userId !== req.user.id)
    return res.status(403).json({ message: "Todo belongs to another user" });

  await prisma.todo.delete({ where: { id: todoId } });
  res.json({
    message: "Todo deleted successfully",
    todoId,
  });
}
