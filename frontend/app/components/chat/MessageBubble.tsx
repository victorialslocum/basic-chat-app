'use client';

import React from 'react';
import { Message } from '../../lib/types';
import PaginatedSources from './PaginatedSources';
import { HiSparkles } from 'react-icons/hi2';

interface MessageBubbleProps {
  message: Message;
  isLast?: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isLast = false }) => {
  const isUser = message.sender === 'user';
  const timestamp = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex flex-col max-w-xs md:max-w-md lg:max-w-lg xl:max-w-2xl ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`message-bubble ${isUser ? 'message-user' : 'message-assistant'}`}>
          {message.isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
              <span className="text-sm">AI is thinking...</span>
            </div>
          ) : (
            <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
          )}
        </div>
        
        {/* Display sources if available */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <HiSparkles className="w-4 h-4" />
              <span>Sources:</span>
            </div>
            <PaginatedSources sources={message.sources} messageId={message.id} />
          </div>
        )}
        
        <div className={`text-xs text-muted-foreground mt-1 ${isUser ? 'text-right' : 'text-left'}`}>
          {timestamp}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
