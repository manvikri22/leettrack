'use client';

import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import type { Achievement } from '@/lib/storage';
import AchievementCard from './AchievementCard';
import { getShareText } from '@/lib/achievementDefinitions';
import { X } from 'lucide-react';

interface AchievementModalProps {
  achievement: Achievement | null;
  username?: string;
  onClose: () => void;
}

export default function AchievementModal({ achievement, username, onClose }: AchievementModalProps) {
  const [copied, setCopied] = useState(false);

  // Trigger confetti on mount
  useEffect(() => {
    if (achievement) {
      // Burst of confetti
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min;
      }

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [achievement]);

  if (!achievement) return null;

  const shareText = getShareText(achievement, username || 'user');

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleDownload = () => {
    // We'll use html2canvas for this - for now, just show alert
    alert('Download feature coming soon! For now, take a screenshot of the card.');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative animate-in zoom-in duration-500">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        {/* Celebration Header */}
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold text-amber-900 mb-2 animate-bounce">
            🎉 Achievement Unlocked! 🎉
          </h2>
          <p className="text-gray-600">
            You've reached a new milestone!
          </p>
        </div>

        {/* Achievement Card */}
        <div className="mb-6">
          <AchievementCard achievement={achievement} username={username} />
        </div>

        {/* Share Section */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <h3 className="font-bold text-gray-800 mb-2 text-sm">Share Your Achievement:</h3>
          <p className="text-sm text-gray-600 mb-3 italic bg-white p-3 rounded border border-gray-200">
            "{shareText}"
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleCopyText}
              className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all ${
                copied
                  ? 'bg-green-500 text-white'
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {copied ? '✓ Copied!' : '📋 Copy Share Text'}
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-all"
            >
              📥 Download Card
            </button>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-bold rounded-lg transition-all shadow-md hover:shadow-lg"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

