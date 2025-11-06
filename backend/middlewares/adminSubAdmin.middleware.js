import jwt from "jsonwebtoken";
import Admin from "../models/superAdminModels/admin.model.js";
import SubAdmin from "../models/subAdminModels/subAdmin.model.js";

const getTokenFromRequest = (req) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  const tokenFromHeader = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : null;
  const tokenFromCookie = req.cookies?.accessToken;
  return tokenFromHeader || tokenFromCookie;
};

const verifyAdminOrSubAdminToken = async (req, res, next) => {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided.",
      });
    }

    // 🔍 Decode token
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // 1️⃣ Check Admin
    const admin = await Admin.findById(decoded._id || decoded.id);
    if (admin) {
      req.admin = admin;
      req.adminId = admin._id;
      return next();
    }

    // 2️⃣ Check SubAdmin
    const subAdmin = await SubAdmin.findById(decoded._id || decoded.id);
    if (subAdmin) {
      req.subAdmin = subAdmin;
      req.subAdminId = subAdmin._id;
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Invalid token: Not an Admin or SubAdmin",
    });
  } catch (error) {
    console.error("verifyAdminOrSubAdminToken error:", error.message);
    const message =
      error.name === "TokenExpiredError"
        ? "Access token has expired"
        : error.name === "JsonWebTokenError"
        ? "Invalid access token"
        : "Unauthorized";
    return res.status(401).json({ success: false, message });
  }
};

export { verifyAdminOrSubAdminToken };






















// import jwt from "jsonwebtoken";
// import Admin from "../models/superAdminModels/admin.model.js";
// import SubAdmin from "../models/subAdminModels/subAdmin.model.js";

// const verifyAdminOrSubAdminToken = async (req, res, next) => {
//   try {
//     const token = req.headers["authorization"]?.split(" ")[1]  ||  req.cookies?.accessToken 

//     if (!token) {
//       return res.status(401).json({
//         success: false,
//         message: "Access denied. No token provided.",
//       });
//     }

//     // Decode token
//     const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

//     // 1️⃣ Try to find Admin
//     const admin = await Admin.findById(decoded._id);
//     if (admin) {
//       req.admin = admin;
//       return next();
//     }

//     // 2️⃣ Try to find SubAdmin
//     const subAdmin = await SubAdmin.findById(decoded._id);
//     if (subAdmin) {
//       req.subAdmin = subAdmin;
//       return next();
//     }

//     return res.status(403).json({
//       success: false,
//       message: "Invalid token: Not an Admin or SubAdmin",
//     });
//   } catch (error) {
//     console.error("verifyAdminOrSubAdminToken error:", error.message);
//     return res.status(401).json({
//       success: false,
//       message: "Unauthorized: Invalid or expired token",
//     });
//   }
// };

// export {verifyAdminOrSubAdminToken};
