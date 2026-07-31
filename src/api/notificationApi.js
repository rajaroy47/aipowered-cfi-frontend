// src/api/notificationApi.js

import api from './axios';

export const notificationApi = {
  // ==========================================================
  // NOTIFICATIONS (User)
  // ==========================================================
  
  /**
   * Get my notifications with pagination and filters
   * @param {Object} params - Query parameters
   * @param {number} params.limit - Number per page (default: 20)
   * @param {number} params.page - Page number (default: 1)
   * @param {boolean} params.isRead - Filter by read status
   * @param {string} params.type - Filter by notification type
   * @param {string} params.priority - Filter by priority (low, medium, high, urgent)
   */
  getMyNotifications: (params) => {
    return api.get('/api/notifications', { params });
  },

  /**
   * Get notification by ID
   */
  getNotificationById: (id) => {
    return api.get(`/api/notifications/${id}`);
  },

  /**
   * Get unread notification count
   */
  getUnreadCount: () => {
    return api.get('/api/notifications/unread/count');
  },

  /**
   * Get notification statistics
   */
  getNotificationStats: () => {
    return api.get('/api/notifications/stats');
  },

  /**
   * Mark notification as read
   */
  markAsRead: (id) => {
    return api.put(`/api/notifications/${id}/read`);
  },

  /**
   * Mark all notifications as read
   */
  markAllAsRead: () => {
    return api.put('/api/notifications/read/all');
  },

  /**
   * Delete a notification
   */
  deleteNotification: (id) => {
    return api.delete(`/api/notifications/${id}`);
  },

  /**
   * Delete all read notifications
   */
  deleteAllRead: () => {
    return api.delete('/api/notifications/read/all');
  },

  // ==========================================================
  // NOTIFICATIONS (Admin)
  // ==========================================================
  
  /**
   * Get all notifications (Admin only)
   * @param {Object} params - Query parameters
   * @param {number} params.limit - Number per page (default: 50)
   * @param {number} params.page - Page number (default: 1)
   * @param {string} params.user - Filter by user ID
   * @param {string} params.type - Filter by notification type
   * @param {boolean} params.isRead - Filter by read status
   * @param {string} params.priority - Filter by priority
   * @param {string} params.startDate - Filter by start date
   * @param {string} params.endDate - Filter by end date
   */
  getAllNotifications: (params) => {
    return api.get('/api/notifications/admin/all', { params });
  },

  /**
   * Create a notification (Admin only)
   * @param {Object} data - Notification data
   * @param {string} data.user - User ID
   * @param {string} data.type - Notification type
   * @param {string} data.title - Notification title
   * @param {string} data.message - Notification message
   * @param {string} data.priority - Priority level (low, medium, high, urgent)
   * @param {string} data.actionUrl - Action URL
   * @param {string} data.actionLabel - Action button label
   * @param {Object} data.metadata - Additional metadata
   */
  createNotification: (data) => {
    return api.post('/api/notifications/admin/create', data);
  },

  /**
   * Bulk delete notifications (Admin only)
   * @param {Object} data - Delete options
   * @param {string} data.userId - Delete notifications for specific user
   * @param {number} data.olderThan - Delete notifications older than X days
   */
  bulkDeleteNotifications: (data) => {
    return api.delete('/api/notifications/admin/bulk', { data });
  },

  /**
   * Get notification analytics (Admin only)
   */
  getNotificationAnalytics: () => {
    return api.get('/api/notifications/admin/analytics');
  },

  // ==========================================================
  // NOTIFICATION PREFERENCES (User)
  // ==========================================================
  
  /**
   * Get my notification preferences
   */
  getMyPreferences: () => {
    return api.get('/api/notifications/preferences');
  },

  /**
   * Update notification preferences
   * @param {Object} data - Preferences data
   * @param {boolean} data.emailNotifications - Enable email notifications
   * @param {boolean} data.pushNotifications - Enable push notifications
   * @param {boolean} data.serviceUpdates - Service update notifications
   * @param {boolean} data.paymentUpdates - Payment update notifications
   * @param {boolean} data.orderUpdates - Order update notifications
   * @param {boolean} data.promotionalUpdates - Promotional notifications
   */
  updatePreferences: (data) => {
    return api.put('/api/notifications/preferences', data);
  },

  // ==========================================================
  // BULK OPERATIONS
  // ==========================================================
  
  /**
   * Mark multiple notifications as read
   * @param {Array} ids - Array of notification IDs
   */
  markMultipleAsRead: (ids) => {
    return api.put('/api/notifications/mark-read', { ids });
  },

  /**
   * Archive multiple notifications
   * @param {Array} ids - Array of notification IDs
   */
  archiveNotifications: (ids) => {
    return api.put('/api/notifications/archive', { ids });
  },

  /**
   * Restore archived notifications
   * @param {Array} ids - Array of notification IDs
   */
  restoreArchived: (ids) => {
    return api.put('/api/notifications/restore', { ids });
  },
};

// ==========================================================
// HELPER FUNCTIONS (Export for use in components)
// ==========================================================

/**
 * Get notification icon name based on type
 */
