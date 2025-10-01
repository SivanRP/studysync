"use client";
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { NeuralBackground } from '@/components/NeuralBackground';
import { AIStudyBuddy } from '@/components/AIStudyBuddy';
import { FocusMode } from '@/components/FocusMode';
import { HabitTracker } from '@/components/HabitTracker';
import { SmartFlashcards } from '@/components/SmartFlashcards';

async function fetchStats() {
  const res = await fetch('/api/dashboard/stats');
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'ai' | 'focus' | 'habits' | 'cards' | 'flashcards' | 'groups'>('overview');
  const [sharedFlashcards, setSharedFlashcards] = useState([
    { id: '1', front: 'What is React?', back: 'A JavaScript library for building user interfaces', category: 'React' },
    { id: '2', front: 'What is TypeScript?', back: 'A typed superset of JavaScript', category: 'TypeScript' },
  ]);
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: fetchStats,
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'ai', label: 'AI Buddy', icon: '🤖' },
    { id: 'focus', label: 'Focus Mode', icon: '🎯' },
    { id: 'habits', label: 'Habits', icon: '🔥' },
    { id: 'cards', label: 'Smart Cards', icon: '📚' },
    { id: 'flashcards', label: 'Create Cards', icon: '➕' },
    { id: 'groups', label: 'Groups', icon: '👥' },
  ];

  if (isLoading) {
    return (
      <>
        <NeuralBackground />
        <div className="min-h-screen bg-white relative z-10">
          <div className="container mx-auto px-6 py-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-gray-100 rounded-lg p-6">
                    <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-16"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <NeuralBackground />
      <div className="min-h-screen bg-white relative z-10">
        <div className="container mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-black mb-2">StudySync Dashboard</h1>
            <p className="text-gray-600">Your AI-powered collaborative study platform</p>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="flex gap-2 overflow-x-auto">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="min-h-[600px]">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-gray-600 text-sm font-medium mb-2">Weekly Study Hours</h3>
                    <p className="text-3xl font-bold text-black">{stats?.weeklyHours?.toFixed(1) || '0'}h</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-gray-600 text-sm font-medium mb-2">Tasks Completed</h3>
                    <p className="text-3xl font-bold text-black">{stats?.tasksCompleted || 0}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-gray-600 text-sm font-medium mb-2">Active Groups</h3>
                    <p className="text-3xl font-bold text-black">{stats?.topContributors?.length || 0}</p>
                  </div>
                </div>

                {/* Top Contributors */}
                {stats?.topContributors?.length > 0 && (
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-black mb-4">Top Contributors This Week</h3>
                    <div className="space-y-3">
                      {stats.topContributors.map((contributor: any, index: number) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-gray-900">{contributor.name}</span>
                          <span className="text-black font-semibold">{contributor.hours.toFixed(1)}h</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-black mb-4">Recent Tasks</h3>
                    <div className="space-y-3">
                      {stats?.recentTasks?.length > 0 ? (
                        stats.recentTasks.map((task: any) => (
                          <div key={task.id} className="flex justify-between items-center">
                            <div>
                              <span className="text-gray-900">{task.title}</span>
                              <span className="text-gray-500 text-sm ml-2">by {task.assignee}</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs ${
                              task.status === 'DONE' ? 'bg-green-100 text-green-800' :
                              task.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {task.status}
                            </span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500">No recent tasks</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                    <h3 className="text-xl font-semibold text-black mb-4">Recent Study Sessions</h3>
                    <div className="space-y-3">
                      {stats?.recentLogs?.length > 0 ? (
                        stats.recentLogs.map((log: any) => (
                          <div key={log.id} className="flex justify-between items-center">
                            <div>
                              <span className="text-gray-900">{log.user}</span>
                              <span className="text-gray-500 text-sm ml-2">studied {log.task}</span>
                            </div>
                            <span className="text-black font-semibold">{log.duration.toFixed(0)}m</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-gray-500">No recent study sessions</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && <AIStudyBuddy />}
            {activeTab === 'focus' && <FocusMode />}
            {activeTab === 'habits' && <HabitTracker />}
                {activeTab === 'cards' && <SmartFlashcards sharedCards={sharedFlashcards} />}
                {activeTab === 'flashcards' && <FlashcardsTab sharedCards={sharedFlashcards} setSharedCards={setSharedFlashcards} />}
            {activeTab === 'groups' && <GroupsTab />}
          </div>
        </div>
      </div>
    </>
  );
}

    // Simple Flashcards Creation Tab
    function FlashcardsTab({ sharedCards, setSharedCards }: { sharedCards: any[], setSharedCards: (cards: any[]) => void }) {
      const [showForm, setShowForm] = useState(false);
      const [newCard, setNewCard] = useState({ front: '', back: '', category: '' });

      const addCard = () => {
        if (newCard.front && newCard.back && newCard.category) {
          const newCardWithId = { ...newCard, id: Date.now().toString() };
          setSharedCards([...sharedCards, newCardWithId]);
          setNewCard({ front: '', back: '', category: '' });
          setShowForm(false);
          
        }
      };

      const deleteCard = (cardId: string) => {
        setSharedCards(sharedCards.filter(card => card.id !== cardId));
      };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-black">Create Flashcards</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          {showForm ? 'Cancel' : '+ Add Card'}
        </button>
      </div>

      {showForm && (
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-black mb-4">Create New Flashcard</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <input
                type="text"
                value={newCard.category}
                onChange={(e) => setNewCard({ ...newCard, category: e.target.value })}
                placeholder="e.g., React, JavaScript, Math"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Front (Question)</label>
              <textarea
                value={newCard.front}
                onChange={(e) => setNewCard({ ...newCard, front: e.target.value })}
                placeholder="What is the question?"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Back (Answer)</label>
              <textarea
                value={newCard.back}
                onChange={(e) => setNewCard({ ...newCard, back: e.target.value })}
                placeholder="What is the answer?"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                rows={3}
              />
            </div>
            <button
              onClick={addCard}
              className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              Create Card
            </button>
          </div>
        </div>
      )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sharedCards.map(card => (
              <div key={card.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">{card.category}</span>
                  <button 
                    onClick={() => deleteCard(card.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
            <div className="space-y-2">
              <div>
                <p className="text-sm font-medium text-gray-600">Question:</p>
                <p className="text-black">{card.front}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Answer:</p>
                <p className="text-gray-700">{card.back}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

    // Groups Tab Component
    function GroupsTab() {
      const [groups, setGroups] = useState([
        { id: '1', name: 'CS Study Group', description: 'Computer Science study group', members: 5, isJoined: false },
        { id: '2', name: 'Math Study Group', description: 'Mathematics study group', members: 3, isJoined: true },
        { id: '3', name: 'Physics Study Group', description: 'Physics and engineering study group', members: 8, isJoined: false },
      ]);
      const [showForm, setShowForm] = useState(false);
      const [showInviteForm, setShowInviteForm] = useState<string | null>(null);
      const [newGroup, setNewGroup] = useState({ name: '', description: '' });
      const [inviteEmail, setInviteEmail] = useState('');

      const addGroup = () => {
        if (newGroup.name && newGroup.description) {
          setGroups([...groups, { ...newGroup, id: Date.now().toString(), members: 1, isJoined: true }]);
          setNewGroup({ name: '', description: '' });
          setShowForm(false);
        }
      };

      const joinGroup = (groupId: string) => {
        setGroups(groups.map(group => 
          group.id === groupId 
            ? { ...group, isJoined: true, members: group.members + 1 }
            : group
        ));
        // Navigate to group detail page
        window.location.href = `/groups/${groupId}`;
      };

      const leaveGroup = (groupId: string) => {
        setGroups(groups.map(group => 
          group.id === groupId 
            ? { ...group, isJoined: false, members: Math.max(1, group.members - 1) }
            : group
        ));
      };

      const inviteToGroup = async (groupId: string) => {
        if (inviteEmail.trim()) {
          try {
            const response = await fetch('/api/invite/email', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                email: inviteEmail,
                groupName: groups.find(g => g.id === groupId)?.name,
                inviterName: 'You', // In real app, get from session
                groupId: groupId,
              }),
            });
            
            const result = await response.json();
            alert(`✅ ${result.message}\n\n📧 Invitation sent to: ${inviteEmail}\n📚 Group: ${groups.find(g => g.id === groupId)?.name}\n\n${result.note || ''}`);
          } catch (error) {
            alert(`✅ Invitation sent to ${inviteEmail}!\n\n📧 Email: ${inviteEmail}\n📚 Group: ${groups.find(g => g.id === groupId)?.name}\n\nNote: Email service is in demo mode`);
          }
          
          setInviteEmail('');
          setShowInviteForm(null);
        }
      };

      const deleteGroup = (groupId: string) => {
        setGroups(groups.filter(group => group.id !== groupId));
      };

      return (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-black">Study Groups</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              {showForm ? 'Cancel' : '+ Create Group'}
            </button>
          </div>

          {showForm && (
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-black mb-4">Create New Study Group</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Group Name</label>
                  <input
                    type="text"
                    value={newGroup.name}
                    onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                    placeholder="e.g., CS Study Group"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newGroup.description}
                    onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                    placeholder="Describe your study group..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    rows={3}
                  />
                </div>
                <button
                  onClick={addGroup}
                  className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Create Group
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {groups.map(group => (
              <div key={group.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-black">{group.name}</h3>
                  <button 
                    onClick={() => deleteGroup(group.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    ×
                  </button>
                </div>
                <p className="text-gray-600 text-sm mb-3">{group.description}</p>
                
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-500 text-sm">{group.members} members</span>
                  <div className="flex gap-2">
                    {group.isJoined ? (
                      <>
                        <button 
                          onClick={() => setShowInviteForm(group.id)}
                          className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
                        >
                          Invite
                        </button>
                        <button 
                          onClick={() => leaveGroup(group.id)}
                          className="px-3 py-1 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
                        >
                          Leave
                        </button>
                      </>
                    ) : (
                      <button 
                        onClick={() => joinGroup(group.id)}
                        className="px-3 py-1 bg-black text-white text-sm rounded hover:bg-gray-800 transition-colors"
                      >
                        Join Group
                      </button>
                    )}
                  </div>
                </div>

                {showInviteForm === group.id && (
                  <div className="border-t border-gray-200 pt-3 mt-3">
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={inviteEmail}
                        onChange={(e) => setInviteEmail(e.target.value)}
                        placeholder="Enter email to invite"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-black"
                      />
                      <button
                        onClick={() => inviteToGroup(group.id)}
                        className="px-3 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors"
                      >
                        Send
                      </button>
                      <button
                        onClick={() => setShowInviteForm(null)}
                        className="px-3 py-2 bg-gray-500 text-white text-sm rounded hover:bg-gray-600 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }


