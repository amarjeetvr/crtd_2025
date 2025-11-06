import SubAdmin from "../../models/subAdminModels/subAdmin.model.js";
import subAdminOtpVerifyEmail from "../../Utils/AuthEmails/subAdminOtpVerification.js";
import subAdminResetPassword from "../../Utils/AuthEmails/resetPasswordSubAdmin.js";
import moment from "moment-timezone";
import jwt from "jsonwebtoken";

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const subUser = await SubAdmin.findById(userId);
    const accessToken = subUser.generateAccessToken();
    const refreshToken = subUser.generateRefreshToken();
    subUser.refreshToken = refreshToken;
    await subUser.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error("Token generation failed");
  }
};
const loginSubAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email or password is missing !!",
      });
    }

    const subAdmin = await SubAdmin.findOne({ email });
    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "Email is not in use !!",
      });
    }

    const isPasswordCorrect = await subAdmin.isPasswordCorrect(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Password is incorrect !!",
      });
    }

    const now = moment().tz("Asia/Kolkata");

    // Check access date range
    if (subAdmin.accessStartDate && subAdmin.accessEndDate) {
      const accessStart = moment(subAdmin.accessStartDate)
        .tz("Asia/Kolkata")
        .startOf("day");
      const accessEnd = moment(subAdmin.accessEndDate)
        .tz("Asia/Kolkata")
        .endOf("day");

      if (!now.isBetween(accessStart, accessEnd, null, "[]")) {
        return res.status(403).json({
          success: false,
          message:
            "Access denied: You are not allowed to login as your access date has expired",
        });
      }
    }

    // Check login time for today
    if (subAdmin.loginStartTime && subAdmin.loginEndTime) {
      const today = now.format("YYYY-MM-DD");
      const startTime = moment.tz(
        `${today} ${subAdmin.loginStartTime}`,
        "YYYY-MM-DD HH:mm",
        "Asia/Kolkata"
      );
      const endTime = moment.tz(
        `${today} ${subAdmin.loginEndTime}`,
        "YYYY-MM-DD HH:mm",
        "Asia/Kolkata"
      );

      if (!now.isBetween(startTime, endTime, null, "[]")) {
        return res.status(403).json({
          success: false,
          message: `Access denied: You can only login between ${subAdmin.loginStartTime} and ${subAdmin.loginEndTime}`,
        });
      }
    }

    // ---------------------- SEND OTP ----------------------
    const sendOtp = await subAdminOtpVerifyEmail(subAdmin);
    if (!sendOtp.success) {
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP. Please try again !!",
      });
    }

    const otpToken = await subAdmin.generateOtpToken();

    return res.status(200).json({
      success: true,
      message: "OTP sent to your provided email !!",
      subAdmin: {
        id: subAdmin._id,
        email: subAdmin.email,
      },
      otpToken,
    });
  } catch (error) {
    console.error("Error in login SubAdmin !!", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};
const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;
    const subAdminId = req.subAdminId;

    // 🔹 Validate request
    if (!otp)
      return res
        .status(400)
        .json({ success: false, message: "OTP is required" });
    if (!subAdminId)
      return res.status(400).json({
        success: false,
        message: "SubAdmin identifier missing. Please log in again.",
      });

    // 🔹 Find subAdmin
    const subAdmin = await SubAdmin.findById(subAdminId);
    if (!subAdmin)
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found. Please login again.",
      });

    // STEP 1: Brute-force protection per SubAdmin

    if (subAdmin.otpBlockedUntil && subAdmin.otpBlockedUntil > new Date()) {
      const remaining = Math.ceil(
        (subAdmin.otpBlockedUntil - new Date()) / 60000
      );
      return res.status(429).json({
        success: false,
        message: `Account temporarily blocked due to multiple wrong OTPs. Try again after ${remaining} minute(s).`,
      });
    }

    // ⏰ STEP 2: Access Date and Time Window Validation

    const now = moment().tz("Asia/Kolkata");

    // ✅ Check access date range
    if (subAdmin.accessStartDate && subAdmin.accessEndDate) {
      const accessStart = moment(subAdmin.accessStartDate)
        .tz("Asia/Kolkata")
        .startOf("day");
      const accessEnd = moment(subAdmin.accessEndDate)
        .tz("Asia/Kolkata")
        .endOf("day");
      if (!now.isBetween(accessStart, accessEnd, null, "[]")) {
        return res.status(403).json({
          success: false,
          message: "Access denied: Outside allowed login date range.",
        });
      }
    }

    // ✅ Check allowed login hours
    if (subAdmin.loginStartTime && subAdmin.loginEndTime) {
      const today = now.format("YYYY-MM-DD");
      const startTime = moment.tz(
        `${today} ${subAdmin.loginStartTime}`,
        "YYYY-MM-DD HH:mm",
        "Asia/Kolkata"
      );
      const endTime = moment.tz(
        `${today} ${subAdmin.loginEndTime}`,
        "YYYY-MM-DD HH:mm",
        "Asia/Kolkata"
      );

      if (!now.isBetween(startTime, endTime, null, "[]")) {
        return res.status(403).json({
          success: false,
          message: `Access denied: You can only login between ${subAdmin.loginStartTime} and ${subAdmin.loginEndTime}.`,
        });
      }
    }

    // 🔐 STEP 3: Verify OTP validity

    const isOtpValid = await subAdmin.isOtpCorrect(otp);

    // ❌ Invalid OTP
    if (!isOtpValid) {
      subAdmin.otpAttemptCount += 1;

      // 🚫 Block after 3 failed attempts
      if (subAdmin.otpAttemptCount >= 3) {
        subAdmin.otpBlockedUntil = new Date(Date.now() + 15 * 60 * 1000); // 15 min block
        subAdmin.otpAttemptCount = 0;
      }

      await subAdmin.save({ validateBeforeSave: false });

      return res.status(401).json({
        success: false,
        message: "Invalid or expired OTP. Please try again.",
      });
    }

    // ✅ OTP is valid — reset security fields
    subAdmin.otp = null;
    subAdmin.otpExpiresAt = null;
    subAdmin.otpAttemptCount = 0;
    subAdmin.otpBlockedUntil = null;

   
    // 🎟️ STEP 4: Generate Access + Refresh Tokens

    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
      subAdmin._id
    );
    subAdmin.refreshToken = refreshToken;
    await subAdmin.save({ validateBeforeSave: false });

    const isProd = process.env.NODE_ENV === "production";
    const cookieOptions = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    // ✅ Successful Response with tokens in body AND cookies
    return res
      .status(200)
      .cookie("accessToken", accessToken, cookieOptions)
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json({
        success: true,
        message: "OTP verified successfully. Logged in.",
        accessToken,  // ✅ Added for frontend to store in localStorage
        refreshToken, // ✅ Added for frontend to store in localStorage
        data: {
          id: subAdmin._id,
          fullName: subAdmin.fullName,
          email: subAdmin.email,
          mobileNumber: subAdmin.mobileNumber,
          moduleAccess: subAdmin.permissionExcess,
          subadminToken: accessToken, // Keep for backward compatibility
        },
      });
  } catch (error) {
    console.error("OTP Verification Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while verifying OTP.",
      error: error.message,
    });
  }
};
// const verifyOtp = async (req, res) => {
//   try {
//     const { otp } = req.body;
//     const subAdminId = req.subAdminId;

