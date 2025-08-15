import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Use the same dir as index.js serves
const uploadDir =
  process.env.UPLOAD_DIR || path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, `${uuidv4()}${path.extname(file.originalname)}`),
});

const fileFilter = (req, file, cb) => {
  const filetypes = /jpeg|jpg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);
  return extname && mimetype
    ? cb(null, true)
    : cb(new Error("Only images (jpeg, jpg, png) are allowed"));
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export const handleImageUpload = (req, res, next) => {
  try {
    if (!req.file) return next();
    // Store relative path; frontend should prefix with API base
    req.body.imageUrl = `/uploads/${req.file.filename}`;
    console.log("Saved image:", req.body.imageUrl);
    next();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
