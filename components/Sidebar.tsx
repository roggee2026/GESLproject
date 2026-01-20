
import React from 'react';
import { ProductConfig } from '../types';

interface SidebarProps {
  isOpen: boolean;
  config: ProductConfig;
  setConfig: React.Dispatch<React.SetStateAction<ProductConfig>>;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, config, setConfig, onToggle }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-20 w-80 bg-slate-900 text-white shadow-2xl transition-transform duration-300 ease-in-out
      md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-sliders text-indigo-400"></i>
            Bot Config
          </h2>
          <p className="text-slate-400 text-xs mt-1">Configure your product data below</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Product Name</label>
              <input 
                type="text"
                name="productName"
                value={config.productName}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="e.g. Acme SaaS"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Product Description</label>
              <textarea 
                name="productDescription"
                value={config.productDescription}
                onChange={handleChange}
                rows={4}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                placeholder="What does your product do?"
              />
            </div>
          </div>

          <div className="h-px bg-slate-800"></div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Program Name</label>
              <input 
                type="text"
                name="programName"
                value={config.programName}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                placeholder="e.g. Beta Access"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Program Details</label>
              <textarea 
                name="programDetails"
                value={config.programDetails}
                onChange={handleChange}
                rows={4}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
                placeholder="Benefits, pricing, terms..."
              />
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Response Tone</label>
              <select 
                name="tone"
                value={config.tone}
                onChange={handleChange}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                <option value="friendly">Friendly & Casual</option>
                <option value="professional">Professional & Formal</option>
                <option value="concise">Concise & Direct</option>
                <option value="enthusiastic">Enthusiastic & Marketing-heavy</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-900/50">
          <div className="bg-indigo-900/30 border border-indigo-500/30 p-3 rounded-lg flex gap-3">
            <i className="fa-solid fa-circle-info text-indigo-400 mt-1"></i>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Updates apply instantly. The bot will remember your settings in its context.
            </p>
          </div>
        </div>
      </div>
      
      {/* Mobile Close Button Overlay */}
      <button 
        onClick={onToggle}
        className="absolute top-4 -right-12 md:hidden bg-slate-900 text-white w-10 h-10 rounded-r-lg flex items-center justify-center shadow-lg"
      >
        <i className={`fa-solid ${isOpen ? 'fa-chevron-left' : 'fa-chevron-right'}`}></i>
      </button>
    </aside>
  );
};

export default Sidebar;
