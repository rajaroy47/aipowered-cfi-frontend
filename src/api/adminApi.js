// // src/api/adminApi.js


// old code - 04.07.26

// import api from './axios';

// export const adminApi = {
//   // ==========================================================
//   // DASHBOARD & ANALYTICS
//   // ==========================================================
  
//   getDashboardStats: async () => {
//     try {
//       const response = await api.get('/api/admin/dashboard/stats');
//       return response.data;
//     } catch (error) {
//       console.error('Dashboard stats error:', error);
//       return {
//         success: true,
//         data: {
//           users: { total: 0, active: 0, inactive: 0, recent: [] },
//           services: { total: 0, active: 0, inactive: 0, recent: [] },
//           orders: { total: 0, pending: 0, processing: 0, completed: 0, cancelled: 0, revenue: 0 },
//           payments: { total: 0, completed: 0, pending: 0, failed: 0 },
//           content: { totalSections: 0, totalSidebarCards: 0 }
//         }
//       };
//     }
//   },
  
//   getDashboardOverview: async () => {
//     try {
//       const response = await api.get('/api/admin/dashboard/overview');
//       return response.data;
//     } catch (error) {
//       console.error('Dashboard overview error:', error);
//       return {
//         success: true,
//         data: {
//           users: { total: 0, verified: 0, unverified: 0 },
//           services: { total: 0, popular: 0, featured: 0 }
//         }
//       };
//     }
//   },
  
//   getDashboardActivity: async () => {
//     try {
//       const response = await api.get('/api/admin/dashboard/activity');
//       return response.data;
//     } catch (error) {
//       console.error('Recent activity error:', error);
//       return { success: true, data: [] };
//     }
//   },

//   // ==========================================================
//   // ANALYTICS CHARTS (Need backend implementation)
//   // ==========================================================
  
//   getAnalyticsCharts: async (params) => {
//     try {
//       const response = await api.get('/api/admin/analytics/charts', { params });
//       return response.data;
//     } catch (error) {
//       console.error('Analytics charts error:', error);
//       return {
//         success: true,
//         data: {
//           revenueData: [],
//           ordersData: [],
//           usersData: []
//         }
//       };
//     }
//   },
  
//   getPaymentMethods: async () => {
//     try {
//       const response = await api.get('/api/admin/analytics/payment-methods');
//       return response.data;
//     } catch (error) {
//       console.error('Payment methods error:', error);
//       return {
//         success: true,
//         data: {
//           paymentMethods: []
//         }
//       };
//     }
//   },
  
//   getServiceDistribution: async () => {
//     try {
//       const response = await api.get('/api/admin/analytics/service-distribution');
//       return response.data;
//     } catch (error) {
//       console.error('Service distribution error:', error);
//       return {
//         success: true,
//         data: {
//           serviceDistribution: []
//         }
//       };
//     }
//   },
  
//   getOrderStatus: async () => {
//     try {
//       const response = await api.get('/api/admin/analytics/order-status');
//       return response.data;
//     } catch (error) {
//       console.error('Order status error:', error);
//       return {
//         success: true,
//         data: {
//           statusDistribution: []
//         }
//       };
//     }
//   },
  
//   getRecentOrders: async (params) => {
//     try {
//       const response = await api.get('/api/admin/analytics/recent-orders', { params });
//       return response.data;
//     } catch (error) {
//       console.error('Recent orders error:', error);
//       return {
//         success: true,
//         data: {
//           recentOrders: []
//         }
//       };
//     }
//   },

//   // ==========================================================
//   // USERS (from userRoutes.js)
//   // ==========================================================
  
//   getUsers: (params) => {
//     try {
//       return api.get('/api/user/all', { params });
//     } catch (error) {
//       console.error('Get users error:', error);
//       throw error;
//     }
//   },
  
//   getUserStats: () => {
//     try {
//       return api.get('/api/user/stats');
//     } catch (error) {
//       console.error('Get user stats error:', error);
//       throw error;
//     }
//   },
  
//   getUser: (id) => {
//     try {
//       return api.get(`/api/user/${id}`);
//     } catch (error) {
//       console.error('Get user error:', error);
//       throw error;
//     }
//   },
  
//   updateUser: (id, data) => {
//     try {
//       return api.put(`/api/user/${id}`, data);
//     } catch (error) {
//       console.error('Update user error:', error);
//       throw error;
//     }
//   },
  
//   deleteUser: (id) => {
//     try {
//       return api.delete(`/api/user/${id}`);
//     } catch (error) {
//       console.error('Delete user error:', error);
//       throw error;
//     }
//   },
  
//   restoreUser: (id) => {
//     try {
//       return api.post(`/api/user/${id}/restore`);
//     } catch (error) {
//       console.error('Restore user error:', error);
//       throw error;
//     }
//   },
  
//   permanentlyDeleteUser: (id) => {
//     try {
//       return api.delete(`/api/user/${id}/permanent`);
//     } catch (error) {
//       console.error('Permanently delete user error:', error);
//       throw error;
//     }
//   },
  
//   bulkUpdateUserStatus: (data) => {
//     try {
//       return api.patch('/api/user/bulk/status', data);
//     } catch (error) {
//       console.error('Bulk update user status error:', error);
//       throw error;
//     }
//   },
  
//   bulkDeleteUsers: (data) => {
//     try {
//       return api.delete('/api/user/bulk', { data });
//     } catch (error) {
//       console.error('Bulk delete users error:', error);
//       throw error;
//     }
//   },
  
//   createUser: (data) => {
//     try {
//       return api.post('/api/user/create', data);
//     } catch (error) {
//       console.error('Create user error:', error);
//       throw error;
//     }
//   },

//   // ==========================================================
//   // SERVICES (from serviceRoutes.js)
//   // ==========================================================
  
//   getServices: (params) => {
//     try {
//       return api.get('/api/public/services', { params });
//     } catch (error) {
//       console.error('Get services error:', error);
//       throw error;
//     }
//   },
  
//   getFeaturedServices: () => {
//     try {
//       return api.get('/api/public/services/featured');
//     } catch (error) {
//       console.error('Get featured services error:', error);
//       throw error;
//     }
//   },
  
//   getPopularServices: () => {
//     try {
//       return api.get('/api/public/services/popular');
//     } catch (error) {
//       console.error('Get popular services error:', error);
//       throw error;
//     }
//   },
  
