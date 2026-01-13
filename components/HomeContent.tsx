'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Calendar from '@/components/Calendar';
import CookieJar from '@/components/CookieJar';
import Settings from '@/components/Settings';
import { useLeetCodeData } from '@/hooks/useLeetCodeData';
import { useUserData } from '@/hooks/useUserData';
import { Settings as SettingsIcon, Trophy } from 'lucide-react';

// Lazy load heavy components
const HabitStrength = dynamic(() => import('@/components/HabitStrength'), {
  ssr: false,
  loading: () => null,
});

const AchievementsGallery = dynamic(() => import('@/components/AchievementsGallery'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="text-white text-lg">Loading...</div>
    </div>
  ),
});

export default function HomeContent() {
  // #region agent log
  try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'HomeContent.tsx:11',message:'HomeContent component rendering',data:{hasWindow:typeof window!=='undefined',hasDocument:typeof document!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
  // #endregion
  
  const [showSettings, setShowSettings] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  
  // Only call hooks after mounting
  // #region agent log
  try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'HomeContent.tsx:17',message:'HomeContent: BEFORE calling useUserData',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
  // #endregion
  const { userData, updateUserData, isLoading: userDataLoading } = useUserData();
  // #region agent log
  try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'HomeContent.tsx:18',message:'HomeContent: AFTER calling useUserData',data:{isLoading:userDataLoading},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
  // #endregion
  const { submissions, loading, error } = useLeetCodeData(
    isMounted ? userData?.leetcodeUsername : undefined
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render until mounted and user data is loaded
  if (!isMounted || userDataLoading) {
    return (
      <main className="h-screen flex items-center justify-center overflow-hidden">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-700">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen overflow-hidden flex flex-col p-3 md:p-4">
      <div className="max-w-7xl mx-auto w-full flex flex-col h-full">
        {/* Header - Compact */}
        <div className="flex justify-between items-center mb-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-amber-900 mb-1">
              🎯 LeetCode Habit Tracker
            </h1>
            <p className="text-sm text-amber-700">Build your coding habit, one day at a time!</p>
          </div>
          <div className="flex items-center gap-2">
            {userData?.leetcodeUsername && (
              <div 
                className={`flex items-center gap-1 px-3 py-2 rounded-full shadow-md border-2 ${
                  (userData.currentStreak || 0) > 0 
                    ? 'bg-gradient-to-r from-orange-100 to-red-100 border-orange-300' 
                    : 'bg-gray-100 border-gray-300'
                }`}
                title={
                  (userData.currentStreak || 0) > 0 
                    ? `${userData.currentStreak}-day streak! Record: ${userData.longestStreak || 0} days` 
                    : 'No active streak. Complete today\'s goal to start one!'
                }
              >
                <span className="text-2xl">{(userData.currentStreak || 0) > 0 ? '🔥' : '💤'}</span>
                <span className={`text-xl font-bold ${(userData.currentStreak || 0) > 0 ? 'text-orange-900' : 'text-gray-600'}`}>
                  {userData.currentStreak || 0}
                </span>
              </div>
            )}
            {userData?.leetcodeUsername && (
              <button
                onClick={() => setShowGallery(true)}
                className="p-2 rounded-full bg-purple-100 hover:bg-purple-200 transition-colors shadow-md"
                aria-label="Achievements"
              >
                <Trophy className="w-5 h-5 text-purple-700" />
              </button>
            )}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-full bg-amber-200 hover:bg-amber-300 transition-colors shadow-md"
              aria-label="Settings"
            >
              <SettingsIcon className="w-5 h-5 text-amber-900" />
            </button>
          </div>
        </div>

        {/* Settings Panel - Overlay */}
        {showSettings && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="max-w-md w-full">
              <Settings
                userData={userData}
                updateUserData={updateUserData}
                onClose={() => setShowSettings(false)}
              />
            </div>
          </div>
        )}

        {/* Achievements Gallery - Overlay */}
        {showGallery && userData?.leetcodeUsername && (
          <AchievementsGallery
            achievements={userData.achievements || []}
            username={userData.leetcodeUsername}
            onClose={() => setShowGallery(false)}
          />
        )}

        {/* Welcome/Error Message - Compact */}
        {!userData?.leetcodeUsername && !error && (
          <div className="mb-2 p-2 bg-blue-100 border border-blue-300 rounded-lg">
            <p className="text-blue-800 font-semibold text-sm">👋 Welcome!</p>
            <p className="text-blue-600 text-xs">
              Click the settings icon ⚙️ above to enter your LeetCode username and get started!
            </p>
          </div>
        )}
        {error && (
          <div className="mb-2 p-2 bg-red-100 border border-red-300 rounded-lg">
            <p className="text-red-800 font-semibold text-sm">⚠️ {error}</p>
            <p className="text-red-600 text-xs">
              Make sure your LeetCode username is correct in settings!
            </p>
          </div>
        )}

        {/* Main Content - Flex to fill remaining space */}
        {userData?.leetcodeUsername && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 flex-1 min-h-0">
            {/* Calendar - Takes 2 columns on large screens */}
            <div className="lg:col-span-2 overflow-hidden">
              <Calendar
                submissions={submissions || []}
                userData={userData || {}}
                updateUserData={updateUserData}
                loading={loading}
              />
            </div>

            {/* Cookie Jar - Takes 1 column */}
            <div className="lg:col-span-1 overflow-hidden">
              <CookieJar userData={userData || {}} />
            </div>
          </div>
        )}

        {/* Habit Strength - Floating Panel on Right */}
        {userData?.leetcodeUsername && (
          <HabitStrength 
            habitStrength={
              userData?.habitStrengthHistory && userData.habitStrengthHistory.length > 0
                ? userData.habitStrengthHistory[userData.habitStrengthHistory.length - 1]
                : null
            }
            history={userData?.habitStrengthHistory || []}
          />
        )}
      </div>
    </main>
  );
}

