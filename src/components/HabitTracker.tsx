"use client";
import { useState, useEffect } from 'react';
import { NeuralBackground } from './NeuralBackground';
import { HabitStreakBar } from './ProgressBar';

interface Habit {
  id: string;
  name: string;
  description: string;
  streak: number;
  lastCompleted?: Date;
  isCompletedToday: boolean;
  category: 'study' | 'health' | 'productivity' | 'mindfulness';
  completionHistory: Date[];
  longestStreak: number;
}

export function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([
    {
      id: '1',
      name: 'Daily Study Session',
      description: 'Complete at least 1 hour of focused study',
      streak: 0,
      lastCompleted: undefined,
      isCompletedToday: false,
      category: 'study',
      completionHistory: [],
      longestStreak: 0,
    },
    {
      id: '2',
      name: 'Morning Meditation',
      description: '10 minutes of mindfulness practice',
      streak: 0,
      lastCompleted: undefined,
      isCompletedToday: false,
      category: 'mindfulness',
      completionHistory: [],
      longestStreak: 0,
    },
    {
      id: '3',
      name: 'Exercise',
      description: '30 minutes of physical activity',
      streak: 0,
      lastCompleted: undefined,
      isCompletedToday: false,
      category: 'health',
      completionHistory: [],
      longestStreak: 0,
    },
    {
      id: '4',
      name: 'Read Documentation',
      description: 'Learn something new about your field',
      streak: 0,
      lastCompleted: undefined,
      isCompletedToday: false,
      category: 'productivity',
      completionHistory: [],
      longestStreak: 0,
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newHabit, setNewHabit] = useState({
    name: '',
    description: '',
    category: 'study' as 'study' | 'health' | 'productivity' | 'mindfulness'
  });

  const categories = [
    { key: 'all', label: 'All', color: 'bg-gray-500' },
    { key: 'study', label: 'Study', color: 'bg-blue-500' },
    { key: 'health', label: 'Health', color: 'bg-green-500' },
    { key: 'productivity', label: 'Productivity', color: 'bg-purple-500' },
    { key: 'mindfulness', label: 'Mindfulness', color: 'bg-pink-500' },
  ];

  const toggleHabit = (habitId: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const isCompletedToday = !habit.isCompletedToday;
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset time to start of day
        
        if (isCompletedToday) {
          // Marking as completed today
          const newCompletionHistory = [...habit.completionHistory, today];
          const newStreak = calculateStreak(newCompletionHistory);
          const newLongestStreak = Math.max(habit.longestStreak, newStreak);
          
          
          return {
            ...habit,
            isCompletedToday: true,
            streak: newStreak,
            lastCompleted: today,
            completionHistory: newCompletionHistory,
            longestStreak: newLongestStreak,
          };
        } else {
          // Unmarking today's completion
          const newCompletionHistory = habit.completionHistory.filter(date => {
            const dateOnly = new Date(date);
            dateOnly.setHours(0, 0, 0, 0);
            return dateOnly.getTime() !== today.getTime();
          });
          const newStreak = calculateStreak(newCompletionHistory);
          
          
          return {
            ...habit,
            isCompletedToday: false,
            streak: newStreak,
            lastCompleted: newCompletionHistory.length > 0 ? newCompletionHistory[newCompletionHistory.length - 1] : undefined,
            completionHistory: newCompletionHistory,
          };
        }
      }
      return habit;
    }));
  };

  const calculateStreak = (completionHistory: Date[]): number => {
    if (completionHistory.length === 0) return 0;
    
    const sortedDates = completionHistory
      .map(date => new Date(date))
      .sort((a, b) => b.getTime() - a.getTime()); // Sort descending (most recent first)
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < sortedDates.length; i++) {
      const date = new Date(sortedDates[i]);
      date.setHours(0, 0, 0, 0);
      
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);
      
      if (date.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const addHabit = () => {
    if (newHabit.name.trim() && newHabit.description.trim()) {
      const habit: Habit = {
        id: Date.now().toString(),
        name: newHabit.name,
        description: newHabit.description,
        streak: 0,
        isCompletedToday: false,
        category: newHabit.category,
        completionHistory: [],
        longestStreak: 0,
      };
      
      setHabits(prev => [...prev, habit]);
      setNewHabit({ name: '', description: '', category: 'study' });
      setShowAddForm(false);
    }
  };

  const deleteHabit = (habitId: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId));
  };

  const filteredHabits = selectedCategory === 'all' 
    ? habits 
    : habits.filter(habit => habit.category === selectedCategory);

  const totalStreak = habits.reduce((sum, habit) => sum + habit.streak, 0);
  const completedToday = habits.filter(habit => habit.isCompletedToday).length;

  return (
    <div className="h-full flex flex-col bg-white">
      <NeuralBackground />
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <div className="bg-gray-50 border-b border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-black">Habit Tracker</h2>
              <p className="text-gray-600 text-sm">Build consistent study habits</p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              {showAddForm ? 'Cancel' : '+ Add Habit'}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="p-4">
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-center">
              <div className="text-2xl font-bold text-black">{totalStreak}</div>
              <div className="text-gray-600 text-sm">Total Streak</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-center">
              <div className="text-2xl font-bold text-black">{completedToday}</div>
              <div className="text-gray-600 text-sm">Today</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 text-center">
              <div className="text-2xl font-bold text-black">{habits.length}</div>
              <div className="text-gray-600 text-sm">Habits</div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 mb-6 overflow-x-auto">
            {categories.map(category => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category.key
                    ? `${category.color} text-white`
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Add Habit Form */}
        {showAddForm && (
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-black mb-4">Add New Habit</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Habit Name</label>
                <input
                  type="text"
                  value={newHabit.name}
                  onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                  placeholder="e.g., Daily Study Session"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newHabit.description}
                  onChange={(e) => setNewHabit({ ...newHabit, description: e.target.value })}
                  placeholder="Describe your habit..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={newHabit.category}
                  onChange={(e) => setNewHabit({ ...newHabit, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="study">Study</option>
                  <option value="health">Health</option>
                  <option value="productivity">Productivity</option>
                  <option value="mindfulness">Mindfulness</option>
                </select>
              </div>
              <button
                onClick={addHabit}
                className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                Add Habit
              </button>
            </div>
          </div>
        )}

        {/* Habits List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredHabits.map(habit => (
            <div
              key={habit.id}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <button
                      onClick={() => toggleHabit(habit.id)}
                      className={`w-6 h-6 rounded-full border-2 transition-colors ${
                        habit.isCompletedToday
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {habit.isCompletedToday && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                    <h3 className="text-black font-semibold">{habit.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs ${
                      categories.find(c => c.key === habit.category)?.color || 'bg-gray-500'
                    } text-white`}>
                      {categories.find(c => c.key === habit.category)?.label}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{habit.description}</p>
                  
                  {/* Streak Progress Bar */}
                  <div className="mb-3">
                    <HabitStreakBar
                      currentStreak={habit.streak}
                      longestStreak={habit.longestStreak}
                      habitName={habit.name}
                    />
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-gray-500">
                      🔥 {habit.streak} day streak
                    </span>
                    <span className="text-gray-500">
                      🏆 Best: {habit.longestStreak} days
                    </span>
                    {habit.lastCompleted && (
                      <span className="text-gray-500">
                        Last: {habit.lastCompleted.toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  {habit.completionHistory.length > 0 && (
                    <div className="mt-2">
                      <div className="text-xs text-gray-500 mb-1">Recent activity:</div>
                      <div className="flex gap-1">
                        {habit.completionHistory.slice(-7).map((date, index) => {
                          const dateObj = new Date(date);
                          const today = new Date();
                          today.setHours(0, 0, 0, 0);
                          const isToday = dateObj.getTime() === today.getTime();
                          const isRecent = (today.getTime() - dateObj.getTime()) <= 7 * 24 * 60 * 60 * 1000;
                          
                          return (
                            <div
                              key={index}
                              className={`w-3 h-3 rounded-sm ${
                                isToday ? 'bg-green-500' : 
                                isRecent ? 'bg-gray-300' : 'bg-gray-100'
                              }`}
                              title={dateObj.toLocaleDateString()}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