//     if (!otp) {
//       return res.status(400).json({
//         success: false,
//         message: "OTP is required for verification",
//       });
//     }

//     if (!subAdminId) {
//       return res.status(400).json({
//         success: false,
//         message: "SubAdmin identifier missing. Cannot verify OTP",
//       });
//     }

//     const subAdmin = await SubAdmin.findById(subAdminId);
//     if (!subAdmin) {
//       return res.status(404).json({
//         success: false,
//         message: "SubAdmin not found. Please request OTP again.",
//       });
//     }

//     // ---------------------- LOGIN DATE + TIME RESTRICTIONS ----------------------
//     const now = moment().tz("Asia/Kolkata");

//     if (subAdmin.accessStartDate && subAdmin.accessEndDate) {
//       const accessStart = moment(subAdmin.accessStartDate).tz("Asia/Kolkata").startOf("day");
//       const accessEnd = moment(subAdmin.accessEndDate).tz("Asia/Kolkata").endOf("day");

//       if (!now.isBetween(accessStart, accessEnd, null, "[]")) {
//         return res.status(403).json({
//           success: false,
//           message: "Access denied: Outside allowed login date range",
//         });
//       }
//     }

//     if (subAdmin.loginStartTime && subAdmin.loginEndTime) {
//       const today = now.format("YYYY-MM-DD");
//       const startTime = moment.tz(`${today} ${subAdmin.loginStartTime}`, "YYYY-MM-DD HH:mm", "Asia/Kolkata");
//       const endTime = moment.tz(`${today} ${subAdmin.loginEndTime}`, "YYYY-MM-DD HH:mm", "Asia/Kolkata");

