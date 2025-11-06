import nodemailer from "nodemailer";
import otpVerificationTemplate from "../emailTemplates/otpVerificationTemplate.js"; 

const sendOtpVerifyEmail = async (user) => {
  try {
    // 1️⃣ Configure Nodemailer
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

    // 2️⃣ Generate OTP
    const otp = Math.floor(10000 + Math.random() * 90000).toString();

    // 3️⃣ Save OTP to user (hashed in pre-save hook)
    user.otp = otp;
    user.otpExpiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
    await user.save();

    // 4️⃣ Prepare email using template
    const mailOptions = {
      from: `"CRTD Technologies" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "Your OTP for Account Verification - CRTD Technologies",
      html: otpVerificationTemplate(user, otp), // 👈 use template here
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

export default sendOtpVerifyEmail;
