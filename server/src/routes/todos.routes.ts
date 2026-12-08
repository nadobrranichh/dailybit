import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../controllers/todos.controller.js";
import { body, param, query } from "express-validator";
import { validate } from "../middleware/validate.middleware.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", authenticateToken, getTodos);

router.post(
  "/",
  authenticateToken,
  query("status").optional().isIn(["todo", "in progress", "done"]),
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").optional().isString(),
  body("status").isIn(["todo", "in progress", "done"]),
  validate,
  createTodo,
);

router.patch(
  "/:id",
  authenticateToken,
  param("id").isUUID(),
  body("title").optional().trim().notEmpty().withMessage("Title is required"),
  body("description").optional().optional().isString(),
  body("status").optional().isIn(["todo", "in progress", "done"]),
  validate,
  updateTodo,
);

router.delete(
  "/:id",
  authenticateToken,
  param("id").isUUID(),
  validate,
  deleteTodo,
);

export default router;
