import dbConnect from '@/lib/db';
import Project from '@/models/Project';

export async function getAllProjects() {
  await dbConnect();
  const projects = await Project.find({}).sort({ updatedAt: -1 });
  return projects;
}

export async function createProject(data) {
  await dbConnect();
  const project = await Project.create(data);
  return project;
}

export async function updateProject(id, data) {
  await dbConnect();
  const project = await Project.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return project;
}

export async function deleteProject(id) {
  await dbConnect();
  const project = await Project.findByIdAndDelete(id);
  return project;
}
