import { NextResponse } from 'next/server';
import { getUserStats } from '@/controllers/stats.controller';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/authOptions";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id || 'default_user';
    
    const stats = await getUserStats(userId);
    return NextResponse.json({ success: true, data: stats }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
