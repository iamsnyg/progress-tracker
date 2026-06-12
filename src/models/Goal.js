import mongoose from 'mongoose';

const GoalSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      default: 'default_user',
    },
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['Daily', 'Weekly', 'Monthly'],
      default: 'Daily',
    },
    category: {
      type: String,
      enum: ['DSA', 'Applications', 'Projects', 'Learning', 'System Design', 'Deep Work'],
      required: true,
    },
    target: {
      type: Number,
      required: true,
    },
    progress: {
      type: Number,
      default: 0,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    xpReward: {
      type: Number,
      default: 10,
    },
    expiresAt: {
      type: Date,
    }
  },
  { timestamps: true }
);

export default mongoose.models.Goal ||
  mongoose.model('Goal', GoalSchema);
