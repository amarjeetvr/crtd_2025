import express from "express";
import {
  addSubject,
  addTimeSlot,
  addMentor,
  addPricing,
  updateSubject,
  updateTimeSlot,
  updateMentor,
  updatePricing,
  deleteSubject,
  deleteTimeSlot,
  deleteMentor,
  getSubject,
  getTimeSlot,
  getMentor,
  getPricing,
  getAllSubject,
  getAllTimeSlot,
  getAllMentor,
  addBenifites,
  deleteBenifites,
} from "../../controllers/superAdminControllers/careerGuidanceAdmin.controller.js";
const router = express.Router();
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";


// Create routes
router.post("/addSubject",verifyAdminOrSubAdminToken, addSubject);
router.post("/addTimeSlot",verifyAdminOrSubAdminToken, addTimeSlot);
router.post("/addMentor",verifyAdminOrSubAdminToken, addMentor);
router.post("/addPricing",verifyAdminOrSubAdminToken,addPricing);

// Edite Routes
router.put("/updateSubject/:subjectId",verifyAdminOrSubAdminToken,updateSubject);
router.put("/updateTimeSlot/:timeSlotId",verifyAdminOrSubAdminToken, updateTimeSlot);
router.put("/updateMentor/:mentorId",verifyAdminOrSubAdminToken,updateMentor);
router.put("/updatePricing",verifyAdminOrSubAdminToken,updatePricing);

// Delete Routes
router.delete("/deleteSubject/:id",verifyAdminOrSubAdminToken,deleteSubject);
router.delete("/deleteTimeSlot/:id",verifyAdminOrSubAdminToken,deleteTimeSlot);
router.delete("/deleteMentor/:id",verifyAdminOrSubAdminToken,deleteMentor);

//Get Routes
router.get("/getSubject", getSubject);
router.get("/getTimeSlot",getTimeSlot);
router.get("/getMentor", getMentor);
router.get("/getPricing",getPricing);


//Get All Subjects,TimeSlot,Mentor
router.get("/getAllSubject",getAllSubject);
router.get("/getAllTimeSlot", getAllTimeSlot);
router.get("/getAllMentor", getAllMentor);


//Benifit Routes
router.post("/addBenifit/:subjectId",verifyAdminOrSubAdminToken,addBenifites);
router.delete("/deleteBenifit/:subjectId",verifyAdminOrSubAdminToken,deleteBenifites);



export default router;
