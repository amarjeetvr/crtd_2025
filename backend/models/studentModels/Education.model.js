import mongoose from "mongoose";

const EducationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true,
    },
    highestQualification: {
      type: String,
      required: true,
      enum: [
        "B.tech / B.E (Engineering)",
        "MCA",
        "BCA",
        "M.Tech",
        "BSC",
      ],
    },
    collegeName: {
      type: String,
      required: true,
      trim: true,
    },
    collageState:{
      type:String,
      required:true
    },
    yearOfPassing: {
      type: Number,
      required: true,
    },
    marksOrCGPA: {
      type: String,
      required: true,
      trim: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    resume: {
      type: String, // Cloudinary link
      required: true,
      default: "",
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Education = mongoose.model("Education", EducationSchema);
export default Education;
