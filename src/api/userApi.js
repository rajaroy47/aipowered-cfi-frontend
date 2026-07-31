// src/api/userApi.js

import api from './axios';

export const userApi = {
  // ==========================================================
  // PROFILE MANAGEMENT
  // ==========================================================
  
  /**
   * Get current user profile
   */
  getProfile: () => {
    return api.get('/api/user/profile');
  },

  /**
   * Update user profile - Supports both JSON and FormData
   */
  updateProfile: (data) => {
    // Check if data is FormData (for avatar upload)
    if (data instanceof FormData) {
      return api.put('/api/user/profile', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    }
    // Regular JSON update
    return api.put('/api/user/profile', data);
  },

  /**
   * Update password
   */
  updatePassword: (data) => {
    return api.put('/api/user/password', data);
  },

  /**
   * Upload avatar
   */
  uploadAvatar: (data) => {
    return api.post('/api/user/avatar', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  /**
   * Delete avatar
   */
  deleteAvatar: () => {
    return api.delete('/api/user/avatar');
  },

  // ==========================================================
  // DASHBOARD
  // ==========================================================
  
  /**
   * Get user dashboard stats
   */
  getDashboardStats: () => {
    return api.get('/api/user/dashboard/stats');
  },

  /**
   * Get user dashboard activity
   */
  getDashboardActivity: (params) => {
    return api.get('/api/user/dashboard/activity', { params });
  },

  // ==========================================================
  // ORDERS (User)
  // ==========================================================
  
  /**
   * Get my orders
   */
  getMyOrders: (params) => {
    return api.get('/api/orders/my-orders', { params });
  },

  /**
   * Get order by ID
   */
  getOrder: (id) => {
    return api.get(`/api/orders/${id}`);
  },

  /**
   * Cancel order
   */
  cancelOrder: (id, data) => {
    return api.put(`/api/orders/${id}/cancel`, data);
  },

  /**
   * Create order
   */
  createOrder: (data) => {
    return api.post('/api/orders', data);
  },

  /**
   * Verify order payment
   */
  verifyOrderPayment: (id, data) => {
    return api.post(`/api/orders/${id}/verify-payment`, data);
  },

  // ==========================================================
  // PAYMENTS (User)
  // ==========================================================
  
  /**
   * Get my payments
   */
  getMyPayments: (params) => {
    return api.get('/api/payments/my-payments', { params });
  },

  /**
   * Get payment by order ID
   */
  getPaymentByOrderId: (orderId) => {
    return api.get(`/api/payments/order/${orderId}`);
  },

  /**
   * Get payment by ID
   */
  getPayment: (id) => {
    return api.get(`/api/payments/${id}`);
  },

  // ==========================================================
  // SERVICE STATUS (User)
  // ==========================================================
  
  /**
   * Get my service statuses
   */
  getMyServiceStatuses: (params) => {
    return api.get('/api/service-status/my-statuses', { params });
  },

  /**
   * Check if user has active service
   */
  checkUserHasActiveService: (serviceId) => {
    return api.get(`/api/service-status/check/${serviceId}`);
  },

  /**
   * Get service status by service and user
   */
  getServiceStatusByServiceAndUser: (serviceId, userId) => {
    return api.get(`/api/service-status/service/${serviceId}/user/${userId}`);
  },

  // ==========================================================
  // NOTIFICATIONS (User)
  // ==========================================================
  
  /**
   * Get my notifications
   */
  getMyNotifications: (params) => {
    return api.get('/api/notifications', { params });
  },

  /**
   * Mark notification as read
   */
  markNotificationRead: (id) => {
    return api.put(`/api/notifications/${id}/read`);
  },

  /**
   * Mark all notifications as read
   */
  markAllNotificationsRead: () => {
    return api.put('/api/notifications/read-all');
  },

  // ==========================================================
  // INVOICES (User)
  // ==========================================================
  
  /**
   * Get my invoices
   */
  getMyInvoices: (params) => {
    return api.get('/api/invoices', { params });
  },

  /**
   * Get invoice by ID
   */
  getInvoice: (id) => {
    return api.get(`/api/invoices/${id}`);
  },

  /**
   * Download invoice PDF
   */
  downloadInvoice: (id) => {
    return api.get(`/api/invoices/${id}/download`, {
      responseType: 'blob',
    });
  },

  // ==========================================================
  // ACCOUNT MANAGEMENT
  // ==========================================================
  
  /**
   * Request account deletion
   */
  requestAccountDeletion: () => {
    return api.post('/api/user/account/delete-request');
  },

  /**
   * Cancel account deletion request
   */
  cancelAccountDeletion: () => {
    return api.post('/api/user/account/delete-cancel');
  },

  // ==========================================================
  // WISHLIST / FAVORITES (Optional)
  // ==========================================================
  
  /**
   * Get my wishlist
   */
  getMyWishlist: () => {
    return api.get('/api/user/wishlist');
  },

  /**
   * Add to wishlist
   */
  addToWishlist: (serviceId) => {
    return api.post('/api/user/wishlist', { serviceId });
  },

  /**
   * Remove from wishlist
   */
  removeFromWishlist: (serviceId) => {
    return api.delete(`/api/user/wishlist/${serviceId}`);
  },
};

export default userApi;