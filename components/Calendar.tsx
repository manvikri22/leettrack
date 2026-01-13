'use client';

import { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isPast, startOfWeek, endOfWeek } from 'date-fns';
import { processSubmissions } from '@/lib/submissionProcessor';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AchievementModal from './AchievementModal';
import type { Achievement } from '@/lib/storage';

interface CalendarProps {
  submissions: any[];
  userData: any;
  updateUserData: (data: any) => void;
  loading: boolean;
}

export default function Calendar({ submissions, userData, updateUserData, loading }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [processedData, setProcessedData] = useState<any>({});
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    if (submissions && Array.isArray(submissions) && userData) {
      try {
        const processed = processSubmissions(submissions, userData, currentMonth);
        setProcessedData(processed);
        
        // Update user data with new bank balance, processed days, start date, streaks, transactions, and habit strength
        const needsUpdate = 
          processed.bankBalance !== userData.bankBalance ||
          processed.startDate !== userData.startDate ||
          processed.currentStreak !== userData.currentStreak ||
          processed.longestStreak !== userData.longestStreak ||
          processed.todayCompleted !== userData.todayCompleted ||
          JSON.stringify(processed.processedDays) !== JSON.stringify(userData.processedDays) ||
          processed.newTransactions.length > 0 ||
          (processed.habitStrength && processed.habitStrength.overallScore !== userData.habitStrength);
          
        if (needsUpdate) {
          // Merge new transactions with existing ones
          const existingTransactions = userData.cookieTransactions || [];
          const updatedTransactions = [...existingTransactions, ...processed.newTransactions];
          
          // Update habit strength history (keep last 90 days)
          const habitStrengthHistory = userData.habitStrengthHistory || [];
          if (processed.habitStrength) {
            const updatedHistory = [...habitStrengthHistory, processed.habitStrength]
              .filter((snapshot, index, arr) => {
                // Keep only unique dates and last 90 entries
                const firstIndex = arr.findIndex(s => s.date === snapshot.date);
                return index === firstIndex;
              })
              .slice(-90);
            
            // Merge new achievements with existing ones
            const existingAchievements = userData.achievements || [];
            const newAchievements = processed.newAchievements || [];
            const updatedAchievements = [...existingAchievements, ...newAchievements];
            
            updateUserData({ 
              ...userData, 
              bankBalance: processed.bankBalance,
              processedDays: processed.processedDays,
              startDate: processed.startDate,
              currentStreak: processed.currentStreak,
              longestStreak: processed.longestStreak,
              todayCompleted: processed.todayCompleted,
              cookieTransactions: updatedTransactions,
              habitStrength: processed.habitStrength.overallScore,
              habitStrengthFactors: processed.habitStrength.factors,
              habitStrengthHistory: updatedHistory,
              lastHabitCalculation: processed.habitStrength.date,
              achievements: updatedAchievements,
            });
            
            // Show achievement modal if there are new achievements
            if (newAchievements.length > 0 && !showAchievementModal) {
              setCurrentAchievement(newAchievements[0]);
              setShowAchievementModal(true);
            }
          } else {
            // Merge new achievements with existing ones
            const existingAchievements = userData.achievements || [];
            const newAchievements = processed.newAchievements || [];
            const updatedAchievements = [...existingAchievements, ...newAchievements];
            
            updateUserData({ 
              ...userData, 
              bankBalance: processed.bankBalance,
              processedDays: processed.processedDays,
              startDate: processed.startDate,
              currentStreak: processed.currentStreak,
              longestStreak: processed.longestStreak,
              todayCompleted: processed.todayCompleted,
              cookieTransactions: updatedTransactions,
              achievements: updatedAchievements,
            });
            
            // Show achievement modal if there are new achievements
            if (newAchievements.length > 0 && !showAchievementModal) {
              setCurrentAchievement(newAchievements[0]);
              setShowAchievementModal(true);
            }
          }
        }
      } catch (error) {
        console.error('Error processing submissions:', error);
        setProcessedData({ days: {}, bankBalance: userData.bankBalance || 0 });
      }
    } else {
      setProcessedData({ days: {}, bankBalance: userData?.bankBalance || 0 });
    }
  }, [submissions, userData, currentMonth]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const getDayStatus = (day: Date) => {
    const dayKey = format(day, 'yyyy-MM-dd');
    const dayData = processedData.days?.[dayKey];
    
    if (!dayData) {
      if (isPast(day) && !isToday(day)) {
        return 'missed';
      }
      return 'future';
    }

    // CHECK usedBank FIRST (before completed)
    // When bank is used, both completed and usedBank can be true
    if (dayData.usedBank) {
      return 'bank-used';
    }
    
    if (dayData.completed) {
      return 'completed';
    }

    return 'missed';
  };

  const getDayInfo = (day: Date) => {
    const dayKey = format(day, 'yyyy-MM-dd');
    return processedData.days?.[dayKey] || { count: 0, completed: false };
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-3 border-2 border-amber-200 h-full flex flex-col">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={goToPreviousMonth}
          className="p-1 rounded-full hover:bg-amber-100 transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5 text-amber-800" />
        </button>
        <h2 className="text-lg font-bold text-amber-900">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <button
          onClick={goToNextMonth}
          className="p-1 rounded-full hover:bg-amber-100 transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5 text-amber-800" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
          <div key={idx} className="text-center font-semibold text-amber-700 text-xs">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      {loading ? (
        <div className="flex justify-center items-center flex-1">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-7 gap-1 flex-1">
          {days.map((day) => {
            const status = getDayStatus(day);
            const dayInfo = getDayInfo(day);
            const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
            const isCurrentDay = isToday(day);

            return (
              <div
                key={day.toISOString()}
                className={`
                  relative aspect-square rounded-md p-1 flex flex-col items-center justify-center
                  transition-all duration-200 cursor-pointer
                  ${!isCurrentMonth ? 'opacity-30' : ''}
                  ${isCurrentDay ? 'ring-2 ring-amber-500' : ''}
                  ${status === 'completed' ? 'bg-green-200 border border-green-400 hover:bg-green-300' : ''}
                  ${status === 'bank-used' ? 'bg-yellow-200 border border-yellow-400 hover:bg-yellow-300' : ''}
                  ${status === 'missed' ? 'bg-red-100 border border-red-300 hover:bg-red-200' : ''}
                  ${status === 'future' ? 'bg-amber-50 border border-amber-200 hover:bg-amber-100' : ''}
                `}
                title={`${format(day, 'MMM dd, yyyy')}: ${dayInfo.count} questions`}
              >
                {/* Status Icon Overlay */}
                {status !== 'future' && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {status === 'completed' && (
                      <span className="text-5xl text-green-600 font-bold drop-shadow-lg">✓</span>
                    )}
                    {status === 'bank-used' && (
                      <span className="text-4xl drop-shadow-lg">🍪</span>
                    )}
                    {status === 'missed' && (
                      <span className="text-5xl text-red-600 font-bold drop-shadow-lg">✗</span>
                    )}
                  </div>
                )}
                
                {/* Day Number - positioned at top */}
                <span
                  className={`
                    absolute top-1 left-1 text-lg font-bold z-10
                    ${status === 'completed' ? 'text-green-800' : ''}
                    ${status === 'bank-used' ? 'text-yellow-800' : ''}
                    ${status === 'missed' ? 'text-red-600' : 'text-amber-900'}
                  `}
                >
                  {format(day, 'd')}
                </span>
                
                {/* Question count at bottom */}
                {dayInfo.count > 0 && (
                  <span className="absolute bottom-1 right-1 text-xs font-semibold z-10 text-amber-900">
                    {dayInfo.count}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Legend */}
      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-1">
          <span className="text-lg text-green-600">✓</span>
          <span className="text-amber-800">Completed</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-base">🍪</span>
          <span className="text-amber-800">Bank Used</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-lg text-red-600">✗</span>
          <span className="text-amber-800">Missed</span>
        </div>
      </div>

      {/* Achievement Modal */}
      {showAchievementModal && currentAchievement && (
        <AchievementModal
          achievement={currentAchievement}
          username={userData?.leetcodeUsername}
          onClose={() => {
            setShowAchievementModal(false);
            setCurrentAchievement(null);
          }}
        />
      )}
    </div>
  );
}
