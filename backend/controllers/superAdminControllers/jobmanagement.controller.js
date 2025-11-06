import JobManagement from "../../models/superAdminModels/jobmanagement.model.js";
import mongoose from "mongoose";

// Create a new job
const createJob = async (req, res) => {
  try {
    const {
      jobTitle,
      jobDescription,
      jobCategory, // ✅ New field
      salaryPackage,
      requiredSkills, // Comes as comma-separated string
      employmentType,
      workMode,
      location,
      numberOfVacancies,
      clientCompany,
      //applicationDeadLine, // Comes as YYYY-MM-DD
    } = req.body;

    // ✅ Convert requiredSkills from string → array
    const skillsArray = typeof requiredSkills === "string"
      ? requiredSkills.split(",").map(skill => skill.trim()).filter(skill => skill.length > 0)
      : [];

    // ✅ Basic validation
    if (
      !jobTitle ||
      !jobDescription ||
      !jobCategory || // ✅ Check added for jobCategory
      !salaryPackage ||
      skillsArray.length === 0 ||
      !location ||
      !numberOfVacancies ||
      !clientCompany
      //!applicationDeadLine
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields or invalid skills format.",
      });
    }

    // ✅ Validate date and convert to timestamp
    // const deadlineTimestamp = new Date(applicationDeadLine).getTime();
    // if (isNaN(deadlineTimestamp)) {
    //   return res.status(400).json({
    //     success: false,
    //     message: "Invalid date format for applicationDeadLine. Use YYYY-MM-DD.",
    //   });
    // }

    // ✅ Enum validations
    const validEmploymentTypes = ["Full-Time", "Part-Time", "Internship"];
    const validWorkModes = ["On-Site", "Hybrid", "Remote"];
    const validHiringStatuses = ["Hiring Open", "Hiring Closed"];

    if (
      (employmentType && !validEmploymentTypes.includes(employmentType)) ||
      (workMode && !validWorkModes.includes(workMode))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid value for employmentType or workMode.",
      });
    }

    // ✅ Prevent duplicates
    const existingJob = await JobManagement.findOne({
      jobTitle: jobTitle.trim(),
      clientCompany: clientCompany.trim(),
      location: location.trim(),
      //applicationDeadLine: deadlineTimestamp,
    });

    if (existingJob) {
      return res.status(409).json({
        success: false,
        message: "A job with similar details already exists.",
      });
    }

    // ✅ Create job
    const newJob = new JobManagement({
      jobTitle: jobTitle.trim(),
      jobDescription: jobDescription.trim(),
      jobCategory: jobCategory.trim(), // ✅ Save new field
      salaryPackage: salaryPackage.trim(),
      requiredSkills: skillsArray,
      employmentType,
      workMode,
      jobStatus: "Active", // Always Active when created
      hiringStatus: "Hiring Open", // Default to Hiring Open
      location: location.trim(),
      numberOfVacancies,
      clientCompany: clientCompany.trim(),
      //applicationDeadLine: deadlineTimestamp,
    });

    const savedJob = await newJob.save();

    return res.status(201).json({
      success: true,
      message: "Job created successfully.",
      data: savedJob,
    });

  } catch (error) {
    console.error("Error creating job:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

// Update job details
const updateJobDetails = async (req, res) => {
  try {
    const { jobId } = req.params;
    const updates = { ...req.body };

    // ✅ Validate job ID
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    // ✅ Convert requiredSkills from string → array if provided
    if (updates.requiredSkills) {
      if (typeof updates.requiredSkills === "string") {
        updates.requiredSkills = updates.requiredSkills
          .split(",")
          .map(skill => skill.trim())
          .filter(skill => skill.length > 0);
      } else if (!Array.isArray(updates.requiredSkills) || updates.requiredSkills.length === 0) {
        return res.status(400).json({
          success: false,
          message: "requiredSkills must be a non-empty array or a comma-separated string.",
        });
      }
    }

    // ✅ Validate enum fields if provided
    const validEmploymentTypes = ["Full-Time", "Part-Time", "Internship"];
    const validWorkModes = ["On-Site", "Hybrid", "Remote"];
    const validJobStatuses = ["Active", "Inactive"];
    const validHiringStatuses = ["Hiring Open", "Hiring Closed"];

    const { employmentType, workMode, jobStatus } = updates;

    if (
      (employmentType && !validEmploymentTypes.includes(employmentType)) ||
      (workMode && !validWorkModes.includes(workMode)) ||
      (jobStatus && !validJobStatuses.includes(jobStatus)) ||
      (updates.hiringStatus && !validHiringStatuses.includes(updates.hiringStatus))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid value for employmentType, workMode, or hiringStatus.",
      }); 
    }

    // ✅ Convert applicationDeadLine to timestamp if provided
    // if (updates.applicationDeadLine) {
    //   const deadlineTimestamp = new Date(updates.applicationDeadLine).getTime();
    //   if (isNaN(deadlineTimestamp)) {
    //     return res.status(400).json({
    //       success: false,
    //       message: "Invalid date format for applicationDeadLine. Use YYYY-MM-DD.",
    //     });
    //   }
    //   updates.applicationDeadLine = deadlineTimestamp;
    // }

    // ✅ Trim string fields (added jobCategory here)
    const fieldsToTrim = [
      "jobTitle",
      "jobDescription",
      "jobCategory", // ✅ New field added
      "salaryPackage",
      "location",
      "clientCompany",
    ];
    fieldsToTrim.forEach((field) => {
      if (updates[field] && typeof updates[field] === "string") {
        updates[field] = updates[field].trim();
      }
    });

    // Ensure hiringStatus is explicitly updated if provided
    if (updates.hiringStatus) {
      updates.hiringStatus = updates.hiringStatus.trim();
    }

    // ✅ Ensure job exists and is not soft-deleted
    const job = await JobManagement.findOne({ _id: jobId, isDeleted: false });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or has been deleted.",
      });
    }

    // ✅ Perform update
    const updatedJob = await JobManagement.findByIdAndUpdate(
      jobId,
      { $set: updates },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Job updated successfully.",
      data: updatedJob,
    });

  } catch (error) {
    console.error("Error updating job:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

// Get job detail
const getJobDetail = async (req, res) => {
  try {
    const { jobId } = req.params;

    // ✅ Validate job ID
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    // ✅ Fetch job (non-deleted)
    let job = await JobManagement.findOne({ _id: jobId, isDeleted: false });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or has been deleted.",
      });
    }

    // ✅ Check if expired
    const now = Date.now();
    // const isExpired = job.applicationDeadLine < now;

    // Only auto-mark as Inactive when the deadline has passed.
    // Do NOT automatically flip an explicitly set Inactive -> Active when the deadline is in future.
    // if (isExpired && job.jobStatus !== "Inactive") {
    //   job.jobStatus = "Inactive";
    //   await job.save();
    // }

    // ✅ Format dates for frontend
    // const formattedDeadline = new Date(job.applicationDeadLine)
    //   .toISOString()
    //   .split("T")[0];
    const formattedPostedDate = new Date(job.applicationPostedDate)
      .toISOString()
      .split("T")[0];

    // Include hiringStatus in the job details
    const formattedJob = {
      ...job.toObject(),
      hiringStatus: job.hiringStatus, // Add hiringStatus to the response
    };

    // ✅ Return all fields including new jobCategory
    return res.status(200).json({
      success: true,
      message: "Job fetched successfully.",
      data: {
        _id: job._id,
        jobTitle: job.jobTitle,
        jobDescription: job.jobDescription,
        jobCategory: job.jobCategory, // ✅ New field added
        salaryPackage: job.salaryPackage,
        requiredSkills: job.requiredSkills,
        employmentType: job.employmentType,
        workMode: job.workMode,
        jobStatus: job.jobStatus, // Now reflects DB update
        location: job.location,
        numberOfVacancies: job.numberOfVacancies,
        clientCompany: job.clientCompany,
        //applicationDeadLine: formattedDeadline,
        applicationPostedDate: formattedPostedDate,
        isDeleted: job.isDeleted,
        createdAt: job.createdAt,
        updatedAt: job.updatedAt,
        hiringStatus: job.hiringStatus, // Include hiringStatus in the job details
       // isExpired
      },
    });
  } catch (error) {
    console.error("Error fetching job detail:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

// Delete job (soft delete)
const deleteJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // ✅ Validate job ID format
    if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid job ID.",
      });
    }

    // ✅ Ensure job exists & is not already deleted
    const job = await JobManagement.findOne({ _id: jobId, isDeleted: false });
    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or already deleted.",
      });
    }

    // ✅ Soft delete + set jobStatus to Inactive
    job.isDeleted = true;
    job.jobStatus = "Inactive";
    await job.save();

    return res.status(200).json({
      success: true,
      message: "Job deleted successfully (soft delete).",
      data: {
        _id: job._id,
        jobTitle: job.jobTitle,
        jobStatus: job.jobStatus,
        isDeleted: job.isDeleted,
      },
    });
  } catch (error) {
    console.error("Error deleting job:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
      error: error.message,
    });
  }
};

