
import { Router } from "express";
import { body } from "express-validator";
import rateLimit from "express-rate-limit";

import {
  register,
  login,
  adminLogin,
  getCurrentUser,
} from "../controllers/auth.controller.js";

import {
  authenticateToken,
} from "../middleware/auth.middleware.js";

import {
  validateRequest,
} from "../middleware/validate-request.js";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again later.",
  },
});

const registrationValidation = [
  body("fullName")
    .trim()
    .isLength({ min: 2, max: 150 })
    .withMessage("Name must be between 2 and 150 characters."),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address."),

  body("password")
    .isLength({ min: 8, max: 72 })
    .withMessage("Password must be between 8 and 72 characters."),

  body("role")
    .optional()
    .isIn(["citizen", "lawyer"])
    .withMessage("Role must be citizen or lawyer."),
];

const loginValidation = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email address."),

  body("password")
    .notEmpty()
    .withMessage("Password is required."),
];

router.post(
  "/register",
  authLimiter,
  registrationValidation,
  validateRequest,
  register
);

router.post(
  "/login",
  authLimiter,
  loginValidation,
  validateRequest,
  login
);

router.post(
  "/admin/login",
  authLimiter,
  loginValidation,
  validateRequest,
  adminLogin
);

router.get(
  "/me",
  authenticateToken,
  getCurrentUser
);

export default router;
