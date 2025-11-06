import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const adminSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    designation: { type: String, required: true },
    accountType: {
      type: String,
      enum: ["Super-Admin"],
      required: true,
    },
    password: { type: String, required: true, minlength: 6 },
    resetToken: { type: String }, // Field to store the reset token
    resetTokenExpiry: { type: Date }, // Field to store the expiry of the reset token
  },
  { timestamps: true }
);

// 🔒 Hash password before save
adminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema);
export default Admin;
