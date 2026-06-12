import { NextResponse } from 'next/server';
import { updateWeeklyReview, deleteWeeklyReview } from '@/controllers/weeklyreview.controller';
import { updateWeeklyReviewSchema } from '@/validations/weeklyreview.schema';

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const validatedData = updateWeeklyReviewSchema.parse(body);
    
    const review = await updateWeeklyReview(id, validatedData);
    
    if (!review) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: review }, { status: 200 });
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
    
    const review = await deleteWeeklyReview(id);
    
    if (!review) {
      return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, data: {} }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