//   getServiceCategories: async () => {
//     try {
//       const response = await api.get('/api/public/services/categories');
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching categories:', error);
//       return { success: true, data: [] };
//     }
//   },
  
//   getServicesByCategory: (category) => {
//     try {
//       return api.get(`/api/public/services/category/${category}`);
//     } catch (error) {
//       console.error('Get services by category error:', error);
//       throw error;
//     }
//   },
  
//   getService: (identifier) => {
//     try {
//       return api.get(`/api/public/services/${identifier}`);
//     } catch (error) {
//       console.error('Get service error:', error);
//       throw error;
//     }
//   },
  
//   createService: (data) => {
//     try {
//       return api.post('/api/services/', data);
//     } catch (error) {
//       console.error('Create service error:', error);
//       throw error;
//     }
//   },
  
//   updateService: (id, data) => {
//     try {
//       return api.put(`/api/services/${id}`, data);
//     } catch (error) {
//       console.error('Update service error:', error);
//       throw error;
//     }
//   },
  
//   deleteService: (id) => {
//     try {
//       return api.delete(`/api/services/${id}`);
//     } catch (error) {
//       console.error('Delete service error:', error);
//       throw error;
//     }
//   },
  
//   permanentlyDeleteService: (id) => {
//     try {
//       return api.delete(`/api/services/${id}/permanent`);
//     } catch (error) {
//       console.error('Permanently delete service error:', error);
//       throw error;
//     }
//   },
  
//   restoreService: (id) => {
//     try {
//       return api.post(`/api/services/${id}/restore`);
//     } catch (error) {
//       console.error('Restore service error:', error);
//       throw error;
//     }
//   },
  
//   duplicateService: (id) => {
//     try {
//       return api.post(`/api/services/${id}/duplicate`);
//     } catch (error) {
//       console.error('Duplicate service error:', error);
//       throw error;
//     }
//   },
  
//   bulkUpdateServiceStatus: (data) => {
//     try {
//       return api.patch('/api/services/bulk/status', data);
//     } catch (error) {
//       console.error('Bulk update service status error:', error);
//       throw error;
//     }
//   },
  
//   bulkDeleteServices: (data) => {
//     try {
//       return api.delete('/api/services/bulk', { data });
//     } catch (error) {
//       console.error('Bulk delete services error:', error);
//       throw error;
//     }
//   },
  
//   addServiceSection: (id, data) => {
//     try {
//       return api.post(`/api/services/${id}/sections`, data);
//     } catch (error) {
//       console.error('Add service section error:', error);
//       throw error;
//     }
//   },
  
//   updateServiceSection: (id, sectionId, data) => {
//     try {
//       return api.put(`/api/services/${id}/sections/${sectionId}`, data);
//     } catch (error) {
//       console.error('Update service section error:', error);
//       throw error;
//     }
//   },
  
//   deleteServiceSection: (id, sectionId) => {
//     try {
//       return api.delete(`/api/services/${id}/sections/${sectionId}`);
//     } catch (error) {
//       console.error('Delete service section error:', error);
//       throw error;
//     }
//   },
  
//   reorderSections: (id, data) => {
//     try {
//       return api.put(`/api/services/${id}/sections/reorder`, data);
//     } catch (error) {
//       console.error('Reorder sections error:', error);
//       throw error;
//     }
//   },
  
//   addSidebarCard: (id, data) => {
//     try {
//       return api.post(`/api/services/${id}/sidebar`, data);
//     } catch (error) {
//       console.error('Add sidebar card error:', error);
//       throw error;
//     }
//   },
  
//   updateSidebarCard: (id, cardId, data) => {
//     try {
//       return api.put(`/api/services/${id}/sidebar/${cardId}`, data);
//     } catch (error) {
//       console.error('Update sidebar card error:', error);
//       throw error;
//     }
//   },
  
//   deleteSidebarCard: (id, cardId) => {
//     try {
//       return api.delete(`/api/services/${id}/sidebar/${cardId}`);
//     } catch (error) {
//       console.error('Delete sidebar card error:', error);
//       throw error;
//     }
//   },
  
//   uploadServiceImage: (id, data) => {
//     try {
//       return api.post(`/api/services/${id}/upload-image`, data);
//     } catch (error) {
//       console.error('Upload service image error:', error);
//       throw error;
//     }
//   },
  
//   deleteServiceImage: (id, data) => {
//     try {
//       return api.delete(`/api/services/${id}/image`, { data });
//     } catch (error) {
//       console.error('Delete service image error:', error);
//       throw error;
//     }
//   },

//   // ==========================================================
//   // SERVICE PLANS (from servicePlanRoutes.js)
//   // ==========================================================
  
//   getServicePlans: (params) => {
//     try {
//       return api.get('/api/service-plans', { params });
//     } catch (error) {
//       console.error('Get service plans error:', error);
//       throw error;
//     }
//   },
  
//   getServicePlan: (serviceId) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.get(`/api/service-plans/${id}`);
//     } catch (error) {
//       console.error('Get service plan error:', error);
//       throw error;
//     }
//   },
  
//   getFormattedServicePlans: (serviceId) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.get(`/api/service-plans/${id}/formatted`);
//     } catch (error) {
//       console.error('Get formatted service plans error:', error);
//       throw error;
//     }
//   },
  
//   createServicePlan: (data) => {
//     try {
//       const payload = {
//         ...data,
//         serviceId: typeof data.serviceId === 'object' ? data.serviceId._id || data.serviceId.id : data.serviceId
//       };
//       return api.post('/api/service-plans/', payload);
//     } catch (error) {
//       console.error('Create service plan error:', error);
//       throw error;
//     }
//   },
  
//   bulkServicePlans: (data) => {
//     try {
//       const payload = {
//         ...data,
//         plans: data.plans.map(plan => ({
//           ...plan,
//           serviceId: typeof plan.serviceId === 'object' ? plan.serviceId._id || plan.serviceId.id : plan.serviceId
//         }))
//       };
//       return api.post('/api/service-plans/bulk', payload);
//     } catch (error) {
//       console.error('Bulk service plans error:', error);
//       throw error;
//     }
//   },
  
//   updateServicePlan: (serviceId, data) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.put(`/api/service-plans/${id}`, data);
//     } catch (error) {
//       console.error('Update service plan error:', error);
//       throw error;
//     }
//   },
  
