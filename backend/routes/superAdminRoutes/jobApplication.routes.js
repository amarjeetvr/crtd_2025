import express from "express";
import {
    getApplicantsForJob,
    getApplicantDetails,
    createApplication,
    updateApplicationStatus,
    getAllApplications,
    getAllApplicationsAdmin
} from "../../controllers/superAdminControllers/jobApplication.controller.js";
import {verifyAdminOrSubAdminToken} from "../../middlewares/adminSubAdmin.middleware.js";

const router = express.Router();


// Get all job applications for all jobs (admin view)
router.get('/applications', getAllApplications);
router.get('/applicationsAdmin',verifyAdminOrSubAdminToken, getAllApplicationsAdmin);
// Get all applicants for a job
router.get('/:jobId/applicants',verifyAdminOrSubAdminToken, getApplicantsForJob);
// Get details for a specific application
router.get("/:jobId/applications/:applicationId",verifyAdminOrSubAdminToken, getApplicantDetails);
// Create a new application (admin/testing)
router.post("/:jobId/applications",verifyAdminOrSubAdminToken, createApplication);
// Update application status
router.put("/:jobId/applications/:applicationId",verifyAdminOrSubAdminToken, updateApplicationStatus);



export default router;