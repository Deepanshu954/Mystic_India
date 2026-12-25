import React, { createContext, useContext, useMemo, useState } from 'react';
import Chatbot from './Chatbot';

const ChatbotContext = createContext<{ openChatbot: () => void }>({ openChatbot: () => {} });

export const useChatbot = () => useContext(ChatbotContext);

export const ChatbotProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const value = useMemo(() => ({ openChatbot: () => setIsOpen(true) }), []);

  return (
    <ChatbotContext.Provider value={value}>
      {children}
      <Chatbot isOpen={isOpen} onToggle={() => setIsOpen((open) => !open)} />
    </ChatbotContext.Provider>
  );
};
