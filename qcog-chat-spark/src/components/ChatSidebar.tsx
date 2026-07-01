import React, { useState } from 'react';
import { useChat } from '@/contexts/chat';
import { Button } from '@/components/ui/button';
import { PlusCircle, MessageCircle, MoreVertical, Pin, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';

export function ChatSidebar({ className }: { className?: string }) {
  const { chats, currentChatId, createNewChat, selectChat, deleteChat, updateChatTitle, pinChat } = useChat();
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [chatToRename, setChatToRename] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  
  const handleOpenRenameDialog = (chatId: string, currentTitle: string) => {
    setChatToRename(chatId);
    setNewTitle(currentTitle);
    setRenameDialogOpen(true);
  };
  
  const handleRenameChat = () => {
    if (chatToRename && newTitle.trim()) {
      updateChatTitle(chatToRename, newTitle.trim());
      setRenameDialogOpen(false);
    }
  };

  // Sort chats with pinned ones first, then by updatedAt
  const sortedChats = [...chats].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  });

  return (
    <div className={cn("flex flex-col h-full border-r border-gray-200", className)}>
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold flex items-center">
          <span className="text-qcog-primary mr-2">Q</span>
          <span>Cog</span>
        </h1>
      </div>
      
      <div className="p-4">
        <Button 
          onClick={createNewChat}
          className="w-full flex items-center justify-center bg-qcog-primary hover:bg-qcog-primary/90"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {sortedChats.map((chat) => (
          <ContextMenu key={chat.id}>
            <ContextMenuTrigger>
              <div 
                className={cn(
                  "flex items-center justify-between p-3 cursor-pointer hover:bg-gray-100 transition-colors group",
                  currentChatId === chat.id && "bg-gray-100"
                )}
                onClick={() => selectChat(chat.id)}
              >
                <div className="flex items-center truncate">
                  <MessageCircle className={cn(
                    "w-4 h-4 mr-3 flex-shrink-0",
                    chat.pinned ? "text-qcog-primary" : "text-gray-500"
                  )} />
                  <div className="truncate">
                    <h3 className="font-medium text-sm truncate">{chat.title}</h3>
                    <p className="text-xs text-gray-500">
                      {format(new Date(chat.updatedAt), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent className="w-56">
              <ContextMenuItem onClick={() => pinChat(chat.id, !chat.pinned)}>
                <Pin className="mr-2 h-4 w-4" />
                {chat.pinned ? 'Unpin' : 'Pin'}
              </ContextMenuItem>
              <ContextMenuItem onClick={() => handleOpenRenameDialog(chat.id, chat.title)}>
                <Pencil className="mr-2 h-4 w-4" />
                Rename
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem 
                onClick={() => deleteChat(chat.id)}
                className="text-red-600 focus:text-red-600 focus:bg-red-50"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        ))}
        
        {chats.length === 0 && (
          <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
            <MessageCircle className="w-8 h-8 mb-2 opacity-50" />
            <p>No conversations yet</p>
            <p className="text-sm">Start a new chat to begin</p>
          </div>
        )}
      </div>

      <Dialog open={renameDialogOpen} onOpenChange={setRenameDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Conversation</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter new title"
              className="w-full"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleRenameChat();
                }
              }}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRenameChat}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
