import mongoose from 'mongoose';

const WeeklyReviewSchema = new mongoose.Schema({
  weekStartDate: {
    type: Date,
    required: true,
  },
  wins: {
    type: [String],
    default: [],
  },
  failures: {
    type: [String],
    default: [],
  },
  learnings: {
    type: [String],
    default: [],
  },
  nextWeekGoals: {
    type: [String],
    default: [],
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 3,
  },
}, {
  timestamps: true,
});

export default mongoose.models.WeeklyReview || mongoose.model('WeeklyReview', WeeklyReviewSchema);