//   deleteServicePlan: (serviceId) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.delete(`/api/service-plans/${id}`);
//     } catch (error) {
//       console.error('Delete service plan error:', error);
//       throw error;
//     }
//   },
  
//   addPlanToService: (serviceId, data) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.post(`/api/service-plans/${id}/plans`, data);
//     } catch (error) {
//       console.error('Add plan to service error:', error);
//       throw error;
//     }
//   },
  
//   updateSinglePlan: (serviceId, planKey, data) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.put(`/api/service-plans/${id}/plans/${planKey}`, data);
//     } catch (error) {
//       console.error('Update single plan error:', error);
//       throw error;
//     }
//   },
  
//   removePlanFromService: (serviceId, planKey) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.delete(`/api/service-plans/${id}/plans/${planKey}`);
//     } catch (error) {
//       console.error('Remove plan from service error:', error);
//       throw error;
//     }
//   },
  
//   reorderPlans: (serviceId, data) => {
//     try {
//       const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
//       return api.put(`/api/service-plans/${id}/reorder`, data);
//     } catch (error) {
//       console.error('Reorder plans error:', error);
//       throw error;
//     }
//   },

//   // ==========================================================
//   // ORDERS (from orderRoutes.js)
//   // ==========================================================
  
//   getOrders: (params) => {
//     try {
//       return api.get('/api/orders', { params });
//     } catch (error) {
//       console.error('Get orders error:', error);
//       throw error;
//     }
//   },
  
//   getOrderStats: () => {
//     try {
//       return api.get('/api/orders/stats');
//     } catch (error) {
//       console.error('Get order stats error:', error);
//       throw error;
//     }
//   },
  
//   getOrdersByService: (serviceId) => {
//     try {
//       return api.get(`/api/orders/service/${serviceId}`);
//     } catch (error) {
//       console.error('Get orders by service error:', error);
//       throw error;
//     }
//   },
  
//   getOrdersByUser: (userId) => {
//     try {
//       return api.get(`/api/orders/user/${userId}`);
//     } catch (error) {
//       console.error('Get orders by user error:', error);
//       throw error;
//     }
//   },
  
//   getOrder: (id) => {
//     try {
//       return api.get(`/api/orders/${id}`);
//     } catch (error) {
//       console.error('Get order error:', error);
//       throw error;
//     }
//   },
  
//   updateOrderStatus: (id, data) => {
//     try {
//       return api.put(`/api/orders/${id}/status`, data);
//     } catch (error) {
//       console.error('Update order status error:', error);
//       throw error;
//     }
//   },
  
//   cancelOrder: (id, data) => {
//     try {
//       return api.put(`/api/orders/${id}/cancel`, data);
//     } catch (error) {
//       console.error('Cancel order error:', error);
//       throw error;
//     }
//   },
  
//   getMyOrders: () => {
//     try {
//       return api.get('/api/orders/my-orders');
//     } catch (error) {
//       console.error('Get my orders error:', error);
//       throw error;
//     }
//   },
  
//   createOrder: (data) => {
//     try {
//       return api.post('/api/orders', data);
//     } catch (error) {
//       console.error('Create order error:', error);
//       throw error;
//     }
//   },
  
//   verifyOrderPayment: (id, data) => {
//     try {
//       return api.post(`/api/orders/${id}/verify-payment`, data);
//     } catch (error) {
//       console.error('Verify order payment error:', error);
//       throw error;
//     }
//   },

//   // ==========================================================
//   // PAYMENTS (from paymentRoutes.js)
//   // ==========================================================
  
//   processPayment: (data) => {
//     try {
//       return api.post('/api/payments/process', data);
//     } catch (error) {
//       console.error('Process payment error:', error);
//       throw error;
//     }
//   },
  
//   verifyPayment: (data) => {
//     try {
//       return api.post('/api/payments/verify', data);
//     } catch (error) {
//       console.error('Verify payment error:', error);
//       throw error;
//     }
//   },
  
//   getMyPayments: () => {
//     try {
//       return api.get('/api/payments/my-payments');
//     } catch (error) {
//       console.error('Get my payments error:', error);
//       throw error;
//     }
//   },
  
//   getPaymentByOrderId: (orderId) => {
//     try {
//       return api.get(`/api/payments/order/${orderId}`);
//     } catch (error) {
//       console.error('Get payment by order ID error:', error);
//       throw error;
//     }
//   },
  
//   getPayments: (params) => {
//     try {
//       return api.get('/api/payments/all', { params });
//     } catch (error) {
//       console.error('Get payments error:', error);
//       throw error;
//     }
//   },
  
//   getPaymentStats: () => {
//     try {
//       return api.get('/api/payments/stats');
//     } catch (error) {
//       console.error('Get payment stats error:', error);
//       throw error;
//     }
//   },
  
//   refundPayment: (id, data) => {
//     try {
//       return api.post(`/api/payments/${id}/refund`, data);
//     } catch (error) {
//       console.error('Refund payment error:', error);
//       throw error;
//     }
//   },
  
//   getPayment: (id) => {
//     try {
//       return api.get(`/api/payments/${id}`);
//     } catch (error) {
//       console.error('Get payment error:', error);
//       throw error;
//     }
//   },

//   // ==========================================================
//   // SERVICE STATUS (from serviceStatusRoutes.js)
//   // ==========================================================
  
//   getServiceStatuses: (params) => {
//     try {
//       return api.get('/api/service-status', { params });
//     } catch (error) {
//       console.error('Get service statuses error:', error);
//       throw error;
//     }
//   },
  
//   getServiceStatusStats: () => {
//     try {
//       return api.get('/api/service-status/stats');
//     } catch (error) {
//       console.error('Get service status stats error:', error);
//       throw error;
//     }
//   },
  
//   getServiceStatus: (id) => {
//     try {
//       return api.get(`/api/service-status/${id}`);
//     } catch (error) {
//       console.error('Get service status error:', error);
//       throw error;
//     }
//   },
  
//   createServiceStatus: (data) => {
//     try {
//       return api.post('/api/service-status', data);
//     } catch (error) {
//       console.error('Create service status error:', error);
//       throw error;
//     }
//   },
  
//   updateServiceStatus: (id, data) => {
//     try {
//       return api.put(`/api/service-status/${id}`, data);
//     } catch (error) {
//       console.error('Update service status error:', error);
//       throw error;
//     }
//   },
  
