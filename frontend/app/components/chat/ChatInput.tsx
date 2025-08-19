'use client';

import React, { useState, KeyboardEvent } from 'react';
import Button from '../ui/Button';
import { HiPaperAirplane } from 'react-icons/hi';

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  disabled = false,
  placeholder = "Type your message..."
}) => {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex gap-2 p-4 border-t border-border bg-card items-center">
      <div className="flex-1">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          className="input-base w-full resize-none min-h-[44px] max-h-32"
          rows={1}
        />
      </div>
      <Button
        onClick={handleSend}
        disabled={disabled || !message.trim()}
        className="btn-primary flex-shrink-0"
      >
        <HiPaperAirplane className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default ChatInput;
