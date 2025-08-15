import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import fs from "fs";
import path from "path";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import { fileURLToPath } from "url";
import { dbConnection } from "./config/db.js";

import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import donationRoutes from "./routes/donattionRoutes.js"; // ensure filename exactly matches on disk
import donAppliRoutes from "./routes/donAppliRoutes.js";
import userStoriesRoutes from "./routes/userStoriesRoutes.js";
import famliyHistoryRoutes from "./routes/familyHistoryRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
dbConnection();

const app = express();

// IMPORTANT for secure cookies behind a proxy (Render/Railway)
app.set("trust proxy", 1);

// Body parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// CORS allow-list (Vercel + local dev)
const allowedOrigins = [
  process.env.CLIENT_URL, // e.g. https://family-hub-iota.vercel.app
  "http://localhost:5173",
  "http://localhost:3000",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true); // allow mobile apps/Postman
      return allowedOrigins.includes(origin)
        ? cb(null, true)
        : cb(new Error("CORS: origin not allowed"));
    },
    credentials: true,
  })
);

// Logging: dev-friendly in local; rely on platform logs in prod
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// __dirname helpers
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Swagger (make path robust)
const swaggerDoc = YAML.load(path.join(__dirname, "swagger.yaml"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDoc));

// UPLOADS: read from env or fallback to ./uploads next to index.js
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

// static hosting of uploaded files
app.use("/uploads", express.static(uploadDir));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/donation-application", donAppliRoutes);
app.use("/api/stories", userStoriesRoutes);
app.use("/api/family-history", famliyHistoryRoutes);
app.use("/api/auth", authRoutes);

// Simple healthcheck
app.get("/", (req, res) => res.send("API is running"));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
