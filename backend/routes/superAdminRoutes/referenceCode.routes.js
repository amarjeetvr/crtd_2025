import express from "express";
import {
  createReference,
  editReference,
  deleteReference,
  getReference,
  getAllReferences,
  getUserCount
} from "../../controllers/superAdminControllers/ReferenceCode.controllers.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

// 🔐 Only admins can access sensitive routes
router.post("/create",verifyAdminOrSubAdminToken,  createReference);              
router.put("/edit/:referenceId",verifyAdminOrSubAdminToken, editReference);      
router.delete("/delete/:referenceId",verifyAdminOrSubAdminToken, deleteReference); 
router.get("/details/:referenceId",  getReference);   
router.get("/list",verifyAdminOrSubAdminToken, getAllReferences);
router.get("/users/count",verifyAdminOrSubAdminToken, getUserCount);

export default router;