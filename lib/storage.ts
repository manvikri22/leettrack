/**
 * LocalStorage utility for persisting user data
 * 
 * NOTE: This file does NOT have 'use client' because it's imported by hooks
 * that are already client-only. Adding 'use client' here can cause SSR issues.
 * 
 * All functions include SSR safety checks (typeof window === 'undefined')
 */

export interface CookieTransaction {
  date: string; // yyyy-MM-dd
  type: 'earned' | 'spent';
  amount: number;
  balance: number;
  reason: string; // e.g., "Solved 3 problems (goal: 1)"
}

export interface HabitStrengthFactors {
  consistency: number;        // 0-100
  recoveryRate: number;       // 0-100
  bufferBuilding: number;     // 0-100
  streakQuality: number;      // 0-100
  recentMomentum: number;     // 0-100
}

export interface HabitStrengthSnapshot {
  date: string;               // yyyy-MM-dd
  overallScore: number;       // 0-100
  factors: HabitStrengthFactors;
  level: 'Forming' | 'Developing' | 'Strong' | 'Rock Solid' | 'Legendary';
  insights: string[];         // Personalized tips
}

export interface Achievement {
  id: string;                    // Unique achievement ID
  type: 'streak' | 'habit_level' | 'cookies' | 'consistency' | 'problems';
  name: string;                  // e.g., "Week Warrior"
  description: string;           // e.g., "Maintained a 7-day streak"
  icon: string;                  // Emoji or icon
  unlockedAt: string;           // Date unlocked (yyyy-MM-dd)
  value: number;                // The milestone value (e.g., 7 for 7-day streak)
}

export interface UserData {
  leetcodeUsername?: string;
  dailyGoal?: number;
  bankBalance?: number;
  lastProcessedDate?: string;
  startDate?: string; // When user first started using the app
  processedDays?: Record<string, boolean>; // Track which days have been processed
  currentStreak?: number;
  longestStreak?: number;
  lastStreakDate?: string; // Last day counted in streak
  streakHistory?: Array<{startDate: string, endDate: string, length: number}>;
  cookieTransactions?: CookieTransaction[];
  todayCompleted?: boolean; // Track if today's goal is completed
  habitStrength?: number;                          // Current overall score
  habitStrengthFactors?: HabitStrengthFactors;    // Current factor breakdown
  habitStrengthHistory?: HabitStrengthSnapshot[]; // Historical tracking (max 90 days)
  lastHabitCalculation?: string;                  // Last calculation date
  achievements?: Achievement[];                    // Unlocked achievements
  lastAchievementCheck?: string;                  // Last achievement check date
}

const STORAGE_KEY = 'leettrack_user_data';
const STORAGE_VERSION = '1.0';

// Default data for new users
const defaultUserData: UserData = {
  leetcodeUsername: '',
  dailyGoal: 1,
  bankBalance: 0,
  lastProcessedDate: '',
  startDate: '',
  processedDays: {},
  currentStreak: 0,
  longestStreak: 0,
  lastStreakDate: '',
  streakHistory: [],
  cookieTransactions: [],
  todayCompleted: false,
  habitStrength: 0,
  habitStrengthFactors: {
    consistency: 0,
    recoveryRate: 0,
    bufferBuilding: 0,
    streakQuality: 0,
    recentMomentum: 0,
  },
  habitStrengthHistory: [],
  lastHabitCalculation: '',
  achievements: [],
  lastAchievementCheck: '',
};

/**
 * Get user data from localStorage
 * Returns null if not found or during SSR
 */
export function getStoredData(): UserData | null {
  // SSR safety check
  if (typeof window === 'undefined') {
    return null;
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (!stored) {
      return null;
    }
    
    const parsed = JSON.parse(stored);
    
    // Merge with defaults to handle schema updates
    return {
      ...defaultUserData,
      ...parsed,
      // Ensure nested objects are properly merged
      habitStrengthFactors: {
        ...defaultUserData.habitStrengthFactors,
        ...(parsed.habitStrengthFactors || {}),
      },
    };
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    // Clear corrupted data
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    return null;
  }
}

/**
 * Save user data to localStorage
 * Returns false during SSR or on error
 */
export function setStoredData(data: UserData): boolean {
  // SSR safety check
  if (typeof window === 'undefined') {
    return false;
  }
  
  try {
    const toStore = {
      ...data,
      _version: STORAGE_VERSION,
      _lastSaved: new Date().toISOString(),
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    return true;
  } catch (error) {
    console.error('Error writing to localStorage:', error);
    
    // Check if quota exceeded
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.error('localStorage quota exceeded. Consider clearing old data.');
    }
    
    return false;
  }
}

/**
 * Clear all stored data (for debugging/reset)
 */
export function clearStoredData(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
}

/**
 * Export data as JSON string (for backup/debugging)
 */
export function exportData(): string | null {
  const data = getStoredData();
  if (!data) return null;
  
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    console.error('Error exporting data:', error);
    return null;
  }
}

/**
 * Import data from JSON string (for restore/debugging)
 */
export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    return setStoredData(data);
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}
