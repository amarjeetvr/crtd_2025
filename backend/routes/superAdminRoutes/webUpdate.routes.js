import express from "express";
import {upload} from "../../config/azure.js";

import {
  addLogo,
  updateLogo,
  deleteLogo,
  getLogo,
  getAllLogos,
  getLogoForWebsite,
} from "../../controllers/superAdminControllers/webUpdatelogo.controller.js";

import {
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getTestimonial,
  getAllTestimonials,
  getAllTestimonialsByStatus,
} from "../../controllers/superAdminControllers/webUpdateTestimonial.controller.js";

import {
  createFreshersPlaced,
  updateFreshersPlaced,
  getFreshersPlaced,
} from "../../controllers/superAdminControllers/webUpdateFreshersPlaced.controller.js";

import {
  createCollaboration,
  updateCollaboration,
  getAllCollaborations,
} from "../../controllers/superAdminControllers/webUpdateCollabrations.controller.js";

import {
  createJob,
  updateJob,
  deleteJob,
  getAllFreshersJobs
} from "../../controllers/superAdminControllers/WebUpdateFreshersJob.controller.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();

// ✅ WebLogo Routes
router.post("/add-logo",verifyAdminOrSubAdminToken, upload.single("companyLogo"), addLogo);
router.put("/update-logo/:id",verifyAdminOrSubAdminToken, upload.single("companyLogo"), updateLogo);
router.delete("/delete-logo/:id",verifyAdminOrSubAdminToken, deleteLogo);
router.get("/get-logo/:id", getLogo);
router.get("/get-all-logos", getAllLogos);
router.get("/get-logos-for-website", getLogoForWebsite);

// ✅ WebTestimonial Routes
router.post("/create-testimonial",verifyAdminOrSubAdminToken, createTestimonial);
router.put("/update-testimonial/:id",verifyAdminOrSubAdminToken, updateTestimonial);
router.delete("/delete-testimonial/:id",verifyAdminOrSubAdminToken, deleteTestimonial);
router.get("/get-testimonial/:id", getTestimonial);
router.get("/get-all-testimonials", getAllTestimonials);
router.get("/get-all-testimonials-by-status", getAllTestimonialsByStatus);

// ✅ WebFreshers Routes
router.post("/create-freshers-placed",verifyAdminOrSubAdminToken, createFreshersPlaced);
router.put("/update-freshers-placed",verifyAdminOrSubAdminToken, updateFreshersPlaced);
router.get("/get-freshers-placed", getFreshersPlaced);

// ✅ WebCollaboration Routes
router.post("/create-collaboration",verifyAdminOrSubAdminToken, createCollaboration);
router.put("/update-collaboration",verifyAdminOrSubAdminToken, updateCollaboration);
router.get("/get-all-collaborations", getAllCollaborations);

//fresherjob routes
router.post("/create-freshersjobs",verifyAdminOrSubAdminToken, createJob);
router.put("/update-freshersjobs/:id",verifyAdminOrSubAdminToken, updateJob);
router.delete("/delete-fresherjobs/:id",verifyAdminOrSubAdminToken, deleteJob);
router.get("/getall-freshersjobs", getAllFreshersJobs);


export default router;
