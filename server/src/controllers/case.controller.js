
import pool from "../config/database.js";

const CASE_STATUSES = ["open", "in_progress", "closed"];

function formatCase(row, readOnly = false) {
  return {
    id: row.id,
    ownerId: row.owner_id,
    title: row.title,
    description: row.description,
    caseReference: row.case_reference,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    access: readOnly ? "read_only" : "owner",
  };
}

// List cases owned by the user and cases shared with them.
export async function getCases(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT
         c.*,
         CASE
           WHEN c.owner_id = $1 THEN FALSE
           ELSE TRUE
         END AS is_read_only
       FROM cases c
       WHERE c.owner_id = $1
          OR EXISTS (
            SELECT 1
            FROM case_shares cs
            WHERE cs.case_id = c.id
              AND cs.shared_with_user_id = $1
              AND cs.revoked_at IS NULL
          )
       ORDER BY c.updated_at DESC`,
      [req.user.id]
    );

    return res.status(200).json({
      success: true,
      data: {
        cases: result.rows.map((row) =>
          formatCase(row, row.is_read_only)
        ),
      },
    });
  } catch (error) {
    next(error);
  }
}

// Get one case if the user owns it or has active read-only access.
export async function getCaseById(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT
         c.*,
         CASE WHEN c.owner_id = $2 THEN FALSE ELSE TRUE END AS is_read_only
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
      [req.params.id, req.user.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or you do not have access to it.",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        case: formatCase(
          result.rows[0],
          result.rows[0].is_read_only
        ),
      },
    });
  } catch (error) {
    next(error);
  }
}

// Create a case for the authenticated user.
export async function createCase(req, res, next) {
  try {
    const title = req.body.title.trim();
    const description = req.body.description?.trim() || null;
    const caseReference = req.body.caseReference?.trim() || null;

    const result = await pool.query(
      `INSERT INTO cases
         (owner_id, title, description, case_reference)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, title, description, caseReference]
    );

    return res.status(201).json({
      success: true,
      message: "Case created successfully.",
      data: {
        case: formatCase(result.rows[0]),
      },
    });
  } catch (error) {
    next(error);
  }
}

// Update a case owned by the authenticated user.
export async function updateCase(req, res, next) {
  try {
    const { title, description, caseReference, status } = req.body;

    const updates = [];
    const values = [];
    let index = 1;

    if (title !== undefined) {
      updates.push(`title = $${index++}`);
      values.push(title.trim());
    }

    if (description !== undefined) {
      updates.push(`description = $${index++}`);
      values.push(description.trim() || null);
    }

    if (caseReference !== undefined) {
      updates.push(`case_reference = $${index++}`);
      values.push(caseReference.trim() || null);
    }

    if (status !== undefined) {
      updates.push(`status = $${index++}`);
      values.push(status);
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update.",
      });
    }

    updates.push("updated_at = NOW()");

    values.push(req.params.id, req.user.id);

    const result = await pool.query(
      `UPDATE cases
       SET ${updates.join(", ")}
       WHERE id = $${index++}
         AND owner_id = $${index}
       RETURNING *`,
      values
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or you do not own this case.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Case updated successfully.",
      data: {
        case: formatCase(result.rows[0]),
      },
    });
  } catch (error) {
    next(error);
  }
}

