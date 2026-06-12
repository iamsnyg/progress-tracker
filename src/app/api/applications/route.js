import { NextResponse } from 'next/server';
import { getAllApplications, createApplication } from '@/controllers/application.controller';
import { createApplicationSchema } from '@/validations/application.schema';

export async function GET() {
  try {
    const applications = await getAllApplications();
    return NextResponse.json({ success: true, data: applications }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = createApplicationSchema.parse(body);
    
    const application = await createApplication(validatedData);
    return NextResponse.json({ success: true, data: application }, { status: 201 });
  } catch (error) {
    // Handle Zod validation errors
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
