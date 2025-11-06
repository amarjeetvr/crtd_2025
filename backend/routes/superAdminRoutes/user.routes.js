import express from "express";
import { 
  addUserFeedback,
  getUserFeedback,
  getUserResume,
  getCompleteUserProfile,
  getAllUsersAdmin, 
  getRegisteredUsers, 
  getNonRegisteredUsers,
  getExpiredUsers,
  getUsersByState,
  getUsersByCollegeState,
  getDashboardStatsWithComparison,
  getTodayStats,
  getDailyRegisteredUsers,
  //  updateUser,
  deleteUser
} from "../../controllers/superAdminControllers/User.controller.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

router.post("/add-user-feedback/:userId",verifyAdminOrSubAdminToken, addUserFeedback);
router.get("/get-user-feedback/:userId",verifyAdminOrSubAdminToken, getUserFeedback);
router.get("/get-user-resume/:userId",verifyAdminOrSubAdminToken, getUserResume);
router.get("/get-complete-profile/:userId",verifyAdminOrSubAdminToken, getCompleteUserProfile);
router.get("/all-users", verifyAdminOrSubAdminToken, getAllUsersAdmin);
router.get("/registered-users",verifyAdminOrSubAdminToken, getRegisteredUsers);
router.get("/non-registered-users",verifyAdminOrSubAdminToken, getNonRegisteredUsers);
router.get("/expired-users",verifyAdminOrSubAdminToken, getExpiredUsers);
router.get("/users-by-state",verifyAdminOrSubAdminToken, getUsersByState);
router.get("/users-by-college-state",verifyAdminOrSubAdminToken, getUsersByCollegeState); 
router.get("/stats-with-comparison",verifyAdminOrSubAdminToken, getDashboardStatsWithComparison);
router.get("/today",verifyAdminOrSubAdminToken, getTodayStats);
router.get('/daily-registered-users',verifyAdminOrSubAdminToken, getDailyRegisteredUsers);

// router.put("/:id", updateUser);   // Edit user
router.delete("/delete-user/:id",verifyAdminOrSubAdminToken, deleteUser); // Delete user

export default router;