//       if (!now.isBetween(startTime, endTime, null, "[]")) {
//         return res.status(403).json({
//           success: false,
//           message: `Access denied: You can only login between ${subAdmin.loginStartTime} and ${subAdmin.loginEndTime}`,
//         });
//       }
//     }

//     // ---------------------- VERIFY OTP ----------------------
//     const isOtpValid = await subAdmin.isOtpCorrect(otp);
//     if (!isOtpValid) {
//       return res.status(401).json({
//         success: false,
//         message: "Invalid or expired OTP. Please request a new one.",
//       });
//     }

//     subAdmin.otp = null;
//     subAdmin.otpExpiresAt = null;

//     const { accessToken, refreshToken } = await generateAccessAndRefreshToken(subAdmin._id);

//     subAdmin.refreshToken = refreshToken;
//     await subAdmin.save({ validateBeforeSave: false });

//     const isProd = process.env.NODE_ENV === "production";
//     const options = {
//       httpOnly: true,
//       secure: isProd,
//       sameSite: isProd ? "None" : "Lax",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     };

//     return res
//       .status(200)
//       .cookie("accessToken", accessToken, options)
//       .cookie("refreshToken", refreshToken, options)
//       .json({
//         success: true,
//         message: "OTP verified successfully. Logged in.",
//         data: {
//           id: subAdmin._id,
//           fullName: subAdmin.fullName,
//           email: subAdmin.email,
//           mobileNumber: subAdmin.mobileNumber,
//           moduleAccess: subAdmin.permissionExcess,
//           subadminToken: accessToken,
//         },
//       });
//   } catch (error) {
//     console.error("Otp Verification error :", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error !!",
//       error: error.message,
//     });
//   }
// };
const refreshAccessToken = async (req, res) => {
  const incomingRefreshToken =
    req.cookies?.refreshToken || req.body.refreshToken;

  if (!incomingRefreshToken) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized: No refresh token provided",
    });
  }

  try {
    // 1️⃣ Verify refresh token
    const decodedToken = jwt.verify(
      incomingRefreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );

    // 2️⃣ Find user
    const subAdmin = await SubAdmin.findById(decodedToken?._id);
    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "SubAdmin  not found",
      });
    }

    // 3️⃣ Check if incoming refresh token matches DB
    if (subAdmin.refreshToken !== incomingRefreshToken) {
      return res.status(403).json({
        success: false,
        message: "Refresh token has already been used or is invalid",
      });
    }

    // 4️⃣ Generate new access & refresh tokens
    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
      subAdmin._id
    );

    // 5️⃣ Save new refresh token in DB (invalidate old one)
    subAdmin.refreshToken = refreshToken;
    await subAdmin.save({ validateBeforeSave: false });

    // 6️⃣ Send new tokens
    const isProd = process.env.NODE_ENV === "production";
    const options = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json({
        success: true,
        message: "New access and refresh tokens issued",
        accessToken,
        refreshToken,
      });
  } catch (error) {
    console.error("❌ refreshAccessToken error:", error.message);
    return res.status(403).json({
      success: false,
      message: "Invalid or expired refresh token",
      error: error.message,
    });
  }
};
const resendOtp = async (req, res) => {
  try {
    const subAdminId = req.subAdminId;

    if (!subAdminId) {
      return res.status(400).json({
        success: false,
        message: "SubAdmin identifier missing. Please log in again.",
      });
    }

    const subAdmin = await SubAdmin.findById(subAdminId);
    if (!subAdmin)
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found. Please login again.",
      });

    // 🛡️ Prevent OTP resend spam — 1 per 60 seconds
    if (
      subAdmin.lastOtpSentAt &&
      Date.now() - subAdmin.lastOtpSentAt.getTime() < 60 * 1000
    ) {
      return res.status(429).json({
        success: false,
        message: "You can request a new OTP only once every 60 seconds.",
      });
    }

    // 📩 Send new OTP
    const sendOtp = await subAdminOtpVerifyEmail(subAdmin);
    if (!sendOtp.success) {
      return res.status(500).json({
        success: false,
        message: "Failed to send OTP. Please try again.",
      });
    }

    // ✅ Update OTP sent timestamp
    subAdmin.lastOtpSentAt = new Date();
    await subAdmin.save({ validateBeforeSave: false });

    return res.status(200).json({
      success: true,
      message: "A new OTP has been sent to your registered email.",
    });
  } catch (error) {
    console.error("Resend OTP Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while resending OTP.",
      error: error.message,
    });
  }
};
// const resendOtp = async (req, res) => {
//   try {
//     const subAdminId = req.subAdminId;

