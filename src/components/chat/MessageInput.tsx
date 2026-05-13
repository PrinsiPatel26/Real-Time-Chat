import React, { useState } from 'react';
import { Send } from 'lucide-react';
interface MessageInputProps {
  onSend: (text: string) => void;
}
export function MessageInput({ onSend }: MessageInputProps) {
  const [text, setText] = useState('');
  const handleSend = () => {
    if (text.trim()) {
      onSend(text);
      setText('');
    }
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };
  return (
    <div className="message-input-area">
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown} />
      
      <button
        className="btn-primary-custom"
        onClick={handleSend}
        disabled={!text.trim()}
        style={{
          borderRadius: '50%',
          width: '44px',
          height: '44px',
          padding: 0,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
        
        <Send size={18} />
      </button>
    </div>);

}