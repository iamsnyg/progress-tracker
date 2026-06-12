import dbConnect from '@/lib/db';
import DSAProblem from '@/models/DSAProblem';

export async function getAllDSAProblems() {
  await dbConnect();
  const problems = await DSAProblem.find({}).sort({ createdAt: -1 });
  return problems;
}

export async function createDSAProblem(data) {
  await dbConnect();
  const problem = await DSAProblem.create(data);
  return problem;
}

export async function updateDSAProblem(id, data) {
  await dbConnect();
  const problem = await DSAProblem.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  return problem;
}

export async function deleteDSAProblem(id) {
  await dbConnect();
  const problem = await DSAProblem.findByIdAndDelete(id);
  return problem;
}
