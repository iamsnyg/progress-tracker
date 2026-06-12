import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Please provide a company name'],
    },
    role: {
      type: String,
      required: [true, 'Please provide a role title'],
    },
    status: {
      type: String,
      enum: ['Bookmarked', 'Applied', 'Interviewing', 'Offer', 'Rejected'],
      default: 'Bookmarked',
    },
    link: {
      type: String,
    },
    notes: {
      type: String,
    },
    dateApplied: {
      type: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Application ||
  mongoose.model('Application', ApplicationSchema);
