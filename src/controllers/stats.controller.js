import dbConnect from '@/lib/db';
import UserStats from '@/models/UserStats';

export async function getUserStats(userId) {
  await dbConnect();
  
  let stats = await UserStats.findOne({ userId });
  
  if (!stats) {
    stats = await UserStats.create({ userId });
  }

  // Check and update streak
  const now = new Date();
  const lastActive = stats.lastActiveDate;
  
  // Reset time to start of day for comparison
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lastActiveStart = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate());
  
  const diffTime = Math.abs(todayStart - lastActiveStart);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

  if (diffDays > 1) {
    // Streak broken
    stats.currentStreak = 0;
  } else if (diffDays === 1) {
    // Streak continued
    stats.currentStreak += 1;
    if (stats.currentStreak > stats.highestStreak) {
      stats.highestStreak = stats.currentStreak;
    }
  }
  
  stats.lastActiveDate = now;
  await stats.save();

  return stats;
}

export async function addXP(userId, amount) {
  await dbConnect();
  
  let stats = await UserStats.findOne({ userId });
  if (!stats) {
    stats = await UserStats.create({ userId, xp: amount });
  } else {
    stats.xp += amount;
  }
  
  // Calculate level (every 1000 XP is a level)
  stats.level = Math.floor(stats.xp / 1000) + 1;
  
  await stats.save();
  return stats;
}
