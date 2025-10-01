"use client";

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  color?: 'black' | 'green' | 'blue' | 'red' | 'yellow';
  className?: string;
}

export function ProgressBar({ 
  progress, 
  label, 
  showPercentage = true, 
  size = 'md',
  color = 'black',
  className = ''
}: ProgressBarProps) {
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  const colorClasses = {
    black: 'bg-black',
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    red: 'bg-red-500',
    yellow: 'bg-yellow-500',
  };

  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          {showPercentage && (
            <span className="text-sm text-gray-500">{Math.round(clampedProgress)}%</span>
          )}
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${sizeClasses[size]}`}>
        <div
          className={`${colorClasses[color]} ${sizeClasses[size]} rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}

// Specialized progress bars for different use cases
export function StudyProgressBar({ 
  current, 
  total, 
  label = "Study Progress" 
}: { 
  current: number; 
  total: number; 
  label?: string; 
}) {
  const progress = total > 0 ? (current / total) * 100 : 0;
  
  return (
    <ProgressBar
      progress={progress}
      label={`${label} (${current}/${total})`}
      color="green"
      size="md"
    />
  );
}

export function HabitStreakBar({ 
  currentStreak, 
  longestStreak, 
  habitName 
}: { 
  currentStreak: number; 
  longestStreak: number; 
  habitName: string; 
}) {
  const progress = longestStreak > 0 ? (currentStreak / longestStreak) * 100 : 0;
  
  return (
    <ProgressBar
      progress={progress}
      label={`${habitName} Streak`}
      color={currentStreak >= longestStreak ? 'green' : 'blue'}
      size="sm"
    />
  );
}
