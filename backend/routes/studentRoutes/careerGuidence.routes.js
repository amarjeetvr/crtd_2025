import express from "express";
import {
  createCareerGuidence,
  getCareerGuidence,
  getAllCareerGuidence,
  getDashboardData,
  getTicketHighlights,
  updateStatus,
  deleteCareerGuidence
} from "../../controllers/studentControllers/careerGuidence.controller.js";
import { userValidateToken as jwtAuth } from "../../middlewares/JwtAuth.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

// ✅ Create Career Guidance request (with resume upload)
router.post("/createCareerGuidence", jwtAuth, createCareerGuidence);

// ✅ Get all Career Guidance requests for logged-in user
router.get("/getCareerGuidenceinfo", jwtAuth, getCareerGuidence);
router.get("/getAllCareerGuidence",verifyAdminOrSubAdminToken, getAllCareerGuidence);
router.get("/getDashboardData",verifyAdminOrSubAdminToken, getDashboardData);
router.get("/getTicketHighlights",verifyAdminOrSubAdminToken, getTicketHighlights);
router.put("/updateStatus",verifyAdminOrSubAdminToken, updateStatus);
// router.delete("/delete-Careerguidence/:id", jwtAuth, deleteCareerGuidence);

export default router;
