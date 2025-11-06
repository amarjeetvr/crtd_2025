import express from "express";
import {
  createJob,
  updateJobDetails,
  getJobDetail,
  deleteJob,
  getAllJobsDetails,
} from "../../controllers/superAdminControllers/jobmanagement.controller.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";
import { userValidateToken as JwtAuth } from "../../middlewares/JwtAuth.js";

const router = express.Router();

// 🔐 Only admins can access these routes
router.post("/createJob",verifyAdminOrSubAdminToken, createJob);
router.put("/updateJobDetails/:jobId",verifyAdminOrSubAdminToken, updateJobDetails);
router.get("/getJobDetail/:jobId", getJobDetail);
router.delete("/deleteJob/:jobId",verifyAdminOrSubAdminToken, deleteJob);
router.get("/getAllJobs", getAllJobsDetails);

export default router;
