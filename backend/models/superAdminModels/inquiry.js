import mongoose from "mongoose";

const contactInquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full Name is required"],
      trim: true,
      match: [/^[A-Za-z\s]+$/, "Full Name should contain only letters and spaces"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company Name is required"],
      trim: true,
      maxlength: [100, "Company Name must be at most 100 characters"],
    },
    services: {
      type: String,
      required: [true, "Services field is required"],
      enum: ["Standard Fresher Recruitment","Web Development","App Development","UI/UX Design","Bulk Fresher Hiring","End-to-End Fresher Hiring","On-Payroll Fresher Hiring","Third-Party Payroll for Freshers"],
    },
    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true,
      maxlength: [200, "Address must be at most 200 characters"],
    },
    developers: {
      type: Number,
      required: [true, "Number of Developers is required"],
      min: [1, "There must be at least 1 developer"],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: [500, "Message must be at most 500 characters"],
    },
     resolved: {
      type: Boolean,
      default: false, 
    },
    resolvedDate: {
      type: Date,
      default: null, 
    },
  },
  
  {
    timestamps: true, 
  }
);

const ContactInquiry = mongoose.model("ContactInquiry", contactInquirySchema);

export default ContactInquiry;
