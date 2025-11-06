import SubAdmin from "../models/subAdminModels/subAdmin.model.js";
import jwt from "jsonwebtoken";

// 🔐 Get token from Authorization header or cookie
const getTokenFromRequest = (req) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  const tokenFromHeader = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;
  const tokenFromCookie = req.cookies?.accessToken;
  return tokenFromHeader || tokenFromCookie;
};

// 🔍 Decode JWT token
const decodeToken = (token, secret) => {
  if (!token) {
    throw new Error("No token provided");
  }
  if (!secret) {
    throw new Error("JWT secret is not defined in environment variables");
  }
  return jwt.verify(token, secret);
};

// ✅ Middleware 1: SubAdmin ONLY for OTP verification — uses otpToken
const subAdminValidateOtpToken = async (req, res, next) => {
  try {
    const token = getTokenFromRequest(req);
    const decoded = decodeToken(token, process.env.OTP_TOKEN_SECRET);

    const subAdmin = await SubAdmin.findById(decoded._id || decoded.id);
    if (!subAdmin) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: SubAdmin not found",
      });
    }

    req.subAdmin = subAdmin;
    req.subAdminId = subAdmin._id;
    next();
  } catch (error) {
    console.error("OTP token error:", error.message);
    const message =
      error.name === "TokenExpiredError"
        ? "OTP token has expired"
        : error.name === "JsonWebTokenError"
        ? "Invalid OTP token"
        : error.message;
    return res.status(401).json({ success: false, message });
  }
};

// ✅ Middleware 2: SubAdmin AFTER login — requires accessToken
const subAdminValidateToken = async (req, res, next) => {
  try {
    const token = getTokenFromRequest(req);
    const decoded = decodeToken(token, process.env.ACCESS_TOKEN_SECRET);

    const subAdmin = await SubAdmin.findById(decoded._id || decoded.id);
    if (!subAdmin) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: SubAdmin not found",
      });
    }

    // add subAdmin to request
    req.subAdmin = subAdmin;
    req.subAdminId = subAdmin._id;

    next();
  } catch (error) {
    console.error("Access token error:", error.message);
    const message =
      error.name === "TokenExpiredError"
        ? "Access token has expired"
        : error.name === "JsonWebTokenError"
        ? "Invalid access token"
        : error.message;
    return res.status(401).json({ success: false, message });
  }
};

// ✅ Middleware 4: Page permission check
const checkSubAdminPermission = (page) => {
  return (req, res, next) => {
    try {
      if (!req.subAdmin) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized: SubAdmin not authenticated",
        });
      }

      const permissions = req.subAdmin.permissionExcess?.[page];
      if (!permissions) {
        return res.status(403).json({
          success: false,
          message: `Access denied: No permissions found for page "${page}"`,
        });
      }

      // Decide required permission based on HTTP method
      let required;
      switch (req.method) {
        case "GET":
          required = "view";
          break;
        case "POST":
        case "PUT":
        case "PATCH":
        case "DELETE":
          required = "edit";
          break;
        default:
          required = "view";
      }

      if (!permissions[required]) {
        return res.status(403).json({
          success: false,
          message: `Access denied: You don't have ${required} permission for ${page}`,
        });
      }

      next();
    } catch (err) {
      console.error("Permission check error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Internal server error during permission check",
      });
    }
  };
};

const filterByStateAccess = (req, res, next) => {
  try {
    if (!req.subAdmin) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: SubAdmin not authenticated",
      });
    }

    const allowedBirthStates = req.subAdmin.birthPlaceStates || [];
    const allowedCollegeStates = req.subAdmin.collegeStates || [];

    if (
      (!allowedBirthStates || allowedBirthStates.length === 0) &&
      (!allowedCollegeStates || allowedCollegeStates.length === 0)
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied: No state permissions granted",
      });
    }

    // 👉 Attach filters for Student and Education models separately
    req.stateFilters = {
      studentFilter:
        allowedBirthStates.length > 0
          ? { "permanentAddress.birthState": { $in: allowedBirthStates } }
          : {},

      educationFilter:
        allowedCollegeStates.length > 0
          ? { collageState: { $in: allowedCollegeStates } }
          : {},
    };

    next();
  } catch (err) {
    console.error("State access filter error:", err.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error during state access filter",
    });
  }
};

export {
  subAdminValidateOtpToken,
  subAdminValidateToken,
  checkSubAdminPermission,
  filterByStateAccess
};
