import React, { useRef, useEffect } from 'react';
import { useChat } from '@/contexts/chat';
import { ChatMessage, ChatMessageSkeleton } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';
import { ApiKeySetup } from '@/components/ApiKeySetup';

export function Chat() {
  const { chats, currentChatId, sendMessage, isSending } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const currentChat = chats.find(chat => chat.id === currentChatId);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentChat?.messages, isSending]);
  
  return (
    <div className="flex flex-col h-full">
      <div className="flex-none border-b border-gray-200">
        <div className="container flex justify-end items-center h-16 max-w-4xl">
          <ApiKeySetup />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {currentChat && currentChat.messages.length > 0 ? (
          <>
            {currentChat.messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isSending && <ChatMessageSkeleton />}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-6 text-center">
            <div className="mb-6">
              <span className="text-5xl font-bold">
                <span className="text-qcog-primary">Q</span>
                <span>Cog</span>
              </span>
            </div>
            <h2 className="text-3xl font-bold mb-2">How can I help you today?</h2>
            <p className="text-gray-500 mb-8 max-w-md">
              Ask me anything or use the suggestions below to get started.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl">
              {[
                "Explain quantum computing in simple terms",
                "How do I create a content strategy for my business?",
                "Write a short story about a robot finding emotions",
                "What are the best practices for data visualization?"
              ].map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => sendMessage(suggestion)}
                  className="p-4 border border-gray-200 rounded-lg text-left hover:bg-gray-50 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <ChatInput 
        onSendMessage={sendMessage} 
        isSending={isSending}
      />
    </div>
  );
}
