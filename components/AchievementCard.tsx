'use client';

import type { Achievement } from '@/lib/storage';
import { getAchievementById } from '@/lib/achievementDefinitions';
import { format, parseISO } from 'date-fns';

interface AchievementCardProps {
  achievement: Achievement;
  username?: string;
}

export default function AchievementCard({ achievement, username }: AchievementCardProps) {
  const definition = getAchievementById(achievement.id);
  const gradient = definition?.gradient || 'from-gray-400 to-gray-600';

  return (
    <div 
      id="achievement-card"
      className={`relative w-full max-w-sm mx-auto bg-gradient-to-br ${gradient} rounded-2xl shadow-2xl p-8 text-white overflow-hidden`}
    >
      {/* Decorative Background Circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Achievement Icon */}
        <div className="mb-4 text-7xl animate-bounce">
          {achievement.icon}
        </div>

        {/* Achievement Name */}
        <h1 className="text-3xl font-bold mb-3 leading-tight">
          {achievement.name}
        </h1>

        {/* Achievement Description */}
        <p className="text-lg mb-6 opacity-90 leading-relaxed">
          {achievement.description}
        </p>

        {/* Divider */}
        <div className="w-full h-px bg-white opacity-30 mb-6"></div>

        {/* User Info */}
        {username && (
          <div className="text-sm opacity-80 mb-2">
            <span className="font-semibold">@{username}</span>
          </div>
        )}

        {/* Date */}
        <div className="text-xs opacity-70 mb-6">
          {format(parseISO(achievement.unlockedAt), 'MMMM dd, yyyy')}
        </div>

        {/* Badge/Value Display */}
        {achievement.value && (
          <div className="bg-white bg-opacity-20 rounded-full px-6 py-2 mb-6 backdrop-blur-sm">
            <span className="text-2xl font-bold">{achievement.value}</span>
          </div>
        )}

        {/* Branding */}
        <div className="mt-4 pt-4 border-t border-white border-opacity-30 w-full">
          <p className="text-xs opacity-70">
            🎯 LeetCode Habit Tracker
          </p>
        </div>
      </div>

      {/* Sparkles Decoration */}
      <div className="absolute top-8 left-8 text-2xl opacity-60 animate-pulse">✨</div>
      <div className="absolute top-12 right-12 text-xl opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
      <div className="absolute bottom-16 left-12 text-lg opacity-40 animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
    </div>
  );
}

