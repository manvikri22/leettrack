'use client';

interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
  todayCompleted: boolean;
}

export default function StreakCounter({ currentStreak, longestStreak, todayCompleted }: StreakCounterProps) {
  // Calculate flame size based on streak length
  const getFlameSize = () => {
    if (currentStreak === 0) return 'text-2xl';
    if (currentStreak < 7) return 'text-3xl';
    if (currentStreak < 30) return 'text-4xl';
    return 'text-5xl';
  };

  // Determine risk status
  const getRiskStatus = () => {
    if (todayCompleted) {
      return { icon: '✅', text: 'Safe', color: 'text-green-600', bgColor: 'bg-green-100' };
    }
    if (currentStreak > 0) {
      return { icon: '⚠️', text: 'At Risk', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    }
    return { icon: '❌', text: 'Broken', color: 'text-red-600', bgColor: 'bg-red-100' };
  };

  const status = getRiskStatus();
  const flameSize = getFlameSize();

  return (
    <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl shadow-md p-4 border-2 border-amber-200 mb-3">
      <div className="flex items-center justify-between">
        {/* Streak Display */}
        <div className="flex items-center gap-3">
          <span className={`${flameSize} transition-all duration-300`}>🔥</span>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-amber-900">{currentStreak}</span>
              <span className="text-sm font-semibold text-amber-700">Day Streak</span>
            </div>
            <div className="text-xs text-amber-600 mt-0.5">
              Record: <span className="font-semibold">{longestStreak}</span> days
            </div>
          </div>
        </div>

        {/* Risk Status Badge */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${status.bgColor} border-2 border-current ${status.color}`}>
          <span className="text-xl">{status.icon}</span>
          <span className="font-bold text-sm">{status.text}</span>
        </div>
      </div>
    </div>
  );
}

