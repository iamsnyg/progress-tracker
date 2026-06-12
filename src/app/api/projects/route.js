import { NextResponse } from 'next/server';
import { getAllProjects, createProject } from '@/controllers/project.controller';
import { createProjectSchema } from '@/validations/project.schema';

export async function GET() {
  try {
    const projects = await getAllProjects();
    return NextResponse.json({ success: true, data: projects }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    const validatedData = createProjectSchema.parse(body);
    
    const project = await createProject(validatedData);
    return NextResponse.json({ success: true, data: project }, { status: 201 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