//   deleteServiceStatus: (id) => {
//     try {
//       return api.delete(`/api/service-status/${id}`);
//     } catch (error) {
//       console.error('Delete service status error:', error);
//       throw error;
//     }
//   },
  
//   activateService: (id) => {
//     try {
//       return api.post(`/api/service-status/${id}/activate`);
//     } catch (error) {
//       console.error('Activate service error:', error);
//       throw error;
//     }
//   },
  
//   // ✅ NEW: Complete service
//   completeService: (id, data) => {
//     try {
//       return api.post(`/api/service-status/${id}/complete`, data);
//     } catch (error) {
//       console.error('Complete service error:', error);
//       throw error;
//     }
//   },
  
//   // ✅ NEW: Cancel service
//   cancelService: (id, data) => {
//     try {
//       return api.post(`/api/service-status/${id}/cancel`, data);
//     } catch (error) {
//       console.error('Cancel service error:', error);
//       throw error;
//     }
//   },
  
//   deactivateService: (id) => {
//     try {
//       return api.post(`/api/service-status/${id}/deactivate`);
//     } catch (error) {
//       console.error('Deactivate service error:', error);
//       throw error;
//     }
//   },
  
//   getMyServiceStatuses: () => {
//     try {
//       return api.get('/api/service-status/my-statuses');
//     } catch (error) {
//       console.error('Get my service statuses error:', error);
//       throw error;
//     }
//   },
  
//   checkUserHasActiveService: (serviceId) => {
//     try {
//       return api.get(`/api/service-status/check/${serviceId}`);
//     } catch (error) {
//       console.error('Check user has active service error:', error);
//       throw error;
//     }
//   },
  
//   getServiceStatusByServiceAndUser: (serviceId, userId) => {
//     try {
//       return api.get(`/api/service-status/service/${serviceId}/user/${userId}`);
//     } catch (error) {
//       console.error('Get service status by service and user error:', error);
//       throw error;
//     }
//   },
// };

// export default adminApi;













// src/api/adminApi.js

import api from './axios';

