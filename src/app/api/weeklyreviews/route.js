import { NextResponse } from 'next/server';
import { getAllWeeklyReviews, createWeeklyReview } from '@/controllers/weeklyreview.controller';
import { createWeeklyReviewSchema } from '@/validations/weeklyreview.schema';

export async function GET() {
  try {
    const reviews = await getAllWeeklyReviews();
    return NextResponse.json({ success: true, data: reviews }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    const validatedData = createWeeklyReviewSchema.parse(body);
    
    const review = await createWeeklyReview(validatedData);
    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
