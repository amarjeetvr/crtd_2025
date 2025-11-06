import mongoose from "mongoose";

const webUpdateTestimonialSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      trim: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    feedback: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["Active", "Inactive"]
    },
    jobTitle: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const WebupdateTestimonials = mongoose.model(
  "WebUpdateTestimonials",
  webUpdateTestimonialSchema
);
export default WebupdateTestimonials;
