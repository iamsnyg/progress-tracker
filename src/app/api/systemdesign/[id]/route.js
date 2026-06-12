import { NextResponse } from 'next/server';
import { updateSystemDesignTopic, deleteSystemDesignTopic } from '@/controllers/systemdesign.controller';
import { updateSystemDesignSchema } from '@/validations/systemdesign.schema';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const validatedData = updateSystemDesignSchema.parse(body);
    
    const topic = await updateSystemDesignTopic(id, validatedData);
    
    if (!topic) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: topic }, { status: 200 });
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
    
    const topic = await deleteSystemDesignTopic(id);
    
    if (!topic) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: {} }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
