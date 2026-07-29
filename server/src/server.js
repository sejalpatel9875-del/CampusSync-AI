import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { ENV } from "./config/env.js";
import { checkDatabaseConnection } from "./config/db.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import { ApiResponse } from "./utils/apiResponse.js";

// Router Imports
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import academicRoutes from "./routes/academicRoutes.js";
import feeRoutes from "./routes/feeRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();

// Security Middlewares
app.use(helmet());
app.use(
  cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
  })
);

// Rate Limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    statusCode: 429,
    message: "Too many requests from this IP, please try again after 15 minutes.",
  },
});

app.use("/api/v1/", apiLimiter);

// Body Parsing & Logging
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(morgan("dev"));

// Health Check API Endpoint
app.get("/api/v1/health", (req, res) => {
  res.status(200).json(
    new ApiResponse(
      200,
      {
        uptime: process.uptime(),
        timestamp: new Date(),
        status: "Healthy",
        version: "v1.0.0",
        environment: ENV.NODE_ENV,
      },
      "CampusSync AI API Gateway is active and running."
    )
  );
});

// API V1 Routes Registration
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/students", studentRoutes);
app.use("/api/v1/attendance", attendanceRoutes);
app.use("/api/v1/academics", academicRoutes);
app.use("/api/v1/fees", feeRoutes);
app.use("/api/v1/ai", aiRoutes);
app.use("/api/v1/reports", reportRoutes);
app.use("/api/v1/admin", adminRoutes);

// 404 Route Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    statusCode: 404,
    message: `API Route '${req.originalUrl}' not found on server.`,
  });
});

// Global Error Handler Middleware
app.use(errorHandler);

// Start Express Server
app.listen(ENV.PORT, async () => {
  console.log(`=================================================`);
  console.log(`🚀 CampusSync AI Express Server listening on Port ${ENV.PORT}`);
  console.log(`🔗 API Base URL: http://localhost:${ENV.PORT}/api/v1`);
  console.log(`=================================================`);
  await checkDatabaseConnection();
});

export default app;
