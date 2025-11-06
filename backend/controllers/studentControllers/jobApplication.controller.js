
import mongoose from "mongoose";

import JobApplication from "../../models/studentModels/jobApplication.model.js";
import emitter from '../../Utils/notificationsEmitter.js';
import JobManagement from "../../models/superAdminModels/jobmanagement.model.js";

/* Apply to a job */
const applyToJob = async (req, res) => {
  try {
    const userId = req.userId; // from JwtAuth
    const { jobId } = req.body;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized: userId is missing." });
    }
    if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Valid jobId is required." });
    }

    const job = await JobManagement.findOne({
      _id: jobId,
      isDeleted: false,
      // only allow applying if Active
    });

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found or inactive." });
    }

    // if expired treat as inactive
    if (job.applicationDeadLine < Date.now()) {
      return res.status(400).json({ success: false, message: "Application deadline has passed." });
    }

    const newApplication = new JobApplication({
      userId,
      jobId,
      applicationStatus: "Applied",
    });

    const saved = await newApplication.save();

    // emit notification for admins
    try {
      emitter.emit('notification', {
        type: 'applications',
        title: "Today's New Application For Interview",
        summary: `A new application was submitted`,
        time: saved.appliedDate || new Date(),
        link: '/admin/Applications',
        count: 1,
      });
    } catch (e) { /* ignore emitter errors */ }

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      data: {
        _id: saved._id,
        userId: saved.userId,
        jobId: saved.jobId,
        applicationStatus: saved.applicationStatus,
        appliedDate: saved.appliedDate,
      },
    });
  } catch (error) {
    // handle unique index duplicate error
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "You have already applied for this job." });
    }
    console.error("Error applying for job:", error);
    return res.status(500).json({ success: false, message: "Internal server error.", error: error.message });
  }
};

/* Get applications of the current student */
const getMyApplications = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) return res.status(401).json({ success: false, message: "Unauthorized." });

    const applications = await JobApplication.find({ userId })
      .populate({ path: "jobId", select: "jobTitle clientCompany applicationDeadLine location jobStatus jobCategory" })
      .sort({ createdAt: -1 });

    const data = applications.map((app) => ({
      _id: app._id,
      applicationStatus: app.applicationStatus,
      appliedDate: app.appliedDate,
      job: app.jobId ? {
        _id: app.jobId._id,
        jobTitle: app.jobId.jobTitle,
        clientCompany: app.jobId.clientCompany,
         applicationDeadLine: app.jobId.applicationDeadLine
      ? new Date(app.jobId.applicationDeadLine).toISOString().split("T")[0]
      : null,
        location: app.jobId.location,
        jobCategory: app.jobId.jobCategory,
        jobStatus: app.jobId.jobStatus,
      } : null,
    }));

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error getting my applications:", error);
    return res.status(500).json({ success: false, message: "Internal server error.", error: error.message });
  }
};

/* Admin / Superadmin: Get list of applicants for a job */
const getApplicantsForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    if (!jobId || !mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid jobId." });
    }

    // First, verify the job exists
    const job = await JobManagement.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found." });
    }

    const applications = await JobApplication.find({ jobId })
      .populate({ path: "userId", select: "name email contactNumber", model: "User"}) // adjust fields according to your User/Student model
      .sort({ createdAt: -1 });

    const data = applications.map((app) => ({
      _id: app._id,
      user: app.userId ? { _id: app.userId._id, name: app.userId.name, email: app.userId.email, contact: app.userId.contactNumber || "Not provided" } : null,
      applicationStatus: app.applicationStatus,
      appliedDate: app.appliedDate,
      createdAt: app.createdAt,
    }));

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error fetching applicants:", error);
    return res.status(500).json({ success: false, message: "Internal server error.", error: error.message });
  }
};

/* Student-facing: List jobs (active/non-deleted) with pagination & filters
   This will reuse your JobManagement queries, but we expose a student route */
const listAvailableJobsForStudents = async (req, res) => {
  try {
    // reuse same query logic as getAllJobsDetails but force isDeleted:false
    const {
      page = 1,
      limit = 10,
      status,
      employmentType,
      workMode,
      search,
    } = req.query;
    const pageNum = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);

    const filter = { isDeleted: false };
    if (status) filter.jobStatus = status;
    if (employmentType) filter.employmentType = employmentType;
    if (workMode) filter.workMode = workMode;
    if (search) filter.jobTitle = { $regex: search, $options: "i" };

    const total = await JobManagement.countDocuments(filter);
    const jobs = await JobManagement.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * pageSize)
      .limit(pageSize);

    const now = Date.now();
    const data = jobs.map((job) => {
      const isExpired = job.applicationDeadLine < now;
      const computedStatus = isExpired ? "Inactive" : "Active";
      if (job.jobStatus !== computedStatus) {
        job.jobStatus = computedStatus;
        job.save().catch((e) => console.error("status update:", e.message));
      }
      return {
        _id: job._id,
        jobTitle: job.jobTitle,
        jobCategory: job.jobCategory,
        salaryPackage: job.salaryPackage,
        requiredSkills: job.requiredSkills,
        employmentType: job.employmentType,
        workMode: job.workMode,
        jobStatus: job.jobStatus,
        location: job.location,
        numberOfVacancies: job.numberOfVacancies,
        clientCompany: job.clientCompany,
        applicationDeadLine: new Date(job.applicationDeadLine).toISOString().split("T")[0],
      };
    });

    return res.status(200).json({
      success: true,
      currentPage: pageNum,
      totalPages: Math.ceil(total / pageSize),
      totalJobs: total,
      data,
    });
  } catch (error) {
    console.error("Error listing jobs for students:", error);
    return res.status(500).json({ success: false, message: "Internal server error.", error: error.message });
  }

};
// In your student jobApplication controller
// const getMyApplications = async (req, res) => {
//   try {
//     const userId = req.user._id; // assuming you use JWT and set req.user
//     const applications = await JobApplication.find({ userId })
//       .populate("jobId", "jobTitle clientCompany applicationDeadLine location jobStatus jobCategory");
//     const data = applications.map(app => ({
//       _id: app._id,
//       applicationStatus: app.applicationStatus,
//       appliedDate: app.appliedDate,
//       job: app.jobId ? {
//         _id: app.jobId._id,
//         jobTitle: app.jobId.jobTitle,
//         clientCompany: app.jobId.clientCompany,
//         applicationDeadLine: app.jobId.applicationDeadLine,
//         location: app.jobId.location,
//         jobCategory: app.jobId.jobCategory,
//         jobStatus: app.jobId.jobStatus,
//       } : null,
//     }));
//     res.json({ success: true, data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

