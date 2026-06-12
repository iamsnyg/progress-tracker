import { NextResponse } from 'next/server';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/authOptions";
import { addXP } from '@/controllers/stats.controller';
import { getAllDSAProblems, createDSAProblem } from '@/controllers/dsa.controller';
import { createDSASchema } from '@/validations/dsa.schema';

export async function GET() {
  try {
    const problems = await getAllDSAProblems();
    return NextResponse.json({ success: true, data: problems }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validatedData = createDSASchema.parse(body);
    
    const problem = await createDSAProblem(validatedData);

    // Gamification Hook
    if (problem.status === 'Solved') {
      const session = await getServerSession(authOptions);
      const userId = session?.user?.id || 'default_user';
      let xpGained = 10;
      if (problem.difficulty === 'Medium') xpGained = 20;
      if (problem.difficulty === 'Hard') xpGained = 50;
      await addXP(userId, xpGained);
    }

    return NextResponse.json({ success: true, data: problem }, { status: 201 });
  } catch (error) {
    // Handle Zod validation errors
    if (error.name === 'ZodError') {
      return NextResponse.json({ success: false, error: error.errors }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
