import { NextResponse } from 'next/server';
import { updateDSAProblem, deleteDSAProblem } from '@/controllers/dsa.controller';
import { updateDSASchema } from '@/validations/dsa.schema';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const validatedData = updateDSASchema.parse(body);
    
    const problem = await updateDSAProblem(id, validatedData);
    
    if (!problem) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: problem }, { status: 200 });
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
    
    const problem = await deleteDSAProblem(id);
    
    if (!problem) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: {} }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
