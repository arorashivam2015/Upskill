
import React, { createContext, useContext } from 'react';
import { ChatContextType } from './types';
import { useLocalStorage } from './useLocalStorage';
import { useChatActions } from './useChatActions';

const ChatContext = createContext<ChatContextType | null>(null);

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const { chats, setChats, currentChatId, setCurrentChatId } = useLocalStorage();
  
  const { 
    isSending,
    createNewChat,
    selectChat,
    deleteChat,
    updateChatTitle,
    pinChat,
    sendMessage 
  } = useChatActions(chats, setChats, currentChatId, setCurrentChatId);

  return (
    <ChatContext.Provider value={{ 
      chats, 
      currentChatId, 
      createNewChat, 
      selectChat, 
      deleteChat, 
      sendMessage, 
      isSending,
      updateChatTitle,
      pinChat
    }}>
      {children}
    </ChatContext.Provider>
  );
}
