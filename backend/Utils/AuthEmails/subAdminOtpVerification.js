import nodemailer from "nodemailer";
import subAdminOtpTemplate from "../emailTemplates/subAdminOtpVerifyTemplate.js"; 

const subAdminOtpVerifyEmail = async (subAdmin) => {
  try {
    // Configure Nodemailer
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

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 90000).toString();

    // Save OTP to user (hashed in pre-save hook)
    subAdmin.otp = otp;
    subAdmin.otpExpiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
    await subAdmin.save();

    //Prepare email using template
    const mailOptions = {
      from: `"CRTD Technologies" <${process.env.EMAIL_USER}>`,
      to: subAdmin.email,
      subject: "OTP for Account Verification",
      html: subAdminOtpTemplate(subAdmin, otp), // 👈 use template here
    };

    await transport.sendMail(mailOptions);

    return {
      success: true,
      message: "OTP email sent successfully.",
      otp, // ⚠️ Remove this in production
    };
  } catch (error) {
    console.error("Error sending OTP email:", error);
    return {
      success: false,
      message: "Failed to send OTP email.",
    };
  }
};

export default subAdminOtpVerifyEmail;
