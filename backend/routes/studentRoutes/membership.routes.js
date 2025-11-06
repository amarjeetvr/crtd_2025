import { getMembershipDetails } from "../../controllers/studentControllers/memberhip.controller.js";
import express from "express";

const router = express.Router();

router.get("/membership-details", getMembershipDetails);

export default router;
