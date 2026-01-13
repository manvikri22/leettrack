'use client';

import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { CookieTransaction } from '@/lib/storage';
import { format, subDays, differenceInDays, parseISO } from 'date-fns';

interface CookieJarProps {
  userData: any;
}

export default function CookieJar({ userData }: CookieJarProps) {
  const [isShaking, setIsShaking] = useState(false);
  const [prevBalance, setPrevBalance] = useState(0);
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);

  const bankBalance = userData?.bankBalance || 0;
  const dailyGoal = userData?.dailyGoal || 1;
  const transactions: CookieTransaction[] = userData?.cookieTransactions || [];
  
  // Calculate weekly average from last 30 days
  const calculateWeeklyAverage = () => {
    if (transactions.length === 0) return 0;
    
    const thirtyDaysAgo = subDays(new Date(), 30);
    const recentTransactions = transactions.filter(t => {
      try {
        const txDate = parseISO(t.date);
        return txDate >= thirtyDaysAgo && t.type === 'earned';
      } catch {
        return false;
      }
    });
    
    const totalEarned = recentTransactions.reduce((sum, t) => sum + t.amount, 0);
    const startDate = userData?.startDate ? parseISO(userData.startDate) : new Date();
    const daysElapsed = Math.max(differenceInDays(new Date(), startDate), 1);
    const weeksElapsed = daysElapsed / 7;
    
    return weeksElapsed > 0 ? totalEarned / weeksElapsed : 0;
  };
  
  const weeklyAverage = calculateWeeklyAverage();

  // Animate when balance changes
  useEffect(() => {
    if (bankBalance > prevBalance) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
    setPrevBalance(bankBalance);
  }, [bankBalance, prevBalance]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#d97706', '#92400e', '#fbbf24'],
    });
  };

  // Calculate fill percentage (max 20 cookies for visual purposes)
  const fillPercentage = Math.min((bankBalance / 20) * 100, 100);
  
  // Calculate number of cookies to display (max 20 for visual clarity)
  const displayCookies = Math.min(bankBalance, 20);
  const cookiePositions = Array.from({ length: displayCookies }, (_, i) => {
    // Calculate position in a roughly circular/stacked pattern
    const layer = Math.floor(i / 5);
    const posInLayer = i % 5;
    const angle = (posInLayer / 5) * Math.PI * 2;
    const radius = 20 + (layer * 10);
    
    return {
      x: 50 + Math.cos(angle) * radius,
      y: 85 - (layer * 15) - (fillPercentage * 0.3),
      rotation: Math.random() * 360,
      delay: i * 0.05,
    };
  });

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl shadow-lg p-3 border-2 border-amber-300 h-full flex flex-col">
      <div className="text-center mb-2">
        <h2 className="text-lg font-bold text-amber-900 flex items-center justify-center gap-2">
          🍪 Cookie Bank
          {bankBalance > 0 && (
            <span className="text-xs bg-amber-200 px-2 py-1 rounded-full animate-pulse">
              {bankBalance}
            </span>
          )}
        </h2>
      </div>
      
      <div className="relative flex-1 flex items-center justify-center">
        {/* Cookie Jar Container */}
        <div className={`relative w-full max-w-[140px] transition-transform ${isShaking ? 'animate-bounce' : ''}`}>
          {/* Jar Lid */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-[110%] h-6 bg-gradient-to-b from-amber-500 to-amber-600 rounded-full border-2 border-amber-700 shadow-lg z-20">
            <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-8 h-3 bg-amber-400 rounded-full border border-amber-600"></div>
          </div>
          
          {/* Jar Body */}
          <div className="relative w-full aspect-square rounded-3xl bg-gradient-to-b from-blue-100/60 to-blue-200/40 border-4 border-blue-300/50 shadow-xl overflow-hidden backdrop-blur-sm">
            {/* Glass reflection effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-white/30 rounded-full blur-xl"></div>
            
            {/* Fill level indicator */}
            <div 
              className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-amber-300/30 to-amber-200/20 transition-all duration-700 ease-out"
              style={{ height: `${fillPercentage}%` }}
            ></div>
            
            {/* Cookies inside jar */}
            <div className="absolute inset-0 p-2">
              {cookiePositions.map((pos, index) => (
                <div
                  key={index}
                  className="absolute transition-all duration-500 ease-out"
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: `translate(-50%, -50%) rotate(${pos.rotation}deg)`,
                    animation: `float 3s ease-in-out infinite ${pos.delay}s`,
                  }}
                >
                  <span className="text-2xl drop-shadow-md">🍪</span>
                </div>
              ))}
              
              {/* Show "+X more" if over 20 cookies */}
              {bankBalance > 20 && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-amber-500 text-white font-bold px-3 py-1 rounded-full text-xs shadow-lg">
                    +{bankBalance - 20} more!
                  </div>
                </div>
              )}
            </div>
            
            {/* Empty jar message */}
            {bankBalance === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-amber-700/50 font-semibold text-sm">
                  Empty Jar<br/>
                  <span className="text-xs">Solve extra<br/>questions!</span>
                </div>
              </div>
            )}
          </div>
          
          {/* Jar Label */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-amber-100 border-2 border-amber-400 rounded-lg px-2 py-1 shadow-md">
            <div className="text-center">
              <div className="text-xl font-bold text-amber-900">{bankBalance}</div>
              <div className="text-[10px] text-amber-700 leading-tight">
                {bankBalance === 1 ? 'Cookie' : 'Cookies'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info and Actions */}
      <div className="mt-2 space-y-2">
        {/* Celebration Button */}
        {bankBalance > 0 && (
          <button
            onClick={triggerConfetti}
            className="w-full px-3 py-2 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-lg transition-all shadow-md hover:shadow-lg transform hover:scale-105 text-sm"
          >
            🎉 Celebrate!
          </button>
        )}
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-2 text-center border border-amber-200 shadow-sm">
            <div className="text-lg font-bold text-amber-900">{bankBalance}</div>
            <div className="text-amber-700 text-[10px]">In Bank</div>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-2 text-center border border-green-200 shadow-sm">
            <div className="text-lg font-bold text-green-900">{dailyGoal}</div>
            <div className="text-green-700 text-[10px]">Daily Goal</div>
          </div>
        </div>
        
        {/* Transaction History - Collapsible */}
        {transactions.length > 0 && (
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-2 border border-amber-200 shadow-sm">
            <button
              onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}
              className="w-full flex items-center justify-between hover:bg-amber-50 rounded px-1 py-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-bold text-amber-900">Transaction History</h3>
                {weeklyAverage > 0 && (
                  <span className="text-[10px] text-green-600 font-semibold">
                    ~{weeklyAverage.toFixed(1)}/week
                  </span>
                )}
              </div>
              <span className="text-amber-600 font-bold text-sm">
                {isHistoryExpanded ? '▲' : '▼'}
              </span>
            </button>
            
            {isHistoryExpanded && (
              <div className="max-h-32 overflow-y-auto space-y-1 text-[10px] mt-2 animate-in fade-in duration-200">
                {transactions.slice(-20).reverse().map((tx, index) => (
                  <div
                    key={`${tx.date}-${index}`}
                    className="flex items-center justify-between py-1 border-b border-amber-100 last:border-0"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-amber-900 truncate">
                        {format(parseISO(tx.date), 'MMM dd')}
                      </div>
                      <div className="text-amber-700 truncate text-[9px]">
                        {tx.reason}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      <span className={`font-bold ${tx.type === 'earned' ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.type === 'earned' ? '+' : '-'}{tx.amount}
                      </span>
                      <span className="text-amber-600 font-semibold">
                        →{tx.balance}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
        {/* Info Box */}
        <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-lg p-2 border border-amber-300">
          <p className="text-xs text-amber-900 text-center leading-snug">
            <strong>💡 Tip:</strong> Extra questions = more cookies! They auto-save your streak! 🍪
          </p>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) translateY(0px) rotate(var(--rotation)); }
          50% { transform: translate(-50%, -50%) translateY(-5px) rotate(var(--rotation)); }
        }
      `}</style>
    </div>
  );
}
