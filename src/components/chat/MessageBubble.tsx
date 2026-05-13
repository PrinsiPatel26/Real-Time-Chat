import React from 'react';
import { Message } from '../../types';
interface MessageBubbleProps {
  message: Message;
  isMe: boolean;
}
export function MessageBubble({ message, isMe }: MessageBubbleProps) {
  const time = new Date(message.time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
  return (
    <div className={`message ${isMe ? 'sent' : 'received'}`}>
      <div>{message.text}</div>
      <div className="message-time">{time}</div>
    </div>);

}