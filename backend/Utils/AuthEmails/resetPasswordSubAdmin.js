import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import {
  resetSubAdminPasswordEmailHTML,
  resetSubAdminPasswordEmailText
} from "../emailTemplates/resetPasswordSubAdminTemplete.js";

const subAdminResetPassword = async (subAdmin) => {
  const frontendBaseURL = process.env.CORS_ORIGIN;

  // 🔒 Ensure required environment variables are present
  if (
    !frontendBaseURL ||
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    !process.env.RESET_PASSWORD_SECRET
  ) {
    throw new Error(
      "Missing required environment variables for password reset"
    );
  }

  try {
    const token = jwt.sign(
      { id: subAdmin._id, email: subAdmin.email },
      process.env.RESET_PASSWORD_SECRET,
      { expiresIn: process.env.RESET_PASSWORD_EXPIRY || "1h" }
    );
    // console.log("Generated JWT token for password reset:", token); // Only for Debugging
    const resetLink = `${frontendBaseURL}admin/subadmin-reset-link/${token}`;
    const displayName = subAdmin.fullName || subAdmin.username || "SubAdmin";

    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"CRTD Technologies" <${process.env.EMAIL_USER}>`,
      to: subAdmin.email,
      subject: "Reset Your CRTD Technology Password",
      html: resetSubAdminPasswordEmailHTML(displayName, resetLink),
      text: resetSubAdminPasswordEmailText(displayName, resetLink),
    };

    await transport.sendMail(mailOptions);

    return { success: true, message: "Reset link sent successfully" };
  } catch (error) {
    console.error("Reset email error:", error);
    return { success: false, message: "Failed to send reset link" };
  }
};

export default subAdminResetPassword ;
