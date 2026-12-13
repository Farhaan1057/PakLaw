import { Router } from "express";
import { body, param, query } from "express-validator";

import {
  searchLegalSections,
  getSectionHistory,
  createSectionVersion,
  getLegalCategories,
  getActSections,
  getLegalActs,
  getLegalSection,
  getSectionAsOfDate,
} from "../controllers/legal.controller.js";

import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/auth.middleware.js";

import { validateRequest } from "../middleware/validate-request.js";

const router = Router();

// Public legal library endpoints.
router.get("/categories", getLegalCategories);
router.get("/acts", getLegalActs);

router.get(
  "/acts/:id/sections",
  param("id").isInt({ min: 1 }),
  validateRequest,
  getActSections
);

router.get(
  "/sections/:id/as-of",
  param("id").isInt({ min: 1 }),
  query("date")
    .isISO8601()
    .withMessage("A valid date is required (YYYY-MM-DD)."),
  validateRequest,
  getSectionAsOfDate,
);

router.get(
  "/sections/:id",
  param("id").isInt({ min: 1 }),
  validateRequest,
  getLegalSection,
);

router.get("/search", searchLegalSections);

router.get(
  "/sections/:id/history",
  param("id").isInt({ min: 1 }),
  validateRequest,
  getSectionHistory,
);

router.post(
  "/sections/:id/versions",
  authenticateToken,
  authorizeRoles("admin"),
  [
    param("id").isInt({ min: 1 }),

    body("content")
      .isString()
      .trim()
      .isLength({ min: 10, max: 50000 })
      .withMessage("Section content must be between 10 and 50000 characters."),

    body("sourceName")
      .optional({ nullable: true })
      .isString()
      .isLength({ max: 255 }),

    body("sourceUrl")
      .optional({ nullable: true })
      .isURL({ require_protocol: true })
      .withMessage("Source URL must be a valid URL."),

    body("effectiveFrom")
      .optional({ nullable: true })
      .isISO8601()
      .withMessage("Effective date must be a valid date."),
  ],
  validateRequest,
  createSectionVersion,
);

export default router;
