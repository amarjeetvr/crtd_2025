import mongoose from "mongoose";

const jobmanagementSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
    jobDescription:{
       type:String,
       trim:true
    },
    jobCategory:{
       type:String,
       trim:true
    },
    salaryPackage: {
      type: String, // e.g., "5 LPA", "₹8,00,000"
      required: true,
      trim: true,
    },
    requiredSkills: {
      type: [String],
      required: true,
      validate: {
        validator: function (skills) {
          return skills.length > 0;
        },
        message: "At least one skill is required.",
      },
    },
    employmentType:{
      type:String,
      enum:["Full-Time","Part-Time","Internship"]
    },
    workMode:{
      type:String,
      enum:["On-Site","Hybrid","Remote"]
    },
    jobStatus:{
      type:String,
      enum:["Active","Inactive"]
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    numberOfVacancies: {
      type: Number,
      required: true,
      min: [1, "There must be at least one opening"],
    },
    clientCompany: {
      type: String,
      required: true,
      trim: true,
    },
    // applicationDeadLine: {
    //   type: Number,
    //   require:true
    // },
    applicationPostedDate: {
      type: Date,
      default: Date.now(),
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    hiringStatus: {
      type: String,
      enum: ["Hiring Open", "Hiring Closed"],
      default: "Hiring Open",
    },
  },
  { timestamps: true }
);

const JobManagement = mongoose.model("JobManagement", jobmanagementSchema);
export default JobManagement;
