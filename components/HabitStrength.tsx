'use client';

import { useState } from 'react';
import HabitStrengthGauge from './HabitStrengthGauge';
import type { HabitStrengthSnapshot } from '@/lib/storage';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface HabitStrengthProps {
  habitStrength: HabitStrengthSnapshot | null;
  history?: HabitStrengthSnapshot[];
}

export default function HabitStrength({ habitStrength, history = [] }: HabitStrengthProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showFactorDetails, setShowFactorDetails] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  if (!habitStrength) {
    return (
      <div
        className="fixed right-0 bg-white border-2 border-amber-200 rounded-l-xl shadow-lg py-6 px-2 z-40"
        style={{ top: '6.5rem' }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="writing-mode-vertical text-sm font-bold text-amber-700 whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
            Habit Score
          </div>
        </div>
      </div>
    );
  }

  const { overallScore, factors, level, insights } = habitStrength;

  // Level emoji mapping
  const levelEmoji = {
    'Forming': '🌱',
    'Developing': '🌿',
    'Strong': '💪',
    'Rock Solid': '🏔️',
    'Legendary': '👑',
  };

  // Level color mapping
  const levelColor = {
    'Forming': 'text-red-600',
    'Developing': 'text-orange-600',
    'Strong': 'text-amber-600',
    'Rock Solid': 'text-green-600',
    'Legendary': 'text-blue-600',
  };

  return (
    <>
      {/* Collapsed State - Vertical Tab on Right */}
      {!isExpanded && (
        <div
          onClick={() => setIsExpanded(true)}
          className="fixed right-0 bg-white border-2 border-amber-200 rounded-l-xl shadow-lg cursor-pointer hover:bg-amber-50 transition-all z-40 py-6 px-2"
          style={{ top: '6.5rem' }}
        >
          <div className="flex flex-col items-center gap-2">
            <div className="writing-mode-vertical text-sm font-bold text-amber-900 whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
              Habit Score
            </div>
          </div>
        </div>
      )}

      {/* Expanded State - Full Card Overlay */}
      {isExpanded && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-end z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl border-2 border-amber-200 w-full max-w-md h-full max-h-[90vh] flex flex-col overflow-hidden p-3 animate-in slide-in-from-right duration-300">
            {/* Header with Close Button */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-amber-200">
              <h2 className="text-lg font-bold text-amber-900 flex items-center gap-2">
                💪 Habit Strength
              </h2>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 hover:bg-amber-100 rounded transition-colors"
              >
                <ChevronUp className="w-5 h-5 text-amber-600 rotate-90" />
              </button>
            </div>

            {/* Main Gauge */}
            <div className="flex-shrink-0 flex items-center justify-center mb-3">
              <div className="relative">
                <HabitStrengthGauge score={overallScore} size={160} strokeWidth={14} />
                <div className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-white border-2 border-amber-200 rounded-full ${levelColor[level]} font-bold text-xs whitespace-nowrap shadow-sm`}>
                  {levelEmoji[level]} {level}
                </div>
              </div>
            </div>

          {/* Factor Breakdown - Collapsible */}
          <div className="flex-shrink-0 mb-2">
            <button
              onClick={() => setShowFactorDetails(!showFactorDetails)}
              className="w-full flex items-center justify-between px-2 py-1 hover:bg-amber-50 rounded transition-colors"
            >
              <span className="text-xs font-bold text-amber-900">Factor Breakdown</span>
              {showFactorDetails ? (
                <ChevronUp className="w-4 h-4 text-amber-600" />
              ) : (
                <ChevronDown className="w-4 h-4 text-amber-600" />
              )}
            </button>

            {showFactorDetails && (
              <div className="mt-2 space-y-1.5 text-[10px] animate-in fade-in duration-200">
            {/* Consistency */}
            <div className="group relative">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-amber-800 font-semibold">📅 Daily Consistency</span>
                <span className="text-amber-900 font-bold">{Math.round(factors.consistency)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-amber-400 to-amber-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${factors.consistency}%` }}
                />
              </div>
              {/* Tooltip */}
              <div className="absolute left-0 right-0 bottom-full mb-2 bg-gray-800 text-white text-[9px] p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 leading-relaxed">
                How often you complete your goal over the last 30 days. Calculated as (completed days / total days) × 100.
              </div>
            </div>

            {/* Recovery Rate */}
            <div className="group relative">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-amber-800 font-semibold">🔄 Bounce Back</span>
                <span className="text-amber-900 font-bold">{Math.round(factors.recoveryRate)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${factors.recoveryRate}%` }}
                />
              </div>
              {/* Tooltip */}
              <div className="absolute left-0 right-0 bottom-full mb-2 bg-gray-800 text-white text-[9px] p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 leading-relaxed">
                How quickly you recover after missing days. Longer gaps between missed days = better score.
              </div>
            </div>

            {/* Buffer Building */}
            <div className="group relative">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-amber-800 font-semibold">🍪 Safety Net</span>
                <span className="text-amber-900 font-bold">{Math.round(factors.bufferBuilding)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${factors.bufferBuilding}%` }}
                />
              </div>
              {/* Tooltip */}
              <div className="absolute left-0 right-0 bottom-full mb-2 bg-gray-800 text-white text-[9px] p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 leading-relaxed">
                Your cookie buffer from solving extra problems. Average balance over 30 days. Target: 7-day buffer.
              </div>
            </div>

            {/* Streak Quality */}
            <div className="group relative">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-amber-800 font-semibold">🔥 Streak Power</span>
                <span className="text-amber-900 font-bold">{Math.round(factors.streakQuality)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-red-400 to-red-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${factors.streakQuality}%` }}
                />
              </div>
              {/* Tooltip */}
              <div className="absolute left-0 right-0 bottom-full mb-2 bg-gray-800 text-white text-[9px] p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 leading-relaxed">
                Quality of your current streak vs your best. Perfect at 30+ days matching your record.
              </div>
            </div>

            {/* Recent Momentum */}
            <div className="group relative">
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-amber-800 font-semibold">📈 Momentum</span>
                <span className="text-amber-900 font-bold">{Math.round(factors.recentMomentum)}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${factors.recentMomentum}%` }}
                />
              </div>
              {/* Tooltip */}
              <div className="absolute left-0 right-0 bottom-full mb-2 bg-gray-800 text-white text-[9px] p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 leading-relaxed">
                Your trend over last 7 days vs previous 7. Improving (75+), maintaining (~75), or declining (below 75).
              </div>
            </div>
              </div>
              )}
          </div>

          {/* 30-Day Trend - Collapsible */}
          {history.length > 1 && (
            <div className="flex-shrink-0 mb-2">
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="w-full flex items-center justify-between px-2 py-1 hover:bg-amber-50 rounded transition-colors"
              >
                <span className="text-xs font-bold text-amber-900">📊 30-Day Trend</span>
                {showHistory ? (
                  <ChevronUp className="w-4 h-4 text-amber-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-amber-600" />
                )}
              </button>

              {showHistory && (
                <div className="mt-2 bg-white rounded-lg p-2 border border-amber-200 animate-in fade-in duration-200">
                  <div className="relative h-16 flex items-end justify-between gap-0.5">
                    {history.slice(-30).map((snapshot, index) => {
                      const height = (snapshot.overallScore / 100) * 100;
                      const color = 
                        snapshot.overallScore >= 81 ? 'bg-blue-500' :
                        snapshot.overallScore >= 61 ? 'bg-green-500' :
                        snapshot.overallScore >= 41 ? 'bg-amber-500' :
                        snapshot.overallScore >= 21 ? 'bg-orange-500' : 'bg-red-500';
                      
                      return (
                        <div
                          key={snapshot.date}
                          className={`flex-1 ${color} rounded-t transition-all duration-300 hover:opacity-70 relative group`}
                          style={{ height: `${height}%`, minHeight: '2px' }}
                          title={`${snapshot.date}: ${snapshot.overallScore}`}
                        >
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 bg-gray-800 text-white text-[8px] px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-10">
                            {snapshot.overallScore}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-1 flex justify-between text-[8px] text-gray-500">
                    <span>{history.length > 1 ? history[Math.max(0, history.length - 30)].date.slice(5) : ''}</span>
                    <span>Today</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Insights */}
          <div className="flex-1 overflow-y-auto min-h-0">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-2 border border-amber-200">
              <h3 className="text-xs font-bold text-amber-900 mb-1.5 flex items-center gap-1">
                💡 Insights
              </h3>
              <div className="space-y-1.5">
                {insights.map((insight, index) => (
                  <div
                    key={index}
                    className="text-[10px] text-amber-800 leading-snug bg-white/60 rounded px-1.5 py-1 border border-amber-100"
                  >
                    {insight}
                  </div>
                ))}
              </div>
            </div>
          </div>

            {/* Info tip */}
            <div className="flex-shrink-0 mt-2 text-center">
              <p className="text-[9px] text-amber-700 leading-tight">
                Score updates daily based on your consistency and behavior patterns
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

