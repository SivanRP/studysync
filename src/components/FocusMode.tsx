"use client";
import { useState, useEffect, useRef } from 'react';
import { NeuralBackground } from './NeuralBackground';
import { FocusModeFullscreen } from './FullscreenToggle';

interface StudySession {
  id: string;
  task: string;
  duration: number;
  startTime: Date;
  endTime?: Date;
  isActive: boolean;
}

export function FocusMode() {
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [currentSession, setCurrentSession] = useState<StudySession | null>(null);
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break' | 'longBreak'>('focus');
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const modes = {
    focus: { duration: 25 * 60, color: 'bg-red-500', label: 'Focus' },
    break: { duration: 5 * 60, color: 'bg-green-500', label: 'Short Break' },
    longBreak: { duration: 15 * 60, color: 'bg-blue-500', label: 'Long Break' },
  };

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleSessionComplete();
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft]);

  const handleSessionComplete = () => {
    setIsRunning(false);
    
    if (mode === 'focus') {
      setCompletedPomodoros(prev => prev + 1);
      // After 4 pomodoros, take a long break
      if ((completedPomodoros + 1) % 4 === 0) {
        setMode('longBreak');
      } else {
        setMode('break');
      }
    } else {
      setMode('focus');
    }
    
    setTimeLeft(modes[mode].duration);
    
    // Save session
    if (currentSession) {
      setSessions(prev => [...prev, {
        ...currentSession,
        endTime: new Date(),
        isActive: false,
      }]);
    }
  };

  const startSession = () => {
    if (!currentSession) {
      const newSession: StudySession = {
        id: Date.now().toString(),
        task: 'Focus Session',
        duration: modes[mode].duration,
        startTime: new Date(),
        isActive: true,
      };
      setCurrentSession(newSession);
    }
    setIsRunning(true);
  };

  const pauseSession = () => {
    setIsRunning(false);
  };

  const resetSession = () => {
    setIsRunning(false);
    setTimeLeft(modes[mode].duration);
    setCurrentSession(null);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((modes[mode].duration - timeLeft) / modes[mode].duration) * 100;

  return (
    <div className="h-full flex flex-col bg-white">
      <NeuralBackground />
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <div className="bg-gray-50 border-b border-gray-200 p-4">
          <h2 className="text-xl font-semibold text-black">Focus Mode</h2>
          <p className="text-gray-600 text-sm">Pomodoro Technique Timer</p>
        </div>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-8">
            {/* Mode Selector */}
            <div className="flex gap-2 justify-center">
              {Object.entries(modes).map(([key, config]) => (
                <button
                  key={key}
                  onClick={() => {
                    setMode(key as any);
                    setTimeLeft(config.duration);
                    setIsRunning(false);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    mode === key
                      ? `${config.color} text-white`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {config.label}
                </button>
              ))}
            </div>

            {/* Timer Circle */}
            <div className="relative w-64 h-64 mx-auto">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="rgba(0,0,0,0.1)"
                  strokeWidth="8"
                  fill="none"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                  className={`${modes[mode].color.replace('bg-', 'text-')} transition-all duration-1000`}
                  strokeLinecap="round"
                />
              </svg>
              
              {/* Timer Display */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl font-bold text-black mb-2">
                  {formatTime(timeLeft)}
                </div>
                <div className="text-gray-600 text-sm">
                  {modes[mode].label}
                </div>
                <div className="text-gray-500 text-xs mt-2">
                  {completedPomodoros} completed
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={startSession}
                disabled={isRunning}
                className="px-6 py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white rounded-lg font-semibold transition-colors"
              >
                {isRunning ? 'Running...' : 'Start'}
              </button>
              <button
                onClick={pauseSession}
                disabled={!isRunning}
                className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 text-white rounded-lg font-semibold transition-colors"
              >
                Pause
              </button>
              <button
                onClick={resetSession}
                className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
              >
                Reset
              </button>
            </div>
            
            {/* Focus Mode Controls */}
            <div className="mt-6 flex justify-center">
              <FocusModeFullscreen />
            </div>

            {/* Session Stats */}
            {sessions.length > 0 && (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="text-black font-semibold mb-2">Today's Sessions</h3>
                <div className="text-gray-600 text-sm">
                  {sessions.length} sessions completed
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
