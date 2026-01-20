
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Message, ProductConfig, DEFAULT_CONFIG } from './types';
import ChatWindow from './components/ChatWindow';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const App: React.FC = () => {
  const [config, setConfig] = useState<ProductConfig>(DEFAULT_CONFIG);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: `Hello! I'm your assistant for ${DEFAULT_CONFIG.productName}. How can I help you learn about our product or the ${DEFAULT_CONFIG.programName} today?`,
      timestamp: new Date()
    }
  ]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Use a ref to store the Gemini Chat instance for persistence during a session
  const chatInstanceRef = useRef<any>(null);

  const initializeChat = useCallback(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const systemInstruction = `
      You are a specialized customer support and product expert for "${config.productName}".
      Your goal is to represent the product and its associated program "${config.programName}" accurately and helpfully.
      
      PRODUCT INFO:
      ${config.productDescription}
      
      PROGRAM INFO:
      ${config.programDetails}
      
      TONE OF VOICE:
      Please respond in a ${config.tone} tone.
      
      INSTRUCTIONS:
      - Only answer questions related to this product and program.
      - If a user asks something unrelated, politely steer them back to ${config.productName}.
      - Use markdown for formatting (bold, lists, etc.) to make responses readable.
      - Be concise but thorough.
    `;

    chatInstanceRef.current = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemInstruction,
      },
    });
  }, [config]);

  // Re-initialize if config changes (e.g. user updates product info)
  useEffect(() => {
    initializeChat();
    // Reset conversation when config changes drastically
    setMessages([
      {
        role: 'model',
        content: `Hi there! I've been updated with new information about ${config.productName}. What would you like to know?`,
        timestamp: new Date()
      }
    ]);
  }, [config, initializeChat]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = {
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      if (!chatInstanceRef.current) {
        initializeChat();
      }

      const response = await chatInstanceRef.current.sendMessage({ message: text });
      const botMsg: Message = {
        role: 'model',
        content: response.text || "I'm sorry, I couldn't process that request.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, {
        role: 'model',
        content: "Oops! I encountered an error. Please try again in a moment.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{
      role: 'model',
      content: `Chat cleared. How else can I help you with ${config.productName}?`,
      timestamp: new Date()
    }]);
    initializeChat();
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar for Configuration */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        config={config} 
        setConfig={setConfig} 
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 transition-all duration-300">
        <Header 
          productName={config.productName} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          onClearChat={clearChat}
          isSidebarOpen={isSidebarOpen}
        />
        
        <ChatWindow 
          messages={messages} 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading} 
          config={config}
        />
      </main>
    </div>
  );
};

export default App;
