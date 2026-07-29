import jwt from "jsonwebtoken";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { mockUsers } from "../data/mockStore.js";
import { ENV } from "../config/env.js";

const JWT_SECRET = ENV.JWT_SECRET || "super_secret_jwt_key_campus_sync_2026";

/**
 * Verify JWT Access Token & Multi-Tenant Context Middleware
 */
export const verifyJWT = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    throw new ApiError(401, "Unauthorized request. Missing access token.");
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Find user in store
    const user = mockUsers.find((u) => u.id === decoded.id || u.email === decoded.email);

    if (!user) {
      throw new ApiError(401, "Invalid Access Token. Account context not found.");
    }

    // Attach Multi-Tenant University Context
    req.user = user;
    req.universityId = decoded.university_id || user.university_id || "UNIV-CENTRAL-01";
    req.deviceFingerprint = req.header("X-Device-Fingerprint") || "WEB-BROWSER-DEFAULT";
    req.ipAddress = req.ip || req.connection?.remoteAddress || "127.0.0.1";

    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid or expired access token.");
  }
});

/**
 * Multi-Tenant Data Isolation Enforcement Middleware
 */
export const tenantIsolation = (req, res, next) => {
  if (!req.universityId) {
    throw new ApiError(403, "Tenant isolation violation. University context missing.");
  }
  // Inject tenant scope header
  res.setHeader("X-University-Tenant-ID", req.universityId);
  next();
};

/**
 * Role-Based Access Control (RBAC) Guard Middleware
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      throw new ApiError(403, "Access denied. User role context missing.");
    }

    if (!allowedRoles.includes(req.user.role) && req.user.role !== "super_admin") {
      throw new ApiError(
        403,
        `Access denied. Role '${req.user.role}' is not authorized to perform this action.`
      );
    }

    next();
  };
};

/**
 * Security Audit Event Logger Middleware
 */
export const logSecurityEvent = (eventType) => {
  return (req, res, next) => {
    const timestamp = new Date().toISOString();
    const userEmail = req.user?.email || "ANONYMOUS";
    const univId = req.universityId || "GLOBAL";
    const ip = req.ipAddress || req.ip || "127.0.0.1";
    console.log(`🔒 [TENANT SECURITY AUDIT ${timestamp}] Univ: ${univId} | Event: ${eventType} | User: ${userEmail} | IP: ${ip}`);
    next();
  };
};
