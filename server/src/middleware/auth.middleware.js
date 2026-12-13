
import jwt from "jsonwebtoken";
import pool from "../config/database.js";
import { env } from "../config/env.js";

export async function authenticateToken(req, res, next) {
  const authorization = req.get("authorization");

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required.",
    });
  }

  const token = authorization.slice(7);

  let decoded;

  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired authentication token.",
    });
  }

  try {
    const result = await pool.query(
      `SELECT id, full_name, email, role, is_active, deleted_at
       FROM users
       WHERE id = $1`,
      [decoded.sub]
    );

    if (result.rowCount === 0) {
      return res.status(401).json({
        success: false,
        message: "Account not found.",
      });
    }

    const user = result.rows[0];

    if (user.deleted_at) {
      return res.status(401).json({
        success: false,
        message: "This account has been removed.",
      });
    }

    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: "This account has been deactivated.",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
}

export function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to access this resource.",
      });
    }

    next();
  };
}
