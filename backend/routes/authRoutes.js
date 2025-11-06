import express from "express";
import { userValidateToken } from "../middlewares/JwtAuth.js";

const router = express.Router();

//- /api/auth/verify   - For ProtectedRoute to verify token and get user data
router.get("/verify", userValidateToken, (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      fullName: req.user.fullName,
    },
  });
});

export default router;