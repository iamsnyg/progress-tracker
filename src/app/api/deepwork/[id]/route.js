import { NextResponse } from 'next/server';
import { updateDeepWorkSession, deleteDeepWorkSession } from '@/controllers/deepwork.controller';
import { updateDeepWorkSchema } from '@/validations/deepwork.schema';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const validatedData = updateDeepWorkSchema.parse(body);
    
    const session = await updateDeepWorkSession(id, validatedData);
    
    if (!session) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: session }, { status: 200 });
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
    
    const session = await deleteDeepWorkSession(id);
    
    if (!session) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: {} }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
