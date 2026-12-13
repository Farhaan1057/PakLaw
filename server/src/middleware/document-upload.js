
import multer from "multer";
import path from "path";
import { mkdirSync } from "fs";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

const uploadDirectory = fileURLToPath(
  new URL("../../private_uploads/", import.meta.url)
);

mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (_req, _file, callback) => {
    callback(null, `${randomUUID()}.pdf`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (_req, file, callback) => {
    const isPdf =
      file.mimetype === "application/pdf" &&
      path.extname(file.originalname).toLowerCase() === ".pdf";

    if (!isPdf) {
      return callback(new Error("Only PDF files are allowed."));
    }

    callback(null, true);
  },
});

export function uploadPdf(req, res, next) {
  upload.single("document")(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message:
          error.code === "LIMIT_FILE_SIZE"
            ? "PDF must not exceed 10 MB."
            : error.message,
      });
    }

    next();
  });
}

export { uploadDirectory };
