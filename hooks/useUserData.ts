'use client';

import { useState, useEffect } from 'react';
import type { UserData } from '@/lib/storage';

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
};

export function useUserData() {
  // #region agent log
  try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'useUserData.ts:20',message:'useUserData hook called',data:{hasWindow:typeof window!=='undefined',hasDocument:typeof document!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
  // #endregion
  
  const [userData, setUserData] = useState<UserData>(defaultUserData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // #region agent log
    try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'useUserData.ts:25',message:'useUserData useEffect started',data:{hasWindow:typeof window!=='undefined',hasDocument:typeof document!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
    // #endregion
    
    // Only run on client - multiple checks to ensure we're in browser
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      // #region agent log
      try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'useUserData.ts:30',message:'useUserData: window/document undefined, exiting',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
      // #endregion
      setIsLoading(false);
      return;
    }

    // Don't check localStorage here - let getStoredData() handle all safety checks
    // This avoids accessing window.localStorage directly which can fail during SSR

    // Use requestAnimationFrame to ensure DOM is ready
    const rafId = requestAnimationFrame(async () => {
      // #region agent log
      try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'useUserData.ts:60',message:'useUserData: requestAnimationFrame callback started',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
      // #endregion
      
      try {
        // Dynamically import storage to avoid SSR evaluation
        const { getStoredData } = await import('@/lib/storage');
        // Final check before accessing storage - use the safe utility function
        const stored = getStoredData();
        // #region agent log
        try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'useUserData.ts:65',message:'useUserData: getStoredData returned',data:{hasStored:!!stored},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
        // #endregion
        
        if (stored) {
          setUserData({ ...defaultUserData, ...stored });
        }
      } catch (error) {
        // #region agent log
        try { fetch('http://127.0.0.1:7242/ingest/0763ef73-e231-4262-b37d-f0f34ae5fb82',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'useUserData.ts:72',message:'useUserData: ERROR in requestAnimationFrame',data:{error:String(error),errorStack:error instanceof Error?error.stack:''},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{}); } catch {}
        // #endregion
        // Silently fail - don't log errors during SSR/build
        if (typeof window !== 'undefined') {
          console.error('Error loading stored data:', error);
        }
      } finally {
        setIsLoading(false);
      }
    });
    
    return () => cancelAnimationFrame(rafId);
  }, []);

  const updateUserData = async (newData: Partial<UserData>) => {
    const updated = { ...userData, ...newData };
    setUserData(updated);
    
    // Use the safe storage utility (only on client)
    if (typeof window !== 'undefined') {
      // Use requestAnimationFrame to ensure we're ready
      requestAnimationFrame(async () => {
        const { setStoredData } = await import('@/lib/storage');
        setStoredData(updated);
      });
    }
  };

  return { userData, updateUserData, isLoading };
}