export const adminApi = {
  // ==========================================================
  // DASHBOARD & ANALYTICS
  // ==========================================================
  
  getDashboardStats: async () => {
    try {
      const response = await api.get('/api/admin/dashboard/stats');
      return response.data;
    } catch (error) {
      console.error('Dashboard stats error:', error);
      return {
        success: true,
        data: {
          users: { total: 0, active: 0, inactive: 0, recent: [] },
          services: { total: 0, active: 0, inactive: 0, recent: [] },
          orders: { total: 0, pending: 0, processing: 0, completed: 0, cancelled: 0, revenue: 0 },
          payments: { total: 0, completed: 0, pending: 0, failed: 0 },
          content: { totalSections: 0, totalSidebarCards: 0 }
        }
      };
    }
  },
  
  getDashboardOverview: async () => {
    try {
      const response = await api.get('/api/admin/dashboard/overview');
      return response.data;
    } catch (error) {
      console.error('Dashboard overview error:', error);
      return {
        success: true,
        data: {
          users: { total: 0, verified: 0, unverified: 0 },
          services: { total: 0, popular: 0, featured: 0 }
        }
      };
    }
  },
  
  getDashboardActivity: async () => {
    try {
      const response = await api.get('/api/admin/dashboard/activity');
      return response.data;
    } catch (error) {
      console.error('Recent activity error:', error);
      return { success: true, data: [] };
    }
  },

  // ==========================================================
  // ANALYTICS CHARTS
  // ==========================================================
  
  getAnalyticsCharts: async (params) => {
    try {
      const response = await api.get('/api/admin/analytics/charts', { params });
      return response.data;
    } catch (error) {
      console.error('Analytics charts error:', error);
      return {
        success: true,
        data: {
          revenueData: [],
          ordersData: [],
          usersData: []
        }
      };
    }
  },
  
  getPaymentMethods: async () => {
    try {
      const response = await api.get('/api/admin/analytics/payment-methods');
      return response.data;
    } catch (error) {
      console.error('Payment methods error:', error);
      return {
        success: true,
        data: {
          paymentMethods: []
        }
      };
    }
  },
  
  getServiceDistribution: async () => {
    try {
      const response = await api.get('/api/admin/analytics/service-distribution');
      return response.data;
    } catch (error) {
      console.error('Service distribution error:', error);
      return {
        success: true,
        data: {
          serviceDistribution: []
        }
      };
    }
  },
  
  getOrderStatus: async () => {
    try {
      const response = await api.get('/api/admin/analytics/order-status');
      return response.data;
    } catch (error) {
      console.error('Order status error:', error);
      return {
        success: true,
        data: {
          statusDistribution: []
        }
      };
    }
  },
  
  getRecentOrders: async (params) => {
    try {
      const response = await api.get('/api/admin/analytics/recent-orders', { params });
      return response.data;
    } catch (error) {
      console.error('Recent orders error:', error);
      return {
        success: true,
        data: {
          recentOrders: []
        }
      };
    }
  },

  // ==========================================================
  // USERS
  // ==========================================================
  
  getUsers: (params) => {
    try {
      return api.get('/api/user/all', { params });
    } catch (error) {
      console.error('Get users error:', error);
      throw error;
    }
  },
  
  getUserStats: () => {
    try {
      return api.get('/api/user/stats');
    } catch (error) {
      console.error('Get user stats error:', error);
      throw error;
    }
  },
  
  getUser: (id) => {
    try {
      return api.get(`/api/user/${id}`);
    } catch (error) {
      console.error('Get user error:', error);
      throw error;
    }
  },
  
  updateUser: (id, data) => {
    try {
      return api.put(`/api/user/${id}`, data);
    } catch (error) {
      console.error('Update user error:', error);
      throw error;
    }
  },
  
  deleteUser: (id) => {
    try {
      return api.delete(`/api/user/${id}`);
    } catch (error) {
      console.error('Delete user error:', error);
      throw error;
    }
  },
  
  restoreUser: (id) => {
    try {
      return api.post(`/api/user/${id}/restore`);
    } catch (error) {
      console.error('Restore user error:', error);
      throw error;
    }
  },
  
  permanentlyDeleteUser: (id) => {
    try {
      return api.delete(`/api/user/${id}/permanent`);
    } catch (error) {
      console.error('Permanently delete user error:', error);
      throw error;
    }
  },
  
  bulkUpdateUserStatus: (data) => {
    try {
      return api.patch('/api/user/bulk/status', data);
    } catch (error) {
      console.error('Bulk update user status error:', error);
      throw error;
    }
  },
  
  bulkDeleteUsers: (data) => {
    try {
      return api.delete('/api/user/bulk', { data });
    } catch (error) {
      console.error('Bulk delete users error:', error);
      throw error;
    }
  },
  
  createUser: (data) => {
    try {
      return api.post('/api/user/create', data);
    } catch (error) {
      console.error('Create user error:', error);
      throw error;
    }
  },

  // ==========================================================
  // SERVICES (Full CRUD + Multi-Instance Support)
  // ==========================================================
  
  getServices: (params) => {
    try {
      return api.get('/api/services', { params });
    } catch (error) {
      console.error('Get services error:', error);
      throw error;
    }
  },
  
  getFeaturedServices: () => {
    try {
      return api.get('/api/services/featured');
    } catch (error) {
      console.error('Get featured services error:', error);
      throw error;
    }
  },
  
  getPopularServices: () => {
    try {
      return api.get('/api/services/popular');
    } catch (error) {
      console.error('Get popular services error:', error);
      throw error;
    }
  },
  
  getServiceCategories: async () => {
    try {
      const response = await api.get('/api/services/categories/list');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      return { success: true, data: [] };
    }
  },
  
  getServicesByCategory: (category) => {
    try {
      return api.get(`/api/services/category/${category}`);
    } catch (error) {
      console.error('Get services by category error:', error);
      throw error;
    }
  },
  
  getService: (identifier) => {
    try {
      return api.get(`/api/services/${identifier}`);
    } catch (error) {
      console.error('Get service error:', error);
      throw error;
    }
  },
  
  createService: (data) => {
    try {
      return api.post('/api/services/', data);
    } catch (error) {
      console.error('Create service error:', error);
      throw error;
    }
  },
  
  updateService: (id, data) => {
    try {
      return api.put(`/api/services/${id}`, data);
    } catch (error) {
      console.error('Update service error:', error);
      throw error;
    }
  },
  
  deleteService: (id) => {
    try {
      return api.delete(`/api/services/${id}`);
    } catch (error) {
      console.error('Delete service error:', error);
      throw error;
    }
  },
  
  permanentlyDeleteService: (id) => {
    try {
      return api.delete(`/api/services/${id}/permanent`);
    } catch (error) {
      console.error('Permanently delete service error:', error);
      throw error;
    }
  },
  
  restoreService: (id) => {
    try {
      return api.post(`/api/services/${id}/restore`);
    } catch (error) {
      console.error('Restore service error:', error);
      throw error;
    }
  },
  
  duplicateService: (id) => {
    try {
      return api.post(`/api/services/${id}/duplicate`);
    } catch (error) {
      console.error('Duplicate service error:', error);
      throw error;
    }
  },
  
  // ==========================================================
  // ✅ SERVICE REQUIRED DOCS MANAGEMENT (Multi-Instance)
  // ==========================================================
  
  /**
   * Get required documents for a service with multi-instance details
   */
  getServiceRequiredDocs: (serviceId) => {
    try {
      return api.get(`/api/services/${serviceId}/required-docs`);
    } catch (error) {
      console.error('Get service required docs error:', error);
      throw error;
    }
  },
  
  /**
   * Add a document to service required docs (supports multi-instance)
   * @param {string} serviceId - Service ID
   * @param {Object} docData - Document data with multi-instance config
   */
  addRequiredDoc: (serviceId, docData) => {
    try {
      return api.post(`/api/services/${serviceId}/required-docs/add`, docData);
    } catch (error) {
      console.error('Add required doc error:', error);
      throw error;
    }
  },
  
  /**
   * Update a specific document in required docs
   * @param {string} serviceId - Service ID
   * @param {string} docType - Document type to update
   * @param {Object} updateData - Fields to update
   */
  updateRequiredDoc: (serviceId, docType, updateData) => {
    try {
      return api.put(`/api/services/${serviceId}/required-docs/${docType}`, updateData);
    } catch (error) {
      console.error('Update required doc error:', error);
      throw error;
    }
  },
  
  /**
   * Remove a document from service required docs
   */
  removeRequiredDoc: (serviceId, docType) => {
    try {
      return api.delete(`/api/services/${serviceId}/required-docs/remove/${docType}`);
    } catch (error) {
      console.error('Remove required doc error:', error);
      throw error;
    }
  },
  
  /**
   * Replace entire required docs array (bulk update)
   */
  updateRequiredDocs: (serviceId, requiredDocs) => {
    try {
      return api.put(`/api/services/${serviceId}/required-docs`, { requiredDocs });
    } catch (error) {
      console.error('Update required docs error:', error);
      throw error;
    }
  },
  
  /**
   * Get services with required docs (for document upload)
   */
  getServicesWithRequiredDocs: (params) => {
    try {
      return api.get('/api/services/with-docs', { params });
    } catch (error) {
      console.error('Get services with required docs error:', error);
      throw error;
    }
  },
  
  /**
   * Get all document types across services
   */
  getAllDocumentTypes: () => {
    try {
      return api.get('/api/services/doc-types');
    } catch (error) {
      console.error('Get all document types error:', error);
      throw error;
    }
  },
  
  // ==========================================================
  // ✅ BULK REQUIRED DOCS OPERATIONS
  // ==========================================================
  
  /**
   * Bulk add a document to multiple services
   */
  bulkAddRequiredDocs: (data) => {
    try {
      return api.post('/api/services/bulk/add-doc', data);
    } catch (error) {
      console.error('Bulk add required docs error:', error);
      throw error;
    }
  },
  
  /**
   * Bulk remove a document from multiple services
   */
  bulkRemoveRequiredDocs: (data) => {
    try {
      return api.delete('/api/services/bulk/remove-doc', { data });
    } catch (error) {
      console.error('Bulk remove required docs error:', error);
      throw error;
    }
  },
  
  /**
   * Bulk update required docs for multiple services
   */
  bulkUpdateRequiredDocs: (data) => {
    try {
      return api.patch('/api/services/bulk/required-docs', data);
    } catch (error) {
      console.error('Bulk update required docs error:', error);
      throw error;
    }
  },
  
  // ==========================================================
  // BULK OPERATIONS
  // ==========================================================
  
  bulkUpdateServiceStatus: (data) => {
    try {
      return api.patch('/api/services/bulk/status', data);
    } catch (error) {
      console.error('Bulk update service status error:', error);
      throw error;
    }
  },
  
  bulkDeleteServices: (data) => {
    try {
      return api.delete('/api/services/bulk', { data });
    } catch (error) {
      console.error('Bulk delete services error:', error);
      throw error;
    }
  },
  
  // ==========================================================
  // SECTION MANAGEMENT
  // ==========================================================
  
  addServiceSection: (id, data) => {
    try {
      return api.post(`/api/services/${id}/sections`, data);
    } catch (error) {
      console.error('Add service section error:', error);
      throw error;
    }
  },
  
  updateServiceSection: (id, sectionId, data) => {
    try {
      return api.put(`/api/services/${id}/sections/${sectionId}`, data);
    } catch (error) {
      console.error('Update service section error:', error);
      throw error;
    }
  },
  
  deleteServiceSection: (id, sectionId) => {
    try {
      return api.delete(`/api/services/${id}/sections/${sectionId}`);
    } catch (error) {
      console.error('Delete service section error:', error);
      throw error;
    }
  },
  
  reorderSections: (id, data) => {
    try {
      return api.put(`/api/services/${id}/sections/reorder`, data);
    } catch (error) {
      console.error('Reorder sections error:', error);
      throw error;
    }
  },
  
  // ==========================================================
  // SIDEBAR MANAGEMENT
  // ==========================================================
  
  addSidebarCard: (id, data) => {
    try {
      return api.post(`/api/services/${id}/sidebar`, data);
    } catch (error) {
      console.error('Add sidebar card error:', error);
      throw error;
    }
  },
  
  updateSidebarCard: (id, cardId, data) => {
    try {
      return api.put(`/api/services/${id}/sidebar/${cardId}`, data);
    } catch (error) {
      console.error('Update sidebar card error:', error);
      throw error;
    }
  },
  
  deleteSidebarCard: (id, cardId) => {
    try {
      return api.delete(`/api/services/${id}/sidebar/${cardId}`);
    } catch (error) {
      console.error('Delete sidebar card error:', error);
      throw error;
    }
  },
  
  // ==========================================================
  // IMAGE MANAGEMENT
  // ==========================================================
  
  uploadServiceImage: (id, data) => {
    try {
      return api.post(`/api/services/${id}/upload-image`, data);
    } catch (error) {
      console.error('Upload service image error:', error);
      throw error;
    }
  },
  
  deleteServiceImage: (id, data) => {
    try {
      return api.delete(`/api/services/${id}/image`, { data });
    } catch (error) {
      console.error('Delete service image error:', error);
      throw error;
    }
  },

  // ==========================================================
  // SERVICE PLANS
  // ==========================================================
  
  getServicePlans: (params) => {
    try {
      return api.get('/api/service-plans', { params });
    } catch (error) {
      console.error('Get service plans error:', error);
      throw error;
    }
  },
  
  getServicePlan: (serviceId) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.get(`/api/service-plans/${id}`);
    } catch (error) {
      console.error('Get service plan error:', error);
      throw error;
    }
  },
  
  getFormattedServicePlans: (serviceId) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.get(`/api/service-plans/${id}/formatted`);
    } catch (error) {
      console.error('Get formatted service plans error:', error);
      throw error;
    }
  },
  
  createServicePlan: (data) => {
    try {
      const payload = {
        ...data,
        serviceId: typeof data.serviceId === 'object' ? data.serviceId._id || data.serviceId.id : data.serviceId
      };
      return api.post('/api/service-plans/', payload);
    } catch (error) {
      console.error('Create service plan error:', error);
      throw error;
    }
  },
  
  bulkServicePlans: (data) => {
    try {
      const payload = {
        ...data,
        plans: data.plans.map(plan => ({
          ...plan,
          serviceId: typeof plan.serviceId === 'object' ? plan.serviceId._id || plan.serviceId.id : plan.serviceId
        }))
      };
      return api.post('/api/service-plans/bulk', payload);
    } catch (error) {
      console.error('Bulk service plans error:', error);
      throw error;
    }
  },
  
  updateServicePlan: (serviceId, data) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.put(`/api/service-plans/${id}`, data);
    } catch (error) {
      console.error('Update service plan error:', error);
      throw error;
    }
  },
  
  deleteServicePlan: (serviceId) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.delete(`/api/service-plans/${id}`);
    } catch (error) {
      console.error('Delete service plan error:', error);
      throw error;
    }
  },
  
  addPlanToService: (serviceId, data) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.post(`/api/service-plans/${id}/plans`, data);
    } catch (error) {
      console.error('Add plan to service error:', error);
      throw error;
    }
  },
  
  updateSinglePlan: (serviceId, planKey, data) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.put(`/api/service-plans/${id}/plans/${planKey}`, data);
    } catch (error) {
      console.error('Update single plan error:', error);
      throw error;
    }
  },
  
  removePlanFromService: (serviceId, planKey) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.delete(`/api/service-plans/${id}/plans/${planKey}`);
    } catch (error) {
      console.error('Remove plan from service error:', error);
      throw error;
    }
  },
  
  reorderPlans: (serviceId, data) => {
    try {
      const id = typeof serviceId === 'object' ? serviceId._id || serviceId.id : serviceId;
      return api.put(`/api/service-plans/${id}/reorder`, data);
    } catch (error) {
      console.error('Reorder plans error:', error);
      throw error;
    }
  },

  // ==========================================================
  // ORDERS
  // ==========================================================
  
  getOrders: (params) => {
    try {
      return api.get('/api/orders', { params });
    } catch (error) {
      console.error('Get orders error:', error);
      throw error;
    }
  },
  
  getOrderStats: () => {
    try {
      return api.get('/api/orders/stats');
    } catch (error) {
      console.error('Get order stats error:', error);
      throw error;
    }
  },
  
  getOrdersByService: (serviceId) => {
    try {
      return api.get(`/api/orders/service/${serviceId}`);
    } catch (error) {
      console.error('Get orders by service error:', error);
      throw error;
    }
  },
  
  getOrdersByUser: (userId) => {
    try {
      return api.get(`/api/orders/user/${userId}`);
    } catch (error) {
      console.error('Get orders by user error:', error);
      throw error;
    }
  },
  
  getOrder: (id) => {
    try {
      return api.get(`/api/orders/${id}`);
    } catch (error) {
      console.error('Get order error:', error);
      throw error;
    }
  },
  
  updateOrderStatus: (id, data) => {
    try {
      return api.put(`/api/orders/${id}/status`, data);
    } catch (error) {
      console.error('Update order status error:', error);
      throw error;
    }
  },
  
  cancelOrder: (id, data) => {
    try {
      return api.put(`/api/orders/${id}/cancel`, data);
    } catch (error) {
      console.error('Cancel order error:', error);
      throw error;
    }
  },
  
  getMyOrders: () => {
    try {
      return api.get('/api/orders/my-orders');
    } catch (error) {
      console.error('Get my orders error:', error);
      throw error;
    }
  },
  
  createOrder: (data) => {
    try {
      return api.post('/api/orders', data);
    } catch (error) {
      console.error('Create order error:', error);
      throw error;
    }
  },
  
  verifyOrderPayment: (id, data) => {
    try {
      return api.post(`/api/orders/${id}/verify-payment`, data);
    } catch (error) {
      console.error('Verify order payment error:', error);
      throw error;
    }
  },

  // ==========================================================
  // PAYMENTS
  // ==========================================================
  
  processPayment: (data) => {
    try {
      return api.post('/api/payments/process', data);
    } catch (error) {
      console.error('Process payment error:', error);
      throw error;
    }
  },
  
  verifyPayment: (data) => {
    try {
      return api.post('/api/payments/verify', data);
    } catch (error) {
      console.error('Verify payment error:', error);
      throw error;
    }
  },
  
  getMyPayments: () => {
    try {
      return api.get('/api/payments/my-payments');
    } catch (error) {
      console.error('Get my payments error:', error);
      throw error;
    }
  },
  
  getPaymentByOrderId: (orderId) => {
    try {
      return api.get(`/api/payments/order/${orderId}`);
    } catch (error) {
      console.error('Get payment by order ID error:', error);
      throw error;
    }
  },
  
  getPayments: (params) => {
    try {
      return api.get('/api/payments/all', { params });
    } catch (error) {
      console.error('Get payments error:', error);
      throw error;
    }
  },
  
  getPaymentStats: () => {
    try {
      return api.get('/api/payments/stats');
    } catch (error) {
      console.error('Get payment stats error:', error);
      throw error;
    }
  },
  
  refundPayment: (id, data) => {
    try {
      return api.post(`/api/payments/${id}/refund`, data);
    } catch (error) {
      console.error('Refund payment error:', error);
      throw error;
    }
  },
  
  getPayment: (id) => {
    try {
      return api.get(`/api/payments/${id}`);
    } catch (error) {
      console.error('Get payment error:', error);
      throw error;
    }
  },

  // ==========================================================
  // SERVICE STATUS
  // ==========================================================
  
  getServiceStatuses: (params) => {
    try {
      return api.get('/api/service-status', { params });
    } catch (error) {
      console.error('Get service statuses error:', error);
      throw error;
    }
  },
  
  getServiceStatusStats: () => {
    try {
      return api.get('/api/service-status/stats');
    } catch (error) {
      console.error('Get service status stats error:', error);
      throw error;
    }
  },
  
  getServiceStatus: (id) => {
    try {
      return api.get(`/api/service-status/${id}`);
    } catch (error) {
      console.error('Get service status error:', error);
      throw error;
    }
  },
  
  createServiceStatus: (data) => {
    try {
      return api.post('/api/service-status', data);
    } catch (error) {
      console.error('Create service status error:', error);
      throw error;
    }
  },
  
  updateServiceStatus: (id, data) => {
    try {
      return api.put(`/api/service-status/${id}`, data);
    } catch (error) {
      console.error('Update service status error:', error);
      throw error;
    }
  },
  
  deleteServiceStatus: (id) => {
    try {
      return api.delete(`/api/service-status/${id}`);
    } catch (error) {
      console.error('Delete service status error:', error);
      throw error;
    }
  },
  
  activateService: (id) => {
    try {
      return api.post(`/api/service-status/${id}/activate`);
    } catch (error) {
      console.error('Activate service error:', error);
      throw error;
    }
  },
  
  completeService: (id, data) => {
    try {
      return api.post(`/api/service-status/${id}/complete`, data);
    } catch (error) {
      console.error('Complete service error:', error);
      throw error;
    }
  },
  
  cancelService: (id, data) => {
    try {
      return api.post(`/api/service-status/${id}/cancel`, data);
    } catch (error) {
      console.error('Cancel service error:', error);
      throw error;
    }
  },
  
  deactivateService: (id) => {
    try {
      return api.post(`/api/service-status/${id}/deactivate`);
    } catch (error) {
      console.error('Deactivate service error:', error);
      throw error;
    }
  },
  
  getMyServiceStatuses: () => {
    try {
      return api.get('/api/service-status/my-statuses');
    } catch (error) {
      console.error('Get my service statuses error:', error);
      throw error;
    }
  },
  
  checkUserHasActiveService: (serviceId) => {
    try {
      return api.get(`/api/service-status/check/${serviceId}`);
    } catch (error) {
      console.error('Check user has active service error:', error);
      throw error;
    }
  },
  
  getServiceStatusByServiceAndUser: (serviceId, userId) => {
    try {
      return api.get(`/api/service-status/service/${serviceId}/user/${userId}`);
    } catch (error) {
      console.error('Get service status by service and user error:', error);
      throw error;
    }
  },









  // src/api/adminApi.js - Add these methods inside the adminApi object

