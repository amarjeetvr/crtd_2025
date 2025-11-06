import mongoose from "mongoose";

const targetSchema = new mongoose.Schema(
  {
    month: { type: String, required: true, unique: true }, // e.g., "Jun 2025"
    target: { type: Number, required: true,default: 100000 }, // Target value
  },
  { timestamps: true }
);

const Target = mongoose.model("Target", targetSchema);

export default Target;
