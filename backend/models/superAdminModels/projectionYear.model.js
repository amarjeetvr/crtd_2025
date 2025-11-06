import mongoose from 'mongoose';

const ProjectionYearSchema = new mongoose.Schema({
  year: {
    type: Number,
    required: true,
    unique: true,
  },
  expectedUsers: {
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
  growthPercentage: {
    type: Number,
    default: 0,
  },
  type: {
    type: String,
    default: 'Growth Projections',
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
});

const ProjectionYear = mongoose.model('ProjectionYear', ProjectionYearSchema);

export default ProjectionYear;