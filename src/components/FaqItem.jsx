// src/components/FaqItem.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { LuHelpCircle } from "react-icons/lu";

const FaqItem = ({ faq, index = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 140,
        damping: 18,
        delay: Math.min(index * 0.06, 0.3),
      }}
      className={`group relative bg-white rounded-2xl border transition-all duration-300 ease-out ${
        isOpen
          ? "border-blue-200/80 shadow-[0_8px_30px_-8px_rgba(59,130,246,0.12)]"
          : "border-slate-200/80 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_20px_-8px_rgba(15,23,42,0.06)] hover:border-slate-300/80"
      }`}
    >
      {/* Question Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 md:px-6 md:py-4.5 flex items-center gap-4 hover:bg-slate-50/50 transition-colors text-left group"
      >
        {/* Icon Container */}
        <div
          className={`
            relative w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 
            transition-all duration-300 ease-out
            ${
              isOpen
                ? "bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25"
                : "bg-slate-100 group-hover:bg-slate-200/80"
            }
          `}
        >
          {isOpen ? (
            <FiMinus className="w-4 h-4 text-white" />
          ) : (
            <LuHelpCircle className="w-4 h-4 text-slate-500 group-hover:text-slate-700 transition-colors" />
          )}
        </div>

        {/* Question Text */}
        <div className="flex-1 min-w-0">
          <span
            className={`
              text-sm font-semibold tracking-tight leading-relaxed
              transition-colors duration-300
              ${isOpen ? "text-blue-600" : "text-slate-800 group-hover:text-slate-900"}
            `}
          >
            {faq.question}
          </span>
        </div>

        {/* Badge + Toggle Indicator */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {faq.badge && (
            <span
              className={`
                hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider 
                px-2.5 py-1 rounded-full transition-all duration-300
                ${
                  isOpen
                    ? "bg-blue-50 text-blue-600"
                    : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                }
              `}
            >
              {faq.badge}
            </span>
          )}

          {/* Toggle Icon */}
          <div
            className={`
              w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0
              transition-all duration-300 ease-out
              ${
                isOpen
                  ? "bg-blue-50 text-blue-600"
                  : "bg-slate-100 text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600"
              }
            `}
          >
            {isOpen ? (
              <FiChevronUp className="w-4 h-4" />
            ) : (
              <FiChevronDown className="w-4 h-4" />
            )}
          </div>
        </div>
      </button>

      {/* Answer Panel */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 20,
              duration: 0.3,
            }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 md:px-6 md:pb-6 pt-1 border-t border-slate-100/80">
              <div className="flex items-start gap-4">
                {/* Decorative Line */}
                <div className="relative flex-shrink-0">
                  <div className="w-0.5 h-full min-h-[24px] bg-gradient-to-b from-blue-500 via-indigo-500 to-blue-400 rounded-full"></div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.3)]"></div>
                </div>

                {/* Answer Content */}
                <div className="flex-1 space-y-2">
                  <p className="text-slate-600 text-sm leading-relaxed tracking-tight">
                    {faq.answer}
                  </p>

                  {/* Optional: Related Tags or Meta Info */}
                  {faq.badge && (
                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-blue-500 bg-blue-50/70 px-2.5 py-0.5 rounded-full">
                        <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                        {faq.badge}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Accent Line - Only when open */}
      {isOpen && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="h-0.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-b-2xl origin-left"
        />
      )}
    </motion.div>
  );
};

export default FaqItem;