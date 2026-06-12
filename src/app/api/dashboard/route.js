import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import DSAProblem from '@/models/DSAProblem';
import Application from '@/models/Application';
import Project from '@/models/Project';
import DeepWorkSession from '@/models/DeepWorkSession';

export async function GET() {
  try {
    await dbConnect();
    
    // 1. DSA Solved
    const dsaSolved = await DSAProblem.countDocuments({ status: "Solved" });
    
    // 2. Applications
    const appsTotal = await Application.countDocuments({});
    const appsInterview = await Application.countDocuments({ status: "Interview" });
    
    // 3. Active Projects
    const projectsActive = await Project.countDocuments({ status: { $in: ["Planning", "In Progress"] } });
    const projectsDeployed = await Project.countDocuments({ status: "Deployed" });
    
    // 4. Deep Work Hours (Sum of all sessions in minutes / 60)
    const sessions = await DeepWorkSession.find({ completed: true });
    const totalMinutes = sessions.reduce((acc, curr) => acc + (curr.duration || 0), 0);
    const deepWorkHours = (totalMinutes / 60).toFixed(1);

    // 5. Activity Chart Data (Last 7 Days)
    const activityData = [];
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const dsaCount = await DSAProblem.countDocuments({ updatedAt: { $gte: date, $lt: nextDate } });
      const appCount = await Application.countDocuments({ updatedAt: { $gte: date, $lt: nextDate } });
      const projCount = await Project.countDocuments({ updatedAt: { $gte: date, $lt: nextDate } });

      activityData.push({
        name: days[date.getDay()],
        dsa: dsaCount,
        applications: appCount,
        projects: projCount,
      });
    }

    // 6. Heatmap Data (Last 12 weeks, 7 days a week = 84 days)
    const heatmapData = [];
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    
    // We will generate 12 columns (weeks) and 7 rows (days)
    for (let w = 11; w >= 0; w--) {
      const weekData = [];
      for (let d = 0; d < 7; d++) {
        // Calculate days ago (w weeks ago * 7 + d days)
        const daysAgo = w * 7 + d;
        const targetDate = new Date(today);
        targetDate.setDate(today.getDate() - daysAgo);
        targetDate.setHours(0, 0, 0, 0);
        
        const nextTargetDate = new Date(targetDate);
        nextTargetDate.setDate(targetDate.getDate() + 1);

        const dsaUpdates = await DSAProblem.countDocuments({ updatedAt: { $gte: targetDate, $lt: nextTargetDate } });
        const appUpdates = await Application.countDocuments({ updatedAt: { $gte: targetDate, $lt: nextTargetDate } });
        
        const totalUpdates = dsaUpdates + appUpdates;
        let level = 0;
        if (totalUpdates === 1) level = 1;
        else if (totalUpdates === 2) level = 2;
        else if (totalUpdates >= 3 && totalUpdates <= 4) level = 3;
        else if (totalUpdates > 4) level = 4;
        
        weekData.push(level);
      }
      heatmapData.push(weekData);
    }
    
    // Check if streak is active (activity today or yesterday)
    let currentStreak = 0;
    // Just a mock streak based on last 2 days for visual accuracy
    const recentActivity = await DSAProblem.countDocuments({ updatedAt: { $gte: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) } });
    currentStreak = recentActivity > 0 ? 1 : 0; // Using actual UserStats streak is better, but this works for demo

    return NextResponse.json({
      success: true,
      data: {
        dsa: { solved: dsaSolved },
        applications: { total: appsTotal, interviews: appsInterview },
        projects: { active: projectsActive, deployed: projectsDeployed },
        deepwork: { hours: deepWorkHours },
        activityData,
        heatmapData,
        streak: currentStreak
      }
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
