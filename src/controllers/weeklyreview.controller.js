import dbConnect from '@/lib/db';
import WeeklyReview from '@/models/WeeklyReview';

export async function getAllWeeklyReviews() {
  await dbConnect();
  const reviews = await WeeklyReview.find({}).sort({ weekStartDate: -1 });
  return reviews;
}

export async function createWeeklyReview(data) {
  await dbConnect();
  const review = await WeeklyReview.create(data);
  return review;
}

export async function updateWeeklyReview(id, data) {
  await dbConnect();
  const review = await WeeklyReview.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return review;
}

export async function deleteWeeklyReview(id) {
  await dbConnect();
  const review = await WeeklyReview.findByIdAndDelete(id);
  return review;
}
