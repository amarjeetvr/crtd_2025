import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

// 🔑 Page Permission Schema
const pagePermissionSchema = new mongoose.Schema(
  {
    view: {
      type: Boolean,
      default: false,
    }, // read-only access
    edit: {
      type: Boolean,
      default: false,
    }, // update/delete access
  },
  { _id: false } // Prevent creation of _id for subdocuments
);

// 🔑 Permission Schema for all pages
const permissionSchema = new mongoose.Schema(
  {
    dashboard: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    referenceCode: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    ticketsRaised: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    analytics: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    payment: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    careerGuidanceUpdate: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    userManagement: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    webUpdate: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    jobManagement: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    applications: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    membershipPlan: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    emailAndWhatsApp: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
    contactInquiry: {
      type: pagePermissionSchema,
      default: () => ({}),
    },
  },
  { _id: false } // Prevent creation of _id for subdocuments
);

// 🔑 SubAdmin Schema
const subAdminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      index: true,
    },
    mobileNumber: {
      type: String,
      unique: true,
      trim: true,
      required: true,
    },
    whatsAppNumber: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    role: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
    },
    roleDescription: {
      type: String,
      trim: true,
    },
    loginStartTime: {
      type: String,
      trim: true,
    },
    loginEndTime: {
      type: String,
      trim: true,
    },
    accessStartDate: {
      type: Date,
    },
    accessEndDate: {
      type: Date,
    },
    passingYear: {
      type: [String],
      trim: true,
    },
    birthPlaceState: {
      type: [String],
      trim: true,
    },
    collegeStates: {
      type: [String],
      trim: true,
    },
    permissionExcess: {
      type: permissionSchema,
      default: () => ({}),
    },
    refreshToken: {
      type: String,
    },
    otp: {
      type: String, // hashed OTP
      default: null,
    },
    otpExpiresAt: {
      type: Date,
      default: null,
    },
    otpAttemptCount: {
      type: Number,
      default: 0, // Tracks wrong OTP attempts
    },
    otpBlockedUntil: {
      type: Date,
      default: null, // If set, user is temporarily blocked from verifying OTP
    },
    lastOtpSentAt: {
      type: Date,
      default: null, // Tracks when the last OTP was sent (for resend cooldown)
    },
  },
  { timestamps: true }
);

// 🔒 Hash password and otp before saving
subAdminSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  // hashing otp
  if (this.isModified("otp") && this.otp && !this.otp.startsWith("$2b$")) {
    this.otp = await bcrypt.hash(this.otp.toString(), 10);
  }

  next();
});

// 🔐 Compare password
subAdminSchema.methods.isPasswordCorrect = async function (inputPassword) {
  return await bcrypt.compare(inputPassword.toString(), this.password);
};

// 🔐 Compare OTP with expiry check
subAdminSchema.methods.isOtpCorrect = async function (inputOtp) {
  if (!this.otpExpiresAt || Date.now() > this.otpExpiresAt.getTime()) {
    console.log(`Expire of otp : ${this.otpExpiresAt}`);
    return false; // Expired
  }
  return await bcrypt.compare(inputOtp, this.otp);
};

// 🔑 Generate Access Token
subAdminSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      fullName: this.fullName,
      email: this.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );
};

// 🔄 Generate Refresh Token
subAdminSchema.methods.generateRefreshToken = function () {
  return jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
  });
};

// 🔑 Generate token for OTP
subAdminSchema.methods.generateOtpToken = function () {
  return jwt.sign({ _id: this._id }, process.env.OTP_TOKEN_SECRET, {
    expiresIn: process.env.OTP_TOKEN_EXPIRY,
  });
};

const SubAdmin = mongoose.model("SubAdmin", subAdminSchema);
export default SubAdmin;
