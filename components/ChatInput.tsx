
import React, { useState, useRef, useEffect } from 'react';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSend(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  return (
    <div className="relative group">
      <div className={`
        flex items-end gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 transition-all duration-200
        focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100 focus-within:bg-white
        ${disabled ? 'opacity-70 grayscale pointer-events-none' : ''}
      `}>
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about the product..."
          className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-1 resize-none max-h-[150px] custom-scrollbar"
          rows={1}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || disabled}
          className={`
            w-10 h-10 rounded-xl flex items-center justify-center transition-all flex-shrink-0
            ${input.trim() && !disabled 
              ? 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700 active:scale-95' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'}
          `}
        >
          <i className="fa-solid fa-paper-plane text-xs"></i>
        </button>
      </div>
      
      {/* Quick tips (only visible when typing) */}
      {input.length > 0 && !disabled && (
        <div className="absolute -top-10 left-0 right-0 flex justify-center gap-2 animate-fade-in">
          <span className="bg-slate-800 text-white text-[10px] px-2 py-1 rounded-full opacity-70">
            Press Enter to send
          </span>
          <span className="bg-slate-800 text-white text-[10px] px-2 py-1 rounded-full opacity-70">
            Shift+Enter for new line
          </span>
        </div>
      )}
    </div>
  );
};

export default ChatInput;
