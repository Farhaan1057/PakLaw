
import { Router } from "express";
import { param } from "express-validator";

import {
  getCaseDocuments,
  uploadCaseDocument,
  viewCaseDocument,
  downloadCaseDocument,
  deleteCaseDocument,
} from "../controllers/document.controller.js";

import { uploadPdf } from "../middleware/document-upload.js";

import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/auth.middleware.js";

import { validateRequest } from "../middleware/validate-request.js";

const router = Router({ mergeParams: true });

router.use(authenticateToken);
router.use(authorizeRoles("citizen", "lawyer"));

const documentIdValidation = [
  param("documentId")
    .isInt({ min: 1 })
    .withMessage("Invalid document ID."),
];

router.get("/", getCaseDocuments);

router.post("/", uploadPdf, uploadCaseDocument);

router.get(
  "/:documentId/view",
  documentIdValidation,
  validateRequest,
  viewCaseDocument
);

router.get(
  "/:documentId/download",
  documentIdValidation,
  validateRequest,
  downloadCaseDocument
);

router.delete(
  "/:documentId",
  documentIdValidation,
  validateRequest,
  deleteCaseDocument
);

export default router;
