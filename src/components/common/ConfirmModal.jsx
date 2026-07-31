// src/components/common/ConfirmModal.jsx

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertCircle, FiX, FiLoader } from 'react-icons/fi';

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    type = 'danger', // 'info', 'success', 'warning', 'danger'
    isLoading = false,
    icon: Icon = FiAlertCircle,
    // ✅ NEW: Input support
    inputPlaceholder,
    inputValue,
    onInputChange,
    requireInput = false,
    inputLabel,
    inputType = 'textarea', // 'textarea' or 'text'
    inputRows = 3,
    children,
}) => {
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    const typeConfig = {
        info: {
            bg: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
            text: 'text-blue-600',
            border: 'border-blue-200',
            icon: 'text-blue-600',
            iconBg: 'bg-blue-50',
        },
        success: {
            bg: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500',
            text: 'text-emerald-600',
            border: 'border-emerald-200',
            icon: 'text-emerald-600',
            iconBg: 'bg-emerald-50',
        },
        warning: {
            bg: 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500',
            text: 'text-orange-600',
            border: 'border-orange-200',
            icon: 'text-orange-600',
            iconBg: 'bg-orange-50',
        },
        danger: {
            bg: 'bg-red-600 hover:bg-red-700 focus:ring-red-500',
            text: 'text-red-600',
            border: 'border-red-200',
            icon: 'text-red-600',
            iconBg: 'bg-red-50',
        },
    };

    const config = typeConfig[type] || typeConfig.danger;

    const handleConfirm = () => {
        if (requireInput && !inputValue?.trim()) {
            return;
        }
        onConfirm();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !isLoading && inputType === 'text') {
            handleConfirm();
        }
        if (e.key === 'Escape') {
            onClose();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
                            {/* Header */}
                            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
                                <h3 className="text-lg font-semibold text-slate-900">
                                    {title}
                                </h3>
                                <button
                                    onClick={onClose}
                                    className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                                >
                                    <FiX className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-full ${config.iconBg} ${config.icon}`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            {message}
                                        </p>

                                        {children}

                                        {/* ✅ Input Field */}
                                        {inputPlaceholder && (
                                            <div className="mt-4">
                                                {inputLabel && (
                                                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                                                        {inputLabel}
                                                    </label>
                                                )}
                                                {inputType === 'textarea' ? (
                                                    <textarea
                                                        ref={inputRef}
                                                        value={inputValue || ''}
                                                        onChange={(e) => onInputChange?.(e.target.value)}
                                                        placeholder={inputPlaceholder}
                                                        className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 text-sm resize-none ${
                                                            type === 'danger' 
                                                                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                                                                : type === 'warning'
                                                                ? 'border-orange-300 focus:ring-orange-500 focus:border-orange-500'
                                                                : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                                                        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                        rows={inputRows}
                                                        disabled={isLoading}
                                                        onKeyDown={handleKeyDown}
                                                    />
                                                ) : (
                                                    <input
                                                        ref={inputRef}
                                                        type="text"
                                                        value={inputValue || ''}
                                                        onChange={(e) => onInputChange?.(e.target.value)}
                                                        placeholder={inputPlaceholder}
                                                        className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 text-sm ${
                                                            type === 'danger' 
                                                                ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                                                                : type === 'warning'
                                                                ? 'border-orange-300 focus:ring-orange-500 focus:border-orange-500'
                                                                : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500'
                                                        } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                        disabled={isLoading}
                                                        onKeyDown={handleKeyDown}
                                                    />
                                                )}
                                                {requireInput && !inputValue?.trim() && (
                                                    <p className="text-xs text-red-500 mt-1.5">
                                                        This field is required
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50 border-t border-slate-200">
                                <button
                                    onClick={onClose}
                                    disabled={isLoading}
                                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-200 rounded-lg transition-all disabled:opacity-50"
                                >
                                    {cancelText}
                                </button>
                                <button
                                    onClick={handleConfirm}
                                    disabled={isLoading || (requireInput && !inputValue?.trim())}
                                    className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${config.bg}`}
                                >
                                    {isLoading ? (
                                        <span className="flex items-center gap-2">
                                            <FiLoader className="w-4 h-4 animate-spin" />
                                            Processing...
                                        </span>
                                    ) : (
                                        confirmText
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ConfirmModal;