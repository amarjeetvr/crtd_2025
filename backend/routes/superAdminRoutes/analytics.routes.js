import express from 'express';
import { getYearlyAnalytics, getProjectionYearData, updateTargetUsers, updateProjectionYear } from '../../controllers/superAdminControllers/analytics.controller.js';
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

router.get('/yearly-analytics', verifyAdminOrSubAdminToken, getYearlyAnalytics);
router.get('/projection-year-data',verifyAdminOrSubAdminToken, getProjectionYearData);
router.post('/update-target-users',verifyAdminOrSubAdminToken, updateTargetUsers);
router.post('/update-target-users', verifyAdminOrSubAdminToken, updateTargetUsers);
router.post('/update-projection-year',verifyAdminOrSubAdminToken, updateProjectionYear);

export default router;