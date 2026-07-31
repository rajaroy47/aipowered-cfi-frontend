// src/components/common/AIChatWidget.jsx

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiArrowRight } from 'react-icons/fi';
import { chatApi } from '../../api/chatApi';
import showToast from './Toast';

const STARTER_PROMPTS = [
  'Which service do I need to register a company?',
  'How long does GST registration take?',
  'What documents do I need for trademark filing?',
];

const WELCOME_MESSAGE = {
  role: 'assistant',
  text: "Hi, I'm the compliance advisor here. Ask me what you need to register, file, or renew, and I'll point you to the right service.",
};

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async (text) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isSending) return;

    const nextMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsSending(true);

    try {
      const historyForApi = nextMessages
        .filter((m) => m !== WELCOME_MESSAGE)
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await chatApi.sendMessage(trimmed, historyForApi);
      setMessages((prev) => [...prev, { role: 'assistant', text: res.data.data.reply }]);
    } catch (err) {
      showToast.error(err.response?.data?.message || 'The advisor is unavailable right now.');
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: "Sorry, I couldn't respond just now. Please try again in a moment." },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-[70] w-14 h-14 rounded-full bg-ink text-paper shadow-[0_10px_24px_-6px_rgba(18,32,61,0.45)] flex items-center justify-center hover:bg-ink-2 transition-colors"
        aria-label={isOpen ? 'Close AI advisor' : 'Open AI advisor'}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? 'close' : 'open'}
            initial={{ opacity: 0, rotate: -45 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, rotate: 45 }}
            transition={{ duration: 0.15 }}
          >
            {isOpen ? <FiX className="w-6 h-6" /> : <FiMessageSquare className="w-6 h-6" />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-[70] w-[calc(100vw-3rem)] max-w-sm h-[520px] max-h-[70vh] bg-white rounded-xl border border-[#E4DCC8] shadow-[0_24px_48px_-12px_rgba(18,32,61,0.35)] flex flex-col overflow-hidden"
            role="dialog"
            aria-label="AI compliance advisor"
          >
            {/* Header */}
            <div className="bg-ink text-paper px-5 py-4 flex items-center gap-3 shrink-0">
              <div className="ink-seal w-9 h-9 text-brass shrink-0" aria-hidden="true">
                <FiMessageSquare className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-base leading-tight">Compliance Advisor</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-mist">AI-assisted &middot; CA reviewed</p>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-paper">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-lg font-body text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'ml-auto bg-ink text-paper rounded-br-sm'
                      : 'mr-auto bg-white border border-[#E4DCC8] text-ink rounded-bl-sm'
                  }`}
                >
                  {m.text}
                </div>
              ))}

              {isSending && (
                <div className="mr-auto bg-white border border-[#E4DCC8] rounded-lg rounded-bl-sm px-3.5 py-2.5 flex gap-1.5 items-center">
                  {[0, 0.15, 0.3].map((d) => (
                    <span
                      key={d}
                      className="w-1.5 h-1.5 rounded-full bg-slate-ink/50 animate-bounce"
                      style={{ animationDelay: `${d}s` }}
                    />
                  ))}
                </div>
              )}

              {messages.length === 1 && !isSending && (
                <div className="pt-2 space-y-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleSend(prompt)}
                      className="w-full text-left font-body text-xs text-ink bg-white border border-[#E4DCC8] hover:border-ink/30 rounded-lg px-3 py-2.5 flex items-center justify-between gap-2 transition-colors"
                    >
                      {prompt}
                      <FiArrowRight className="w-3 h-3 shrink-0 text-slate-ink/50" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-[#E4DCC8] p-3 bg-white shrink-0">
              <div className="flex items-end gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  rows={1}
                  className="flex-1 resize-none font-body text-sm text-ink placeholder:text-slate-ink/50 bg-paper-2 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-ink/30 max-h-24"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isSending}
                  className="w-10 h-10 shrink-0 rounded-lg bg-ink text-paper flex items-center justify-center disabled:opacity-40 hover:bg-ink-2 transition-colors"
                  aria-label="Send message"
                >
                  <FiSend className="w-4 h-4" />
                </button>
              </div>
              <p className="font-mono text-[10px] text-slate-ink/50 mt-2 text-center">
                Not a substitute for professional tax or legal advice.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatWidget;
