import mongoose from "mongoose";

// 📍 Sub-schema for Permanent Address
const permanentAddressSchema = new mongoose.Schema(
  {
    birthState: String,
    city: String,
    pincode: String,
    address: String,
  },
  { _id: false }
);

// 📍 Sub-schema for Current Address
const currentAddressSchema = new mongoose.Schema(
  {
    currentState: String,
    city: String,
    pincode: String,
    address: String,
  },
  { _id: false }
);

// 🧑‍🎓 Main Student Schema
const studentSchema = new mongoose.Schema(
  {
    // 🔗 Reference to User model
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fullName: {
      type: String,
    },
    dob: {
      type: String,
    },
    fathersName: {
      type: String,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    whatsAppNumber: {
      type: String,
    },
    sameAsPermament: {
      type: Boolean,
      default: false,
    },

    permanentAddress: permanentAddressSchema,
    currentAddress: currentAddressSchema,
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
export default Student;

