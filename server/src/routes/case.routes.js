import { Router } from "express";
import { body, param } from "express-validator";

import {
  getCases,
  getCaseById,
  createCase,
  shareCase,
  getCaseShares,
  revokeCaseShare,
  updateCase,
  deleteCase,
} from "../controllers/case.controller.js";

import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/auth.middleware.js";

import { validateRequest } from "../middleware/validate-request.js";

import {
  getCaseSections,
  addCaseSection,
  removeCaseSection,
} from "../controllers/case.controller.js";

const router = Router();

const caseIdValidation = [
  param("id").isInt({ min: 1 }).withMessage("Invalid case ID."),
];

const createValidation = [
  body("title")
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage("Case title must be between 3 and 200 characters."),

  body("description")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 10000 })
    .withMessage("Description cannot exceed 10000 characters."),

  body("caseReference")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 100 })
    .withMessage("Case reference cannot exceed 100 characters."),
];

const updateValidation = [
  body("title")
    .optional()
    .trim()
    .isLength({ min: 3, max: 200 })
    .withMessage("Case title must be between 3 and 200 characters."),

  body("description")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 10000 })
    .withMessage("Description cannot exceed 10000 characters."),

  body("caseReference")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 100 })
    .withMessage("Case reference cannot exceed 100 characters."),

  body("status")
    .optional()
    .isIn(["open", "in_progress", "closed"])
    .withMessage("Status must be open, in_progress, or closed."),
];

router.use(authenticateToken);
router.use(authorizeRoles("citizen", "lawyer"));

// GET /api/cases
router.get("/", getCases);

// POST /api/cases
router.post("/", createValidation, validateRequest, createCase);

// GET /api/cases/:id
router.get("/:id", caseIdValidation, validateRequest, getCaseById);

// PATCH /api/cases/:id
router.patch(
  "/:id",
  caseIdValidation,
  updateValidation,
  validateRequest,
  updateCase,
);

// DELETE /api/cases/:id
router.delete("/:id", caseIdValidation, validateRequest, deleteCase);

// View legal sections linked to a case.
router.get("/:id/sections", caseIdValidation, validateRequest, getCaseSections);

// Link a legal section version to an owned case.
router.post(
  "/:id/sections",
  caseIdValidation,
  body("sectionVersionId")
    .isInt({ min: 1 })
    .withMessage("A valid legal section version is required."),
  body("notes")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 2000 })
    .withMessage("Notes cannot exceed 2000 characters."),
  validateRequest,
  addCaseSection,
);

// Remove a linked legal section.
router.delete(
  "/:id/sections/:caseSectionId",
  caseIdValidation,
  param("caseSectionId")
    .isInt({ min: 1 })
    .withMessage("Invalid linked section ID."),
  validateRequest,
  removeCaseSection,
);

// Share a case with a lawyer.
router.post(
  "/:id/shares",
  caseIdValidation,
  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid lawyer email address."),
  validateRequest,
  shareCase
);

// List lawyers with active access.
router.get(
  "/:id/shares",
  caseIdValidation,
  validateRequest,
  getCaseShares
);

// Revoke a lawyer's access.
router.delete(
  "/:id/shares/:shareId",
  caseIdValidation,
  param("shareId")
    .isInt({ min: 1 })
    .withMessage("Invalid share ID."),
  validateRequest,
  revokeCaseShare
);

export default router;
