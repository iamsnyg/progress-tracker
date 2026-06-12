import { NextResponse } from 'next/server';
import { getAllSystemDesignTopics, createSystemDesignTopic } from '@/controllers/systemdesign.controller';
import { createSystemDesignSchema } from '@/validations/systemdesign.schema';

export async function GET() {
  try {
    const topics = await getAllSystemDesignTopics();
    return NextResponse.json({ success: true, data: topics }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    const validatedData = createSystemDesignSchema.parse(body);
    
    const topic = await createSystemDesignTopic(validatedData);
    return NextResponse.json({ success: true, data: topic }, { status: 201 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
