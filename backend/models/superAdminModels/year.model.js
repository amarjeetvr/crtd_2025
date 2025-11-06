import mongoose from 'mongoose';

const YearAnalyticsSchema = new mongoose.Schema({
  year: {
    type: Number,
    required: true,
    unique: true,
  },
  registeredUsers: {
    type: Number,
    default: 0,
  },
  targetUsers: {
    type: Number,
    default: 0,
  },
  projectedRevenue: {
    type: Number,
    default: 0,
  },
  targetedRevenue: {
    type: Number,
    default: 0,
  },
  progressPercentage: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    default: 'Active',
  },
  targetRevenueSecond: {
    type: Number,
    default: 1000,
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
});

const YearAnalytics = mongoose.model('YearAnalytics', YearAnalyticsSchema);

export default YearAnalytics;