// src/components/common/AIChatWidget.jsx

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMessageSquare, 
  FiX, 
  FiSend, 
  FiArrowRight,
  FiUser,
  FiCpu,
  FiChevronDown,
  FiChevronUp
} from 'react-icons/fi';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { chatApi } from '../../api/chatApi';
import showToast from './Toast';

const STARTER_PROMPTS = [
  'Which service do I need to register a company?',
  'Tell me about FSSAI registration plans',
  'What documents do I need for trademark filing?',
  'How much does GST registration cost?',
  'Compare plans for Private Limited Company',
  'What is the process for FSSAI license?',
];

const WELCOME_MESSAGE = {
  role: 'assistant',
  text: "Hi, I'm your compliance advisor. Ask me about any service—documents, pricing, plans, or process—and I'll guide you with accurate information.",
};

// Markdown components with Tailwind CSS
const MarkdownComponents = {
  h1: ({ children }) => <h1 className="text-xl font-bold text-gray-800 mt-3 mb-1.5">{children}</h1>,
  h2: ({ children }) => <h2 className="text-lg font-bold text-gray-800 mt-2 mb-1">{children}</h2>,
  h3: ({ children }) => <h3 className="text-base font-semibold text-gray-800 mt-1.5 mb-0.5">{children}</h3>,
  h4: ({ children }) => <h4 className="text-sm font-semibold text-gray-700 mt-1.5 mb-0.5">{children}</h4>,
  p: ({ children }) => <p className="text-sm text-gray-700 leading-relaxed my-0.5">{children}</p>,
  strong: ({ children }) => <strong className="font-semibold text-gray-800">{children}</strong>,
  em: ({ children }) => <em className="italic text-gray-600">{children}</em>,
  ul: ({ children }) => <ul className="space-y-0.5 my-1 ml-1">{children}</ul>,
  ol: ({ children }) => <ol className="space-y-0.5 my-1 ml-1 list-decimal">{children}</ol>,
  li: ({ children }) => (
    <li className="flex items-start gap-1.5 text-sm text-gray-700 leading-relaxed py-0.5">
      <span className="text-indigo-500 mt-0.5">•</span>
      <span>{children}</span>
    </li>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-indigo-400 pl-2.5 my-1.5 text-gray-600 italic text-sm">
      {children}
    </blockquote>
  ),
  code: ({ children, className }) => {
    const isInline = !className;
    if (isInline) {
      return <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono text-indigo-600">{children}</code>;
    }
    return (
      <pre className="bg-gray-100 p-2.5 rounded-lg my-1.5 overflow-x-auto">
        <code className="text-xs font-mono text-gray-700 block whitespace-pre-wrap">{children}</code>
      </pre>
    );
  },
  hr: () => <hr className="border-t border-gray-200 my-2" />,
  a: ({ href, children }) => (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-indigo-500 hover:text-indigo-600 underline transition-colors"
    >
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto my-2">
      <table className="min-w-full border border-gray-200 rounded-lg text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-gray-50">{children}</thead>,
  tbody: ({ children }) => <tbody className="divide-y divide-gray-200">{children}</tbody>,
  tr: ({ children }) => <tr className="hover:bg-gray-50 transition-colors">{children}</tr>,
  th: ({ children }) => (
    <th className="px-2.5 py-1.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-2.5 py-1.5 text-sm text-gray-700 border-t border-gray-200">
      {children}
    </td>
  ),
  img: ({ src, alt }) => (
    <img 
      src={src} 
      alt={alt} 
      className="max-w-full h-auto rounded-lg my-2 shadow-sm"
      loading="lazy"
    />
  ),
};

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async (text) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isSending) return;

    const historyForApi = messages
      .filter((m) => m !== WELCOME_MESSAGE)
      .map((m) => ({ role: m.role, text: m.text }));

    const nextMessages = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsSending(true);

    try {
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

  // Markdown formatter
  const formatMessageForMarkdown = (text) => {
    if (!text) return '';
    
    let formatted = text;
    
    // Fix headers
    formatted = formatted.replace(/##\s*##/g, '##');
    formatted = formatted.replace(/#\s*#/g, '#');
    formatted = formatted.replace(/^###\s*/gm, '### ');
    formatted = formatted.replace(/^##\s*/gm, '## ');
    formatted = formatted.replace(/^#\s*/gm, '# ');
    
    // Fix bullet points
    formatted = formatted.replace(/^[•\-*]\s*/gm, '- ');
    
    // Fix bold/italic
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '**$1**');
    formatted = formatted.replace(/__(.*?)__/g, '**$1**');
    formatted = formatted.replace(/\*(.*?)\*/g, '*$1*');
    formatted = formatted.replace(/_(.*?)_/g, '*$1*');
    
    // Fix horizontal rules
    formatted = formatted.replace(/^---$/gm, '---');
    formatted = formatted.replace(/^___$/gm, '---');
    formatted = formatted.replace(/^\*\*\*$/gm, '---');
    
    // Fix spacing
    formatted = formatted.replace(/\n{3,}/g, '\n\n');
    formatted = formatted.replace(/^(\d+)\.\s*/gm, '$1. ');
    
    return formatted;
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-6 right-6 z-[70] group"
        aria-label={isOpen ? 'Close AI advisor' : 'Open AI advisor'}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow duration-300">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.15 }}
                className="absolute"
              >
                {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
              </motion.span>
            </AnimatePresence>
            {!isOpen && (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full border-2 border-white/30"
              />
            )}
          </div>
        </div>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`fixed bottom-24 right-6 z-[70] w-[calc(100vw-3rem)] max-w-md ${
              isMinimized ? 'h-[72px]' : 'h-[600px] max-h-[80vh]'
            } bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100`}
            role="dialog"
            aria-label="AI compliance advisor"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white px-4 py-3.5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <FiMessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-sm leading-tight">Compliance Advisor</p>
                  <p className="text-[10px] opacity-80 tracking-wider">AI-POWERED • CA-REVIEWED</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label={isMinimized ? 'Expand' : 'Minimize'}
                >
                  {isMinimized ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                  aria-label="Close chat"
                >
                  <FiX size={16} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div 
                  ref={scrollRef} 
                  className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5 bg-gradient-to-b from-gray-50 to-white"
                >
                  {messages.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex items-start gap-2 ${
                        m.role === 'user' ? 'flex-row-reverse' : ''
                      }`}
                    >
                      {/* Avatar */}
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        m.role === 'user' 
                          ? 'bg-gray-200 text-gray-600' 
                          : 'bg-gradient-to-br from-indigo-400 to-indigo-500 text-white'
                      }`}>
                        {m.role === 'user' ? (
                          <FiUser className="w-3.5 h-3.5" />
                        ) : (
                          <FiCpu className="w-3.5 h-3.5" />
                        )}
                      </div>

                      {/* Message */}
                      <div className={`max-w-[85%] px-3.5 py-2 rounded-2xl ${
                        m.role === 'user'
                          ? 'bg-indigo-500 text-white rounded-br-sm'
                          : 'bg-white border border-gray-100 text-gray-800 rounded-bl-sm shadow-sm'
                      }`}>
                        {m.role === 'assistant' ? (
                          <div className="prose prose-sm max-w-none prose-headings:text-gray-800 prose-p:text-gray-700 prose-strong:text-gray-800 prose-ul:my-0.5 prose-li:my-0">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              components={MarkdownComponents}
                            >
                              {formatMessageForMarkdown(m.text)}
                            </ReactMarkdown>
                          </div>
                        ) : (
                          <div className="text-sm leading-relaxed">{m.text}</div>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {isSending && (
                    <div className="flex items-start gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-500 flex items-center justify-center shrink-0 text-white">
                        <FiCpu className="w-3.5 h-3.5" />
                      </div>
                      <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-sm">
                        <div className="flex gap-1.5 items-center">
                          {[0, 0.15, 0.3].map((d) => (
                            <span
                              key={d}
                              className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce"
                              style={{ animationDelay: `${d}s` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {messages.length === 1 && !isSending && (
                    <div className="pt-2 space-y-1.5">
                      <p className="text-xs text-gray-500 font-medium mb-1.5">💡 Try asking:</p>
                      {STARTER_PROMPTS.map((prompt) => (
                        <motion.button
                          key={prompt}
                          onClick={() => handleSend(prompt)}
                          whileHover={{ scale: 1.01 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full text-left text-xs text-gray-700 bg-white border border-gray-200 hover:border-indigo-300 hover:shadow-sm rounded-xl px-3 py-2 flex items-center justify-between gap-2 transition-all duration-200"
                        >
                          <span className="truncate">{prompt}</span>
                          <FiArrowRight className="w-3 h-3 shrink-0 text-gray-400" />
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="border-t border-gray-100 p-3 bg-white shrink-0">
                  <div className="flex items-end gap-2">
                    <textarea
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Ask me anything..."
                      rows={1}
                      className="flex-1 resize-none text-sm text-gray-800 placeholder:text-gray-400 bg-gray-50 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 focus:bg-white transition-all max-h-24 border border-transparent focus:border-indigo-300"
                    />
                    <button
                      onClick={() => handleSend()}
                      disabled={!input.trim() || isSending}
                      className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 text-white flex items-center justify-center disabled:opacity-40 hover:shadow-md transition-all duration-200 hover:scale-105 active:scale-95"
                      aria-label="Send message"
                    >
                      <FiSend className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-1.5 text-center">
                    Not a substitute for professional tax or legal advice.
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bounce animation */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </>
  );
};

export default AIChatWidget;
