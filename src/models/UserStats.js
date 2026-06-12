import mongoose from 'mongoose';

const UserStatsSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      default: 'default_user', // Mock user for now since no auth
    },
    xp: {
      type: Number,
      default: 0,
    },
    level: {
      type: Number,
      default: 1,
    },
    currentStreak: {
      type: Number,
      default: 0,
    },
    highestStreak: {
      type: Number,
      default: 0,
    },
    lastActiveDate: {
      type: Date,
      default: Date.now,
    },
    badges: [{
      name: String,
      earnedAt: Date,
      icon: String,
    }],
    totalProblemsSolved: {
      type: Number,
      default: 0,
    },
    totalApplicationsSent: {
      type: Number,
      default: 0,
    }
  },
  { timestamps: true }
);

export default mongoose.models.UserStats ||
  mongoose.model('UserStats', UserStatsSchema);
