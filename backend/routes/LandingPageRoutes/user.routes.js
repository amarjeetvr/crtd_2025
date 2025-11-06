import express from "express";
import { userValidateToken as JwtAuth } from "../../middlewares/JwtAuth.js";
import {userValidateOtpToken as otpToVerify} from "../../middlewares/JwtAuth.js";
import {
  registerUser,
  verifyOtp,
  resendOtp,
  loginUser,
  refreshAccessToken,
  forgotPassword,
  resetPassword,
  getAllUsers,
  changePassword,
  getUserProfile,
  logout,
} from "../../controllers/LandingPageController/user.Controller.js";

const router = express.Router();

// ✅ User routes that verify with otp
router.post("/register", registerUser);
router.post("/verify-Otp",otpToVerify,verifyOtp);
router.post("/resend-Otp", otpToVerify, resendOtp);

// ✅ User routes after verification of email
router.post("/login", loginUser);
router.post("/refresh-Token",refreshAccessToken);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/getUsers", JwtAuth, getAllUsers);
router.post("/change-password", JwtAuth, changePassword);
router.get("/getUserProfile", JwtAuth, getUserProfile);
router.post("/logout", JwtAuth, logout);

export default router;
