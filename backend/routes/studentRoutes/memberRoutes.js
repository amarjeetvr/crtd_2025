import express from 'express';
import { checkMembershipStatus } from '../../controllers/studentControllers/memberController.js';
import { userValidateToken as JwtAuth } from "../../middlewares/JwtAuth.js";

const router = express.Router();

// 🔒 This could be protected with JWT if login in place
router.get('/membership', JwtAuth, checkMembershipStatus);

export default router;