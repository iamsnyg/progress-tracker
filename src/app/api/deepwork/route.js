import { NextResponse } from 'next/server';
import { getAllDeepWorkSessions, createDeepWorkSession } from '@/controllers/deepwork.controller';
import { createDeepWorkSchema } from '@/validations/deepwork.schema';

export async function GET() {
  try {
    const sessions = await getAllDeepWorkSessions();
    return NextResponse.json({ success: true, data: sessions }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = createDeepWorkSchema.parse(body);
    
    const session = await createDeepWorkSession(validatedData);
    return NextResponse.json({ success: true, data: session }, { status: 201 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
