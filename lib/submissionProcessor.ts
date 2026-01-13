import { format, startOfDay, parseISO, isAfter, isBefore, isSameDay, addDays } from 'date-fns';
import type { CookieTransaction, HabitStrengthSnapshot, Achievement } from './storage';
import { calculateHabitStrength } from './habitStrengthCalculator';
import { detectAchievements } from './achievementDetector';

interface Submission {
  timestamp: string;
  statusDisplay: string;
}

interface DayData {
  count: number;
  completed: boolean;
  usedBank: boolean;
}

interface ProcessedData {
  days: Record<string, DayData>;
  bankBalance: number;
  processedDays: Record<string, boolean>;
  startDate: string;
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
  newTransactions: CookieTransaction[];
  habitStrength?: HabitStrengthSnapshot;
  newAchievements?: Achievement[];
}

export function processSubmissions(
  submissions: Submission[],
  userData: any,
  currentMonth: Date
): ProcessedData {
  // Validate inputs
  if (!Array.isArray(submissions)) {
    submissions = [];
  }
  if (!userData) {
    userData = {};
  }
  if (!(currentMonth instanceof Date) || isNaN(currentMonth.getTime())) {
    currentMonth = new Date();
  }

  const dailyGoal = userData?.dailyGoal || 1;
  const today = startOfDay(new Date());
  const todayKey = format(today, 'yyyy-MM-dd');
  
  // Set start date if not set (when user first uses the app)
  let startDate = userData?.startDate;
  if (!startDate) {
    startDate = todayKey;
  }
  const startDateObj = startOfDay(parseISO(startDate));
  
  // Start with existing bank balance and processed days
  let bankBalance = userData?.bankBalance || 0;
  const processedDays = userData?.processedDays || {};
  const days: Record<string, DayData> = {};
  const newTransactions: CookieTransaction[] = [];

  // Get month boundaries
  const monthStart = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const monthEnd = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

  // Group submissions by day (only from start date forward)
  const submissionsByDay: Record<string, number> = {};
  
  submissions.forEach((submission) => {
    if (submission && submission.statusDisplay === 'Accepted' && submission.timestamp) {
      try {
        const timestamp = parseInt(submission.timestamp);
        if (isNaN(timestamp)) return;
        
        const submissionDate = startOfDay(new Date(timestamp * 1000));
        if (isNaN(submissionDate.getTime())) return;
        
        // Only count submissions from start date forward
        if (isBefore(submissionDate, startDateObj)) {
          return; // Skip submissions before user started using the app
        }
        
        const dayKey = format(submissionDate, 'yyyy-MM-dd');
        
        // Only count submissions within the current month for display
        if (submissionDate >= monthStart && submissionDate <= monthEnd) {
          submissionsByDay[dayKey] = (submissionsByDay[dayKey] || 0) + 1;
        }
      } catch (error) {
        console.error('Error processing submission:', error);
      }
    }
  });

  // Process each day in the month (starting from start date)
  for (let d = new Date(monthStart); d <= monthEnd; d.setDate(d.getDate() + 1)) {
    const dayKey = format(startOfDay(d), 'yyyy-MM-dd');
    const currentDay = startOfDay(d);
    
    // Skip days before start date
    if (isBefore(currentDay, startDateObj)) {
      continue;
    }
    
    // Skip future days
    if (isAfter(currentDay, today)) {
      days[dayKey] = {
        count: submissionsByDay[dayKey] || 0,
        completed: false,
        usedBank: false,
      };
      continue;
    }
    
    const count = submissionsByDay[dayKey] || 0;
    const isPastDay = isBefore(currentDay, today);
    const isCurrentDay = isSameDay(currentDay, today);
    
    // Only process days that haven't been processed yet, or if it's today
    const alreadyProcessed = processedDays[dayKey] && !isCurrentDay;
    
    if (!alreadyProcessed) {
      if (count >= dailyGoal) {
        // Completed the goal
        const extra = count - dailyGoal;
        
        // Add extras to bank only if day is complete (past day or today with extras)
        if (isPastDay || (isCurrentDay && extra > 0)) {
          // Remove old contribution if day was previously processed
          if (processedDays[dayKey]) {
            // Day was processed before, don't add again
          } else {
            bankBalance += extra;
            processedDays[dayKey] = true;
            
            // Create transaction for earning cookies
            if (extra > 0) {
              newTransactions.push({
                date: dayKey,
                type: 'earned',
                amount: extra,
                balance: bankBalance,
                reason: `Solved ${count} problems (goal: ${dailyGoal})`,
              });
            }
          }
        }
        
        days[dayKey] = {
          count,
          completed: true,
          usedBank: false,
        };
      } else if (isPastDay || isCurrentDay) {
        // Missed or incomplete day
        if (!processedDays[dayKey]) {
          // Try to use bank to complete the day
          if (bankBalance > 0) {
            const needed = dailyGoal - count;
            const fromBank = Math.min(needed, bankBalance);
            bankBalance -= fromBank;
            
            // Create transaction for spending cookies
            if (fromBank > 0) {
              newTransactions.push({
                date: dayKey,
                type: 'spent',
                amount: fromBank,
                balance: bankBalance,
                reason: `Used bank to maintain streak (solved ${count}, needed ${dailyGoal})`,
              });
            }
            
            days[dayKey] = {
              count: count + fromBank,
              completed: (count + fromBank) >= dailyGoal,
              usedBank: fromBank > 0,
            };
          } else {
            // No bank, day is missed
            days[dayKey] = {
              count,
              completed: false,
              usedBank: false,
            };
          }
          
          if (isPastDay) {
            processedDays[dayKey] = true;
          }
        } else {
          // Already processed, just show the data
          days[dayKey] = {
            count,
            completed: count >= dailyGoal,
            usedBank: false,
          };
        }
      }
    } else {
      // Already processed, just display
      days[dayKey] = {
        count,
        completed: count >= dailyGoal,
        usedBank: false,
      };
    }
  }

  // Calculate streaks
  let currentStreak = 0;
  let longestStreak = userData?.longestStreak || 0;
  let tempStreak = 0;
  
  // Iterate from start date to yesterday to calculate streak
  let checkDate = startDateObj;
  const yesterday = addDays(today, -1);
  
  while (checkDate <= yesterday) {
    const checkKey = format(checkDate, 'yyyy-MM-dd');
    const dayData = days[checkKey];
    
    if (dayData && dayData.completed) {
      tempStreak++;
      if (tempStreak > longestStreak) {
        longestStreak = tempStreak;
      }
    } else {
      tempStreak = 0; // Break streak
    }
    
    checkDate = addDays(checkDate, 1);
  }
  
  // Current streak is the temp streak up to yesterday
  currentStreak = tempStreak;
  
  // Check if today is completed
  const todayData = days[todayKey];
  const todayCompleted = todayData ? todayData.completed : false;
  
  // If today is completed, add it to current streak
  if (todayCompleted) {
    currentStreak++;
    if (currentStreak > longestStreak) {
      longestStreak = currentStreak;
    }
  }

  // Calculate habit strength score
  const updatedUserData = {
    ...userData,
    currentStreak,
    longestStreak,
    bankBalance: Math.max(0, bankBalance),
    cookieTransactions: [...(userData.cookieTransactions || []), ...newTransactions],
  };
  
  const habitStrength = calculateHabitStrength(updatedUserData, days);

  // Detect new achievements
  const processedDataForAchievements = {
    days,
    bankBalance: Math.max(0, bankBalance),
    habitStrength: habitStrength.overallScore,
  };
  
  const newAchievements = detectAchievements(
    { ...updatedUserData, habitStrength: habitStrength.overallScore },
    processedDataForAchievements,
    submissions
  );

  return {
    days,
    bankBalance: Math.max(0, bankBalance),
    processedDays,
    startDate,
    currentStreak,
    longestStreak,
    todayCompleted,
    newTransactions,
    habitStrength,
    newAchievements,
  };
}
