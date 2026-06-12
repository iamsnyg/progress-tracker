import { NextResponse } from 'next/server';
import { getAllLearningNotes, createLearningNote } from '@/controllers/learning.controller';
import { createLearningNoteSchema } from '@/validations/learning.schema';

export async function GET() {
  try {
    const notes = await getAllLearningNotes();
    return NextResponse.json({ success: true, data: notes }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    const validatedData = createLearningNoteSchema.parse(body);
    
    const note = await createLearningNote(validatedData);
    return NextResponse.json({ success: true, data: note }, { status: 201 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
