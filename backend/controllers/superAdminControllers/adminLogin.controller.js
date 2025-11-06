/**
 * Unified Admin Authentication Controller
 * - Handles admin login and password reset endpoints
 * - All reset password logic moved here from resetPassword.controller.js
 * - Streamlined authentication for easier maintenance
 */
import Admin from "../../models/superAdminModels/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "crypto";
// Change Password Endpoint
export const changePassword = async (req, res) => {
  try {
    const { newPassword, token } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({ success: false, message: "Token and new password are required" });
    }

    // Find admin by resetToken and ensure the token is not expired
    const admin = await Admin.findOne({
      resetToken: token,
      resetTokenExpiry: { $gt: Date.now() }, // Token must not be expired
    });

    if (!admin) {
      return res.status(400).json({ success: false, message: "Invalid or expired token" });
    }

    // Hash the new password and update the admin's password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await Admin.findByIdAndUpdate(admin._id, { password: hashedPassword });
    // admin.password = hashedPassword;
    // admin.resetToken = undefined; // Clear the reset token
    // admin.resetTokenExpiry = undefined;
    // await admin.save();

    return res.json({ success: true, message: "Password changed successfully" });
  } catch (err) {
    console.error("Error in changePassword:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
// Send OTP to admin email after login
export const sendLoginOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ success: false, message: "Admin not found" });
    }
    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000);
    otpStore[email] = { otp, timestamp: Date.now() };
    // Send OTP email
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    await transporter.sendMail({
      from: `CRTD Admin <${process.env.SMTP_USER}>`,
      to: email,
      subject: "CRTD Admin Login OTP",
      text: `Dear ${admin.fullName},\n\nYour OTP for CRTD Admin login is: ${otp}\n\nIf you did not request this, please ignore this email.\n\nRegards,\nCRTD Team`,
    });
    return res.json({ success: true, message: "OTP sent to email" });
  } catch (err) {
    console.error("Error in sendLoginOtp:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
// ✅ Step 2: Verify OTP
let otpStore = {};
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!otpStore[email]) {
      return res.status(400).json({ success: false, message: "No OTP request found for this email" });
    }

    const { otp: storedOtp } = otpStore[email];

    if (parseInt(otp) !== storedOtp) {
      return res.status(400).json({ success: false, message: "Invalid OTP" });
    }

    // OTP verified for login, clear OTP
    delete otpStore[email];

    return res.json({
      success: true,
      message: "OTP verified successfully"
    });
  } catch (err) {
    console.error("Error in verifyOtp:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
// Reset Password Endpoint
export const resetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ success: false, message: "Admin not found" });
    }

    // Generate a reset token
    const resetToken = crypto.randomBytes(32).toString("hex");
    await Admin.findByIdAndUpdate(admin._id, {
      resetToken,
      resetTokenExpiry: Date.now() + 3600000, // 1 hour expiry
    });

    // Include the token in the reset link
    const resetLink = `https://crtd.in/admin/change-password?token=${resetToken}`;

    // Send reset email
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `CRTD Admin <${process.env.SMTP_USER}>`,
      to: admin.email,
      subject: "Reset Your CRTD Admin Password",
      text: `Dear ${admin.fullName},\n\nTo reset your password, click the link below:\n${resetLink}\n\nIf you did not request this, please ignore this email.\n\nRegards,\nCRTD Team`,
    });

    return res.json({ success: true, message: "Reset password email sent" });
  } catch (err) {
    console.error("Error in resetPassword:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    // Find admin by email
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: admin._id, email: admin.email, accountType: admin.accountType },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "1h" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        designation: admin.designation,
        accountType: admin.accountType,
      }
    });
  } catch (err) {
    console.error("Error in adminLogin:", err);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};
