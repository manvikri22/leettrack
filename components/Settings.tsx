'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface SettingsProps {
  userData: any;
  updateUserData: (data: any) => void;
  onClose: () => void;
}

export default function Settings({ userData, updateUserData, onClose }: SettingsProps) {
  const [leetcodeUsername, setLeetcodeUsername] = useState(userData?.leetcodeUsername || '');
  const [dailyGoal, setDailyGoal] = useState(userData?.dailyGoal || 1);

  const handleSave = () => {
    updateUserData({
      ...userData,
      leetcodeUsername: leetcodeUsername.trim(),
      dailyGoal: Math.max(1, Math.min(10, dailyGoal)), // Clamp between 1 and 10
    });
    onClose();
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-amber-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-amber-900">⚙️ Settings</h2>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-amber-100 transition-colors"
          aria-label="Close settings"
        >
          <X className="w-5 h-5 text-amber-800" />
        </button>
      </div>

      <div className="space-y-4">
        {/* LeetCode Username */}
        <div>
          <label htmlFor="username" className="block text-sm font-semibold text-amber-800 mb-2">
            LeetCode Username
          </label>
          <input
            id="username"
            type="text"
            value={leetcodeUsername}
            onChange={(e) => setLeetcodeUsername(e.target.value)}
            placeholder="Enter your LeetCode username"
            className="w-full px-4 py-2 border-2 border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
          <p className="text-xs text-amber-600 mt-1">
            This is used to fetch your submission data from LeetCode
          </p>
        </div>

        {/* Daily Goal */}
        <div>
          <label htmlFor="dailyGoal" className="block text-sm font-semibold text-amber-800 mb-2">
            Daily Question Goal
          </label>
          <div className="flex items-center gap-4">
            <input
              id="dailyGoal"
              type="number"
              min="1"
              max="10"
              value={dailyGoal}
              onChange={(e) => setDailyGoal(parseInt(e.target.value) || 1)}
              className="w-24 px-4 py-2 border-2 border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
            <span className="text-amber-700">
              {dailyGoal === 1 ? 'question' : 'questions'} per day
            </span>
          </div>
          <p className="text-xs text-amber-600 mt-1">
            Questions beyond this goal will be saved to your cookie bank
          </p>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors shadow-md"
        >
          💾 Save Settings
        </button>
      </div>
    </div>
  );
}

