import React, { useState, createContext, useContext } from 'react';
import { Message } from '../types';
import { mockUsers, initialMessages } from '../data/mockData';
import { useAuth } from './AuthContext';
interface ChatContextType {
  messages: Message[];
  sendMessage: (toUserId: string, text: string) => void;
}
const ChatContext = createContext<ChatContextType | undefined>(undefined);
const autoReplies = [
'Cool!',
'Got it 👍',
'Tell me more.',
'Nice!',
'Hahaha 😂',
'Sounds good to me.',
'I agree.',
'Interesting!'];

export function ChatProvider({ children }: {children: ReactNode;}) {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const sendMessage = (toUserId: string, text: string) => {
    if (!user || !text.trim()) return;
    const newMessage: Message = {
      id: 'm' + Date.now(),
      fromUserId: user.id,
      toUserId,
      text: text.trim(),
      time: new Date().toISOString()
    };
    setMessages((prev) => [...prev, newMessage]);
    const otherUser = mockUsers.find((u) => u.id === toUserId);
    if (otherUser && otherUser.online) {
      const delay = 1000 + Math.random() * 1500;
      setTimeout(() => {
        const reply: Message = {
          id: 'm' + Date.now() + '_r',
          fromUserId: toUserId,
          toUserId: user.id,
          text: autoReplies[Math.floor(Math.random() * autoReplies.length)],
          time: new Date().toISOString()
        };
        setMessages((prev) => [...prev, reply]);
      }, delay);
    }
  };
  return (
    <ChatContext.Provider
      value={{
        messages,
        sendMessage
      }}>
      
      {children}
    </ChatContext.Provider>);

}
export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used inside ChatProvider');
  return context;
}