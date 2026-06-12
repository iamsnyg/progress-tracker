import { NextResponse } from 'next/server';
import { addXP } from '@/controllers/stats.controller';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/authOptions";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || 'default_user';
    
    const body = await request.json();
    const { amount } = body;
    
    if (!amount || typeof amount !== 'number') {
      return NextResponse.json({ success: false, error: 'Invalid XP amount' }, { status: 400 });
    }
    
    const stats = await addXP(userId, amount);
    return NextResponse.json({ success: true, data: stats }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
