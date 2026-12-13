
import { Router } from "express";
import { body, param } from "express-validator";

import {
  getAdminDashboard,
  getAdminUsers,
  getAdminCases,
  getAdminCategories,
  createAdminCategory,
  updateAdminCategory,
  deleteAdminCategory,
  getAdminActs,
  createAdminAct,
  updateAdminAct,
  deleteAdminAct,
  getAdminSections,
  createAdminSection,
  updateAdminSection,
  deleteAdminSection,
  updateAdminUserRole,
  updateAdminUserStatus,
removeAdminUser,
} from "../controllers/admin.controller.js";

import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/auth.middleware.js";

import { validateRequest } from "../middleware/validate-request.js";

const router = Router();

/* All admin endpoints require an authenticated administrator. */
router.use(authenticateToken, authorizeRoles("admin"));

const idValidation = [
  param("id").isInt({ min: 1 }).withMessage("Invalid record ID."),
];

const categoryValidation = [
  body("name")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Category name must be between 2 and 100 characters."),
  body("slug").optional({ nullable: true }).isString().isLength({ max: 120 }),
  body("description")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 1000 }),
];

const actValidation = [
  body("title")
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage("Act title must be between 2 and 255 characters."),
  body("shortTitle")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 100 }),
  body("actYear")
    .optional({ nullable: true })
    .isInt({ min: 1000, max: 3000 }),
  body("jurisdiction")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 150 }),
  body("sourceName")
    .optional({ nullable: true })
    .isString()
    .isLength({ max: 255 }),
  body("sourceUrl")
    .optional({ nullable: true })
    .isURL({ require_protocol: true }),
];

const sectionValidation = [
  body("actId")
    .isInt({ min: 1 })
    .withMessage("Select a valid legal act."),
  body("categoryId").optional({ nullable: true }).isInt({ min: 1 }),
  body("sectionNumber")
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage("Section number is required."),
  body("heading")
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage("Section heading is required."),
];

router.patch(
  "/users/:id/role",
  [
    param("id").isInt({ min: 1 }).withMessage("Invalid user ID."),
    body("role")
      .isIn(["citizen", "lawyer"])
      .withMessage("Role must be citizen or lawyer."),
  ],
  validateRequest,
  updateAdminUserRole
);

router.patch(
  "/users/:id/status",
  [
    param("id").isInt({ min: 1 }).withMessage("Invalid user ID."),
    body("is_active")
      .isBoolean()
      .withMessage("Account status must be true or false."),
  ],
  validateRequest,
  updateAdminUserStatus
);

router.delete(
  "/users/:id",
  [
    param("id").isInt({ min: 1 }).withMessage("Invalid user ID."),
  ],
  validateRequest,
  removeAdminUser
);

/* DASHBOARD */

router.get("/dashboard", getAdminDashboard);

/* USERS AND CASES - READ ONLY */

router.get("/users", getAdminUsers);
router.get("/cases", getAdminCases);

/* CATEGORIES */

router.get("/categories", getAdminCategories);

router.post(
  "/categories",
  categoryValidation,
  validateRequest,
  createAdminCategory
);

router.patch(
  "/categories/:id",
  idValidation,
  categoryValidation,
  validateRequest,
  updateAdminCategory
);

router.delete(
  "/categories/:id",
  idValidation,
  validateRequest,
  deleteAdminCategory
);

/* LEGAL ACTS */

router.get("/acts", getAdminActs);

router.post(
  "/acts",
  actValidation,
  validateRequest,
  createAdminAct
);

router.patch(
  "/acts/:id",
  idValidation,
  actValidation,
  validateRequest,
  updateAdminAct
);

router.delete(
  "/acts/:id",
  idValidation,
  validateRequest,
  deleteAdminAct
);

/* LEGAL SECTIONS */

router.get("/sections", getAdminSections);

router.post(
  "/sections",
  sectionValidation,
  validateRequest,
  createAdminSection
);

router.patch(
  "/sections/:id",
  idValidation,
  sectionValidation,
  validateRequest,
  updateAdminSection
);

router.delete(
  "/sections/:id",
  idValidation,
  validateRequest,
  deleteAdminSection
);

export default router;