/* Get detailed applicant information */
const getApplicantDetails = async (req, res) => {
  try {
    const { applicationId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({ success: false, message: "Invalid application ID." });
    }

    const application = await JobApplication.findById(applicationId)
      .populate({
        path: "userId",
        select: "name email contactNumber", // Add other fields you need
        model: "User"
      })
      .populate({
        path: "jobId",
        select: "jobTitle requiredSkills applicationDeadLine",
        model: "JobManagement"
      });

    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found." });
    }

    // You might need to get additional student details from your Student model
    const studentDetails = await Student.findOne({ userId: application.userId._id })
      .select("skills experience"); // Adjust based on your Student model

    return res.status(200).json({
      success: true,
      data: {
        _id: application._id,
        user: {
          _id: application.userId._id,
          name: application.userId.name,
          email: application.userId.email,
          contact: application.userId.contactNumber || "Not provided"
        },
        job: {
          _id: application.jobId._id,
          jobTitle: application.jobId.jobTitle,
          requiredSkills: application.jobId.requiredSkills || []
        },
        applicationStatus: application.applicationStatus,
        appliedDate: application.appliedDate,
        skills: studentDetails?.skills || [],
        experience: studentDetails?.experience || "Not specified"
      }
    });
  } catch (error) {
    console.error("Error fetching applicant details:", error);
    return res.status(500).json({ success: false, message: "Internal server error.", error: error.message });
  }
};

/* Update application status */
const updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { applicationStatus } = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(applicationId)) {
      return res.status(400).json({ success: false, message: "Invalid application ID." });
    }
    
    const validStatuses = ["Applied", "Rejected"];
    if (!validStatuses.includes(applicationStatus)) {
      return res.status(400).json({ success: false, message: "Invalid status." });
    }
    
    const application = await JobApplication.findByIdAndUpdate(
      applicationId,
      { applicationStatus },
      { new: true, runValidators: true }
    );
    
    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found." });
    }
    
    return res.status(200).json({
      success: true,
      message: "Application status updated successfully.",
      data: application
    });
  } catch (error) {
    console.error("Error updating application status:", error);
    return res.status(500).json({ success: false, message: "Internal server error.", error: error.message });
  }
};

export {
  applyToJob,
  getMyApplications,
  getApplicantsForJob,
  listAvailableJobsForStudents,
  getApplicantDetails,
  updateApplicationStatus,
};




// old code

// import JobApplication from "../../models/studentModels/jobApplication.model.js";
// import JobManagement from "../../models/superAdminModels/jobmanagement.model.js";

// // Apply job
// const applyToJob = async (req, res) => {
//   try {
//     const userId = req.userId; // ✅ Set by jwtAuth middleware
//     const { jobId } = req.body;

//     // 🔒 Validate userId
//     if (!userId) {
//       return res.status(401).json({
//         success: false,
//         message: "Unauthorized: userId is missing.",
//       });
//     }

//     // 🔒 Validate jobId
//     if (!jobId) {
//       return res.status(400).json({
//         success: false,
//         message: "Job ID is required.",
//       });
//     }

//     // 📌 Check if the job exists and is active
//     const job = await JobManagement.findOne({
//       _id: jobId,
//       isDeleted: false,
//       jobStatus: "Active",
//     });

//     if (!job) {
//       return res.status(404).json({
//         success: false,
//         message: "Job not found or inactive.",
//       });
//     }

//     // 🛑 Check if user has already applied
//     const alreadyApplied = await JobApplication.findOne({ userId, jobId });

//     if (alreadyApplied) {
//       return res.status(409).json({
//         success: false,
//         message: "You have already applied for this job.",
//       });
//     }

//     // ✅ Create a new application
//     const newApplication = new JobApplication({
//       userId,
//       jobId,
//       applicationStatus: "Applied",
//     });

//     const savedApplication = await newApplication.save();

//     return res.status(201).json({
//       success: true,
//       message: "Application submitted successfully.",
//       data: {
//         userId: savedApplication.userId,
//         jobId: savedApplication.jobId,
//         applicationStatus: savedApplication.applicationStatus,
//         appliedDate: savedApplication.appliedDate,
//       },
//     });
//   } catch (error) {
//     console.error("Error applying for job:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Internal server error.",
//       error: error.message,
//     });
//   }
// };



// export { applyToJob, getMyApplications };

