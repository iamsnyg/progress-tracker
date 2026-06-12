import dbConnect from '@/lib/db';
import SystemDesignTopic from '@/models/SystemDesignTopic';

export async function getAllSystemDesignTopics() {
  await dbConnect();
  const topics = await SystemDesignTopic.find({}).sort({ updatedAt: -1 });
  return topics;
}

export async function createSystemDesignTopic(data) {
  await dbConnect();
  const topic = await SystemDesignTopic.create(data);
  return topic;
}

export async function updateSystemDesignTopic(id, data) {
  await dbConnect();
  const topic = await SystemDesignTopic.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return topic;
}

export async function deleteSystemDesignTopic(id) {
  await dbConnect();
  const topic = await SystemDesignTopic.findByIdAndDelete(id);
  return topic;
}