// ==========================================================
// ✅ CATEGORY & SERVICE ORDER MANAGEMENT
// ==========================================================

/**
 * Get all categories with their services sorted by order
 */
getCategoriesWithOrder: async () => {
  try {
    const response = await api.get('/api/services/categories/with-order');
    return response.data;
  } catch (error) {
    console.error('Get categories with order error:', error);
    throw error;
  }
},

/**
 * Get services grouped by category with order
 */
getServicesGroupedByCategory: async () => {
  try {
    const response = await api.get('/api/services/grouped-by-category');
    return response.data;
  } catch (error) {
    console.error('Get services grouped by category error:', error);
    throw error;
  }
},

/**
 * Update category order (Admin only)
 * @param {Array} categories - Array of {category: string, order: number}
 */
updateCategoryOrder: async (categories) => {
  try {
    const response = await api.put('/api/services/categories/order', { categories });
    return response.data;
  } catch (error) {
    console.error('Update category order error:', error);
    throw error;
  }
},

/**
 * Update a single service's order (Admin only)
 * @param {string} serviceId - Service ID
 * @param {number} order - New order number
 */
updateServiceOrder: async (serviceId, order) => {
  try {
    const response = await api.put('/api/services/order', { serviceId, order });
    return response.data;
  } catch (error) {
    console.error('Update service order error:', error);
    throw error;
  }
},

