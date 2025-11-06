import JobApplication from "../../models/studentModels/jobApplication.model.js";
import JobManagement from "../../models/superAdminModels/jobmanagement.model.js";
import Order from "../../models/studentModels/Order.js"; 
import { generateMsIdFromPayment } from  "../studentControllers/memberController.js"
import mongoose from "mongoose";

// Get all job applications for all jobs (admin view)
export const getAllApplications = async (req, res) => {
   try {
    const applications = await JobApplication.find({})
      .sort({ appliedDate: -1 })
      .populate("userId", "fullName email phone")
      .populate(
        "jobId",
        "jobTitle clientCompany applicationDeadLine location jobStatus jobCategory applicationPostedDate hiringStatus adminStatusChanges"
      );

    const data = await Promise.all(
      applications.map(async (app) => {
        let msId = null;

        if (app.userId?.email) {
          const order = await Order.findOne({
            customer_email: app.userId.email,
            status: "Paid",
          }).sort({ createdAt: -1 });

          if (order) {
            msId = generateMsIdFromPayment(order.razorpay_payment_id);
          }
        }

        return {
          _id: app._id,
          applicationStatus: app.applicationStatus,
          adminStatusChanges:app.adminStatusChanges,
          appliedDate: app.appliedDate,
          experience: app.experience || "",
          user: app.userId
            ? {
                _id: app.userId._id,
                fullName: app.userId.fullName,
                email: app.userId.email,
                phone: app.userId.phone,
                msId, // ✅ added here
              }
            : null,
          job: app.jobId
            ? {
                _id: app.jobId._id,
                jobTitle: app.jobId.jobTitle,
                clientCompany: app.jobId.clientCompany,
                applicationDeadLine: app.jobId.applicationDeadLine,
                location: app.jobId.location,
                jobCategory: app.jobId.jobCategory,
                jobStatus: app.jobId.jobStatus,
                applicationPostedDate: app.jobId.applicationPostedDate,
                hiringStatus: app.jobId.hiringStatus,
                requiredSkills: app.jobId.requiredSkills || [],
              }
            : null,
          skills: app.jobId?.requiredSkills || [],
        };
      })
    );

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getAllApplicationsAdmin = async (req, res) => {
   try {
    const subAdmin = req.subAdmin || null;

    // Build aggregation pipeline for job applications with subAdmin filtering
    const pipeline = [
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "jobmanagements",
          localField: "jobId",
          foreignField: "_id",
          as: "job",
        },
      },
      { $unwind: { path: "$job", preserveNullAndEmptyArrays: true } }
    ];

    // Apply subAdmin filters if subAdmin exists
    if (subAdmin) {
      // Lookup user education details for subAdmin filtering
      pipeline.push({
        $lookup: {
          from: "educations",
          localField: "userId",
          foreignField: "userId",
          as: "education",
        },
      });
      pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

      // Lookup user student details for birth state
      pipeline.push({
        $lookup: {
          from: "students",
          localField: "userId",
          foreignField: "userId",
          as: "student",
        },
      });
      pipeline.push({ $unwind: { path: "$student", preserveNullAndEmptyArrays: true } });

      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      // Filter by passing year (from education data)
      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      // Filter by birth place state (from student permanent address)
      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      // Filter by college state (from education data)
      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          "education.collageState": { $in: collegeStates }
        });
      }

      // Apply filters if any exist
      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }
    }

    // Add sorting
    pipeline.push({ $sort: { appliedDate: -1 } });

    // Execute aggregation
    const applications = await JobApplication.aggregate(pipeline);

    const data = await Promise.all(
      applications.map(async (app) => {
        let msId = null;

        if (app.user?.email) {
          const order = await Order.findOne({
            customer_email: app.user.email,
            status: "Paid",
          }).sort({ createdAt: -1 });

          if (order) {
            msId = generateMsIdFromPayment(order.razorpay_payment_id);
          }
        }
        
        return {
          _id: app._id,
          applicationStatus: app.applicationStatus,
          adminStatusChanges: app.adminStatusChanges,
          appliedDate: app.appliedDate,
          experience: app.experience || "",
          user: app.user
            ? {
                _id: app.user._id,
                fullName: app.user.fullName,
                email: app.user.email,
                phone: app.user.phone,
                msId, // ✅ added here
              }
            : null,
          job: app.job
            ? {
                _id: app.job._id,
                jobTitle: app.job.jobTitle,
                clientCompany: app.job.clientCompany,
                applicationDeadLine: app.job.applicationDeadLine,
                location: app.job.location,
                jobCategory: app.job.jobCategory,
                jobStatus: app.job.jobStatus,
                applicationPostedDate: app.job.applicationPostedDate,
                hiringStatus: app.job.hiringStatus,
                requiredSkills: app.job.requiredSkills || [],
              }
            : null,
          skills: app.job?.requiredSkills || [],
        };
      })
    );

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all applications for a job
export const getApplicantsForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const subAdmin = req.subAdmin || null;

    // Build aggregation pipeline for job applications with subAdmin filtering
    const pipeline = [
      { $match: { jobId: new mongoose.Types.ObjectId(jobId) } },
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "jobmanagements",
          localField: "jobId",
          foreignField: "_id",
          as: "job",
        },
      },
      { $unwind: { path: "$job", preserveNullAndEmptyArrays: true } }
    ];

    // Apply subAdmin filters if subAdmin exists
    if (subAdmin) {
      // Lookup user education details for subAdmin filtering
      pipeline.push({
        $lookup: {
          from: "educations",
          localField: "userId",
          foreignField: "userId",
          as: "education",
        },
      });
      pipeline.push({ $unwind: { path: "$education", preserveNullAndEmptyArrays: true } });

      // Lookup user student details for birth state
      pipeline.push({
        $lookup: {
          from: "students",
          localField: "userId",
          foreignField: "userId",
          as: "student",
        },
      });
      pipeline.push({ $unwind: { path: "$student", preserveNullAndEmptyArrays: true } });

      const { passingYear, birthPlaceState, collegeStates } = subAdmin;
      const subAdminFilters = [];

      // Filter by passing year (from education data)
      if (passingYear && passingYear.length > 0) {
        subAdminFilters.push({
          $expr: {
            $in: [{ $toString: "$education.yearOfPassing" }, passingYear]
          }
        });
      }

      // Filter by birth place state (from student permanent address)
      if (birthPlaceState && birthPlaceState.length > 0) {
        subAdminFilters.push({
          "student.permanentAddress.birthState": { $in: birthPlaceState }
        });
      }

      // Filter by college state (from education data)
      if (collegeStates && collegeStates.length > 0) {
        subAdminFilters.push({
          "education.collageState": { $in: collegeStates }
        });
      }

      // Apply filters if any exist
      if (subAdminFilters.length > 0) {
        pipeline.push({
          $match: {
            $and: subAdminFilters
          }
        });
      }
    }

    // Execute aggregation
    const applications = await JobApplication.aggregate(pipeline);

    const data = await Promise.all(
      applications.map(async (app) => {
        let msId = null;

        if (app.user?.email) {
          // Find latest paid order for this user
          const order = await Order.findOne({
            customer_email: app.user.email,
            status: "Paid",
          }).sort({ createdAt: -1 });

          if (order) {
            msId = generateMsIdFromPayment(order.razorpay_payment_id);
          }
        }

        return {
          _id: app._id,
          applicationStatus: app.applicationStatus,
          adminStatusChanges: app.adminStatusChanges || [],
          appliedDate: app.appliedDate,
          experience: app.experience || "",
          user: app.user
            ? {
                _id: app.user._id,
                fullName: app.user.fullName,
                email: app.user.email,
                phone: app.user.phone,
                msId, // ✅ msId added
              }
            : null,
          job: app.job
            ? {
                _id: app.job._id,
                jobTitle: app.job.jobTitle,
                requiredSkills: app.job.requiredSkills || [],
              }
            : null,
          skills: app.job?.requiredSkills || [],
        };
      })
    );

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get details for a specific application
export const getApplicantDetails = async (req, res) => {
  try {
    const { jobId, applicationId } = req.params;
    const application = await JobApplication.findOne({ _id: applicationId, jobId })
      .populate("userId", "fullName email phone")
      .populate("jobId", "jobTitle requiredSkills adminStatusChanges");
    if (!application) return res.status(404).json({ error: "Application not found" });
    // Map response for frontend compatibility
    const mapped = {
      _id: application._id,
      applicationStatus: application.applicationStatus,
      appliedDate: application.appliedDate,
      experience: application.experience || "",
      user: application.userId ? {
        _id: application.userId._id,
        fullName: application.userId.fullName,
        email: application.userId.email,
        phone: application.userId.phone,
      } : null,
      job: application.jobId ? {
        _id: application.jobId._id,
        jobTitle: application.jobId.jobTitle,
        requiredSkills: application.jobId.requiredSkills || [],
      } : null,
      skills: application.jobId?.requiredSkills || [],
    };
    res.json({ success: true, data: mapped });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new application (for testing/admin)
export const createApplication = async (req, res) => {
  try {
    const { userId, jobId, experience, skills } = req.body;
    const application = new JobApplication({ userId, jobId, experience, skills });
    await application.save();
    res.status(201).json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { jobId, applicationId } = req.params;
    const { applicationStatus, experience, skills } = req.body;
    const application = await JobApplication.findOneAndUpdate(
      { _id: applicationId, jobId },
      {
  applicationStatus,
  experience,
  skills,
  adminStatusChanges: applicationStatus === "Applied" ? "Rejected" : "Selected"
},
      { new: true }
    );
    if (!application) return res.status(404).json({ error: "Application not found" });
    res.json(application);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};