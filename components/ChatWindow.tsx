
import React, { useRef, useEffect } from 'react';
import { Message, ProductConfig } from '../types';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

interface ChatWindowProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  config: ProductConfig;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, isLoading, config }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const handleQuickAction = (text: string) => {
    onSendMessage(text);
  };

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
        <i className="fa-solid fa-comments text-[20vw]"></i>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar relative z-10"
      >
        {/* Introduction Box */}
        <div className="max-w-4xl mx-auto mb-8 animate-fade-in">
          <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col md:flex-row items-start gap-6">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0 mx-auto md:mx-0">
                <i className="fa-solid fa-graduation-cap text-2xl"></i>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Welcome to {config.productName}</h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {config.productDescription}
                </p>
                <div className="bg-white/60 border border-indigo-50 p-4 rounded-xl mb-6">
                  <p className="text-slate-700 text-sm leading-relaxed italic">
                    "Our group's GESL project is designed and curated by NIE student teachers. We are currently under the PGDE programme. For more information, you may contact us at <a href="mailto:NIEGESLGroup8@gmail.com" className="text-indigo-600 font-semibold hover:underline">NIEGESLGroup8@gmail.com</a>."
                  </p>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <a 
                    href="mailto:NIEGESLGroup8@gmail.com"
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    <i className="fa-solid fa-envelope"></i>
                    Email Me
                  </a>
                  <button 
                    onClick={() => handleQuickAction("Can you provide more details about the GESL project objectives and impact?")}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 hover:border-indigo-200 transition-all shadow-sm"
                  >
                    <i className="fa-solid fa-circle-info text-indigo-500"></i>
                    More Details
                  </button>
                  <button 
                    onClick={() => handleQuickAction("Tell me more about the NIE student teachers and the PGDE programme involved in this project.")}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 hover:border-indigo-200 transition-all shadow-sm"
                  >
                    <i className="fa-solid fa-users text-indigo-500"></i>
                    About
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {messages.length === 0 && (
          <div className="h-40 flex flex-col items-center justify-center text-slate-400 text-center px-4">
            <p className="text-lg font-medium">Chat is ready</p>
            <p className="text-sm">Click an action above or type a message below.</p>
          </div>
        )}
        
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <i className="fa-solid fa-robot text-xs text-indigo-600"></i>
            </div>
            <div className="bg-white border border-slate-200 px-4 py-2 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 md:p-6 bg-white border-t border-slate-200 z-10">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={onSendMessage} disabled={isLoading} />
          <p className="text-[10px] text-center text-slate-400 mt-3 uppercase tracking-widest font-bold">
            Powered by Gemini 3 Flash & GESL Assistant
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
