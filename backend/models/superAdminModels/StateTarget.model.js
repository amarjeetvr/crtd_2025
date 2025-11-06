import mongoose from 'mongoose';

const StateTargetSchema = new mongoose.Schema({
  state: {
    type: String,
    required: true,
    unique: true, // Ensure unique state names
  },
  target: {
    type: Number, // Fixed: should be Number, not String
    required: true,
  },
  targetDate: {
    type: Date,
    required: true,
  },
  targetUsers: {
    type: Number,
    required: true,
  },
  startDate: {
    type: Date,
    required: true,
  },
}, { timestamps: true });

const StateTarget = mongoose.model('StateTarget', StateTargetSchema);
export default StateTarget;
