import type { Achievement } from './storage';

export interface AchievementDefinition {
  id: string;
  type: 'streak' | 'habit_level' | 'cookies' | 'consistency' | 'problems';
  name: string;
  description: string;
  icon: string;
  threshold: number;
  gradient: string; // Tailwind gradient classes
}

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  // Streak Achievements
  {
    id: 'streak_7',
    type: 'streak',
    name: 'Week Warrior',
    description: 'Maintained a 7-day coding streak',
    icon: '🔥',
    threshold: 7,
    gradient: 'from-orange-400 to-red-500',
  },
  {
    id: 'streak_30',
    type: 'streak',
    name: 'Month Master',
    description: 'Completed a 30-day coding streak',
    icon: '🔥',
    threshold: 30,
    gradient: 'from-orange-500 to-red-600',
  },
  {
    id: 'streak_100',
    type: 'streak',
    name: 'Century Champion',
    description: 'Achieved an incredible 100-day streak',
    icon: '🔥',
    threshold: 100,
    gradient: 'from-red-500 to-pink-600',
  },
  {
    id: 'streak_365',
    type: 'streak',
    name: 'Year Legend',
    description: 'Maintained a full year streak - legendary!',
    icon: '👑',
    threshold: 365,
    gradient: 'from-purple-500 to-pink-600',
  },

  // Habit Strength Levels
  {
    id: 'habit_strong',
    type: 'habit_level',
    name: 'Strong Habit',
    description: 'Reached "Strong" habit level',
    icon: '💪',
    threshold: 41,
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'habit_rock_solid',
    type: 'habit_level',
    name: 'Rock Solid',
    description: 'Achieved "Rock Solid" habit strength',
    icon: '🏔️',
    threshold: 61,
    gradient: 'from-green-400 to-emerald-600',
  },
  {
    id: 'habit_legendary',
    type: 'habit_level',
    name: 'Legendary Habit',
    description: 'Reached the ultimate "Legendary" level',
    icon: '👑',
    threshold: 81,
    gradient: 'from-blue-500 to-purple-600',
  },

  // Cookie Bank Milestones
  {
    id: 'cookies_50',
    type: 'cookies',
    name: 'Cookie Collector',
    description: 'Saved 50 cookies in your bank',
    icon: '🍪',
    threshold: 50,
    gradient: 'from-amber-300 to-orange-400',
  },
  {
    id: 'cookies_100',
    type: 'cookies',
    name: 'Cookie Hoarder',
    description: 'Accumulated 100 cookies',
    icon: '🍪',
    threshold: 100,
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'cookies_500',
    type: 'cookies',
    name: 'Cookie Master',
    description: 'Built an impressive 500 cookie reserve',
    icon: '🍪',
    threshold: 500,
    gradient: 'from-orange-500 to-red-500',
  },

  // Consistency Achievements
  {
    id: 'consistency_30',
    type: 'consistency',
    name: 'Perfect Month',
    description: '30 days of perfect consistency',
    icon: '✨',
    threshold: 30,
    gradient: 'from-green-400 to-teal-500',
  },
  {
    id: 'consistency_90',
    type: 'consistency',
    name: 'Consistency King',
    description: '90 days of flawless consistency',
    icon: '✨',
    threshold: 90,
    gradient: 'from-green-500 to-emerald-600',
  },

  // Total Problems Solved
  {
    id: 'problems_100',
    type: 'problems',
    name: 'Century Solver',
    description: 'Solved 100 LeetCode problems',
    icon: '🎯',
    threshold: 100,
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    id: 'problems_500',
    type: 'problems',
    name: 'Problem Crusher',
    description: 'Conquered 500 LeetCode problems',
    icon: '🎯',
    threshold: 500,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'problems_1000',
    type: 'problems',
    name: 'Coding Legend',
    description: 'Mastered 1000 LeetCode problems',
    icon: '🏆',
    threshold: 1000,
    gradient: 'from-purple-500 to-pink-600',
  },
];

export function getAchievementById(id: string): AchievementDefinition | undefined {
  return ACHIEVEMENT_DEFINITIONS.find(def => def.id === id);
}

export function getAchievementsByType(type: Achievement['type']): AchievementDefinition[] {
  return ACHIEVEMENT_DEFINITIONS.filter(def => def.type === type);
}

export function getShareText(achievement: Achievement, username: string): string {
  const templates: Record<Achievement['type'], (ach: Achievement, user: string) => string> = {
    streak: (ach, user) => 
      `🔥 Just hit a ${ach.value}-day coding streak on LeetCode! ` +
      `Building consistent habits with LeetCode Habit Tracker 💪 #LeetCode #100DaysOfCode`,
      
    habit_level: (ach, user) =>
      `💪 Reached "${ach.name}" habit strength! ` +
      `My coding habit is getting stronger every day 🚀 #LeetCode`,
      
    cookies: (ach, user) =>
      `🍪 Saved ${ach.value} cookies in my habit bank! ` +
      `Building a safety net for consistent coding 📊 #LeetCode`,
      
    consistency: (ach, user) =>
      `✨ Achieved ${ach.value} days of perfect consistency! ` +
      `Never missing a day with LeetCode Habit Tracker 📅 #LeetCode`,
      
    problems: (ach, user) =>
      `🎯 Just solved my ${ach.value}th LeetCode problem! ` +
      `Leveling up one problem at a time 🚀 #LeetCode #CodingJourney`,
  };

  return templates[achievement.type](achievement, username);
}

