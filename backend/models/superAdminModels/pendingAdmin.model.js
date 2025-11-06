import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const pendingAdminSchema = new mongoose.Schema({
  fullName: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  designation: { 
    type: String, 
    required: true 
  },
  password: { 
    type: String, 
    required: true 
  }, // hashed password
  otp: { 
    type: String, 
    default: null
  }, // hashed OTP
  otpExpiresAt: { 
    type: Date, 
    default: null 
  },
  createdAt: { 
    type: Date, 
    default: Date.now, 
    expires: 300 
  } // auto-delete in 5 min
});

// 🔒 Hash password & OTP before saving
pendingAdminSchema.pre("save", async function (next) {
  if (this.isModified("password") && !this.password.startsWith("$2b$")) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  if (this.isModified("otp") && this.otp && !this.otp.startsWith("$2b$")) {
    this.otp = await bcrypt.hash(this.otp, 10);
  }
  next();
});

// 🔐 Compare OTP
pendingAdminSchema.methods.isOtpCorrect = async function (plainOtp) {
  return await bcrypt.compare(plainOtp.toString(), this.otp);
};

// 🔑 Generate OTP token
pendingAdminSchema.methods.generateOtpToken = function () {
  return jwt.sign(
    { _id: this._id },
    process.env.OTP_TOKEN_SECRET,
    { expiresIn: process.env.OTP_TOKEN_EXPIRY }
  );
};

const PendingAdmin = mongoose.model("PendingAdmin", pendingAdminSchema);
export default PendingAdmin;
