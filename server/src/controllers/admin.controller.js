
import pool from "../config/database.js";

function makeSlug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function handleConstraintError(res, error, message) {
  if (error.code === "23505") {
    res.status(409).json({
      success: false,
      message: "A record with this unique value already exists.",
    });
    return true;
  }

  if (error.code === "23503") {
    res.status(409).json({
      success: false,
      message:
        message ||
        "This record is linked to other records and cannot be changed or deleted.",
    });
    return true;
  }

  return false;
}

export async function getAdminDashboard(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT
        (SELECT COUNT(*)::int FROM users) AS users,
        (SELECT COUNT(*)::int FROM categories) AS categories,
        (SELECT COUNT(*)::int FROM acts) AS acts,
        (SELECT COUNT(*)::int FROM sections) AS sections,
        (SELECT COUNT(*)::int FROM section_versions) AS versions,
        (SELECT COUNT(*)::int FROM cases) AS cases,
        (SELECT COUNT(*)::int FROM documents) AS documents
    `);

    res.json({
      success: true,
      data: { statistics: result.rows[0] },
    });
  } catch (error) {
    next(error);
  }
}

/* USERS */


export async function getAdminUsers(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT id, full_name, email, role, created_at,
             is_active, deleted_at
      FROM users
      ORDER BY created_at DESC
      LIMIT 500
    `);

    res.json({
      success: true,
      data: { users: result.rows },
    });
  } catch (error) {
    next(error);
  }
}

/* CASES */

export async function getAdminCases(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT
        c.id,
        c.title,
        c.case_reference,
        c.status,
        c.created_at,
        c.updated_at,
        u.full_name AS owner_name,
        u.email AS owner_email
      FROM cases c
      JOIN users u ON u.id = c.owner_id
      ORDER BY c.updated_at DESC
      LIMIT 500
    `);

    res.json({
      success: true,
      data: { cases: result.rows },
    });
  } catch (error) {
    next(error);
  }
}

/* CATEGORIES */

export async function getAdminCategories(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT c.id, c.name, c.slug, c.description,
             COUNT(DISTINCT s.id)::int AS section_count
      FROM categories c
      LEFT JOIN sections s ON s.category_id = c.id
      GROUP BY c.id
      ORDER BY c.name
    `);

    res.json({
      success: true,
      data: { categories: result.rows },
    });
  } catch (error) {
    next(error);
  }
}

export async function createAdminCategory(req, res, next) {
  try {
    const name = req.body.name.trim();
    const slug = makeSlug(req.body.slug?.trim() || name);

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid category name.",
      });
    }

    const result = await pool.query(
      `INSERT INTO categories (name, slug, description)
       VALUES ($1, $2, $3)
       RETURNING id, name, slug, description`,
      [name, slug, req.body.description?.trim() || null]
    );

    res.status(201).json({
      success: true,
      message: "Category created successfully.",
      data: { category: result.rows[0] },
    });
  } catch (error) {
    if (handleConstraintError(res, error)) return;
    next(error);
  }
}

export async function updateAdminCategory(req, res, next) {
  try {
    const name = req.body.name.trim();
    const slug = makeSlug(req.body.slug?.trim() || name);

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid category name.",
      });
    }

    const result = await pool.query(
      `UPDATE categories
       SET name = $1, slug = $2, description = $3
       WHERE id = $4
       RETURNING id, name, slug, description`,
      [name, slug, req.body.description?.trim() || null, req.params.id]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    res.json({
      success: true,
      message: "Category updated successfully.",
      data: { category: result.rows[0] },
    });
  } catch (error) {
    if (handleConstraintError(res, error)) return;
    next(error);
  }
}

