import express from "express";

import { applyToJob, getMyApplications } from "../../controllers/studentControllers/jobApplication.controller.js";
import { userValidateToken as JwtAuth } from "../../middlewares/JwtAuth.js";

const router = express.Router();

// POST /api/job/apply -> mounted as /api/job/apply in app.js
router.post("/job/apply", JwtAuth, applyToJob);

// GET /api/my-applications -> mounted as /api/my-applications in app.js
router.get("/my-applications", JwtAuth, getMyApplications);


export default router;
