import express from "express";
import { adminLogin, resetPassword, verifyOtp, sendLoginOtp, changePassword } from "../../controllers/superAdminControllers/adminLogin.controller.js";

const router = express.Router();

// Change password endpoint
router.post("/change-password", changePassword);

// Send OTP to admin email after login
router.post("/send-login-otp", sendLoginOtp);

// POST /api/admin/verify-otp
router.post("/verify-otp-new", verifyOtp);

// POST /api/admin/login
router.post("/login", adminLogin);

// POST /api/admin/reset-password
router.post("/reset-password-admin", resetPassword);

export default router;
