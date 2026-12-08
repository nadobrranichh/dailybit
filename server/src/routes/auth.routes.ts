import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import { body } from "express-validator";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.post(
  "/login",
  body("email").isEmail(),
  body("password").isLength({ min: 8 }),
  validate,
  login,
);

router.post(
  "/register",
  body("email").isEmail(),
  body("name").isLength({ min: 2 }),
  body("password").isLength({ min: 8 }),
  body("repeatPassword")
    .custom((value, { req }) => value === req.body.password)
    .withMessage("Passwords do not match"),
  validate,
  register,
);

export default router;
