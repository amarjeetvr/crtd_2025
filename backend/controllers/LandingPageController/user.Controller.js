import User from "../../models/LandingPageModels/user.model.js";
import sendOtpVerifyEmail from "../../Utils/AuthEmails/sendOtpVerificationEmail.js";
import { sendPasswordResetEmail } from "../../Utils/AuthEmails/sendResetPasswordEmail.js";
import Reference from "../../models/superAdminModels/referenceCode.model.js";
import jwt from "jsonwebtoken";


// ✅ generating access and refresh tokens
const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    throw new Error("Token generation failed");
  }
};
// ✅ Register a new user
const registerUser = async (req, res) => {
  try {
    const { fullName, email, phone, password, confirmPassword } = req.body;

    // 🔒 Validate required fields
    if (!fullName || !email || !phone || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message:
          "All fields are required (fullName, email, phone, password, confirmPassword)",
      });
    }

    // 🔍 Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // 📱 Validate phone number format
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be 10 digits",
      });
    }

    // 🔐 Validate password strength
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character",
      });
    }

    // ❗ Check if passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and confirm password do not match",
      });
    }

    // 🔍 Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      if (existingUser.isVerified) {
        // ✅ Already verified → block signup
        return res.status(400).json({
          success: false,
          message: "Email already in use and verified",
        });
      } else {
        // ⚠️ Not verified → resend OTP
        const otpResult = await sendOtpVerifyEmail(existingUser);
        if (!otpResult.success) {
          return res.status(500).json({
            success: false,
            message: "Failed to resend OTP",
          });
        }

        const otpToken = existingUser.generateOtpToken();

        return res.status(200).json({
          success: true,
          message:
            "Account already exists but not verified. OTP resent to email.",
          user: {
            id: existingUser._id,
            fullName: existingUser.fullName,
            email: existingUser.email,
            phone: existingUser.phone,
            isVerified: existingUser.isVerified,
          },
          otpToken,
        });
      }
    }

    // ✅ Create new user if no record found
    const newUser = new User({
      fullName,
      email,
      phone,
      password,
    });

    await newUser.save();

    // 📩 Send OTP
    const otpResult = await sendOtpVerifyEmail(newUser);
    if (!otpResult.success) {
      return res.status(500).json({
        success: false,
        message: "User created but failed to send OTP",
      });
    }

    // 🔑 Generate short-lived OTP token
    const otpToken = newUser.generateOtpToken();

    return res.status(201).json({
      success: true,
      message: "User registered successfully. OTP sent to email.",
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        phone: newUser.phone,
        isVerified: newUser.isVerified,
      },
      otpToken, // for verifying user without asking email again
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
// ✅ Verify OTP Controller
const verifyOtp = async (req, res) => {
  try {
    const { otp } = req.body;
    const { email } = req.body;

    console.log(otp);
    console.log(email);

    if (!otp) {
      return res.status(400).json({
        success: false,
        message: "OTP is required",
      });
    }

    const userId = req.user?._id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: user not found in request",
      });
    }

    const user = await User.findById(userId);
    if (!user || !user.otp || !user.otpExpiresAt) {
      return res.status(400).json({
        success: false,
        message: "No OTP found or user already verified.",
      });
    }

    // ✅ Check expiration
    const isExpired = Date.now() > new Date(user.otpExpiresAt).getTime();
    if (isExpired) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one.",
      });
    }

    // ✅ Use model method to verify OTP
    const isOtpValid = await user.isOtpCorrect(otp);
    if (!isOtpValid) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    // ✅ Mark user verified and clear OTP
    user.isVerified = true;
    user.otp = null;
    user.otpExpiresAt = null;
    await user.save();

    await Reference.findOneAndUpdate(
      { email: email.toLowerCase() },
      { status: "Account Created" },
      { new: true }
    );

    await Reference.findOneAndDelete({ email: email.toLowerCase() });

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully. You can now log in.",
    });
  } catch (error) {
    console.error("OTP verification error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
// ✅ Resend OTP Controller
const resendOtp = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Email already verified. No need to resend OTP.",
      });
    }

    const response = await sendOtpVerifyEmail(user);

    if (response.success) {
      return res.status(200).json({
        success: true,
        message: "OTP resent successfully.",
      });
    } else {
      return res.status(500).json({
        success: false,
        message: "Failed to resend OTP. Please try again.",
      });
    }
  } catch (error) {
    console.error("Resend OTP error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
// ✅ Login user and generate token
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // ✅ Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Email or password is incorrect. Please register first.",
      });
    }

    // ✅ Check if user is verified
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Your email is not verified. Please verify before logging in.",
      });
    }

    // ✅ Compare password with hashed password
    const isPasswordCorrect = await user.isPasswordCorrect(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Email or password is incorrect",
      });
    }

    // ✅ Generate JWT token
    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(
      user._id
    );

    // ✅ Store refreshToken in DB
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    // ✅ Sanitize user object
    const loggedInUser = await User.findById(user._id).select(
      "-password -refreshToken -otp -otpExpiresAt"
    );

    // ✅ Set cookies
    const isProd = process.env.NODE_ENV === "production";
    const options = {
      httpOnly: true,
      secure: isProd, // secure cookies only in production
      sameSite: isProd ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    // ✅ Send response
    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json({
        success: true,
        message: "User logged in successfully",
        accessToken,
        refreshToken, // <-- ensure refreshToken is sent to frontend
        user: loggedInUser,
      });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
// ✅ Refresh Access Token Controller
const refreshAccessToken = async (req, res) => {

  const incomingRefreshToken =
    req.cookies?.refreshToken || req.body.refreshToken;
  console.log('[BACKEND] Incoming refresh token:', incomingRefreshToken);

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
    const user = await User.findById(decodedToken?._id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Debug: log user's stored refresh token
    console.log('[BACKEND] User DB refresh token:', user.refreshToken);

    // 3️⃣ Check if refresh token matches DB
    if (user.refreshToken !== incomingRefreshToken) {
      console.error('[BACKEND] Refresh token mismatch!');
      return res.status(403).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    // 4️⃣ Generate ONLY a new access token
    const accessToken = user.generateAccessToken();

    // 5️⃣ Send new access token (refresh token stays the same)
    const isProd = process.env.NODE_ENV === "production";
    const options = {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "None" : "Lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days (same as refresh token expiry)
    };

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .json({
        success: true,
        message: "New access token issued",
        accessToken, // 👈 frontend uses this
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
// ✅ Controller for forgot password
const forgotPassword = async (req, res) => {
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
    const user = await User.findOne({ email });

    // ⚠️ Always return generic response to avoid revealing whether email is registered
    const genericSuccessMsg =
      "If the email is registered, you will receive a password reset link shortly.";

    if (!user || !user.isVerified) {
      return res.status(500).json({
        success: false,
        message: "No user registered with this email",
      });
    }

    // ✅ Send reset email or OTP only if user is verified
    const result = await sendPasswordResetEmail(user); // handles OTP or token generation & sending

    if (result.success) {
      return res.status(200).json({
        success: true,
        message: genericSuccessMsg,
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
// ✅ Controller for reset password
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
    const user = await User.findById(payload.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // ✅ Update and hash new password (will trigger pre-save middleware)
    user.password = password;
    await user.save();

    return res.status(200).json({
      success: true,
      message:
        "Password has been reset successfully. You can now log in with your new password.",
    });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
// ✅ Get all users (For Admin Dashboard)
const getAllUsers = async (req, res) => {
  try {
    // Get pagination values from query (default: page 1, 10 per page)
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get total count
    const totalUsers = await User.countDocuments();

    // Fetch paginated users and exclude sensitive fields
    const users = await User.find(
      {},
      "-password -otp -otpExpiresAt -refreshToken"
    )
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }); // optional: latest users first

    return res.status(200).json({
      success: true,
      totalUsers,
      currentPage: page,
      totalPages: Math.ceil(totalUsers / limit),
      users,
    });
  } catch (error) {
    console.error("Get all users error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
// ✅ Change current password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    // Validate input presence
    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Get user from request
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if user is verified
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "You must verify your email before changing password",
      });
    }

    // Check current password
    const isPasswordCorrect = await user.isPasswordCorrect(currentPassword);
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
    user.password = newPassword;
    await user.save();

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
// Get User Profile (for Account Settings)
const getUserProfile = async (req, res) => {
  try {
    // ✅ Validate if user is set by auth middleware
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: User authentication failed",
      });
    }

    const userId = req.user._id;

    // ✅ Fetch user details with specific fields
    const user = await User.findById(userId).select("fullName email phone");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User profile fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
      error: error.message, // ✅ Optional for debugging, remove in production
    });
  }
};
// ✅ Controller for Logout
const logout = async (req, res) => {
  try {
    // Optional: Remove refreshToken from user in DB
    if (req.user) {
      await User.findByIdAndUpdate(req.user._id, { refreshToken: "" });
    }

    // Clear cookies
    res
      .clearCookie("accessToken", {
        httpOnly: true,
        secure: true,
        sameSite: "None",
      })
      .clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "None",
      });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};



// ✅ Export all controller functions at the bottom
export {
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
};
