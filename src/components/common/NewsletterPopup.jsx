// src/components/common/NewsletterPopup.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, 
  FiSend, 
  FiX, 
  FiCheckCircle, 
  FiZap, 
  FiShield,
  FiStar,
  FiAward,
  FiTrendingUp,
  FiClock,
  FiHeart,
  FiGift,
  FiBookOpen,
  FiUser,
  FiArrowRight
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck, BsGem, BsRocket } from 'react-icons/bs';
import showToast from './Toast';

// ==========================================================
// NEWSLETTER POPUP COMPONENT
// ==========================================================

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [hasSeen, setHasSeen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const hasSubscribed = localStorage.getItem('newsletterSubscribed');
    const hasClosed = sessionStorage.getItem('newsletterClosed');
    
    if (hasSubscribed || hasClosed) {
      setHasSeen(true);
      return;
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 45000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      showToast.error('Please enter your email address', {
        title: 'Email Required'
      });
      return;
    }

    setIsSubscribing(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubscribing(false);
    setIsSubscribed(true);
    localStorage.setItem('newsletterSubscribed', 'true');
    
    showToast.success('Successfully subscribed to our newsletter!', {
      title: 'Welcome aboard! 🎉'
    });
    
    setTimeout(() => {
      setIsOpen(false);
    }, 2500);
  };

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('newsletterClosed', 'true');
  };

  const benefits = [
    { icon: FiGift, text: 'Exclusive offers & discounts', color: 'text-amber-500 bg-amber-50' },
    { icon: FiTrendingUp, text: 'Industry insights & trends', color: 'text-blue-500 bg-blue-50' },
    { icon: FiStar, text: 'New service announcements', color: 'text-purple-500 bg-purple-50' },
    { icon: FiAward, text: 'Expert tips & guides', color: 'text-emerald-500 bg-emerald-50' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-md z-50"
            onClick={handleClose}
          />

          {/* Popup Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 30 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
              className="relative max-w-[440px] w-full bg-white rounded-3xl shadow-2xl overflow-hidden"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-all z-10"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* ==========================================================
                  HEADER SECTION
              ========================================================== */}
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 px-8 pt-12 pb-10 text-center">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000" />
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                
                {/* Floating Icons */}
                <motion.div 
                  className="absolute top-6 left-6 opacity-20"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <FiStar className="text-white text-xl" />
                </motion.div>
                <motion.div 
                  className="absolute bottom-6 right-6 opacity-20"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                >
                  <FiZap className="text-white text-xl" />
                </motion.div>

                <div className="relative">
                  {/* Icon */}
                  <motion.div 
                    className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/20 mb-5 shadow-xl shadow-blue-500/20"
                    animate={{ 
                      scale: isHovered ? 1.05 : 1,
                      rotate: isHovered ? 5 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <BsGem className="text-white text-3xl" />
                  </motion.div>

                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Join Our <span className="text-transparent bg-gradient-to-r from-yellow-200 to-amber-200 bg-clip-text">Newsletter</span>
                  </h2>
                  <p className="text-blue-100/80 text-sm mt-2 max-w-xs mx-auto leading-relaxed">
                    Get the latest updates, exclusive offers, and industry insights delivered to your inbox.
                  </p>
                </div>
              </div>

              {/* ==========================================================
                  CONTENT SECTION
              ========================================================== */}
              <div className="p-6">
                {/* Benefits - 2x2 Grid */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {benefits.map((benefit, idx) => {
                    const Icon = benefit.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + idx * 0.06 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        className={`flex items-center gap-2 p-2.5 ${benefit.color} rounded-xl border border-transparent transition-all duration-200`}
                      >
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${benefit.color}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-medium text-slate-700 leading-tight">
                          {benefit.text}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Form */}
                <AnimatePresence mode="wait">
                  {isSubscribed ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-4"
                    >
                      <motion.div 
                        className="w-16 h-16 mx-auto mb-3 rounded-full bg-emerald-100 flex items-center justify-center"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5 }}
                      >
                        <FiCheckCircle className="w-8 h-8 text-emerald-500" />
                      </motion.div>
                      <h3 className="text-lg font-bold text-slate-900">You're Subscribed! 🎉</h3>
                      <p className="text-sm text-slate-500 mt-1">
                        Welcome to the CFI V2.0 community!
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubscribe} 
                      className="space-y-3"
                    >
                      <div className="relative group">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your best email"
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-0 focus:border-blue-500 transition-all text-slate-800 placeholder-slate-400 font-medium"
                          required
                          disabled={isSubscribing}
                        />
                      </div>

                      <motion.button
                        type="submit"
                        disabled={isSubscribing}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                      >
                        {isSubscribing ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                            Subscribing...
                          </>
                        ) : (
                          <>
                            <span>Subscribe Now</span>
                            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </motion.button>

                      <div className="flex items-center justify-center gap-3 text-[10px] text-slate-400">
                        <div className="flex items-center gap-1">
                          <FiShield className="w-3 h-3" />
                          <span>No spam</span>
                        </div>
                        <span className="w-px h-3 bg-slate-200" />
                        <div className="flex items-center gap-1">
                          <FiClock className="w-3 h-3" />
                          <span>Unsubscribe anytime</span>
                        </div>
                        <span className="w-px h-3 bg-slate-200" />
                        <div className="flex items-center gap-1">
                          <FiCheckCircle className="w-3 h-3 text-emerald-500" />
                          <span>100% secure</span>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Footer Links */}
                {!isSubscribed && (
                  <div className="mt-3 flex items-center justify-center gap-4">
                    <button
                      onClick={handleClose}
                      className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      No thanks, maybe later
                    </button>
                    <span className="w-px h-3 bg-slate-200" />
                    <span className="text-xs text-slate-400">
                      <FiHeart className="inline w-3 h-3 text-red-400 mr-1" />
                      We value your privacy
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NewsletterPopup;