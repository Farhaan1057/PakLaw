
import pool from "../config/database.js";
import fs from "fs";
import path from "path";
import { uploadDirectory } from "../middleware/document-upload.js";

async function getCaseAccess(caseId, userId) {
  const result = await pool.query(
    `SELECT
       c.id,
       c.owner_id,
       CASE WHEN c.owner_id = $2 THEN TRUE ELSE FALSE END AS is_owner
     FROM cases c
     WHERE c.id = $1
       AND (
         c.owner_id = $2
         OR EXISTS (
           SELECT 1
           FROM case_shares cs
           WHERE cs.case_id = c.id
             AND cs.shared_with_user_id = $2
             AND cs.revoked_at IS NULL
         )
       )
     LIMIT 1`,
    [caseId, userId]
  );

  return result.rows[0] || null;
}

async function getDocument(caseId, documentId) {
  const result = await pool.query(
    `SELECT d.*
     FROM documents d
     WHERE d.case_id = $1 AND d.id = $2`,
    [caseId, documentId]
  );

  return result.rows[0] || null;
}

function getStoragePath(storageKey) {
  return path.join(uploadDirectory, path.basename(storageKey));
}

// List documents visible to the owner or an active shared lawyer.
export async function getCaseDocuments(req, res, next) {
  try {
    const access = await getCaseAccess(req.params.id, req.user.id);

    if (!access) {
      return res.status(404).json({
        success: false,
        message: "Case not found or access denied.",
      });
    }

    const result = await pool.query(
      `SELECT
         d.id,
         d.case_id,
         d.uploaded_by,
         d.original_filename,
         d.mime_type,
         d.file_size,
         d.created_at,
         u.full_name AS uploaded_by_name
       FROM documents d
       LEFT JOIN users u ON u.id = d.uploaded_by
       WHERE d.case_id = $1
       ORDER BY d.created_at DESC`,
      [req.params.id]
    );

    return res.status(200).json({
      success: true,
      data: {
        documents: result.rows,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Upload a PDF. Only the case owner may upload.
export async function uploadCaseDocument(req, res, next) {
  let uploadedPath;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Select a PDF document to upload.",
      });
    }

    uploadedPath = req.file.path;

    const access = await getCaseAccess(req.params.id, req.user.id);

    if (!access || !access.is_owner) {
      await fs.promises.unlink(uploadedPath).catch(() => {});

      return res.status(403).json({
        success: false,
        message: "Only the case owner can upload documents.",
      });
    }

    // Verify the actual file signature, not just its extension or MIME type.
    const handle = await fs.promises.open(uploadedPath, "r");
    const header = Buffer.alloc(5);

    try {
      await handle.read(header, 0, 5, 0);
    } finally {
      await handle.close();
    }

    if (header.toString("ascii") !== "%PDF-") {
      await fs.promises.unlink(uploadedPath).catch(() => {});

      return res.status(400).json({
        success: false,
        message: "The uploaded file is not a valid PDF.",
      });
    }

    const result = await pool.query(
      `INSERT INTO documents
         (case_id, uploaded_by, original_filename, storage_key, mime_type, file_size)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING
         id, case_id, uploaded_by, original_filename,
         mime_type, file_size, created_at`,
      [
        req.params.id,
        req.user.id,
        path.basename(req.file.originalname),
        req.file.filename,
        "application/pdf",
        req.file.size,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Document uploaded successfully.",
      data: {
        document: result.rows[0],
      },
    });
  } catch (error) {
    if (uploadedPath) {
      await fs.promises.unlink(uploadedPath).catch(() => {});
    }

    next(error);
  }
}

// View or download a document. Active shared lawyers have read access.
async function sendDocument(req, res, next, download) {
  try {
    const access = await getCaseAccess(req.params.id, req.user.id);

    if (!access) {
      return res.status(404).json({
        success: false,
        message: "Case not found or access denied.",
      });
    }

    const document = await getDocument(
      req.params.id,
      req.params.documentId
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    const filePath = getStoragePath(document.storage_key);

    try {
      await fs.promises.access(filePath, fs.constants.R_OK);
    } catch {
      return res.status(404).json({
        success: false,
        message: "Document file could not be found.",
      });
    }

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `${download ? "attachment" : "inline"}; filename="document.pdf"`
    );
    res.setHeader("X-Content-Type-Options", "nosniff");

    const stream = fs.createReadStream(filePath);

    stream.on("error", (error) => {
      if (!res.headersSent) {
        next(error);
      } else {
        res.destroy(error);
      }
    });

    stream.pipe(res);
  } catch (error) {
    next(error);
  }
}

export async function viewCaseDocument(req, res, next) {
  return sendDocument(req, res, next, false);
}

export async function downloadCaseDocument(req, res, next) {
  return sendDocument(req, res, next, true);
}

// Delete a document. Only the case owner may delete.
export async function deleteCaseDocument(req, res, next) {
  try {
    const access = await getCaseAccess(req.params.id, req.user.id);

    if (!access || !access.is_owner) {
      return res.status(403).json({
        success: false,
        message: "Only the case owner can delete documents.",
      });
    }

    const document = await getDocument(
      req.params.id,
      req.params.documentId
    );

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found.",
      });
    }

    await pool.query(
      "DELETE FROM documents WHERE id = $1 AND case_id = $2",
      [req.params.documentId, req.params.id]
    );

    await fs.promises
      .unlink(getStoragePath(document.storage_key))
      .catch((error) => {
        if (error.code !== "ENOENT") {
          console.error("Could not remove document file:", error.message);
        }
      });

    return res.status(200).json({
      success: true,
      message: "Document deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
}
