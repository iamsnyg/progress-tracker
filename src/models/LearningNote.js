import mongoose from 'mongoose';

const LearningNoteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Article', 'Video', 'Book', 'Research', 'Other'],
    default: 'Article',
  },
  tags: {
    type: [String],
    default: [],
  },
}, {
  timestamps: true,
});

export default mongoose.models.LearningNote || mongoose.model('LearningNote', LearningNoteSchema);
