import express from "express";
import {
     addSubAdmin, 
      updateSubAdmin, 
      getSubAdmin,
      getAllSubAdmin, 
      getSuperAdmin,
      getAllSuperAdmin, 
      activeSubAdminCount, 
      inactiveSubAdminCount, 
      expiredSubAdminCount, 
      getTotalAdminCounts,
      deleteSubAdmin
} from "../../controllers/superAdminControllers/rolesAndPermissions.controller.js";
import {verifyAdminToken} from "../../middlewares/admin.middleware.js";
const router = express.Router();

router.post("/addSubAdmin",verifyAdminToken,addSubAdmin);
router.put("/updateSubAdmin/:id",verifyAdminToken,updateSubAdmin);

router.get("/getSubAdmin/:id",verifyAdminToken,getSubAdmin);
router.get("/getSuperAdmin/:id",verifyAdminToken,getSuperAdmin);
router.get("/getAllSuperAdmin",verifyAdminToken,getAllSuperAdmin);
router.get("/getAllSubAdmin",verifyAdminToken,getAllSubAdmin);

router.get("/activeSubAdminCount",verifyAdminToken,activeSubAdminCount);
router.get("/inactiveSubAdminCount",verifyAdminToken,inactiveSubAdminCount);
router.get("/expiredSubAdminCount",verifyAdminToken,expiredSubAdminCount);
router.get("/getTotalAdminCounts",verifyAdminToken,getTotalAdminCounts);
router.delete("/deleteSubAdmin/:id",verifyAdminToken,deleteSubAdmin);

export default router; 