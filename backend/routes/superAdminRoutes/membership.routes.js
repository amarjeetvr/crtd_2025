import {
  getMembershipDetails,
  updateMembershipDetails,
  getAllTargets,
  updateTarget
} from "../../controllers/superAdminControllers/membership.controller.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";
import express from "express";

const router = express.Router();

router.get("/membership-details", getMembershipDetails);
router.post("/update-membership-details",verifyAdminOrSubAdminToken, updateMembershipDetails);
router.get("/targets",verifyAdminOrSubAdminToken, getAllTargets);
router.post("/update-target",verifyAdminOrSubAdminToken, updateTarget);

export default router;
