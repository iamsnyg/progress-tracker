import dbConnect from '@/lib/db';
import DeepWorkSession from '@/models/DeepWorkSession';

export async function getAllDeepWorkSessions() {
  await dbConnect();
  const sessions = await DeepWorkSession.find({}).sort({ createdAt: -1 });
  return sessions;
}

export async function createDeepWorkSession(data) {
  await dbConnect();
  const session = await DeepWorkSession.create(data);
  return session;
}

export async function updateDeepWorkSession(id, data) {
  await dbConnect();
  const session = await DeepWorkSession.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return session;
}

export async function deleteDeepWorkSession(id) {
  await dbConnect();
  const session = await DeepWorkSession.findByIdAndDelete(id);
  return session;
}
