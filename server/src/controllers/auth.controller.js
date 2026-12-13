
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import pool from "../config/database.js";
import { env } from "../config/env.js";

function createToken(user) {
  return jwt.sign(
    { role: user.role },
    env.jwtSecret,
    {
      subject: String(user.id),
      expiresIn: env.jwtExpiresIn,
    }
  );
}

function sendAuthResponse(res, statusCode, user, message) {
  const token = createToken(user);

  return res.status(statusCode).json({
    success: true,
    message,
    data: {
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
      },
    },
  });
}

export async function register(req, res, next) {
  try {
    const fullName = req.body.fullName.trim();
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;
    const role = req.body.role || "citizen";

    if (!["citizen", "lawyer"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid registration role.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users
        (full_name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, role`,
      [fullName, email, passwordHash, role]
    );

    return sendAuthResponse(
      res,
      201,
      result.rows[0],
      "Account registered successfully."
    );
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const result = await pool.query(
      `SELECT id, full_name, email, password_hash, role,
              is_active, deleted_at
       FROM users
       WHERE LOWER(email) = LOWER($1)
       LIMIT 1`,
      [email]
    );

    if (result.rowCount === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const user = result.rows[0];

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (user.deleted_at || !user.is_active) {
      return res.status(403).json({
        success: false,
        message: user.deleted_at
          ? "This account has been removed."
          : "This account has been deactivated. Contact the administrator.",
      });
    }

    return sendAuthResponse(
      res,
      200,
      user,
      "Login successful."
    );
  } catch (error) {
    next(error);
  }
}

export async function adminLogin(req, res, next) {
  try {
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const result = await pool.query(
      `SELECT id, full_name, email, password_hash, role,
              is_active, deleted_at
       FROM users
       WHERE LOWER(email) = LOWER($1)
       LIMIT 1`,
      [email]
    );

    if (result.rowCount === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid administrator credentials.",
      });
    }

    const user = result.rows[0];

    const passwordMatches = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (
      !passwordMatches ||
      user.role !== "admin" ||
      !user.is_active ||
      user.deleted_at
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid administrator credentials.",
      });
    }

    return sendAuthResponse(
      res,
      200,
      user,
      "Administrator login successful."
    );
  } catch (error) {
    next(error);
  }
}

export function getCurrentUser(req, res) {
  res.status(200).json({
    success: true,
    data: {
      user: {
        id: req.user.id,
        fullName: req.user.full_name,
        email: req.user.email,
        role: req.user.role,
      },
    },
  });
}
