import dbConnect from '@/lib/db';
import LearningNote from '@/models/LearningNote';

export async function getAllLearningNotes() {
  await dbConnect();
  const notes = await LearningNote.find({}).sort({ updatedAt: -1 });
  return notes;
}

export async function createLearningNote(data) {
  await dbConnect();
  const note = await LearningNote.create(data);
  return note;
}

export async function updateLearningNote(id, data) {
  await dbConnect();
  const note = await LearningNote.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return note;
}

export async function deleteLearningNote(id) {
  await dbConnect();
  const note = await LearningNote.findByIdAndDelete(id);
  return note;
}
