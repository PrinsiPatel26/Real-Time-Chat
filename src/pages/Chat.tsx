import React, { useEffect, useState, useRef } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { mockUsers } from '../data/mockData';
import { Sidebar } from '../components/chat/Sidebar';
import { Avatar } from '../components/ui/Avatar';
import { MessageBubble } from '../components/chat/MessageBubble';
import { MessageInput } from '../components/chat/MessageInput';
export function Chat() {
  const { user } = useAuth();
  const { messages, sendMessage } = useChat();
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const selectedUser = mockUsers.find((u) => u.id === selectedUserId);
  const conversationMessages = messages.filter(
    (m) =>
    m.fromUserId === user?.id && m.toUserId === selectedUserId ||
    m.fromUserId === selectedUserId && m.toUserId === user?.id
  );
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [conversationMessages.length]);
  const handleSend = (text: string) => {
    if (selectedUserId) sendMessage(selectedUserId, text);
  };
  return (
    <div className="chat-app">
      <Sidebar
        selectedUserId={selectedUserId}
        onSelectUser={setSelectedUserId}
        hiddenOnMobile={!!selectedUserId} />
      

      <div className={`chat-window ${!selectedUserId ? 'hidden-mobile' : ''}`}>
        {selectedUser ?
        <>
            <div className="chat-header">
              <button
              className="icon-btn d-md-none"
              onClick={() => setSelectedUserId(null)}>
              
                <ArrowLeft size={20} />
              </button>
              <Avatar
              src={selectedUser.avatar}
              name={selectedUser.username}
              size="md"
              online={selectedUser.online} />
            
              <div>
                <p className="mb-0 fw-semibold">{selectedUser.username}</p>
                <p
                className="mb-0 text-muted"
                style={{
                  fontSize: '0.8rem'
                }}>
                
                  {selectedUser.online ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>

            <div className="messages-area">
              {conversationMessages.length === 0 ?
            <div
              className="text-center text-muted mt-4"
              style={{
                fontSize: '0.9rem'
              }}>
              
                  No messages yet. Say hi! 👋
                </div> :

            conversationMessages.map((m) =>
            <MessageBubble
              key={m.id}
              message={m}
              isMe={m.fromUserId === user?.id} />

            )
            }
              <div ref={messagesEndRef} />
            </div>

            <MessageInput onSend={handleSend} />
          </> :

        <div className="empty-chat d-none d-md-flex">
            <MessageCircle
            size={56}
            style={{
              color: '#9CA3AF',
              marginBottom: '1rem'
            }} />
          
            <h2 className="h5 fw-semibold mb-2">Welcome to Chat</h2>
            <p className="mb-0">
              Select a contact from the sidebar to start chatting.
            </p>
          </div>
        }
      </div>
    </div>);

}