// Delete an owned case.
export async function deleteCase(req, res, next) {
  try {
    const result = await pool.query(
      `DELETE FROM cases
       WHERE id = $1
         AND owner_id = $2
       RETURNING id`,
      [req.params.id, req.user.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or you do not own this case.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Case deleted successfully.",
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(409).json({
        success: false,
        message:
          "This case has related records. Remove or manage those records before deleting the case.",
      });
    }

    next(error);
  }
}


// List the exact legal versions linked to a case.
export async function getCaseSections(req, res, next) {
  try {
    const access = await pool.query(
      `SELECT c.id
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
         )`,
      [req.params.id, req.user.id]
    );

    if (access.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or access denied.",
      });
    }

    const result = await pool.query(
      `SELECT
         cs.id AS case_section_id,
         cs.notes,
         cs.created_at AS linked_at,
         sv.id AS version_id,
         sv.version_number,
         sv.content,
         sv.source_name,
         sv.source_url,
         sv.effective_from,
         s.id AS section_id,
         s.section_number,
         s.heading,
         a.title AS act_title,
         u.full_name AS added_by_name
       FROM case_sections cs
       JOIN section_versions sv ON sv.id = cs.section_version_id
       JOIN sections s ON s.id = sv.section_id
       JOIN acts a ON a.id = s.act_id
       LEFT JOIN users u ON u.id = cs.added_by
       WHERE cs.case_id = $1
       ORDER BY cs.created_at DESC`,
      [req.params.id]
    );

    return res.status(200).json({
      success: true,
      data: {
        sections: result.rows,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Link a specific legal section version to an owned case.
export async function addCaseSection(req, res, next) {
  try {
    const { sectionVersionId, notes } = req.body;

    const ownership = await pool.query(
      `SELECT id
       FROM cases
       WHERE id = $1 AND owner_id = $2`,
      [req.params.id, req.user.id]
    );

    if (ownership.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or you do not own this case.",
      });
    }

    const version = await pool.query(
      "SELECT id FROM section_versions WHERE id = $1",
      [sectionVersionId]
    );

    if (version.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Legal section version not found.",
      });
    }

    const result = await pool.query(
      `INSERT INTO case_sections
         (case_id, section_version_id, added_by, notes)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [
        req.params.id,
        sectionVersionId,
        req.user.id,
        notes?.trim() || null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Legal section linked to case.",
      data: {
        caseSection: result.rows[0],
      },
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "This legal version is already linked to the case.",
      });
    }

    next(error);
  }
}

// Remove a linked legal version from an owned case.
export async function removeCaseSection(req, res, next) {
  try {
    const result = await pool.query(
      `DELETE FROM case_sections cs
       USING cases c
       WHERE cs.id = $1
         AND cs.case_id = c.id
         AND c.id = $2
         AND c.owner_id = $3
       RETURNING cs.id`,
      [
        req.params.caseSectionId,
        req.params.id,
        req.user.id,
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Linked section not found or you do not own this case.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Linked legal section removed.",
    });
  } catch (error) {
    next(error);
  }
}


/* CASE SHARING */

// Share an owned case with a lawyer using their email.
export async function shareCase(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();

    const ownership = await pool.query(
      `SELECT id
       FROM cases
       WHERE id = $1 AND owner_id = $2`,
      [req.params.id, req.user.id]
    );

    if (ownership.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or you do not own this case.",
      });
    }

    if (req.user.role !== "citizen") {
      return res.status(403).json({
        success: false,
        message: "Only citizens can share their cases with lawyers.",
      });
    }

    const lawyer = await pool.query(
      `SELECT id, full_name, email
       FROM users
       WHERE LOWER(email) = $1
         AND role = 'lawyer'`,
      [email]
    );

    if (lawyer.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "No registered lawyer was found with this email.",
      });
    }

    const lawyerId = lawyer.rows[0].id;

    if (String(lawyerId) === String(req.user.id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot share a case with yourself.",
      });
    }

    // Reactivate an existing share if one was previously revoked.
    const existing = await pool.query(
      `UPDATE case_shares
       SET permission = 'read_only',
           revoked_at = NULL
       WHERE case_id = $1
         AND shared_with_user_id = $2
       RETURNING id`,
      [req.params.id, lawyerId]
    );

    let share;

    if (existing.rowCount > 0) {
      share = existing.rows[0];
    } else {
      const inserted = await pool.query(
        `INSERT INTO case_shares
           (case_id, shared_with_user_id, permission)
         VALUES ($1, $2, 'read_only')
         RETURNING id`,
        [req.params.id, lawyerId]
      );

      share = inserted.rows[0];
    }

    return res.status(201).json({
      success: true,
      message: "Case shared with lawyer successfully.",
      data: {
        share: {
          id: share.id,
          lawyer: lawyer.rows[0],
          permission: "read_only",
        },
      },
    });
  } catch (error) {
    next(error);
  }
}

// List lawyers who have access to an owned case.
export async function getCaseShares(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT
         cs.id AS share_id,
         cs.permission,
         cs.created_at,
         u.id AS lawyer_id,
         u.full_name AS lawyer_name,
         u.email AS lawyer_email
       FROM case_shares cs
       JOIN cases c ON c.id = cs.case_id
       JOIN users u ON u.id = cs.shared_with_user_id
       WHERE cs.case_id = $1
         AND c.owner_id = $2
         AND cs.revoked_at IS NULL
       ORDER BY cs.created_at DESC`,
      [req.params.id, req.user.id]
    );

    const ownership = await pool.query(
      `SELECT id FROM cases
       WHERE id = $1 AND owner_id = $2`,
      [req.params.id, req.user.id]
    );

    if (ownership.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Case not found or you do not own this case.",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        shares: result.rows,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Revoke a lawyer's access to an owned case.
export async function revokeCaseShare(req, res, next) {
  try {
    const result = await pool.query(
      `UPDATE case_shares cs
       SET revoked_at = NOW()
       FROM cases c
       WHERE cs.id = $1
         AND cs.case_id = c.id
         AND c.id = $2
         AND c.owner_id = $3
         AND cs.revoked_at IS NULL
       RETURNING cs.id`,
      [
        req.params.shareId,
        req.params.id,
        req.user.id,
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Active case share not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Lawyer access revoked successfully.",
    });
  } catch (error) {
    next(error);
  }
}
