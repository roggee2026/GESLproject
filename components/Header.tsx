
import React from 'react';

interface HeaderProps {
  productName: string;
  onToggleSidebar: () => void;
  onClearChat: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ productName, onToggleSidebar, onClearChat, isSidebarOpen }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar}
          className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors md:hidden"
        >
          <i className={`fa-solid ${isSidebarOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
            <i className="fa-solid fa-robot"></i>
          </div>
          <h1 className="font-bold text-lg text-slate-800 tracking-tight">
            {productName} Assistant
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button 
          onClick={onClearChat}
          className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all flex items-center gap-2"
          title="Clear Conversation"
        >
          <i className="fa-solid fa-trash-can text-xs"></i>
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
        <div className="h-6 w-[1px] bg-slate-200 mx-2 hidden sm:block"></div>
        <div className="flex items-center gap-2 px-3 py-1 bg-green-50 rounded-full border border-green-100">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-semibold text-green-700 uppercase">Live</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
