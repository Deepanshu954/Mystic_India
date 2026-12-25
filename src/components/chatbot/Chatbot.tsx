import React, { useEffect, useRef, useState } from 'react';
import { Bot, SendHorizontal, X } from 'lucide-react';
import { askGuide, type ChatMessage } from '@/lib/chat';

const WELCOME: ChatMessage = {
  id: 0,
  role: 'assistant',
  content:
    "Namaste! I'm your Mystic India Guide. 🌟\n• Ask me about Indian culture\n• Discover destinations\n• Learn about festivals\n• Plan your journey!",
};

interface ChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const content = input.trim();
    if (!content || loading) {
      return;
    }

    const conversation: ChatMessage[] = [...messages, { id: messages.length, role: 'user', content }];
    setMessages(conversation);
    setInput('');
    setFailed(false);
    setLoading(true);
    try {
      const reply = await askGuide(conversation);
      setMessages([...conversation, { id: conversation.length, role: 'assistant', content: reply }]);
    } catch (error) {
      console.error('Chat failed:', error);
      // Take the question back into the input box, so it can be sent again.
      setMessages(messages);
      setInput(content);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        className="fixed bottom-5 right-5 z-50 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110"
        aria-label={isOpen ? 'Close the Mystic India Guide' : 'Open the Mystic India Guide'}
        aria-expanded={isOpen}
      >
        <Bot size={24} />
      </button>

      {isOpen && (
        <section
          aria-label="Mystic India Guide"
          className="fixed bottom-24 right-5 z-50 w-[min(360px,calc(100vw-2.5rem))] h-[60vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-gray-900"
        >
          <header className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-indigo-700 to-purple-700 text-white">
            <h2 className="text-lg font-semibold">Mystic India Guide</h2>
            <button type="button" onClick={onToggle} className="hover:text-gray-300" aria-label="Close">
              <X size={18} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-4 space-y-3" aria-live="polite">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`whitespace-pre-line px-4 py-2 rounded-xl max-w-[80%] w-fit text-sm text-white ${
                  message.role === 'user' ? 'bg-indigo-600 ml-auto' : 'bg-gray-700'
                }`}
              >
                {message.content}
              </div>
            ))}
            {loading && <div className="px-4 py-2 rounded-xl bg-gray-700 text-white w-fit animate-pulse">Typing...</div>}
            {failed && (
              <p role="alert" className="text-sm text-red-300">
                The guide cannot answer right now. Please try again in a moment.
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2 p-4 border-t border-gray-700 bg-black/40">
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask me about India..."
              aria-label="Your question"
              maxLength={500}
              className="flex-1 min-w-0 px-4 py-2 rounded-full bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="p-2 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
            >
              <SendHorizontal className="w-5 h-5 text-white" />
            </button>
          </form>
        </section>
      )}
    </>
  );
};

export default Chatbot;
