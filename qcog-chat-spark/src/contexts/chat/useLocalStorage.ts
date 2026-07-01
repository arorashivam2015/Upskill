
import { useState, useEffect } from 'react';
import { Chat } from '@/types/chat';

export function useLocalStorage() {
  const [chats, setChats] = useState<Chat[]>(() => {
    const savedChats = localStorage.getItem('chats');
    return savedChats ? JSON.parse(savedChats) : [];
  });
  
  const [currentChatId, setCurrentChatId] = useState<string | null>(() => {
    const savedCurrentChatId = localStorage.getItem('currentChatId');
    if (savedCurrentChatId) {
      return savedCurrentChatId;
    }
    return null;
  });

  // Save chats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('chats', JSON.stringify(chats));
  }, [chats]);
  
  // Save currentChatId to localStorage whenever it changes
  useEffect(() => {
    if (currentChatId) {
      localStorage.setItem('currentChatId', currentChatId);
    } else {
      localStorage.removeItem('currentChatId');
    }
  }, [currentChatId]);

  return { chats, setChats, currentChatId, setCurrentChatId };
}
