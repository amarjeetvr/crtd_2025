import mongoose from "mongoose";

const stateRevenueTargetSchema = new mongoose.Schema(
  {
    state: { type: String, required: true }, // State name
    target: { type: Number, required: true, default: 100000 }, // Target value
    targetDate: { type: Date, required: true }, // Target completion date
    targetUsers: { type: Number, required: true, default: 1000 }, // Target number of users
    startDate: { type: Date, required: true }, // Start date for the target
  },
  { timestamps: true }
);

const StateRevenueTarget = mongoose.model("StateRevenueTarget", stateRevenueTargetSchema);

export default StateRevenueTarget;
