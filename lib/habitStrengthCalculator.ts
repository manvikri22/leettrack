import { format, startOfDay, parseISO, differenceInDays, subDays } from 'date-fns';
import type { UserData, HabitStrengthSnapshot, HabitStrengthFactors, CookieTransaction } from './storage';

interface DayData {
  count: number;
  completed: boolean;
  usedBank: boolean;
}

/**
 * Calculate habit strength score based on multiple behavioral factors
 */
export function calculateHabitStrength(
  userData: UserData,
  processedDays: Record<string, DayData>
): HabitStrengthSnapshot {
  const today = format(startOfDay(new Date()), 'yyyy-MM-dd');
  
  // Calculate each factor
  const consistency = calculateConsistency(processedDays, userData.startDate || today);
  const recoveryRate = calculateRecoveryRate(processedDays, userData.startDate || today);
  const bufferBuilding = calculateBufferBuilding(
    userData.cookieTransactions || [],
    userData.bankBalance || 0,
    userData.dailyGoal || 1
  );
  const streakQuality = calculateStreakQuality(
    userData.currentStreak || 0,
    userData.longestStreak || 0
  );
  const recentMomentum = calculateRecentMomentum(processedDays);

  const factors: HabitStrengthFactors = {
    consistency,
    recoveryRate,
    bufferBuilding,
    streakQuality,
    recentMomentum,
  };

  // Calculate weighted overall score
  const overallScore = Math.round(
    consistency * 0.35 +
    recoveryRate * 0.20 +
    bufferBuilding * 0.20 +
    streakQuality * 0.15 +
    recentMomentum * 0.10
  );

  const level = getHabitLevel(overallScore);
  const insights = generateInsights(overallScore, factors, userData);

  return {
    date: today,
    overallScore: Math.max(0, Math.min(100, overallScore)),
    factors,
    level,
    insights,
  };
}

/**
 * Calculate consistency score (35% weight)
 * Measures: How often you meet your goal over time
 */
function calculateConsistency(
  days: Record<string, DayData>,
  startDate: string
): number {
  if (!startDate || Object.keys(days).length === 0) return 0;

  const today = startOfDay(new Date());
  const start = startOfDay(parseISO(startDate));
  const daysElapsed = Math.max(1, differenceInDays(today, start) + 1);

  // Count last 30 days for more recent focus
  const thirtyDaysAgo = format(subDays(today, 30), 'yyyy-MM-dd');
  const recentDays = Object.entries(days).filter(([date]) => date >= thirtyDaysAgo);

  if (recentDays.length === 0) return 0;

  const completedDays = recentDays.filter(([_, data]) => data.completed).length;
  const windowSize = Math.min(30, daysElapsed);

  return Math.round((completedDays / windowSize) * 100);
}

/**
 * Calculate recovery rate (20% weight)
 * Measures: How quickly you bounce back after missing days
 */
function calculateRecoveryRate(
  days: Record<string, DayData>,
  startDate: string
): number {
  if (!startDate || Object.keys(days).length === 0) return 100; // Perfect if no data yet

  const sortedDays = Object.entries(days)
    .sort(([a], [b]) => a.localeCompare(b));

  const missedDayIndices: number[] = [];
  sortedDays.forEach(([_, data], index) => {
    if (!data.completed) {
      missedDayIndices.push(index);
    }
  });

  // If no missed days, perfect score
  if (missedDayIndices.length === 0) return 100;

  // Calculate average gap between missed days
  const gaps: number[] = [];
  for (let i = 1; i < missedDayIndices.length; i++) {
    gaps.push(missedDayIndices[i] - missedDayIndices[i - 1]);
  }

  if (gaps.length === 0) {
    // Only one missed day - give high score
    return 85;
  }

  // Average gap - higher is better (longer between failures)
  const avgGap = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
  
  // Scale: 1-2 days = poor (20), 7 days = good (70), 14+ days = excellent (100)
  const score = Math.min(100, (avgGap / 14) * 100);
  return Math.round(score);
}

/**
 * Calculate buffer building score (20% weight)
 * Measures: Tendency to solve extra problems (build cookie reserves)
 */
function calculateBufferBuilding(
  transactions: CookieTransaction[],
  bankBalance: number,
  dailyGoal: number
): number {
  if (transactions.length === 0) return 0;

  // Average bank balance over last 30 days
  const thirtyDaysAgo = format(subDays(new Date(), 30), 'yyyy-MM-dd');
  const recentTransactions = transactions.filter(t => t.date >= thirtyDaysAgo);

  if (recentTransactions.length === 0) return 0;

  // Calculate average balance
  const avgBalance = recentTransactions.reduce((sum, t) => sum + t.balance, 0) / recentTransactions.length;

  // Scale relative to daily goal
  // 0 cookies = 0, 7 cookies = 70, 14+ cookies = 100
  const targetBuffer = dailyGoal * 7; // 7-day buffer is ideal
  const score = Math.min(100, (avgBalance / targetBuffer) * 100);

  return Math.round(score);
}

