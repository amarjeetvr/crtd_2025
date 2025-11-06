import express from "express";
import { userValidateToken as JwtAuth } from "../../middlewares/JwtAuth.js";
import {
  createStudentProfileDetails,
  updateStudentProfileDetails,
  getStudentProfileDetails,
  getStudentProfileDetailsById,
} from "../../controllers/studentControllers/personalDetails.controller.js";
const router = express.Router();

// 🔒 Protected route to create student profile
router.post("/createStudentProfile", JwtAuth, createStudentProfileDetails);
router.put("/updateStudentProfile", JwtAuth, updateStudentProfileDetails);
router.get("/getStudentProfile", JwtAuth, getStudentProfileDetails);
router.get("/getStudentProfileById/:id",JwtAuth, getStudentProfileDetailsById);

export default router;
