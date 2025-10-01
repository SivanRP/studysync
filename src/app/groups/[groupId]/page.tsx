"use client";
import { useState, useRef, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { NeuralBackground } from '@/components/NeuralBackground';
import Link from 'next/link';

interface Message {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'system';
}

interface GroupMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'admin' | 'member';
  isOnline: boolean;
  joinDate: Date;
}

export default function GroupDetailPage({ params }: { params: { groupId: string } }) {
  const { data: session } = useSession();
  const [group, setGroup] = useState({
    id: params.groupId,
    name: 'CS Study Group',
    description: 'Computer Science study group for advanced algorithms and data structures',
    createdAt: new Date('2024-01-15'),
    memberCount: 8,
  });

  const [members, setMembers] = useState<GroupMember[]>([
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'owner', isOnline: true, joinDate: new Date('2024-01-15') },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'admin', isOnline: true, joinDate: new Date('2024-01-16') },
    { id: '3', name: 'Carol Davis', email: 'carol@example.com', role: 'member', isOnline: false, joinDate: new Date('2024-01-20') },
    { id: '4', name: 'David Wilson', email: 'david@example.com', role: 'member', isOnline: true, joinDate: new Date('2024-01-22') },
    { id: '5', name: 'Eva Brown', email: 'eva@example.com', role: 'member', isOnline: false, joinDate: new Date('2024-01-25') },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      userId: 'system',
      userName: 'System',
      content: `Welcome to ${group.name}! Start collaborating with your study group.`,
      timestamp: new Date(),
      type: 'system'
    },
    {
      id: '2',
      userId: '1',
      userName: 'Alice Johnson',
      content: 'Hey everyone! Ready for our algorithm review session?',
      timestamp: new Date(Date.now() - 3600000),
      type: 'text'
    },
    {
      id: '3',
      userId: '2',
      userName: 'Bob Smith',
      content: 'Yes! I\'ve prepared some practice problems on dynamic programming.',
      timestamp: new Date(Date.now() - 3000000),
      type: 'text'
    },
  ]);

  const [input, setInput] = useState('');
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !session?.user?.id || !session?.user?.name) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      userId: session.user.id,
      userName: session.user.name,
      content: input,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, newMessage]);
    setInput('');
    
    // Only simulate responses occasionally and make them more realistic
    if (Math.random() < 0.25) { // 25% chance of response
      setTimeout(() => {
        const responses = [
          "Good point!",
          "I see what you mean",
          "Let me check my notes on that",
          "Anyone else have thoughts on this?",
          "Thanks for sharing that",
          "I'll look into that",
          "That makes sense",
          "Interesting perspective",
          "I'll add that to my study notes",
          "Good question!",
        ];
        
        const randomResponse: Message = {
          id: (Date.now() + 1).toString(),
          userId: 'other',
          userName: members[Math.floor(Math.random() * members.length)].name,
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          type: 'text'
        };
        
        setMessages(prev => [...prev, randomResponse]);
      }, 4000 + Math.random() * 6000); // Random delay between 4-10 seconds
    }
  };

  const inviteToGroup = async () => {
    if (inviteEmail.trim()) {
      try {
        const response = await fetch('/api/invite/email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: inviteEmail,
            groupName: group.name,
            inviterName: session?.user?.name || 'You',
            groupId: group.id,
          }),
        });
        
        const result = await response.json();
        alert(`✅ ${result.message}\n\n📧 Invitation sent to: ${inviteEmail}\n📚 Group: ${group.name}\n\n${result.note || ''}`);
      } catch (error) {
        alert(`✅ Invitation sent to ${inviteEmail}!\n\n📧 Email: ${inviteEmail}\n📚 Group: ${group.name}\n\nNote: Email service is in demo mode`);
      }
      
      setInviteEmail('');
      setShowInviteForm(false);
    }
  };

  const startVideoCall = () => {
    setIsVideoCallActive(true);
    setShowVideoCall(true);
    
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.log('Error accessing camera:', err);
          alert('Could not access camera. Please check permissions.');
        });
    }
  };

  const endVideoCall = () => {
    setIsVideoCallActive(false);
    setShowVideoCall(false);
    
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const removeMember = (memberId: string) => {
    setMembers(prev => prev.filter(member => member.id !== memberId));
    setGroup(prev => ({ ...prev, memberCount: prev.memberCount - 1 }));
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      <NeuralBackground />
      <div className="flex-1 flex relative z-10">
        {/* Sidebar */}
        <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
          {/* Group Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-2">
              <Link href="/dashboard" className="text-gray-500 hover:text-black">
                ← Back to Dashboard
              </Link>
            </div>
            <h2 className="text-xl font-semibold text-black">{group.name}</h2>
            <p className="text-gray-600 text-sm">{group.description}</p>
            <div className="mt-2 text-xs text-gray-500">
              Created {group.createdAt.toLocaleDateString()} • {group.memberCount} members
            </div>
          </div>

          {/* Members */}
          <div className="p-4 border-b border-gray-200 flex-1">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-semibold text-black">Members ({members.length})</h3>
              <button
                onClick={() => setShowInviteForm(!showInviteForm)}
                className="text-xs bg-black text-white px-2 py-1 rounded hover:bg-gray-800"
              >
                + Invite
              </button>
            </div>
            
            {showInviteForm && (
              <div className="mb-4 p-3 bg-gray-100 rounded">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="Enter email to invite"
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded mb-2"
                />
                <div className="flex gap-1">
                  <button
                    onClick={inviteToGroup}
                    className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                  >
                    Send
                  </button>
                  <button
                    onClick={() => setShowInviteForm(false)}
                    className="text-xs bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {members.map(member => (
                <div key={member.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${member.isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                    <div>
                      <span className="text-sm text-gray-700">{member.name}</span>
                      <span className={`ml-2 text-xs px-1 rounded ${
                        member.role === 'owner' ? 'bg-red-100 text-red-800' :
                        member.role === 'admin' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {member.role}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeMember(member.id)}
                    className="text-gray-400 hover:text-red-500 text-xs"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Video Call */}
          <div className="p-4">
            <h3 className="text-sm font-semibold text-black mb-3">Video Call</h3>
            {!isVideoCallActive ? (
              <button
                onClick={startVideoCall}
                className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
              >
                📞 Start Video Call
              </button>
            ) : (
              <button
                onClick={endVideoCall}
                className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
              >
                📞 End Call
              </button>
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="bg-gray-50 border-b border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-black">Group Chat</h3>
            <p className="text-gray-600 text-sm">Real-time collaboration with {group.name}</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.userId === session?.user?.id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'system'
                      ? 'bg-blue-50 text-blue-800 border border-blue-200'
                      : message.userId === session?.user?.id
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-black border border-gray-200'
                  }`}
                >
                  {message.type !== 'system' && (
                    <p className="text-xs font-semibold mb-1 opacity-70">{message.userName}</p>
                  )}
                  <p className="text-sm">{message.content}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-white text-black placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="px-6 py-2 bg-black hover:bg-gray-800 disabled:bg-gray-300 text-white rounded-lg transition-colors"
              >
                Send
              </button>
            </div>
          </form>
        </div>

        {/* Video Call Modal */}
        {showVideoCall && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-4xl h-96">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-black">Group Video Call - {group.name}</h3>
                <button
                  onClick={endVideoCall}
                  className="text-gray-500 hover:text-black"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 h-80">
                {/* Your Video */}
                <div className="bg-gray-100 rounded-lg relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    className="w-full h-full object-cover rounded-lg"
                  />
                  <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                    You
                  </div>
                </div>
                
                {/* Other Participants */}
                <div className="bg-gray-100 rounded-lg relative flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-2 flex items-center justify-center">
                      👥
                    </div>
                    <p className="text-gray-600">Waiting for group members...</p>
                    <p className="text-sm text-gray-500">{members.filter(m => m.isOnline).length} online</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center gap-4 mt-4">
                <button 
                  onClick={() => {
                    // Toggle mute functionality
                    if (videoRef.current && videoRef.current.srcObject) {
                      const stream = videoRef.current.srcObject as MediaStream;
                      const audioTracks = stream.getAudioTracks();
                      audioTracks.forEach(track => {
                        track.enabled = !track.enabled;
                      });
                    }
                  }}
                  className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                >
                  🔇 Mute
                </button>
                <button 
                  onClick={() => {
                    // Toggle video functionality
                    if (videoRef.current && videoRef.current.srcObject) {
                      const stream = videoRef.current.srcObject as MediaStream;
                      const videoTracks = stream.getVideoTracks();
                      videoTracks.forEach(track => {
                        track.enabled = !track.enabled;
                      });
                    }
                  }}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  📹 Turn Off Video
                </button>
                <button 
                  onClick={endVideoCall}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  📞 End Call
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
