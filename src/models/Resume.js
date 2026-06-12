import mongoose from 'mongoose';

const ResumeSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      default: 'default_user',
    },
    name: {
      type: String,
      default: '',
    },
    title: {
      type: String,
      default: '',
    },
    email: {
      type: String,
      default: '',
    },
    phone: {
      type: String,
      default: '',
    },
    github: {
      type: String,
      default: '',
    },
    linkedin: {
      type: String,
      default: '',
    },
    summary: {
      type: String,
      default: '',
    },
    skills: [{
      type: String,
    }],
    experience: [{
      company: String,
      role: String,
      duration: String,
      description: String,
    }],
    projects: [{
      name: String,
      techStack: String,
      description: String,
    }],
    education: [{
      institution: String,
      degree: String,
      year: String,
    }],
  },
  { timestamps: true }
);

export default mongoose.models.Resume || mongoose.model('Resume', ResumeSchema);
