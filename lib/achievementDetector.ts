import { format, startOfDay, differenceInDays, parseISO } from 'date-fns';
import type { Achievement, UserData, CookieTransaction } from './storage';
import { ACHIEVEMENT_DEFINITIONS, getAchievementById } from './achievementDefinitions';

interface DayData {
  count: number;
  completed: boolean;
  usedBank: boolean;
}

/**
 * Detect new achievements based on user's current stats
 */
export function detectAchievements(
  userData: UserData,
  processedData: any,
  submissions: any[]
): Achievement[] {
  const existingAchievements = userData.achievements || [];
  const today = format(startOfDay(new Date()), 'yyyy-MM-dd');
  const newAchievements: Achievement[] = [];

  // Check streak achievements
  const streakAchievements = checkStreakAchievements(
    userData.currentStreak || 0,
    existingAchievements
  );
  newAchievements.push(...streakAchievements);

  // Check habit strength achievements (require minimum 7 days of tracking)
  const startDate = userData.startDate ? parseISO(userData.startDate) : startOfDay(new Date());
  const daysSinceStart = differenceInDays(startOfDay(new Date()), startDate) + 1;
  
  if (daysSinceStart >= 7) {
    const habitAchievements = checkHabitStrengthAchievements(
      userData.habitStrength || 0,
      existingAchievements
    );
    newAchievements.push(...habitAchievements);
  }

  // Check cookie bank achievements
  const cookieAchievements = checkCookieBankAchievements(
    userData.bankBalance || 0,
    existingAchievements
  );
  newAchievements.push(...cookieAchievements);

  // Check consistency achievements
  const consistencyAchievements = checkConsistencyAchievements(
    processedData.days || {},
    userData.startDate || today,
    existingAchievements
  );
  newAchievements.push(...consistencyAchievements);

  // Check total problems solved achievements
  const problemAchievements = checkProblemCountAchievements(
    submissions,
    existingAchievements
  );
  newAchievements.push(...problemAchievements);

  // Add unlock date to all new achievements
  return newAchievements.map(ach => ({
    ...ach,
    unlockedAt: today,
  }));
}

/**
 * Check for streak-based achievements
 */
function checkStreakAchievements(
  currentStreak: number,
  existing: Achievement[]
): Achievement[] {
  const newAchievements: Achievement[] = [];
  const streakDefs = ACHIEVEMENT_DEFINITIONS.filter(def => def.type === 'streak');

  for (const def of streakDefs) {
    // Check if already unlocked
    if (existing.some(ach => ach.id === def.id)) {
      continue;
    }

    // Check if threshold met
    if (currentStreak >= def.threshold) {
      newAchievements.push({
        id: def.id,
        type: def.type,
        name: def.name,
        description: def.description,
        icon: def.icon,
        value: def.threshold,
        unlockedAt: '', // Will be set by caller
      });
    }
  }

  return newAchievements;
}

/**
 * Check for habit strength level achievements
 * Requires minimum 7 days of tracking to prevent early unlocks
 */
function checkHabitStrengthAchievements(
  score: number,
  existing: Achievement[]
): Achievement[] {
  const newAchievements: Achievement[] = [];
  const habitDefs = ACHIEVEMENT_DEFINITIONS.filter(def => def.type === 'habit_level');

  for (const def of habitDefs) {
    if (existing.some(ach => ach.id === def.id)) {
      continue;
    }

    if (score >= def.threshold) {
      newAchievements.push({
        id: def.id,
        type: def.type,
        name: def.name,
        description: def.description,
        icon: def.icon,
        value: score,
        unlockedAt: '',
      });
    }
  }

  return newAchievements;
}

/**
 * Check for cookie bank milestones
 */
function checkCookieBankAchievements(
  balance: number,
  existing: Achievement[]
): Achievement[] {
  const newAchievements: Achievement[] = [];
  const cookieDefs = ACHIEVEMENT_DEFINITIONS.filter(def => def.type === 'cookies');

  for (const def of cookieDefs) {
    if (existing.some(ach => ach.id === def.id)) {
      continue;
    }

    if (balance >= def.threshold) {
      newAchievements.push({
        id: def.id,
        type: def.type,
        name: def.name,
        description: def.description,
        icon: def.icon,
        value: def.threshold,
        unlockedAt: '',
      });
    }
  }

  return newAchievements;
}

/**
 * Check for consistency achievements (perfect completion over time)
 */
function checkConsistencyAchievements(
  days: Record<string, DayData>,
  startDate: string,
  existing: Achievement[]
): Achievement[] {
  const newAchievements: Achievement[] = [];
  const consistencyDefs = ACHIEVEMENT_DEFINITIONS.filter(def => def.type === 'consistency');

  if (!startDate || Object.keys(days).length === 0) {
    return newAchievements;
  }

  const today = startOfDay(new Date());
  const start = startOfDay(parseISO(startDate));
  const daysElapsed = Math.max(0, differenceInDays(today, start) + 1);

  // For each threshold, check if we have perfect consistency over that period
  for (const def of consistencyDefs) {
    if (existing.some(ach => ach.id === def.id)) {
      continue;
    }

    // Need at least threshold days of data
    if (daysElapsed < def.threshold) {
      continue;
    }

    // Check last N days for perfect consistency
    let perfectDays = 0;
    const sortedDays = Object.entries(days)
      .sort(([a], [b]) => b.localeCompare(a)) // Most recent first
      .slice(0, def.threshold);

    for (const [_, data] of sortedDays) {
      if (data.completed) {
        perfectDays++;
      } else {
        break; // Streak broken
      }
    }

    if (perfectDays >= def.threshold) {
      newAchievements.push({
        id: def.id,
        type: def.type,
        name: def.name,
        description: def.description,
        icon: def.icon,
        value: def.threshold,
        unlockedAt: '',
      });
    }
  }

  return newAchievements;
}

/**
 * Check for total problems solved achievements
 */
function checkProblemCountAchievements(
  submissions: any[],
  existing: Achievement[]
): Achievement[] {
  const newAchievements: Achievement[] = [];
  const problemDefs = ACHIEVEMENT_DEFINITIONS.filter(def => def.type === 'problems');

  if (!Array.isArray(submissions)) {
    return newAchievements;
  }

  // Count unique problems (can have multiple submissions for same problem)
  const uniqueProblems = new Set();
  for (const sub of submissions) {
    if (sub.statusDisplay === 'Accepted') {
      uniqueProblems.add(sub.titleSlug || sub.title || sub.timestamp);
    }
  }

  const totalProblems = uniqueProblems.size;

  for (const def of problemDefs) {
    if (existing.some(ach => ach.id === def.id)) {
      continue;
    }

    if (totalProblems >= def.threshold) {
      newAchievements.push({
        id: def.id,
        type: def.type,
        name: def.name,
        description: def.description,
        icon: def.icon,
        value: def.threshold,
        unlockedAt: '',
      });
    }
  }

  return newAchievements;
}

