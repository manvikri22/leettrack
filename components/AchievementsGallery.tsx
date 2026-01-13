'use client';

import { useState } from 'react';
import type { Achievement } from '@/lib/storage';
import { ACHIEVEMENT_DEFINITIONS } from '@/lib/achievementDefinitions';
import AchievementModal from './AchievementModal';
import { X, Trophy, Lock } from 'lucide-react';

interface AchievementsGalleryProps {
  achievements: Achievement[];
  username?: string;
  onClose: () => void;
}

export default function AchievementsGallery({ achievements, username, onClose }: AchievementsGalleryProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Group achievements by type
  const unlockedIds = new Set(achievements.map(a => a.id));
  
  const groupedAchievements = ACHIEVEMENT_DEFINITIONS.reduce((acc, def) => {
    if (!acc[def.type]) {
      acc[def.type] = { unlocked: [], locked: [] };
    }
    
    const existingAchievement = achievements.find(a => a.id === def.id);
    if (existingAchievement) {
      acc[def.type].unlocked.push(existingAchievement);
    } else {
      acc[def.type].locked.push(def);
    }
    
    return acc;
  }, {} as Record<string, { unlocked: Achievement[], locked: any[] }>);

  const typeLabels: Record<string, string> = {
    streak: '🔥 Streak Achievements',
    habit_level: '💪 Habit Strength',
    cookies: '🍪 Cookie Bank',
    consistency: '✨ Consistency',
    problems: '🎯 Problem Solving',
  };

  const typeOrder = ['streak', 'habit_level', 'cookies', 'consistency', 'problems'];

  const handleAchievementClick = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setShowModal(true);
  };

  // Calculate progress
  const totalAchievements = ACHIEVEMENT_DEFINITIONS.length;
  const unlockedCount = achievements.length;
  const progressPercent = Math.round((unlockedCount / totalAchievements) * 100);

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex items-center gap-3 mb-3">
              <Trophy className="w-8 h-8" />
              <h2 className="text-3xl font-bold">Achievement Gallery</h2>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold">
                  {unlockedCount} / {totalAchievements} Unlocked
                </span>
                <span className="text-sm font-semibold">{progressPercent}%</span>
              </div>
              <div className="w-full bg-white bg-opacity-30 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {typeOrder.map(type => {
              const group = groupedAchievements[type];
              if (!group || (group.unlocked.length === 0 && group.locked.length === 0)) return null;

              return (
                <div key={type} className="mb-8">
                  <h3 className="text-xl font-bold text-amber-900 mb-4">
                    {typeLabels[type]}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {/* Unlocked Achievements */}
                    {group.unlocked.map(achievement => {
                      const def = ACHIEVEMENT_DEFINITIONS.find(d => d.id === achievement.id);
                      return (
                        <button
                          key={achievement.id}
                          onClick={() => handleAchievementClick(achievement)}
                          className={`bg-gradient-to-br ${def?.gradient || 'from-gray-400 to-gray-600'} text-white rounded-xl p-4 hover:scale-105 transition-all shadow-md hover:shadow-xl cursor-pointer text-left`}
                          title="Click to share this achievement"
                        >
                          <div className="text-4xl mb-2">{achievement.icon}</div>
                          <h4 className="font-bold text-lg mb-1">{achievement.name}</h4>
                          <p className="text-sm opacity-90 mb-2">{achievement.description}</p>
                          <div className="text-xs opacity-75">
                            Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </div>
                        </button>
                      );
                    })}

                    {/* Locked Achievements */}
                    {group.locked.map(def => {
                      // Generate detailed tooltip
                      const getTooltip = () => {
                        switch (def.type) {
                          case 'streak':
                            return `Maintain a ${def.threshold}-day streak by completing your daily goal every day. Your current streak progress is tracked in the header.`;
                          case 'habit_level':
                            return `Reach a habit strength score of ${def.threshold}+ by maintaining consistency, building your cookie bank, and keeping strong streaks. Requires at least 7 days of tracking.`;
                          case 'cookies':
                            return `Build a cookie bank of ${def.threshold} cookies by solving extra problems beyond your daily goal. Extra problems automatically go to your bank.`;
                          case 'consistency':
                            return `Complete your daily goal for ${def.threshold} consecutive days. Both self-completed and bank-saved days count toward consistency.`;
                          case 'problems':
                            return `Solve a total of ${def.threshold} LeetCode problems. Your progress is tracked across all your accepted submissions.`;
                          default:
                            return '';
                        }
                      };

                      return (
                        <div
                          key={def.id}
                          className="bg-gray-300 text-gray-600 rounded-xl p-4 relative overflow-hidden opacity-60 group cursor-help"
                          title={getTooltip()}
                        >
                          <div className="absolute top-2 right-2">
                            <Lock className="w-5 h-5" />
                          </div>
                          <div className="text-4xl mb-2 filter grayscale opacity-50">
                            {def.icon}
                          </div>
                          <h4 className="font-bold text-lg mb-1">???</h4>
                          <p className="text-sm mb-2">
                            {def.type === 'streak' && `Reach a ${def.threshold}-day streak`}
                            {def.type === 'habit_level' && `Score ${def.threshold}+ habit strength`}
                            {def.type === 'cookies' && `Save ${def.threshold} cookies`}
                            {def.type === 'consistency' && `${def.threshold} days perfect consistency`}
                            {def.type === 'problems' && `Solve ${def.threshold} problems`}
                          </p>
                          <div className="text-xs">🔒 Locked</div>
                          
                          {/* Hover Tooltip */}
                          <div className="absolute inset-0 bg-gray-800 text-white p-3 rounded-xl opacity-0 group-hover:opacity-95 transition-opacity duration-200 flex items-center justify-center text-center pointer-events-none">
                            <p className="text-xs leading-relaxed">
                              {getTooltip()}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {unlockedCount === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold text-amber-900 mb-2">
                  Start Your Journey!
                </h3>
                <p className="text-amber-700">
                  Complete your first goal to unlock your first achievement!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Achievement Modal for Re-sharing */}
      {showModal && selectedAchievement && (
        <AchievementModal
          achievement={selectedAchievement}
          username={username}
          onClose={() => {
            setShowModal(false);
            setSelectedAchievement(null);
          }}
        />
      )}
    </>
  );
}

