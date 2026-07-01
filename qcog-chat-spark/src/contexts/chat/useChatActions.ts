
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Chat, Message } from '@/types/chat';
import { sendMessageToAI } from '@/services/api';

export function useChatActions(
  chats: Chat[],
  setChats: React.Dispatch<React.SetStateAction<Chat[]>>,
  currentChatId: string | null,
  setCurrentChatId: React.Dispatch<React.SetStateAction<string | null>>
) {
  const [isSending, setIsSending] = useState(false);

  const createNewChat = () => {
    const newChat: Chat = {
      id: uuidv4(),
      title: 'New Conversation',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      pinned: false
    };
    setChats([...chats, newChat]);
    setCurrentChatId(newChat.id);
  };
  
  const selectChat = (chatId: string) => {
    setCurrentChatId(chatId);
  };
  
  const deleteChat = (chatId: string) => {
    const newChats = chats.filter(chat => chat.id !== chatId);
    setChats(newChats);
    
    // If we deleted the current chat, select a new one or set to null
    if (currentChatId === chatId) {
      setCurrentChatId(newChats.length > 0 ? newChats[0].id : null);
    }
  };

  const updateChatTitle = (chatId: string, newTitle: string) => {
    setChats(prevChats => prevChats.map(chat => 
      chat.id === chatId 
        ? { ...chat, title: newTitle, updatedAt: new Date() } 
        : chat
    ));
  };

  const pinChat = (chatId: string, isPinned: boolean) => {
    setChats(prevChats => prevChats.map(chat => 
      chat.id === chatId 
        ? { ...chat, pinned: isPinned, updatedAt: new Date() } 
        : chat
    ));
  };
  
  const sendMessage = async (content: string) => {
    // If no chat is selected, create a new one
    if (!currentChatId) {
      createNewChat();
    }
    
    const userMessage: Message = {
      id: uuidv4(),
      role: 'user',
      content,
      timestamp: new Date(),
    };
    
    // Update the chat with the user message
    setChats(prevChats => {
      const updatedChats = prevChats.map(chat => {
        if (chat.id === currentChatId) {
          // Set chat title from first user message if it's still "New Conversation"
          const shouldUpdateTitle = 
            chat.title === 'New Conversation' && 
            chat.messages.length === 0;
          
          const title = shouldUpdateTitle 
            ? content.substring(0, 30) + (content.length > 30 ? '...' : '') 
            : chat.title;
          
          return {
            ...chat,
            title,
            messages: [...chat.messages, userMessage],
            updatedAt: new Date(),
          };
        }
        return chat;
      });
      return updatedChats;
    });
    
    // Get the assistant response
    setIsSending(true);
    try {
      const assistantResponse = await sendMessageToAI(content);
      
      const assistantMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: assistantResponse.message,
        timestamp: new Date(),
      };
      
      // Update the chat with the assistant message
      setChats(prevChats => {
        return prevChats.map(chat => {
          if (chat.id === currentChatId) {
            return {
              ...chat,
              messages: [...chat.messages, assistantMessage],
              updatedAt: new Date(),
            };
          }
          return chat;
        });
      });
    } catch (error) {
      console.error('Error getting assistant response:', error);
      
      // Show error message
      const errorMessage: Message = {
        id: uuidv4(),
        role: 'assistant',
        content: 'Sorry, there was an error processing your request. Please try again later.',
        timestamp: new Date(),
      };
      
      setChats(prevChats => {
        return prevChats.map(chat => {
          if (chat.id === currentChatId) {
            return {
              ...chat,
              messages: [...chat.messages, errorMessage],
              updatedAt: new Date(),
            };
          }
          return chat;
        });
      });
    } finally {
      setIsSending(false);
    }
  };

  return {
    isSending,
    createNewChat,
    selectChat,
    deleteChat,
    updateChatTitle,
    pinChat,
    sendMessage
  };
}
