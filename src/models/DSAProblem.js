import mongoose from 'mongoose';

const DSAProblemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a problem title'],
    },
    link: {
      type: String,
      required: [true, 'Please provide a link to the problem'],
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      required: true,
    },
    status: {
      type: String,
      enum: ['To Do', 'Attempted', 'Solved'],
      default: 'To Do',
    },
    topics: {
      type: [String],
      default: [],
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.models.DSAProblem ||
  mongoose.model('DSAProblem', DSAProblemSchema);
