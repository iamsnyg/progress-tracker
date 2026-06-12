import { NextResponse } from 'next/server';
import { updateLearningNote, deleteLearningNote } from '@/controllers/learning.controller';
import { updateLearningNoteSchema } from '@/validations/learning.schema';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const validatedData = updateLearningNoteSchema.parse(body);
    
    const note = await updateLearningNote(id, validatedData);
    
    if (!note) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: note }, { status: 200 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    const note = await deleteLearningNote(id);
    
    if (!note) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: {} }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
