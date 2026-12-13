
import pool from "../config/database.js";


// Search current legal section versions with relevance ranking and filters.
export async function searchLegalSections(req, res, next) {
  try {
    const query = req.query.q?.trim();

    const actId = req.query.actId
      ? Number(req.query.actId)
      : null;

    const categoryId = req.query.categoryId
      ? Number(req.query.categoryId)
      : null;

    if (!query || query.length < 2 || query.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Search query must contain 2 to 150 characters.",
      });
    }

    if (
      (actId !== null && (!Number.isInteger(actId) || actId <= 0)) ||
      (categoryId !== null &&
        (!Number.isInteger(categoryId) || categoryId <= 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid act or category filter.",
      });
    }

    const result = await pool.query(
      `WITH search_query AS (
         SELECT websearch_to_tsquery('english', $1) AS value
       )
       SELECT
         s.id AS section_id,
         s.section_number,
         s.heading,
         a.id AS act_id,
         a.title AS act_title,
         a.short_title,
         c.id AS category_id,
         c.name AS category_name,
         sv.id AS version_id,
         sv.version_number,
         sv.content,
         sv.source_name,
         sv.source_url,
         sv.effective_from,

         ts_rank(
           setweight(
             to_tsvector('english', COALESCE(s.heading, '')),
             'A'
           ) ||
           setweight(
             CASE
               WHEN sv.content NOT LIKE 'METADATA-ONLY RECORD%'
               THEN to_tsvector('english', COALESCE(sv.content, ''))
               ELSE ''::tsvector
             END,
             'B'
           ),
           search_query.value
         ) AS relevance

       FROM sections s
       JOIN acts a ON a.id = s.act_id
       LEFT JOIN categories c ON c.id = s.category_id
       JOIN section_versions sv
         ON sv.section_id = s.id
        AND sv.is_current = TRUE
       CROSS JOIN search_query

       WHERE
         (
           s.section_number ILIKE '%' || $1 || '%'
           OR s.heading ILIKE '%' || $1 || '%'
           OR a.title ILIKE '%' || $1 || '%'
           OR COALESCE(c.name, '') ILIKE '%' || $1 || '%'
           OR (
             sv.content NOT LIKE 'METADATA-ONLY RECORD%'
             AND to_tsvector('english', sv.content)
                 @@ search_query.value
           )
         )
         AND ($2::int IS NULL OR a.id = $2)
         AND ($3::int IS NULL OR c.id = $3)

       ORDER BY
         CASE
           WHEN s.section_number ILIKE $1 THEN 0
           WHEN s.section_number ILIKE $1 || '%' THEN 1
           WHEN s.heading ILIKE '%' || $1 || '%' THEN 2
           ELSE 3
         END,
         relevance DESC,
         s.section_number

       LIMIT 50`,
      [query, actId, categoryId]
    );

    return res.status(200).json({
      success: true,
      data: {
        results: result.rows,
        count: result.rowCount,
      },
    });
  } catch (error) {
    next(error);
  }
}


// Retrieve the complete version history of a legal section.
export async function getSectionHistory(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT
         sv.id,
         sv.section_id,
         sv.version_number,
         sv.content,
         sv.source_name,
         sv.source_url,
         sv.effective_from,
         sv.is_current,
         sv.created_at,
         u.full_name AS created_by_name
       FROM section_versions sv
       LEFT JOIN users u ON u.id = sv.created_by
       WHERE sv.section_id = $1
       ORDER BY sv.version_number DESC`,
      [req.params.id]
    );

    if (result.rowCount === 0) {
      const section = await pool.query(
        "SELECT id FROM sections WHERE id = $1",
        [req.params.id]
      );

      if (section.rowCount === 0) {
        return res.status(404).json({
          success: false,
          message: "Legal section not found.",
        });
      }
    }

    return res.status(200).json({
      success: true,
      data: {
        versions: result.rows,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Admin creates a new version while preserving the old version history.
export async function createSectionVersion(req, res, next) {
  const client = await pool.connect();

  try {
    const sectionId = Number(req.params.id);
    const {
      content,
      sourceName,
      sourceUrl,
      effectiveFrom,
    } = req.body;

    await client.query("BEGIN");

    const section = await client.query(
      `SELECT id
       FROM sections
       WHERE id = $1
       FOR UPDATE`,
      [sectionId]
    );

    if (section.rowCount === 0) {
      await client.query("ROLLBACK");

      return res.status(404).json({
        success: false,
        message: "Legal section not found.",
      });
    }

    const versionResult = await client.query(
      `SELECT COALESCE(MAX(version_number), 0) + 1 AS next_version
       FROM section_versions
       WHERE section_id = $1`,
      [sectionId]
    );

    const nextVersion = versionResult.rows[0].next_version;

    await client.query(
      `UPDATE section_versions
       SET is_current = FALSE
       WHERE section_id = $1
         AND is_current = TRUE`,
      [sectionId]
    );

    const inserted = await client.query(
      `INSERT INTO section_versions
         (
           section_id,
           version_number,
           content,
           source_name,
           source_url,
           effective_from,
           is_current,
           created_by
         )
       VALUES ($1, $2, $3, $4, $5, $6, TRUE, $7)
       RETURNING *`,
      [
        sectionId,
        nextVersion,
        content.trim(),
        sourceName?.trim() || null,
        sourceUrl?.trim() || null,
        effectiveFrom || null,
        req.user.id,
      ]
    );

    await client.query("COMMIT");

    return res.status(201).json({
      success: true,
      message: "Legal section version created successfully.",
      data: {
        version: inserted.rows[0],
      },
    });
  } catch (error) {
    await client.query("ROLLBACK");
    next(error);
  } finally {
    client.release();
  }
}


// Get all legal categories.
export async function getLegalCategories(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT id, name, slug, description
       FROM categories
       ORDER BY name ASC`
    );

    return res.status(200).json({
      success: true,
      data: { categories: result.rows },
    });
  } catch (error) {
    next(error);
  }
}

