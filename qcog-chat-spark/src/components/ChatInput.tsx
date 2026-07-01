
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Mic, MicOff } from 'lucide-react';
import { toast } from 'sonner';

interface SpeechRecognitionEvent extends Event {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
  error?: Error;
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionEvent) => void;
  onend: () => void;
  onstart: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognition;
    webkitSpeechRecognition?: new () => SpeechRecognition;
  }
}

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isSending: boolean;
}

export function ChatInput({ onSendMessage, isSending }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSendMessage = () => {
    if (message.trim() && !isSending) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    if (!isRecording) {
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognitionConstructor = 
          window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognitionConstructor) {
          toast.error('Speech recognition is not supported in your browser.');
          return;
        }

        const recognition = new SpeechRecognitionConstructor();
        
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        
        recognition.onstart = () => {
          setIsRecording(true);
        };
        
        recognition.onresult = (event: SpeechRecognitionEvent) => {
          const transcript = event.results[0][0].transcript;
          setMessage((prev) => prev + ' ' + transcript);
        };
        
        recognition.onerror = (event: SpeechRecognitionEvent) => {
          console.error('Speech recognition error', event.error);
          setIsRecording(false);
          toast.error('Failed to record audio. Please try again.');
        };
        
        recognition.onend = () => {
          setIsRecording(false);
        };
        
        recognition.start();
      } else {
        toast.error('Speech recognition is not supported in your browser.');
      }
    } else {
      setIsRecording(false);
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <div className="container max-w-4xl">
        <div className="flex items-end gap-2 rounded-lg border border-gray-300 bg-white p-2">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder="Message QCog..."
            className="flex-1 border-0 focus-visible:ring-0 resize-none py-3 max-h-[200px]"
            disabled={isSending}
          />
          
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={toggleRecording}
              className={isRecording ? "text-red-500 bg-red-50" : ""}
            >
              {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
            
            <Button
              type="submit"
              onClick={handleSendMessage}
              disabled={!message.trim() || isSending}
              size="icon"
              className="bg-qcog-primary hover:bg-qcog-primary/90 rounded-full"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="mt-2 text-center text-xs text-gray-500">
          QCog may display inaccurate info, including about people, places, or facts.
        </div>
      </div>
    </div>
  );
}
