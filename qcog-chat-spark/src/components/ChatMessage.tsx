
import React from 'react';
import { Message } from '@/types/chat';
import { cn } from '@/lib/utils';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { BotIcon, User } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  
  // Function to parse and format text with code blocks and line breaks
  const formatMessageContent = (content: string) => {
    // Split the message by double line breaks to separate paragraphs
    return content.split('\n\n').map((paragraph, pIndex) => {
      // For each paragraph, split by single line breaks
      const lines = paragraph.split('\n');
      
      return (
        <div key={pIndex} className="mb-4">
          {lines.map((line, lIndex) => (
            <div key={lIndex}>
              {line || <br />}
            </div>
          ))}
        </div>
      );
    });
  };
  
  return (
    <div className={cn(
      "py-6 flex items-start",
      isUser ? "bg-white" : "bg-gray-50"
    )}>
      <div className="container max-w-4xl flex gap-4">
        <div className="mt-1">
          <Avatar className={isUser ? "bg-blue-100" : "bg-purple-100"}>
            <AvatarFallback className="text-gray-700">
              {isUser ? (
                <User className="w-5 h-5" />
              ) : (
                <BotIcon className="w-5 h-5" />
              )}
            </AvatarFallback>
          </Avatar>
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="font-medium">
            {isUser ? "You" : "QCog"}
          </div>
          
          <div className="prose max-w-none">
            {formatMessageContent(message.content)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatMessageSkeleton() {
  return (
    <div className="py-6 flex items-start bg-gray-50">
      <div className="container max-w-4xl flex gap-4">
        <div className="mt-1">
          <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
            <BotIcon className="w-5 h-5 text-gray-700" />
          </div>
        </div>
        
        <div className="flex-1 space-y-2">
          <div className="font-medium">QCog</div>
          
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
