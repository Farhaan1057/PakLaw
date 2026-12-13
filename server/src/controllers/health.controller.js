
import pool from "../config/database.js";

export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    message: "PakLaw API is running.",
    data: {
      service: "PakLaw Backend",
      status: "operational",
      timestamp: new Date().toISOString(),
    },
  });
}

export async function getDatabaseHealth(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT
        current_database() AS database,
        NOW() AS connected_at
    `);

    res.status(200).json({
      success: true,
      message: "PostgreSQL connection successful.",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
}
