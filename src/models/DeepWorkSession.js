import mongoose from 'mongoose';

const DeepWorkSessionSchema = new mongoose.Schema({
  focusTopic: {
    type: String,
    required: true,
    trim: true,
  },
  durationMinutes: {
    type: Number,
    required: true,
  },
  distractions: {
    type: Number,
    default: 0,
  },
  intensity: {
    type: Number,
    min: 1,
    max: 5,
    default: 3,
  },
  completedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

export default mongoose.models.DeepWorkSession || mongoose.model('DeepWorkSession', DeepWorkSessionSchema);
