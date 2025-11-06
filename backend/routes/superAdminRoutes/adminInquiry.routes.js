import express from "express";
import { sendinquiry,
        getall,
        resolve,
        updateStatus,
        deleteInquiry,
        sendOTP,
        verifyOTP,
        resendOTP
      } from "../../controllers/superAdminControllers/inquiry.controller.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

// POST route
router.post("/sendinquiry", sendinquiry);

// GET route
router.get("/getall",verifyAdminOrSubAdminToken, getall);
router.put("/resolve",verifyAdminOrSubAdminToken,resolve);
router.put("/updateStatus",verifyAdminOrSubAdminToken, updateStatus);
router.delete("/delete/:id",verifyAdminOrSubAdminToken, deleteInquiry);

router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);
router.post("/resend-otp", resendOTP);

export default router;