/**
 * Bulk update service orders (Admin only)
 * @param {Array} services - Array of {_id: string, order: number}
 */
bulkUpdateServiceOrders: async (services) => {
  try {
    const response = await api.put('/api/services/bulk-order', { services });
    return response.data;
  } catch (error) {
    console.error('Bulk update service orders error:', error);
    throw error;
  }
},

/**
 * Reorder services within a category (Admin only)
 * @param {string} category - Category name
 * @param {Array} serviceOrders - Array of {_id: string, order: number}
 */
reorderServicesInCategory: async (category, serviceOrders) => {
  try {
    const response = await api.put('/api/services/category/reorder', { category, serviceOrders });
    return response.data;
  } catch (error) {
    console.error('Reorder services in category error:', error);
    throw error;
  }
},

















  // ==========================================================
  // ✅ DOCUMENT MANAGEMENT (Multi-Instance Support)
  // ==========================================================
  
  /**
   * Upload a document (supports multi-instance)
   * @param {FormData} formData - Form data with file and metadata
   */
  uploadDocument: (formData) => {
    try {
      return api.post('/api/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
    } catch (error) {
      console.error('Upload document error:', error);
      throw error;
    }
  },
  
  /**
   * Bulk upload multiple documents
   * @param {FormData} formData - Form data with multiple files and metadata
   */
  bulkUploadDocuments: (formData) => {
    try {
      return api.post('/api/documents/bulk-upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
    } catch (error) {
      console.error('Bulk upload documents error:', error);
      throw error;
    }
  },
  
  /**
   * Get user documents for a service (with multi-instance details)
   */
  getUserServiceDocs: (serviceId) => {
    try {
      return api.get(`/api/documents/service/${serviceId}`);
    } catch (error) {
      console.error('Get user service docs error:', error);
      throw error;
    }
  },
  
  /**
   * Get all instances for a document type
   */
  getDocumentInstances: (serviceId, docType) => {
    try {
      return api.get(`/api/documents/instances/${serviceId}/${docType}`);
    } catch (error) {
      console.error('Get document instances error:', error);
      throw error;
    }
  },
  
  /**
   * Get a single user document by ID
   */
  getUserDocument: (docId) => {
    try {
      return api.get(`/api/documents/${docId}`);
    } catch (error) {
      console.error('Get user document error:', error);
      throw error;
    }
  },
  
  /**
   * Delete a user document
   */
  deleteUserDocument: (docId) => {
    try {
      return api.delete(`/api/documents/${docId}`);
    } catch (error) {
      console.error('Delete user document error:', error);
      throw error;
    }
  },
  
  /**
   * Check submission status for a service
   */
  checkSubmissionStatus: (serviceId) => {
    try {
      return api.get(`/api/documents/status/${serviceId}`);
    } catch (error) {
      console.error('Check submission status error:', error);
      throw error;
    }
  },
  
  /**
   * Get dashboard status for all services
   */
  getDocumentDashboardStatus: () => {
    try {
      return api.get('/api/documents/dashboard');
    } catch (error) {
      console.error('Get document dashboard status error:', error);
      throw error;
    }
  },

  // ==========================================================
  // ✅ ADMIN DOCUMENT MANAGEMENT
  // ==========================================================
  
  /**
   * Get all documents with details (Admin)
   */
  getAllDocumentsWithDetails: (params) => {
    try {
      return api.get('/api/documents/admin/all', { params });
    } catch (error) {
      console.error('Get all documents with details error:', error);
      throw error;
    }
  },
  
  /**
   * Get document by ID with full details (Admin)
   */
  getDocumentByIdWithDetails: (docId) => {
    try {
      return api.get(`/api/documents/admin/${docId}`);
    } catch (error) {
      console.error('Get document by ID with details error:', error);
      throw error;
    }
  },
  
  /**
   * Get pending document reviews (Admin)
   */
  getPendingReviews: (params) => {
    try {
      return api.get('/api/documents/admin/pending', { params });
    } catch (error) {
      console.error('Get pending reviews error:', error);
      throw error;
    }
  },
  
  /**
   * Get document statistics (Admin)
   */
  getDocumentStats: (params) => {
    try {
      return api.get('/api/documents/admin/stats', { params });
    } catch (error) {
      console.error('Get document stats error:', error);
      throw error;
    }
  },
  
  /**
   * Approve a document (Admin)
   */
  approveDocument: (docId, data) => {
    try {
      return api.put(`/api/documents/admin/approve/${docId}`, data);
    } catch (error) {
      console.error('Approve document error:', error);
      throw error;
    }
  },
  
  /**
   * Reject a document (Admin)
   */
  rejectDocument: (docId, data) => {
    try {
      return api.put(`/api/documents/admin/reject/${docId}`, data);
    } catch (error) {
      console.error('Reject document error:', error);
      throw error;
    }
  },
  
  /**
   * Request resubmission (Admin)
   */
  requestResubmit: (docId, data) => {
    try {
      return api.put(`/api/documents/admin/resubmit/${docId}`, data);
    } catch (error) {
      console.error('Request resubmit error:', error);
      throw error;
    }
  },
  
  /**
   * Manually activate service (Admin)
   */
  activateServiceManually: (data) => {
    try {
      return api.post('/api/documents/admin/activate-service', data);
    } catch (error) {
      console.error('Activate service manually error:', error);
      throw error;
    }
  },

  // ==========================================================
  // ✅ VIEW & DOWNLOAD DOCUMENTS (Public with token)
  // ==========================================================
  
  /**
   * View a document (redirects to Cloudinary URL)
   */
  viewDocument: (docId, token) => {
    try {
      return api.get(`/api/documents/view/${docId}?token=${token}`);
    } catch (error) {
      console.error('View document error:', error);
      throw error;
    }
  },
  
  /**
   * Download a document
   */
  downloadDocument: (docId, token) => {
    try {
      return api.get(`/api/documents/download/${docId}?token=${token}`, {
        responseType: 'blob'
      });
    } catch (error) {
      console.error('Download document error:', error);
      throw error;
    }
  },
};

export default adminApi;