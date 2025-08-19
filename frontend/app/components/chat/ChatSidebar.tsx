'use client';

import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef, useCallback } from 'react';
import { Chat } from '../../lib/types';
import { chatApi } from '../../lib/api';
import { HiChatBubbleLeftRight, HiPlus, HiTrash } from 'react-icons/hi2';

interface ChatSidebarProps {
  selectedChatId?: string;
  onChatSelect: (chatId: string | null) => void;
  onNewChat: () => void;
}

export interface ChatSidebarRef {
  loadChats: () => void;
}

const ChatSidebar = forwardRef<ChatSidebarRef, ChatSidebarProps>(({ 
  selectedChatId, 
  onChatSelect, 
  onNewChat 
}, ref) => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingChatId, setDeletingChatId] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadChats = useCallback(async () => {
    // Cancel any ongoing request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    
    // Create new abort controller for this request
    abortControllerRef.current = new AbortController();
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await chatApi.getChats(abortControllerRef.current.signal);
      
      // Check if this request was cancelled
      if (abortControllerRef.current.signal.aborted) {
        return;
      }
      
      if (response.success && response.data) {
        setChats(response.data);
      } else {
        setError(response.error || 'Failed to load chats');
      }
    } catch (error) {
      // Don't set error if request was cancelled or aborted
      if (error instanceof Error && (
        error.message === 'Request was cancelled' || 
        error.name === 'AbortError' ||
        error.message.includes('aborted')
      )) {
        return;
      }
      console.error('Failed to load chats:', error);
      setError('Failed to load chats');
    } finally {
      // Only update loading state if this request wasn't cancelled
      if (!abortControllerRef.current?.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  const handleDeleteChat = useCallback(async (chatId: string, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent chat selection
    
    if (!confirm('Are you sure you want to delete this chat? This action cannot be undone.')) {
      return;
    }
    
    setDeletingChatId(chatId);
    
    try {
      const response = await chatApi.deleteChat(chatId);
      
      if (response.success) {
        // Remove the chat from the list
        setChats(prev => prev.filter(chat => chat.id !== chatId));
        
        // If the deleted chat was selected, clear the selection
        if (selectedChatId === chatId) {
          onChatSelect(null);
        }
      } else {
        alert('Failed to delete chat: ' + (response.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Error deleting chat:', error);
      alert('Failed to delete chat. Please try again.');
    } finally {
      setDeletingChatId(null);
    }
  }, [selectedChatId, onChatSelect]);

  useImperativeHandle(ref, () => ({
    loadChats
  }));

  useEffect(() => {
    loadChats();
    
    // Cleanup function to cancel ongoing requests when component unmounts
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [loadChats]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // 7 days
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const truncateTitle = (title: string, maxLength: number = 30) => {
    return title.length > maxLength ? title.substring(0, maxLength) + '...' : title;
  };

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Chats</h2>
          <button
            onClick={onNewChat}
            className="p-2 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
            title="New Chat"
          >
            <HiPlus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex justify-center items-center p-8">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="p-4 text-center">
            <p className="text-sm text-destructive mb-2">{error}</p>
            <button
              onClick={loadChats}
              className="text-sm text-primary hover:underline px-3 py-1 rounded border border-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Try again
            </button>
          </div>
        ) : chats.length === 0 ? (
          <div className="p-4 text-center">
            <HiChatBubbleLeftRight className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No chats yet</p>
            <button
              onClick={onNewChat}
              className="mt-2 text-sm text-primary hover:underline"
            >
              Start your first chat
            </button>
          </div>
        ) : (
          <div className="p-2">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => onChatSelect(chat.id)}
                className={`
                  group p-3 rounded-lg cursor-pointer transition-colors mb-1 relative
                  ${selectedChatId === chat.id 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                  }
                `}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm truncate">
                      {truncateTitle(chat.title || `Chat ${chat.id}`)}
                    </h3>
                    <p className="text-xs opacity-70 mt-1">
                      {chat.length} messages
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 ml-2">
                    <span className="text-xs opacity-70">
                      {formatDate(chat.updatedAt)}
                    </span>
                    {/* Delete button - only show on hover */}
                    <button
                      onClick={(e) => handleDeleteChat(chat.id, e)}
                      disabled={deletingChatId === chat.id}
                      className={`
                        p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity
                        ${deletingChatId === chat.id 
                          ? 'text-muted-foreground cursor-not-allowed' 
                          : 'hover:text-destructive hover:bg-destructive/10'
                        }
                      `}
                      title="Delete chat"
                    >
                      {deletingChatId === chat.id ? (
                        <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current"></div>
                      ) : (
                        <HiTrash className="w-3 h-3" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

ChatSidebar.displayName = 'ChatSidebar';

export default ChatSidebar;
