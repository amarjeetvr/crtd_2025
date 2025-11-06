import mongoose from "mongoose";

const JobApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ✅ Now linked to User model
      required: true,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobManagement", // ✅ Refers to the admin's job postings
      required: true,
    },
    applicationStatus: {
      type: String,
      enum: ["Applied", "Apply Now", "Rejected"],
      default: "Apply Now",
    },
    adminStatusChanges:{
      type: String,
      enum: ["Pending", "Selected", "Rejected"],
      default: "Pending",
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    experience: { type: String, default: "" },
  },
  { timestamps: true }
);

// ✅ Prevent duplicate applications (same user can't apply for the same job twice)
JobApplicationSchema.index({ userId: 1, jobId: 1 }, { unique: true });

const JobApplication = mongoose.model("JobApplication", JobApplicationSchema);
export default JobApplication;
