// src/components/common/Toast.jsx

import { toast } from 'react-hot-toast';
import { 
  FiCheckCircle, 
  FiAlertCircle, 
  FiXCircle, 
  FiInfo,
  FiAlertTriangle,
  FiX
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

// ==========================================================
// TOAST TYPES
// ==========================================================

const TOAST_TYPES = {
  success: {
    icon: FiCheckCircle,
    borderColor: 'border-emerald-400',
    iconColor: 'text-emerald-500',
    textColor: 'text-emerald-700',
    bgGradient: 'from-emerald-50/80 to-emerald-100/40',
    shadow: 'shadow-emerald-100/50',
  },
  error: {
    icon: FiXCircle,
    borderColor: 'border-red-400',
    iconColor: 'text-red-500',
    textColor: 'text-red-700',
    bgGradient: 'from-red-50/80 to-red-100/40',
    shadow: 'shadow-red-100/50',
  },
  warning: {
    icon: FiAlertTriangle,
    borderColor: 'border-amber-400',
    iconColor: 'text-amber-500',
    textColor: 'text-amber-700',
    bgGradient: 'from-amber-50/80 to-amber-100/40',
    shadow: 'shadow-amber-100/50',
  },
  info: {
    icon: FiInfo,
    borderColor: 'border-blue-400',
    iconColor: 'text-blue-500',
    textColor: 'text-blue-700',
    bgGradient: 'from-blue-50/80 to-blue-100/40',
    shadow: 'shadow-blue-100/50',
  },
};

// ==========================================================
// CUSTOM TOAST COMPONENT
// ==========================================================

const CustomToast = ({ 
  type = 'info', 
  title, 
  message, 
  icon: CustomIcon,
  duration = 4000,
  onDismiss,
  isVisible 
}) => {
  const config = TOAST_TYPES[type] || TOAST_TYPES.info;
  const Icon = CustomIcon || config.icon;
  const [isHovered, setIsHovered] = useState(false);

  // Auto-dismiss timer
  useEffect(() => {
    if (!isVisible) return;
    
    const timer = setTimeout(() => {
      if (!isHovered) onDismiss();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onDismiss, isHovered, isVisible]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      transition={{ 
        type: "spring", 
        stiffness: 400, 
        damping: 25,
        duration: 0.2
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        relative flex items-center gap-2.5 
        px-3.5 py-2.5 
        min-w-[200px] max-w-[380px]
        bg-gradient-to-r ${config.bgGradient}
        backdrop-blur-sm
        border ${config.borderColor}
        rounded-xl
        shadow-lg ${config.shadow}
        hover:shadow-xl
        transition-shadow duration-200
      `}
      style={{ background: 'rgba(255, 255, 255, 0.85)' }}
    >
      {/* Subtle pulse ring */}
      <motion.div
        className={`absolute inset-0 rounded-xl ${config.iconColor.replace('text-', 'bg-')} opacity-5`}
        animate={{
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Icon with subtle animation */}
      <motion.div 
        className={`flex-shrink-0 ${config.iconColor}`}
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? [0, -5, 5, 0] : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <Icon className="w-4 h-4" />
      </motion.div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {title && (
          <p className={`text-xs font-semibold ${config.textColor} leading-tight mb-0.5`}>
            {title}
          </p>
        )}
        <p className={`text-xs ${config.textColor} opacity-90 leading-tight break-words`}>
          {message}
        </p>
      </div>

      {/* Close Button with hover effect */}
      <motion.button
        onClick={onDismiss}
        className={`flex-shrink-0 ${config.textColor} opacity-50 hover:opacity-100 transition-opacity p-0.5 rounded-full hover:bg-black/5`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <FiX className="w-3.5 h-3.5" />
      </motion.button>
    </motion.div>
  );
};

// ==========================================================
// TOAST UTILITIES
// ==========================================================

export const showToast = {
  /**
   * Success Toast - Compact & Interactive
   */
  success: (message, options = {}) => {
    const { title, duration = 3500, icon } = options;
    return toast.custom(
      (t) => (
        <CustomToast
          type="success"
          title={title}
          message={message}
          icon={icon}
          duration={duration}
          isVisible={t.visible}
          onDismiss={() => toast.dismiss(t.id)}
        />
      ),
      { duration, position: 'bottom-right' }
    );
  },

  /**
   * Error Toast - Compact & Interactive
   */
  error: (message, options = {}) => {
    const { title, duration = 4500, icon } = options;
    return toast.custom(
      (t) => (
        <CustomToast
          type="error"
          title={title}
          message={message}
          icon={icon}
          duration={duration}
          isVisible={t.visible}
          onDismiss={() => toast.dismiss(t.id)}
        />
      ),
      { duration, position: 'top-right' }
    );
  },

  /**
   * Warning Toast - Compact & Interactive
   */
  warning: (message, options = {}) => {
    const { title, duration = 3500, icon } = options;
    return toast.custom(
      (t) => (
        <CustomToast
          type="warning"
          title={title}
          message={message}
          icon={icon}
          duration={duration}
          isVisible={t.visible}
          onDismiss={() => toast.dismiss(t.id)}
        />
      ),
      { duration, position: 'top-right' }
    );
  },

  /**
   * Info Toast - Compact & Interactive
   */
  info: (message, options = {}) => {
    const { title, duration = 3000, icon } = options;
    return toast.custom(
      (t) => (
        <CustomToast
          type="info"
          title={title}
          message={message}
          icon={icon}
          duration={duration}
          isVisible={t.visible}
          onDismiss={() => toast.dismiss(t.id)}
        />
      ),
      { duration, position: 'top-right' }
    );
  },

  /**
   * Promise Toast - Enhanced with interactive feedback
   */
  promise: async (promise, options = {}) => {
    const { loading, success, error, duration = 5000 } = options;

    const loadingId = toast.custom(
      (t) => (
        <CustomToast
          type="info"
          title="Loading..."
          message={loading || 'Please wait...'}
          icon={FiInfo}
          duration={duration}
          isVisible={t.visible}
          onDismiss={() => toast.dismiss(t.id)}
        />
      ),
      { duration, position: 'top-right' }
    );

    try {
      const result = await promise;
      toast.dismiss(loadingId);
      
      // Small delay before showing success for better UX
      setTimeout(() => {
        showToast.success(
          typeof success === 'string' ? success : success?.message || 'Completed successfully',
          { 
            title: success?.title || 'Success',
            duration: 3000 
          }
        );
      }, 100);
      
      return result;
    } catch (error) {
      toast.dismiss(loadingId);
      
      // Small delay before showing error
      setTimeout(() => {
        const errorMessage = error?.response?.data?.message || error?.message || 'Operation failed';
        showToast.error(
          errorMessage,
          { 
            title: error?.response?.data?.title || 'Error',
            duration: 4500
          }
        );
      }, 100);
      
      throw error;
    }
  },

  /**
   * Dismiss all toasts with animation
   */
  dismiss: () => {
    toast.dismiss();
  },

  /**
   * Custom toast with full control
   */
  custom: (message, options = {}) => {
    const { type = 'info', title, duration = 3500, icon } = options;
    return toast.custom(
      (t) => (
        <CustomToast
          type={type}
          title={title}
          message={message}
          icon={icon}
          duration={duration}
          isVisible={t.visible}
          onDismiss={() => toast.dismiss(t.id)}
        />
      ),
      { duration, position: 'top-right' }
    );
  }
};

// ==========================================================
// TOAST CONTAINER CONFIGURATION
// ==========================================================

export const toastConfig = {
  position: 'top-right',
  duration: 3500,
  style: {
    background: 'transparent',
    boxShadow: 'none',
    padding: 0,
  },
  success: {
    duration: 3500,
    icon: null,
  },
  error: {
    duration: 4500,
    icon: null,
  },
  loading: {
    duration: Infinity,
    icon: null,
  },
};

// ==========================================================
// DEFAULT EXPORT
// ==========================================================

export default showToast;