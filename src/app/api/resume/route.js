import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/auth/authOptions';
import { getResume, upsertResume } from '@/controllers/resume.controller';
import { resumeSchema } from '@/validations/resume.schema';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || 'default_user';
    const resume = await getResume(userId);
    return NextResponse.json({ success: true, data: resume }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || 'default_user';
    const body = await request.json();
    const validatedData = resumeSchema.parse(body);
    const resume = await upsertResume(userId, validatedData);
    return NextResponse.json({ success: true, data: resume }, { status: 200 });
  } catch (error) {
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