export async function deleteAdminCategory(req, res, next) {
  try {
    const dependencies = await pool.query(
      "SELECT COUNT(*)::int AS count FROM sections WHERE category_id = $1",
      [req.params.id]
    );

    if (dependencies.rows[0].count > 0) {
      return res.status(409).json({
        success: false,
        message:
          "This category is assigned to legal sections. Reassign those sections before deleting it.",
      });
    }

    const result = await pool.query(
      "DELETE FROM categories WHERE id = $1 RETURNING id",
      [req.params.id]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    res.json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    if (
      handleConstraintError(
        res,
        error,
        "This category is assigned to legal sections. Reassign those sections before deleting it."
      )
    ) {
      return;
    }

    next(error);
  }
}

/* LEGAL ACTS */

export async function getAdminActs(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT a.id, a.title, a.short_title, a.act_year, a.jurisdiction,
             a.source_name, a.source_url,
             COUNT(DISTINCT s.id)::int AS section_count
      FROM acts a
      LEFT JOIN sections s ON s.act_id = a.id
      GROUP BY a.id
      ORDER BY a.act_year DESC NULLS LAST, a.title
    `);

    res.json({
      success: true,
      data: { acts: result.rows },
    });
  } catch (error) {
    next(error);
  }
}

export async function createAdminAct(req, res, next) {
  try {
    const result = await pool.query(
      `INSERT INTO acts
         (title, short_title, act_year, jurisdiction, source_name, source_url)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, title, short_title, act_year, jurisdiction, source_name, source_url`,
      [
        req.body.title.trim(),
        req.body.shortTitle?.trim() || null,
        req.body.actYear ?? null,
        req.body.jurisdiction?.trim() || null,
        req.body.sourceName?.trim() || null,
        req.body.sourceUrl?.trim() || null,
      ]
    );

    res.status(201).json({
      success: true,
      message: "Legal act created successfully.",
      data: { act: result.rows[0] },
    });
  } catch (error) {
    if (handleConstraintError(res, error)) return;
    next(error);
  }
}

export async function updateAdminAct(req, res, next) {
  try {
    const result = await pool.query(
      `UPDATE acts
       SET title = $1, short_title = $2, act_year = $3,
           jurisdiction = $4, source_name = $5, source_url = $6
       WHERE id = $7
       RETURNING id, title, short_title, act_year, jurisdiction, source_name, source_url`,
      [
        req.body.title.trim(),
        req.body.shortTitle?.trim() || null,
        req.body.actYear ?? null,
        req.body.jurisdiction?.trim() || null,
        req.body.sourceName?.trim() || null,
        req.body.sourceUrl?.trim() || null,
        req.params.id,
      ]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        success: false,
        message: "Legal act not found.",
      });
    }

    res.json({
      success: true,
      message: "Legal act updated successfully.",
      data: { act: result.rows[0] },
    });
  } catch (error) {
    if (handleConstraintError(res, error)) return;
    next(error);
  }
}

export async function deleteAdminAct(req, res, next) {
  try {
    const dependencies = await pool.query(
      "SELECT COUNT(*)::int AS count FROM sections WHERE act_id = $1",
      [req.params.id]
    );

    if (dependencies.rows[0].count > 0) {
      return res.status(409).json({
        success: false,
        message:
          "This act contains legal sections. Remove or reassign those sections before deleting it.",
      });
    }

    const result = await pool.query(
      "DELETE FROM acts WHERE id = $1 RETURNING id",
      [req.params.id]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        success: false,
        message: "Legal act not found.",
      });
    }

    res.json({
      success: true,
      message: "Legal act deleted successfully.",
    });
  } catch (error) {
    if (
      handleConstraintError(
        res,
        error,
        "This act contains legal sections or linked records. Remove or reassign those records before deleting it."
      )
    ) {
      return;
    }

    next(error);
  }
}

/* LEGAL SECTIONS */

export async function getAdminSections(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT
        s.id, s.act_id, s.category_id, s.section_number, s.heading,
        a.title AS act_title,
        c.name AS category_name,
        sv.id AS current_version_id,
        sv.version_number AS current_version_number,
        sv.effective_from AS current_effective_from,
        CASE WHEN sv.id IS NULL THEN FALSE ELSE TRUE END AS has_current_version
      FROM sections s
      JOIN acts a ON a.id = s.act_id
      LEFT JOIN categories c ON c.id = s.category_id
      LEFT JOIN section_versions sv
        ON sv.section_id = s.id AND sv.is_current = TRUE
      ORDER BY a.title, s.section_number
      LIMIT 2000
    `);

    res.json({
      success: true,
      data: { sections: result.rows },
    });
  } catch (error) {
    next(error);
  }
}

export async function createAdminSection(req, res, next) {
  try {
    const result = await pool.query(
      `INSERT INTO sections (act_id, category_id, section_number, heading)
       VALUES ($1, $2, $3, $4)
       RETURNING id, act_id, category_id, section_number, heading`,
      [
        req.body.actId,
        req.body.categoryId ?? null,
        req.body.sectionNumber.trim(),
        req.body.heading.trim(),
      ]
    );

    res.status(201).json({
      success: true,
      message: "Section created. Add its legal text using Add version.",
      data: { section: result.rows[0] },
    });
  } catch (error) {
    if (handleConstraintError(res, error)) return;
    next(error);
  }
}

export async function updateAdminSection(req, res, next) {
  try {
    const result = await pool.query(
      `UPDATE sections
       SET act_id = $1, category_id = $2, section_number = $3, heading = $4
       WHERE id = $5
       RETURNING id, act_id, category_id, section_number, heading`,
      [
        req.body.actId,
        req.body.categoryId ?? null,
        req.body.sectionNumber.trim(),
        req.body.heading.trim(),
        req.params.id,
      ]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        success: false,
        message: "Legal section not found.",
      });
    }

    res.json({
      success: true,
      message: "Section updated successfully.",
      data: { section: result.rows[0] },
    });
  } catch (error) {
    if (handleConstraintError(res, error)) return;
    next(error);
  }
}

