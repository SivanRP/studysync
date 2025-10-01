"use client";
import { useState, useRef, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { NeuralBackground } from '@/components/NeuralBackground';

interface Message {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: Date;
  type: 'text' | 'system';
}

interface OnlineUser {
  id: string;
  name: string;
  isVideoOn: boolean;
}

export default function ChatPage() {
  const { data: session } = useSession();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      userId: 'system',
      userName: 'System',
      content: 'Welcome to StudySync Chat! Start a conversation with your study group.',
      timestamp: new Date(),
      type: 'system'
    }
  ]);
  const [input, setInput] = useState('');
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([
    { id: '1', name: 'Alice Johnson', isVideoOn: false },
    { id: '2', name: 'Bob Smith', isVideoOn: true },
    { id: '3', name: 'Carol Davis', isVideoOn: false },
  ]);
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
    if (Math.random() < 0.3) { // 30% chance of response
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
        ];
        
        const randomResponse: Message = {
          id: (Date.now() + 1).toString(),
          userId: 'other',
          userName: onlineUsers[Math.floor(Math.random() * onlineUsers.length)].name,
          content: responses[Math.floor(Math.random() * responses.length)],
          timestamp: new Date(),
          type: 'text'
        };
        
        setMessages(prev => [...prev, randomResponse]);
      }, 3000 + Math.random() * 5000); // Random delay between 3-8 seconds
    }
  };

  const startVideoCall = () => {
    setIsVideoCallActive(true);
    setShowVideoCall(true);
    
    // Simulate getting user media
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

  const toggleUserVideo = (userId: string) => {
    setOnlineUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, isVideoOn: !user.isVideoOn } : user
    ));
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <NeuralBackground />
      <div className="flex-1 flex relative z-10">
        {/* Chat Sidebar */}
        <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-black">Study Group Chat</h2>
            <p className="text-gray-600 text-sm">Real-time collaboration</p>
          </div>

          {/* Online Users */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-black mb-3">Online Members ({onlineUsers.length})</h3>
            <div className="space-y-2">
              {onlineUsers.map(user => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-700">{user.name}</span>
                  </div>
                  <button
                    onClick={() => toggleUserVideo(user.id)}
                    className={`w-6 h-6 rounded text-xs ${
                      user.isVideoOn ? 'bg-red-500 text-white' : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    📹
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Video Call Controls */}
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

          {/* Study Resources */}
          <div className="p-4 border-t border-gray-200 mt-auto">
            <h3 className="text-sm font-semibold text-black mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm transition-colors">
                📚 Share Study Notes
              </button>
              <button className="w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm transition-colors">
                ⏰ Start Group Timer
              </button>
              <button className="w-full text-left px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm transition-colors">
                📋 Create Study Plan
              </button>
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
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
                <h3 className="text-lg font-semibold text-black">Video Call</h3>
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
                      👤
                    </div>
                    <p className="text-gray-600">Waiting for participants...</p>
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