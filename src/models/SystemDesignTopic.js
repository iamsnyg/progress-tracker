import mongoose from 'mongoose';

const SystemDesignTopicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  complexity: {
    type: String,
    required: true,
    enum: ['Beginner', 'Intermediate', 'Advanced'],
    default: 'Intermediate',
  },
  status: {
    type: String,
    enum: ['To Learn', 'Learning', 'Mastered'],
    default: 'To Learn',
  },
}, {
  timestamps: true,
});

export default mongoose.models.SystemDesignTopic || mongoose.model('SystemDesignTopic', SystemDesignTopicSchema);
