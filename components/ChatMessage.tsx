
import React from 'react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // Simple formatter for markdown-like text (bold, line breaks)
  const formatContent = (text: string) => {
    return text.split('\n').map((line, i) => {
      // Bold detection: **text**
      const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>');
      return (
        <span 
          key={i} 
          className="block mb-1" 
          dangerouslySetInnerHTML={{ __html: formattedLine }} 
        />
      );
    });
  };

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-sm
        ${isUser ? 'bg-indigo-600' : 'bg-slate-700'}
      `}>
        {isUser ? (
          <i className="fa-solid fa-user text-xs"></i>
        ) : (
          <i className="fa-solid fa-robot text-xs"></i>
        )}
      </div>

      <div className={`
        max-w-[85%] md:max-w-[70%] px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed
        ${isUser 
          ? 'bg-indigo-600 text-white rounded-tr-none' 
          : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'}
      `}>
        {formatContent(message.content)}
        <div className={`text-[10px] mt-2 opacity-50 ${isUser ? 'text-right' : 'text-left'}`}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
