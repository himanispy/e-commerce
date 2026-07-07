import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am ShopSphere AI. How can I help you find products or answer your shopping queries today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    const query = input;
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('/api/ai/chat', { query });
      if (response.data?.success) {
        setMessages(prev => [...prev, { sender: 'bot', text: response.data.data }]);
      } else {
        setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I couldn\'t process that inquiry.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'System offline. Let me know if I can help you search manual listings!' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestionClick = async (queryText) => {
    if (loading) return;
    const userMessage = { sender: 'user', text: queryText };
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await axios.post('/api/ai/chat', { query: queryText });
      if (response.data?.success) {
        setMessages(prev => [...prev, { sender: 'bot', text: response.data.data }]);
      } else {
        setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I couldn\'t process that inquiry.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'System offline. Let me know if I can help you search manual listings!' }]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    { label: '🔍 Gadgets', query: 'Recommend some top-rated high-tech gadgets or audio accessories.' },
    { label: '👗 Fashion', query: 'What apparel or fashion products are currently trending?' },
    { label: '💳 Security', query: 'Are payments secure and what checkout methods do you accept?' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {/* Trigger Button */}
        {!isOpen && (
          <motion.button
            key="chat-trigger"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="bg-gradient-to-r from-purple-650 to-indigo-650 hover:from-purple-700 hover:to-indigo-700 text-white rounded-full p-4 shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group"
          >
            <MessageSquare className="w-5 h-5 mr-1" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-xs whitespace-nowrap">
              Ask ShopSphere AI
            </span>
            <Sparkles className="w-4 h-4 text-purple-200 animate-pulse ml-1" />
          </motion.button>
        )}

        {/* Chat Window */}
        {isOpen && (
          <motion.div
            key="chat-window"
            initial={{ y: 80, scale: 0.9, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 80, scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="glass-card border border-neutral-200/80 dark:border-zinc-800/80 rounded-2xl w-80 sm:w-96 shadow-2xl overflow-hidden flex flex-col h-[480px]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 via-pink-650 to-indigo-600 text-white p-4 flex justify-between items-center shadow-md">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-200 animate-bounce" />
                <div>
                  <h4 className="font-extrabold text-xs tracking-wide">ShopSphere AI Agent</h4>
                  <span className="text-[9px] text-purple-200 font-semibold uppercase tracking-wider block">Grounded in Catalog</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-neutral-50/50 dark:bg-zinc-950/40 scrollbar-hide">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse justify-start' : 'justify-start'}`}
                >
                  {/* Visual Avatar */}
                  <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[10px] font-black shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-indigo-600 text-white' 
                      : 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white animate-pulse-glow'
                  }`}>
                    {msg.sender === 'user' ? 'U' : 'AI'}
                  </div>

                  <div 
                    className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-xs font-medium leading-relaxed ${
                      msg.sender === 'user' 
                        ? 'bg-purple-600 text-white rounded-tr-none shadow-md shadow-purple-500/10' 
                        : 'bg-white dark:bg-zinc-900 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-zinc-800/85 rounded-tl-none shadow-xs'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              
              {loading && (
                <div className="flex justify-start items-start gap-2.5 animate-pulse">
                  <div className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-[10px] font-black bg-gradient-to-tr from-purple-600 to-pink-500 text-white">
                    AI
                  </div>
                  <div className="bg-white dark:bg-zinc-900 border border-neutral-200 dark:border-zinc-800 rounded-2xl px-4 py-3 text-xs shadow-xs flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestion Pills */}
            <div className="px-4 py-2 bg-neutral-50/70 dark:bg-zinc-900/60 border-t border-neutral-200/50 dark:border-zinc-800/50 flex flex-wrap gap-1.5">
              {suggestions.map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(sug.query)}
                  disabled={loading}
                  className="text-[10px] font-bold bg-white dark:bg-zinc-800 hover:bg-purple-50 dark:hover:bg-purple-950/20 text-neutral-600 dark:text-neutral-350 border border-neutral-200 dark:border-zinc-700/60 rounded-full px-2.5 py-1 transition-all duration-150 active:scale-95 disabled:opacity-50"
                >
                  {sug.label}
                </button>
              ))}
            </div>

            {/* Form Input */}
            <form onSubmit={handleSend} className="p-3 bg-white dark:bg-zinc-900 border-t border-neutral-200 dark:border-zinc-800/80 flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask ShopSphere AI..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-neutral-100/70 dark:bg-zinc-950 text-neutral-800 dark:text-neutral-200 rounded-xl px-4 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-purple-500/30 border border-transparent focus:border-purple-500/20 transition-all"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl p-2.5 disabled:opacity-50 transition-colors shadow-md shadow-purple-500/10 shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIChatbot;
