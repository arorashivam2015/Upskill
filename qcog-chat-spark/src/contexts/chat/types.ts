
import { Chat, Message } from '@/types/chat';

export type ChatContextType = {
  chats: Chat[];
  currentChatId: string | null;
  createNewChat: () => void;
  selectChat: (chatId: string) => void;
  deleteChat: (chatId: string) => void;
  sendMessage: (content: string) => Promise<void>;
  isSending: boolean;
  updateChatTitle: (chatId: string, newTitle: string) => void;
  pinChat: (chatId: string, isPinned: boolean) => void;
};
