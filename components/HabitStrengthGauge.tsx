'use client';

import { useEffect, useState } from 'react';

interface HabitStrengthGaugeProps {
  score: number; // 0-100
  size?: number; // diameter in pixels
  strokeWidth?: number;
  showLabel?: boolean;
}

export default function HabitStrengthGauge({
  score,
  size = 200,
  strokeWidth = 16,
  showLabel = true,
}: HabitStrengthGaugeProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  // Animate score on mount or change
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score);
    }, 100);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  // Color based on score
  const getColor = (score: number): string => {
    if (score >= 81) return '#3b82f6'; // blue - Legendary
    if (score >= 61) return '#10b981'; // green - Rock Solid
    if (score >= 41) return '#f59e0b'; // amber - Strong
    if (score >= 21) return '#f97316'; // orange - Developing
    return '#ef4444'; // red - Forming
  };

  const getGradient = (score: number): string => {
    if (score >= 81) return 'url(#gradient-legendary)';
    if (score >= 61) return 'url(#gradient-rocksolid)';
    if (score >= 41) return 'url(#gradient-strong)';
    if (score >= 21) return 'url(#gradient-developing)';
    return 'url(#gradient-forming)';
  };

  const color = getColor(score);
  const gradient = getGradient(score);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        <defs>
          {/* Gradients for each level */}
          <linearGradient id="gradient-legendary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="gradient-rocksolid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="gradient-strong" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="gradient-developing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
          <linearGradient id="gradient-forming" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />

        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={gradient}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
          style={{
            filter: 'drop-shadow(0 0 8px rgba(0, 0, 0, 0.1))',
          }}
        />
      </svg>

      {/* Center label */}
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold" style={{ color }}>
            {Math.round(animatedScore)}
          </div>
          <div className="text-sm text-gray-500 font-semibold">/ 100</div>
        </div>
      )}
    </div>
  );
}