/**
 * Calculate streak quality (15% weight)
 * Measures: Length and stability of current streak vs history
 */
function calculateStreakQuality(
  currentStreak: number,
  longestStreak: number
): number {
  if (currentStreak === 0) return 0;
  if (longestStreak === 0) longestStreak = currentStreak;

  // Ratio of current to longest
  const ratio = currentStreak / longestStreak;

  // Bonus for absolute length
  const lengthBonus = Math.min(30, currentStreak) / 30; // Max bonus at 30 days

  // Combined score
  const score = (ratio * 0.6 + lengthBonus * 0.4) * 100;

  return Math.round(Math.min(100, score));
}

/**
 * Calculate recent momentum (10% weight)
 * Measures: Improvement trend in last 7 days vs previous 7 days
 */
function calculateRecentMomentum(
  days: Record<string, DayData>
): number {
  const today = startOfDay(new Date());
  const sevenDaysAgo = format(subDays(today, 7), 'yyyy-MM-dd');
  const fourteenDaysAgo = format(subDays(today, 14), 'yyyy-MM-dd');

  const last7Days = Object.entries(days)
    .filter(([date]) => date >= sevenDaysAgo)
    .filter(([_, data]) => data.completed).length;

  const previous7Days = Object.entries(days)
    .filter(([date]) => date >= fourteenDaysAgo && date < sevenDaysAgo)
    .filter(([_, data]) => data.completed).length;

  if (previous7Days === 0) {
    // No previous data, judge based on recent only
    return Math.round((last7Days / 7) * 100);
  }

  // Compare recent to previous
  const improvementRatio = last7Days / previous7Days;

  // Scale: 0.5 = declining (50), 1.0 = maintaining (75), 1.5+ = improving (100)
  let score: number;
  if (improvementRatio < 1) {
    score = 50 + (improvementRatio * 25);
  } else {
    score = 75 + Math.min(25, (improvementRatio - 1) * 50);
  }

  return Math.round(score);
}

/**
 * Generate personalized insights based on scores
 */
function generateInsights(
  overallScore: number,
  factors: HabitStrengthFactors,
  userData: UserData
): string[] {
  const insights: string[] = [];

  // Overall level insights
  if (overallScore >= 80) {
    insights.push("🏆 Legendary! You're in the top tier of habit builders.");
  } else if (overallScore >= 60) {
    insights.push("💪 Rock solid habit! Keep up the excellent consistency.");
  } else if (overallScore >= 40) {
    insights.push("✨ Strong habit forming! You're making great progress.");
  } else if (overallScore >= 20) {
    insights.push("🌱 Keep building! Small daily actions create big results.");
  } else {
    insights.push("🚀 Just getting started! Every expert was once a beginner.");
  }

  // Factor-specific insights (show weakest areas)
  const sortedFactors = Object.entries(factors).sort(([, a], [, b]) => a - b);

  if (factors.consistency < 50) {
    insights.push("📅 Focus on consistency: Try to complete your goal every day this week.");
  }

  if (factors.recoveryRate < 40 && userData.bankBalance !== undefined && userData.bankBalance < 3) {
    insights.push("🍪 Build a bigger cookie buffer to protect against busy days.");
  }

  if (factors.bufferBuilding < 30) {
    insights.push("⚡ Solve 1-2 extra problems to build your safety net.");
  }

  if (factors.streakQuality < 50 && userData.currentStreak !== undefined && userData.currentStreak < 7) {
    const longest = userData.longestStreak || 0;
    if (longest > 0) {
      insights.push(`🔥 Your longest streak was ${longest} days. You can beat it!`);
    } else {
      insights.push("🔥 Build a 7-day streak to boost your score!");
    }
  }

  if (factors.recentMomentum < 50) {
    insights.push("📈 Your momentum is slowing. Recommit to your goal this week!");
  }

  // Limit to 4 insights
  return insights.slice(0, 4);
}

/**
 * Determine habit level based on score
 */
export function getHabitLevel(score: number): 'Forming' | 'Developing' | 'Strong' | 'Rock Solid' | 'Legendary' {
  if (score >= 81) return 'Legendary';
  if (score >= 61) return 'Rock Solid';
  if (score >= 41) return 'Strong';
  if (score >= 21) return 'Developing';
  return 'Forming';
}

