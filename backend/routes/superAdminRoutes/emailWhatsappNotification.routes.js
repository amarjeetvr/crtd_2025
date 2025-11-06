import express from "express";
import {
  getVerifiedAndUnverifiedUser,
  getUserStateDistributation,
  getAllStudentAndEducationDetails,
  sendEmailMessageNotification
} from "../../controllers/superAdminControllers/emailWhatsappNotification.controller.js";
const router = express.Router();
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

router.get("/getVerifiedAndUnverifiedUser",verifyAdminOrSubAdminToken, getVerifiedAndUnverifiedUser);
router.get("/getUserStateDistributations",verifyAdminOrSubAdminToken, getUserStateDistributation);
router.get("/getAllStudentEducationDetails", verifyAdminOrSubAdminToken, getAllStudentAndEducationDetails);
router.put("/email-notification/:id",verifyAdminOrSubAdminToken, sendEmailMessageNotification);

export default router;
