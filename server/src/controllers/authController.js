import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { mockUsers } from "../data/mockStore.js";
import { ENV } from "../config/env.js";

const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, custom_id: user.custom_user_id },
    ENV.JWT_SECRET,
    { expiresIn: ENV.JWT_EXPIRES_IN }
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    ENV.REFRESH_TOKEN_SECRET,
    { expiresIn: ENV.REFRESH_TOKEN_EXPIRES_IN }
  );
};

/**
 * User Login Controller
 */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Please provide both email and password.");
  }

  const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    throw new ApiError(401, "Invalid credentials. Account does not exist.");
  }

  const isPasswordValid = bcrypt.compareSync(password, user.password_hash);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials. Incorrect password.");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  const { password_hash, ...userProfile } = user;

  const cookieOptions = {
    httpOnly: true,
    secure: ENV.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  return res
    .status(200)
    .cookie("refreshToken", refreshToken, cookieOptions)
    .json(
      new ApiResponse(
        200,
        { user: userProfile, accessToken, refreshToken },
        "Authentication successful. Welcome to CampusSync AI!"
      )
    );
});

/**
 * User Registration Controller (Student / Teacher / Parent / Staff)
 */
export const registerUser = asyncHandler(async (req, res) => {
  const { email, password, firstName, lastName, role, department, rollNumber, phone } = req.body;

  if (!email || !password || !firstName || !lastName) {
    throw new ApiError(400, "Required fields missing: email, password, firstName, lastName.");
  }

  const existingUser = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    throw new ApiError(409, "User account with this email already exists.");
  }

  const salt = bcrypt.genSaltSync(10);
  const password_hash = bcrypt.hashSync(password, salt);

  const newUser = {
    id: mockUsers.length + 1,
    custom_user_id: `USR-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    email: email.toLowerCase(),
    password_hash,
    first_name: firstName,
    last_name: lastName,
    role: role || "student",
    department: department || "Computer Science & Engineering",
    roll_number: rollNumber || `2024-REG-${mockUsers.length + 1}`,
    phone: phone || "+1 555-0199",
    avatar_url: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150`,
    created_at: new Date(),
  };

  mockUsers.push(newUser);

  const accessToken = generateAccessToken(newUser);
  const { password_hash: hash, ...userProfile } = newUser;

  return res.status(201).json(
    new ApiResponse(
      201,
      { user: userProfile, accessToken },
      "User account registered successfully."
    )
  );
});

/**
 * Refresh Access Token Controller
 */
export const refreshAccessToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

  if (!incomingRefreshToken) {
    throw new ApiError(401, "Unauthorized request. Missing refresh token.");
  }

  try {
    const decoded = jwt.verify(incomingRefreshToken, ENV.REFRESH_TOKEN_SECRET);
    const user = mockUsers.find((u) => u.id === decoded.id || u.email === decoded.email);

    if (!user) {
      throw new ApiError(401, "Invalid refresh token. User not found.");
    }

    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    return res.status(200).json(
      new ApiResponse(
        200,
        { accessToken: newAccessToken, refreshToken: newRefreshToken },
        "Access token refreshed successfully."
      )
    );
  } catch (error) {
    throw new ApiError(401, "Expired or invalid refresh token.");
  }
});

/**
 * Fetch Current User Profile
 */
export const getCurrentUser = asyncHandler(async (req, res) => {
  const { password_hash, ...userProfile } = req.user;
  return res.status(200).json(new ApiResponse(200, userProfile, "User session profile fetched."));
});

/**
 * User Logout
 */
export const logoutUser = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .clearCookie("refreshToken")
    .json(new ApiResponse(200, {}, "User logged out successfully."));
});

/**
 * Directory Listing of All Users (RBAC Protected)
 */
export const getAllUsers = asyncHandler(async (req, res) => {
  const sanitizedUsers = mockUsers.map(({ password_hash, ...u }) => u);
  return res.status(200).json(new ApiResponse(200, sanitizedUsers, "Directory users retrieved."));
});
