import mongoose from "mongoose";

const { Schema } = mongoose;

const companySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name must not exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
      match: [/^\d{10,15}$/, "Phone number must be between 10-15 digits"],
    },
    refCode: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: [6, "Reference code must not exceed 6 characters"],
    },
    status: {
      type: String,
      enum: ["Ref. Code Created", "Account Created", "Membership Done"],
      default: "Ref. Code Created",  // ✅ when user is first created
    },
  },
  {
    timestamps: true,
  }
);

const Reference = mongoose.model("Reference", companySchema);

export default Reference;
