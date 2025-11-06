import express from "express";
import {
  createEducationalInformation,
  updateEducationalInformation,
  getEducationalInformation,
} from "../../controllers/studentControllers/Education.controller.js";
import { upload } from "../../config/azure.js"; // 👈 switched
import { userValidateToken as jwtAuth } from "../../middlewares/JwtAuth.js";

const router = express.Router();

router.post(
  "/createEducationalinfo",
  jwtAuth,
  upload.single("resume"),
  createEducationalInformation
);
router.put(
  "/updateEducationalinfo",
  jwtAuth,
  upload.single("resume"),
  updateEducationalInformation
);
router.get("/getEducationalinfo", jwtAuth, getEducationalInformation);

export default router;


