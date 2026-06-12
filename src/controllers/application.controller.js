import dbConnect from '@/lib/db';
import Application from '@/models/Application';

export async function getAllApplications() {
  await dbConnect();
  const applications = await Application.find({}).sort({ createdAt: -1 });
  return applications;
}

export async function createApplication(data) {
  await dbConnect();
  const application = await Application.create(data);
  return application;
}

export async function updateApplication(id, data) {
  await dbConnect();
  const application = await Application.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return application;
}

export async function deleteApplication(id) {
  await dbConnect();
  const application = await Application.findByIdAndDelete(id);
  return application;
}
