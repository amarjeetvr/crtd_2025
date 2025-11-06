import express from "express";
import {
    subAdminValidateOtpToken as verifyOtpToken,
    subAdminValidateToken as verifyToken,
} from "../../middlewares/subAdminAuth.middleware.js";
import { otpRateLimiter } from "../../middlewares/rateLimiter.middleware.js";
import {
    loginSubAdmin,
    verifyOtp,
    resendOtp,
    refreshAccessToken,
    forgetPassword,
    resetPassword,
    changePassword,
    logOutSubAdmin
} from "../../controllers/subAdminControllers/subAdminAuth.controller.js";
const router = express.Router();

//login routes
router.post("/loginSubAdmin",loginSubAdmin);
router.post("/verifyOtp", otpRateLimiter, verifyOtpToken, verifyOtp);
router.post("/resendOtp", otpRateLimiter, verifyOtpToken, resendOtp);

//routes for forget and reset Password
router.post("/refresh-subAdmin-Token",refreshAccessToken);
router.post("/forget-Password",forgetPassword);
router.post("/reset-Password/:token",resetPassword);
router.post("/change-subAdmin-password",verifyToken,changePassword);

//routes for logOut
router.post("/logOutSubAdmin",verifyToken,logOutSubAdmin);

export default router;
