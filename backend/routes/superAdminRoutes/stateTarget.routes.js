import express from 'express';
import {
  createStateTarget,
  updateStateTarget,
  getAllStateTargets,
  getStateTargetById,
  deleteStateTarget,
  bulkUpdateStateTargets,
  getStateTargetByState
} from '../../controllers/superAdminControllers/stateTarget.controller.js';
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";
const router = express.Router();

// Updated routes to use relative paths since the base path is already set in app.js
router.post('/',verifyAdminOrSubAdminToken, createStateTarget);
router.put('/bulk',verifyAdminOrSubAdminToken, bulkUpdateStateTargets); // Bulk route must come before /:id to avoid conflicts
router.put('/:id',verifyAdminOrSubAdminToken, updateStateTarget);
router.get('/',verifyAdminOrSubAdminToken, getAllStateTargets);
router.get('/:id',verifyAdminOrSubAdminToken, getStateTargetById);
router.delete('/:id',verifyAdminOrSubAdminToken, deleteStateTarget);
router.get('/by-state/:state',verifyAdminOrSubAdminToken, getStateTargetByState);

export default router;
