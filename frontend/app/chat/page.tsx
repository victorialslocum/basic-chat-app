'use client';

import React, { useState, useRef, useCallback } from 'react';
import ChatContainer from '../components/chat/ChatContainer';
import ChatSidebar, { ChatSidebarRef } from '../components/chat/ChatSidebar';

export default function ChatPage() {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [isSwitchingChat, setIsSwitchingChat] = useState(false);
  const sidebarRef = useRef<ChatSidebarRef>(null);

  const handleChatSelect = useCallback((chatId: string | null) => {
    setIsSwitchingChat(true);
    setSelectedChatId(chatId);
    
    // Reset switching state after a short delay to allow for loading states
    setTimeout(() => {
      setIsSwitchingChat(false);
    }, 100);
  }, []);

  const handleNewChat = useCallback(() => {
    setIsSwitchingChat(true);
    setSelectedChatId(null);
    
    // Reset switching state after a short delay
    setTimeout(() => {
      setIsSwitchingChat(false);
    }, 100);
  }, []);

  const handleChatCreated = useCallback((chatId: string) => {
    setSelectedChatId(chatId);
    // Refresh the sidebar to show the new chat
    if (sidebarRef.current) {
      sidebarRef.current.loadChats();
    }
  }, []);

  return (
    <div className="h-[calc(100vh-4rem)] bg-background flex">
      <ChatSidebar
        ref={sidebarRef}
        selectedChatId={selectedChatId || undefined}
        onChatSelect={handleChatSelect}
        onNewChat={handleNewChat}
      />
      <div className="flex-1">
        <ChatContainer 
          chatId={selectedChatId || undefined} 
          onChatCreated={handleChatCreated}
        />
      </div>
    </div>
  );
}
