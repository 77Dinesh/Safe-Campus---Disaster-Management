import { MessageSquare, PhoneCall, Send, AlertCircle, Hash, Users } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { fetchChatMessages, sendChatMessage, socket } from '../api';

interface ChatMessage {
  message_id: number;
  sender_id: number;
  sender_name: string;
  receiver_id: number;
  content: string;
  timestamp: string;
}

export function ChatSystem() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Simulated current user
  const currentUser = { id: 2, name: 'Delhi Public School' };

  useEffect(() => {
    fetchChatMessages().then(setMessages);

    socket.on('chat_message', (msg: ChatMessage) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      socket.off('chat_message');
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim()) return;
    await sendChatMessage(currentUser.id, currentUser.name, newMessage);
    setNewMessage('');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex bg-[var(--color-panel)] border border-[var(--color-panel-border)] rounded-xl overflow-hidden">
      {/* Channels Sidebar */}
      <div className="w-64 border-r border-[var(--color-panel-border)] bg-[#0A1624] flex flex-col">
        <div className="p-4 border-b border-[var(--color-panel-border)]">
          <h2 className="font-heading font-semibold flex items-center gap-2 text-sm">
            <MessageSquare className="w-4 h-4 text-[var(--color-secondary)]" /> Communications
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <div className="px-3 mb-4">
            <div className="text-xs font-mono text-gray-500 mb-2 px-2">EMERGENCY CHANNELS</div>
            <div className="space-y-1">
              <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded bg-[var(--color-critical)]/10 text-[var(--color-critical)] text-sm font-medium border border-[var(--color-critical)]/20">
                <AlertCircle className="w-4 h-4" /> # ndma-alerts
              </button>
              <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-[var(--color-panel-hover)] text-gray-300 text-sm font-medium">
                <Hash className="w-4 h-4 text-gray-500" /> # regional-coordination
              </button>
            </div>
          </div>
          <div className="px-3">
            <div className="text-xs font-mono text-gray-500 mb-2 px-2">DIRECT MESSAGES</div>
            <div className="space-y-1">
              <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded bg-[var(--color-panel-hover)] text-white text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-[var(--color-safe)]"></div>
                NDRF Control Room
              </button>
              <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-[var(--color-panel-hover)] text-gray-300 text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                District Magistrate
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-[var(--color-bg-dark)]">
        <div className="h-14 border-b border-[var(--color-panel-border)] flex items-center justify-between px-6 bg-[var(--color-panel)]">
          <div className="flex items-center gap-3">
            <h3 className="font-semibold">NDRF Control Room</h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--color-safe)]/20 text-[var(--color-safe)] border border-[var(--color-safe)]/20">ONLINE</span>
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-critical)]/10 hover:bg-[var(--color-critical)]/20 text-[var(--color-critical)] border border-[var(--color-critical)]/30 rounded text-sm font-medium transition-colors">
            <PhoneCall className="w-4 h-4" /> Emergency Hotline
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => {
            const isMe = msg.sender_id === currentUser.id;
            return (
              <div key={msg.message_id} className={`flex gap-4 ${isMe ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ${
                  isMe 
                    ? 'bg-[var(--color-secondary)]/20 border-[var(--color-secondary)]/30' 
                    : 'bg-[var(--color-panel-hover)] border-[var(--color-panel-border)]'
                }`}>
                  {isMe ? (
                    <span className="text-xs font-bold text-[var(--color-secondary)]">ME</span>
                  ) : (
                    <Users className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <div className={`flex flex-col ${isMe ? 'items-end' : ''}`}>
                  <div className={`flex items-baseline gap-2 mb-1 ${isMe ? 'flex-row-reverse' : ''}`}>
                    <span className="font-medium text-sm">{isMe ? 'You' : msg.sender_name}</span>
                    <span className="text-xs text-gray-500 font-mono">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className={`rounded-lg p-3 text-sm border ${
                    isMe 
                      ? 'bg-[var(--color-secondary)]/10 border-[var(--color-secondary)]/20 rounded-tr-none text-gray-200' 
                      : 'bg-[var(--color-panel)] border-[var(--color-panel-border)] rounded-tl-none text-gray-300'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-[var(--color-panel)] border-t border-[var(--color-panel-border)]">
          <div className="relative">
            <input 
              type="text" 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..." 
              className="w-full bg-[var(--color-bg-dark)] border border-[var(--color-panel-border)] rounded-lg py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[var(--color-secondary)] transition-colors"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/10 rounded-md transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