export const getNotificationIcon = (type) => {
  const iconMap = {
    // Service related
    'service_active': 'check-circle',
    'service_processing': 'loader',
    'service_completed': 'check-circle',
    'service_cancelled': 'x-circle',
    'service_paused': 'clock',
    'service_updated': 'refresh-cw',
    'service_pending': 'clock',
    
    // Payment related
    'payment_success': 'thumbs-up',
    'payment_failed': 'alert-triangle',
    'payment_refunded': 'refresh-cw',
    'payment_partial_refund': 'refresh-cw',
    'payment_pending': 'clock',
    
    // Order related
    'order_confirmed': 'shopping-bag',
    'order_processing': 'loader',
    'order_completed': 'check-circle',
    'order_cancelled': 'x-circle',
    'order_delivered': 'check-circle',
    
    // System related
    'system_info': 'info',
    'system_alert': 'alert-circle',
    'system_warning': 'alert-triangle',
    'system_update': 'refresh-cw',
    
    // User related
    'user_welcome': 'user',
    'user_verified': 'check-circle',
    'user_password_changed': 'lock',
    'user_profile_updated': 'user',
    
    // Document related
    'document_uploaded': 'file-text',
    'document_verified': 'check-circle',
    'document_rejected': 'x-circle',
    'document_pending': 'clock',
    
    // Reminder
    'reminder': 'clock',
    'deadline_approaching': 'alert-circle',
    'follow_up': 'message-circle',
  };
  
  return iconMap[type] || 'bell';
};

/**
 * Get notification color based on type
 */
export const getNotificationColor = (type) => {
  const colorMap = {
    'service_active': 'emerald',
    'service_processing': 'blue',
    'service_completed': 'emerald',
    'service_cancelled': 'red',
    'service_paused': 'amber',
    'service_updated': 'blue',
    'service_pending': 'amber',
    
    'payment_success': 'emerald',
    'payment_failed': 'red',
    'payment_refunded': 'purple',
    'payment_partial_refund': 'purple',
    'payment_pending': 'amber',
    
    'order_confirmed': 'blue',
    'order_processing': 'blue',
    'order_completed': 'emerald',
    'order_cancelled': 'red',
    'order_delivered': 'emerald',
    
    'system_info': 'blue',
    'system_alert': 'red',
    'system_warning': 'amber',
    'system_update': 'blue',
    
    'user_welcome': 'emerald',
    'user_verified': 'emerald',
    'user_password_changed': 'blue',
    'user_profile_updated': 'blue',
    
    'document_uploaded': 'blue',
    'document_verified': 'emerald',
    'document_rejected': 'red',
    'document_pending': 'amber',
    
    'reminder': 'amber',
    'deadline_approaching': 'amber',
    'follow_up': 'blue',
  };
  
  return colorMap[type] || 'slate';
};

/**
 * Get notification priority label
 */
export const getPriorityLabel = (priority) => {
  const priorityMap = {
    'low': 'Low',
    'medium': 'Medium',
    'high': 'High',
    'urgent': 'Urgent',
  };
  return priorityMap[priority] || 'Medium';
};

/**
 * Get notification priority color classes
 */
export const getPriorityColor = (priority) => {
  const colorMap = {
    'low': 'text-slate-500 bg-slate-100',
    'medium': 'text-blue-500 bg-blue-100',
    'high': 'text-amber-500 bg-amber-100',
    'urgent': 'text-red-500 bg-red-100',
  };
  return colorMap[priority] || 'text-slate-500 bg-slate-100';
};

/**
 * Format notification time
 */
export const formatNotificationTime = (date) => {
  if (!date) return 'Just now';
  
  const now = new Date();
  const diff = now - new Date(date);
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(date).toLocaleDateString('en-IN', { 
    day: 'numeric', 
    month: 'short', 
    year: 'numeric' 
  });
};

/**
 * Get notification type label
 */
export const getTypeLabel = (type) => {
  const typeMap = {
    'service_active': 'Service Active',
    'service_processing': 'Service Processing',
    'service_completed': 'Service Completed',
    'service_cancelled': 'Service Cancelled',
    'service_paused': 'Service Paused',
    'service_updated': 'Service Updated',
    'service_pending': 'Service Pending',
    
    'payment_success': 'Payment Success',
    'payment_failed': 'Payment Failed',
    'payment_refunded': 'Payment Refunded',
    'payment_partial_refund': 'Partial Refund',
    'payment_pending': 'Payment Pending',
    
    'order_confirmed': 'Order Confirmed',
    'order_processing': 'Order Processing',
    'order_completed': 'Order Completed',
    'order_cancelled': 'Order Cancelled',
    'order_delivered': 'Order Delivered',
    
    'system_info': 'System Info',
    'system_alert': 'System Alert',
    'system_warning': 'System Warning',
    'system_update': 'System Update',
    
    'user_welcome': 'Welcome',
    'user_verified': 'User Verified',
    'user_password_changed': 'Password Changed',
    'user_profile_updated': 'Profile Updated',
    
    'document_uploaded': 'Document Uploaded',
    'document_verified': 'Document Verified',
    'document_rejected': 'Document Rejected',
    'document_pending': 'Document Pending',
    
    'reminder': 'Reminder',
    'deadline_approaching': 'Deadline Approaching',
    'follow_up': 'Follow Up',
  };
  
  return typeMap[type] || type || 'Notification';
};

/**
 * Check if notification is unread
 */
export const isUnread = (notification) => {
  return !notification?.isRead;
};

/**
 * Get notification summary for display
 */
export const getNotificationSummary = (notification) => {
  if (!notification) return null;
  
  return {
    id: notification._id,
    title: notification.title,
    message: notification.message,
    type: notification.type,
    priority: notification.priority,
    isRead: notification.isRead,
    time: formatNotificationTime(notification.createdAt),
    icon: getNotificationIcon(notification.type),
    color: getNotificationColor(notification.type),
    actionUrl: notification.actionUrl,
    actionLabel: notification.actionLabel,
    metadata: notification.metadata,
  };
};

export default notificationApi;