// Get all jobs with pagination and filtering
const getAllJobsDetails = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 9, // ✅ Default limit set to 9
      status,
      employmentType,
      workMode,
      search,
    } = req.query;

    const pageNumber = parseInt(page, 10);
    const pageSize = parseInt(limit, 10);

    // ✅ Filter: Exclude deleted jobs
    const filter = { isDeleted: false };

    if (status) filter.jobStatus = status;
    if (employmentType) filter.employmentType = employmentType;
    if (workMode) filter.workMode = workMode;

    // ✅ Server-side search across key string fields (searches all documents, not only current page)
    if (search && typeof search === 'string' && search.trim().length > 0) {
      const q = search.trim();
      filter.$or = [
        { jobTitle: { $regex: q, $options: 'i' } },
        { jobCategory: { $regex: q, $options: 'i' } },
        { clientCompany: { $regex: q, $options: 'i' } },
      ];
    }

    // ✅ Count for pagination
    const totalJobs = await JobManagement.countDocuments(filter);

    // ✅ Fetch jobs
    const jobs = await JobManagement.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    const now = Date.now();

    // ✅ Format & update job statuses if expired
    const jobsData = await Promise.all(
      jobs.map(async (job) => {
        //const isExpired = job.applicationDeadLine < now;

        // Only auto-mark as Inactive when the deadline has passed.
        // This avoids overwriting a manual 'Inactive' -> 'Active' choice while the deadline is still in future.
        // if (isExpired && job.jobStatus !== "Inactive") {
        //   job.jobStatus = "Inactive";
        //   await job.save();
        // }

        return {
          _id: job._id,
          jobTitle: job.jobTitle,
          jobDescription: job.jobDescription,
          jobCategory: job.jobCategory, // ✅ Added jobCategory
          salaryPackage: job.salaryPackage,
          requiredSkills: job.requiredSkills,
          employmentType: job.employmentType,
          workMode: job.workMode,
          jobStatus: job.jobStatus,
          location: job.location,
          numberOfVacancies: job.numberOfVacancies,
          clientCompany: job.clientCompany,
          // applicationDeadLine: new Date(job.applicationDeadLine)
          //   .toISOString()
          //   .split("T")[0],
          applicationPostedDate: new Date(job.applicationPostedDate)
            .toISOString()
            .split("T")[0],
          isDeleted: job.isDeleted,
          createdAt: job.createdAt,
          updatedAt: job.updatedAt,
          hiringStatus: job.hiringStatus, // Include hiringStatus in the job list
          //isExpired,
        };
      })
    );

    // ✅ Suitable response status & message
    if (jobsData.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No jobs found for the given criteria.",
        currentPage: pageNumber,
        totalPages: Math.ceil(totalJobs / pageSize),
        totalJobs,
        data: [],
      });
    }

    return res.status(200).json({
      success: true,
      message: "Jobs fetched successfully.",
      currentPage: pageNumber,
      totalPages: Math.ceil(totalJobs / pageSize),
      totalJobs,
      data: jobsData,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error while fetching jobs.",
      error: error.message,
    });
  }
};



// Export all functions
export {
  createJob,
  updateJobDetails,
  getJobDetail,
  deleteJob,
  getAllJobsDetails,
};


