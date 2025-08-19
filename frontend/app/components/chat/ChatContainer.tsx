'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Message } from '../../lib/types';
import { chatApi } from '../../lib/api';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';
import { HiChatBubbleLeftRight } from 'react-icons/hi2';

interface ChatContainerProps {
  chatId?: string;
  onChatCreated?: (chatId: string) => void;
}

const ChatContainer: React.FC<ChatContainerProps> = ({ chatId, onChatCreated }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [currentChatId, setCurrentChatId] = useState<string | undefined>(chatId);
  const [messageCounter, setMessageCounter] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Update current chat ID when prop changes
  useEffect(() => {
    setCurrentChatId(chatId);
    if (chatId) {
      loadChatHistory(chatId);
    } else {
      setMessages([]);
      setError(null);
    }
  }, [chatId]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadChatHistory = useCallback(async (targetChatId: string) => {
    console.log('Loading chat history for chatId:', targetChatId);
    if (!targetChatId) return;
    
    // Cancel any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create new abort controller for this request
    abortControllerRef.current = new AbortController();
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await chatApi.getHistory(targetChatId);
      console.log('Chat history response:', response);
      
      // Check if this request was cancelled
      if (abortControllerRef.current?.signal.aborted) {
        return;
      }
      
      if (response.success && response.data) {
        setMessages(response.data.data || []);
      } else {
        setError(response.error || 'Failed to load chat history');
        setMessages([]);
      }
    } catch (error) {
      // Don't set error if request was cancelled
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      console.error('Failed to load chat history:', error);
      setError('Failed to load chat history. Please try again.');
      setMessages([]);
    } finally {
      // Only update loading state if this request wasn't cancelled
      if (!abortControllerRef.current?.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const currentCounter = messageCounter;
    setMessageCounter(prev => prev + 1);

    const tempMessage: Message = {
      id: `temp-${currentCounter}-${Date.now()}`,
      content,
      sender: 'user',
      timestamp: new Date().toISOString(),
      chatId: currentChatId,
    };

    // Add loading message for AI response
    const loadingMessage: Message = {
      id: `loading-${currentCounter}-${Date.now()}`,
      content: '',
      sender: 'assistant',
      timestamp: new Date().toISOString(),
      chatId: currentChatId,
      isLoading: true,
    };

    setMessages(prev => [...prev, tempMessage, loadingMessage]);
    setSending(true);

    try {
      const response = await chatApi.sendMessage(content, currentChatId);
      if (response.success && response.data) {
        // Replace temp message with real one (user message)
        setMessages(prev => prev.map(msg => 
          msg.id === tempMessage.id ? response.data!.message : msg
        ));

        // If this is a new chat, notify parent component
        if (!currentChatId && response.data.chatId) {
          setCurrentChatId(response.data.chatId);
          onChatCreated?.(response.data.chatId);
        }

        // Replace loading message with actual AI response
        if (response.data.message && response.data.message.sender === 'assistant') {
          // Deduplicate sources to prevent key conflicts
          const uniqueSources = response.data.sources ? 
            response.data.sources.filter((source, index, self) => 
              index === self.findIndex(s => s.doc_id === source.doc_id)
            ) : [];
          
          const aiMessage: Message = {
            ...response.data.message,
            id: loadingMessage.id, // Keep the loading message ID to avoid conflicts
            sources: uniqueSources, // Use deduplicated sources
            isLoading: false,
          };
          setMessages(prev => prev.map(msg => 
            msg.id === loadingMessage.id ? aiMessage : msg
          ));
        }
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      // Remove temp and loading messages on error
      setMessages(prev => prev.filter(msg => 
        msg.id !== tempMessage.id && msg.id !== loadingMessage.id
      ));
    } finally {
      setSending(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Cleanup function to cancel ongoing requests when component unmounts
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-xl font-semibold text-foreground">
          {currentChatId ? `Chat` : 'New Chat'}
        </h2>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 bg-chat-bg">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="flex justify-center mb-4">
              <HiChatBubbleLeftRight className="w-16 h-16 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Error loading messages
            </h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <button
              onClick={() => currentChatId && loadChatHistory(currentChatId)}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="flex justify-center mb-4">
              <HiChatBubbleLeftRight className="w-16 h-16 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {currentChatId ? 'No messages yet' : 'Start a conversation'}
            </h3>
            <p className="text-muted-foreground">
              {currentChatId ? 'Send a message to begin chatting' : 'Type a message to start a new chat'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                isLast={index === messages.length - 1}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Chat Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={sending}
        placeholder={sending ? "Sending..." : "Type your message..."}
      />
    </div>
  );
};

export default ChatContainer;