export async function deleteAdminSection(req, res, next) {
  try {
    const dependencies = await pool.query(
      `SELECT
         (SELECT COUNT(*)::int FROM section_versions WHERE section_id = $1) AS versions,
         (SELECT COUNT(*)::int FROM case_sections cs
          JOIN section_versions sv ON sv.id = cs.section_version_id
          WHERE sv.section_id = $1) AS case_links`,
      [req.params.id]
    );

    if (
      dependencies.rows[0].versions > 0 ||
      dependencies.rows[0].case_links > 0
    ) {
      return res.status(409).json({
        success: false,
        message:
          "This section has version history or is linked to a case. It cannot be deleted because PakLaw preserves legal history and case references.",
      });
    }

    const result = await pool.query(
      "DELETE FROM sections WHERE id = $1 RETURNING id",
      [req.params.id]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        success: false,
        message: "Legal section not found.",
      });
    }

    res.json({
      success: true,
      message: "Legal section deleted successfully.",
    });
  } catch (error) {
    if (
      handleConstraintError(
        res,
        error,
        "This section has version history or is linked to a case. It cannot be deleted until those records are removed."
      )
    ) {
      return;
    }

    next(error);
  }
}

/* USER ROLE MANAGEMENT */

export async function updateAdminUserRole(req, res, next) {
  try {
    const userId = Number(req.params.id);
    const { role } = req.body;

    if (userId === Number(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "You cannot change your own role.",
      });
    }

    if (!["citizen", "lawyer"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Only citizen and lawyer roles are allowed.",
      });
    }

    const result = await pool.query(
      `UPDATE users
       SET role = $1, updated_at = NOW()
       WHERE id = $2
         AND role IN ('citizen', 'lawyer')
       RETURNING id, full_name, email, role, created_at`,
      [role, userId]
    );

    if (result.rowCount === 0) {
      const existingUser = await pool.query(
        "SELECT id, role FROM users WHERE id = $1",
        [userId]
      );

      if (existingUser.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "Administrator accounts cannot be modified here.",
      });
    }

    return res.json({
      success: true,
      message: "User role updated successfully.",
      data: { user: result.rows[0] },
    });
  } catch (error) {
    next(error);
  }
}


/* USER ACCOUNT STATUS */

export async function updateAdminUserStatus(req, res, next) {
  try {
    const userId = Number(req.params.id);
    const { is_active } = req.body;

    if (userId === Number(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "You cannot deactivate your own account.",
      });
    }

    if (typeof is_active !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Account status must be true or false.",
      });
    }

    const result = await pool.query(
      `UPDATE users
       SET is_active = $1, updated_at = NOW()
       WHERE id = $2
         AND role IN ('citizen', 'lawyer')
         AND deleted_at IS NULL
       RETURNING id, full_name, email, role, is_active, deleted_at`,
      [is_active, userId]
    );

    if (!result.rowCount) {
      const existing = await pool.query(
        "SELECT id, role, deleted_at FROM users WHERE id = $1",
        [userId]
      );

      if (!existing.rowCount) {
        return res.status(404).json({
          success: false,
          message: "User not found.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "This account cannot be modified.",
      });
    }

    return res.json({
      success: true,
      message: is_active
        ? "User account activated successfully."
        : "User account deactivated successfully.",
      data: { user: result.rows[0] },
    });
  } catch (error) {
    next(error);
  }
}

/* SAFE USER REMOVAL */

export async function removeAdminUser(req, res, next) {
  try {
    const userId = Number(req.params.id);

    if (userId === Number(req.user.id)) {
      return res.status(403).json({
        success: false,
        message: "You cannot remove your own account.",
      });
    }

    const result = await pool.query(
      `UPDATE users
       SET full_name = 'Removed User',
           email = 'removed-user-' || id || '@deleted.invalid',
           password_hash = '',
           is_active = FALSE,
           deleted_at = NOW(),
           updated_at = NOW()
       WHERE id = $1
         AND role IN ('citizen', 'lawyer')
         AND deleted_at IS NULL
       RETURNING id`,
      [userId]
    );

    if (!result.rowCount) {
      const existing = await pool.query(
        "SELECT id FROM users WHERE id = $1",
        [userId]
      );

      if (!existing.rowCount) {
        return res.status(404).json({
          success: false,
          message: "User not found.",
        });
      }

      return res.status(403).json({
        success: false,
        message: "This account cannot be removed.",
      });
    }

    return res.json({
      success: true,
      message: "User account removed. Existing case and document records have been preserved.",
    });
  } catch (error) {
    next(error);
  }
}