//     // Ensure subAdminId is present
//     if (!subAdminId) {
//       return res.status(400).json({
//         success: false,
//         message: "SubAdmin identifier missing. Cannot resend OTP",
//       });
//     }

//     // Find subAdmin
//     const subAdmin = await SubAdmin.findById(subAdminId);
//     if (!subAdmin) {
//       return res.status(404).json({
//         success: false,
//         message: "SubAdmin not found. Please login again",
//       });
//     }

//     // Send new OTP
//     const sendOtp = await subAdminOtpVerifyEmail(subAdmin);
//     if (!sendOtp.success) {
//       return res.status(500).json({
//         success: false,
//         message: "Failed to send OTP. Please try again !!",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "A new OTP has been sent to your registered email !!",
//     });
//   } catch (error) {
//     console.error("Error in resendOtp:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error !!",
//       error: error.message,
//     });
//   }
// };
const forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // ✅ Validate email presence
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // ✅ Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // ✅ Find user by email
    const subAdmin = await SubAdmin.findOne({ email });

    if (!subAdmin) {
      return res.status(500).json({
        success: false,
        message: "No user registered with this email",
      });
    }

    // ✅ Send reset email or OTP only if user is verified
    const result = await subAdminResetPassword(subAdmin); // handles OTP or token generation & sending
    if (result.success) {
      return res.status(200).json({
        success: true,
        message: "Reset Email sent Successfully",
      });
    } else {
      return res.status(500).json({
        success: false,
        message: "Failed to send reset email. Please try again later.",
      });
    }
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const resetPassword = async (req, res) => {
  try {
    const { password, confirmPassword } = req.body;
    const { token } = req.params; // ⬅️ Get token from URL params

    // ✅ Validate required fields
    if (!token || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Token, password, and confirmPassword are required.",
      });
    }

    // ✅ Validate password format
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.",
      });
    }

    // ✅ Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and confirmPassword do not match.",
      });
    }

    // ✅ Verify token
    let payload;
    try {
      payload = jwt.verify(token, process.env.RESET_PASSWORD_SECRET);
    } catch (err) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token.",
      });
    }

    // ✅ Find user by token payload
    const subAdmin = await SubAdmin.findById(payload.id);
    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found.",
      });
    }

    // ✅ Update and hash new password (will trigger pre-save middleware)
    subAdmin.password = password;
    await subAdmin.save();

    return res.status(200).json({
      success: true,
      message: "Password has been reset successfully !!, Now you can Login",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    const subAdminId = req.subAdminId; // set from auth middleware
    if (!subAdminId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. SubAdmin ID missing !!",
      });
    }
    // Validate input presence
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Get user from request
    const subAdmin = await SubAdmin.findById(subAdminId);
    if (!subAdmin) {
      return res.status(401).json({
        success: false,
        message: "SubAdmin not found",
      });
    }

    // Check current password
    const isPasswordCorrect = await subAdmin.isPasswordCorrect(currentPassword);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    // Validate new password strength
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordRegex.test(newPassword)) {
      return res.status(400).json({
        success: false,
        message:
          "New password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
      });
    }

    // Check new vs confirm
    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "New password and confirm password do not match",
      });
    }

    // Update password (hashed via pre-save hook)
    subAdmin.password = newPassword;
    await subAdmin.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const logOutSubAdmin = async (req, res) => {
  try {
    const subAdminId = req.subAdminId; // set from auth middleware (decoded token)

    if (!subAdminId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. SubAdmin ID missing !!",
      });
    }

    // ✅ Find and clear refreshToken
    const subAdmin = await SubAdmin.findById(subAdminId);
    if (!subAdmin) {
      return res.status(404).json({
        success: false,
        message: "SubAdmin not found !!",
      });
    }

    subAdmin.refreshToken = null;
    await subAdmin.save({ validateBeforeSave: false });

    // ✅ Clear cookies
    const isProd = process.env.NODE_ENV === "production";
    const options = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
    };

    return res
      .status(200)
      .clearCookie("accessToken", options)
      .clearCookie("refreshToken", options)
      .json({
        success: true,
        message: "Logged out successfully !!",
      });
  } catch (error) {
    console.error("Error in logOutSubAdmin:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error !!",
      error: error.message,
    });
  }
};

export {
  loginSubAdmin,
  verifyOtp,
  refreshAccessToken,
  resendOtp,
  forgetPassword,
  resetPassword,
  changePassword,
  logOutSubAdmin,
};