// Get all acts with their section counts.
export async function getLegalActs(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT
         a.id,
         a.title,
         a.short_title,
         a.act_year,
         a.jurisdiction,
         a.source_name,
         a.source_url,
         COUNT(DISTINCT s.id)::int AS section_count
       FROM acts a
       LEFT JOIN sections s ON s.act_id = a.id
       GROUP BY a.id
       ORDER BY a.act_year DESC NULLS LAST, a.title ASC`
    );

    return res.status(200).json({
      success: true,
      data: { acts: result.rows },
    });
  } catch (error) {
    next(error);
  }
}


export async function getActSections(req, res, next) {
  try {
    const actId = Number(req.params.id);

    if (!Number.isInteger(actId) || actId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Act ID.",
      });
    }

    const actResult = await pool.query(
      `SELECT id, title, short_title, act_year, jurisdiction,
              source_name, source_url
       FROM acts
       WHERE id = $1`,
      [actId]
    );

    if (actResult.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Act not found.",
      });
    }

    const sectionsResult = await pool.query(
      `SELECT
         s.id AS section_id,
         s.section_number,
         s.heading,
         c.name AS category_name,
         sv.id AS version_id,
         sv.version_number,
         sv.content,
         sv.source_name,
         sv.source_url,
         sv.effective_from
       FROM sections s
       LEFT JOIN categories c ON c.id = s.category_id
       LEFT JOIN section_versions sv
         ON sv.section_id = s.id
        AND sv.is_current = TRUE
       WHERE s.act_id = $1
       ORDER BY
         CASE
           WHEN s.section_number ~ '^[0-9]+$'
           THEN 0
           ELSE 1
         END,
         CASE
           WHEN s.section_number ~ '^[0-9]+$'
           THEN s.section_number::numeric
           ELSE NULL
         END,
         s.section_number ASC`,
      [actId]
    );

    return res.status(200).json({
      success: true,
      data: {
        act: actResult.rows[0],
        sections: sectionsResult.rows,
        count: sectionsResult.rowCount,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Get one legal section with its current version.
export async function getLegalSection(req, res, next) {
  try {
    const result = await pool.query(
      `SELECT
         s.id AS section_id,
         s.section_number,
         s.heading,
         a.id AS act_id,
         a.title AS act_title,
         a.short_title,
         a.act_year,
         a.jurisdiction,
         a.source_name AS act_source_name,
         a.source_url AS act_source_url,
         c.id AS category_id,
         c.name AS category_name,
         sv.id AS version_id,
         sv.version_number,
         sv.content,
         sv.source_name AS version_source_name,
         sv.source_url AS version_source_url,
         sv.effective_from,
         sv.is_current
       FROM sections s
       JOIN acts a ON a.id = s.act_id
       LEFT JOIN categories c ON c.id = s.category_id
       LEFT JOIN section_versions sv
         ON sv.section_id = s.id
        AND sv.is_current = TRUE
       WHERE s.id = $1`,
      [req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Legal section not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: { section: result.rows[0] },
    });
  } catch (error) {
    next(error);
  }
}

// Retrieve the version legally effective on a specified date.
export async function getSectionAsOfDate(req, res, next) {
  try {
    const { id } = req.params;
    const { date } = req.query;

    const sectionResult = await pool.query(
      `SELECT
         s.id,
         s.section_number,
         s.heading,
         a.title AS act_title,
         a.short_title,
         a.act_year,
         c.name AS category_name
       FROM sections s
       JOIN acts a ON a.id = s.act_id
       LEFT JOIN categories c ON c.id = s.category_id
       WHERE s.id = $1`,
      [id]
    );

    if (sectionResult.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Legal section not found.",
      });
    }

    const versionResult = await pool.query(
      `SELECT
         id,
         version_number,
         content,
         source_name,
         source_url,
         effective_from
       FROM section_versions
       WHERE section_id = $1
         AND effective_from IS NOT NULL
         AND effective_from <= $2::date
       ORDER BY effective_from DESC, version_number DESC
       LIMIT 1`,
      [id, date]
    );

    if (versionResult.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message:
          "No version with a recorded effective date is available for the requested date.",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        section: sectionResult.rows[0],
        requestedDate: date,
        version: versionResult.rows[0],
      },
    });
  } catch (error) {
    next(error);
  }
}
