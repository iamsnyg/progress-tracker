import dbConnect from '@/lib/db';
import Resume from '@/models/Resume';

export async function getResume(userId) {
  await dbConnect();
  let resume = await Resume.findOne({ userId });
  if (!resume) {
    resume = await Resume.create({ userId });
  }
  return resume;
}

export async function upsertResume(userId, data) {
  await dbConnect();
  const resume = await Resume.findOneAndUpdate(
    { userId },
    { ...data, userId },
    { new: true, upsert: true, runValidators: true }
  );
  return resume;
}
