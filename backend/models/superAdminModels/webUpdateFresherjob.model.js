import mongoose from "mongoose";

const FreshersJobSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    openings: {
      type: Number,
      required: true,
    },
    clientCompanies: {
      type: Number,
      required: true,
    },
    location: {
      type: String,
      default: "Pan India",
    },
    packageMin: {
      type: Number,
      required: true,
    },
    packageMax: {
      type: Number,
      required: true,
    },
    requiredSkills: {
      type: [String], // Array of skills
      required: true,
    },
    status:{
      type:String,
      enum:["Active","Inactive"],
      default: "Active",
    },
  },
  { timestamps: true }
);

const FresherJob = mongoose.model("FresherJob", FreshersJobSchema);
export default FresherJob;
