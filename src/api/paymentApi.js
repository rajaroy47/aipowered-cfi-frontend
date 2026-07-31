// src/api/paymentApi.js

import api from './axios';

export const paymentApi = {
  processPayment: (data) => api.post('/api/payments/process', data),
  verifyPayment: (data) => api.post('/api/payments/verify', data),
  getRazorpayKey: () => api.get('/api/payments/key'),
  getMyPayments: () => api.get('/api/payments/my-payments'),
  getMyOrders: () => api.get('/api/orders/my-orders'),
  checkServiceStatus: (serviceId) => api.get(`/api/service-status/check/${serviceId}`), // checkServiceStatus: means after purchasing a service we are working on it thats why we need to seed default it in processeing then when our team work on that service then we set the status to active and finally completed got it 
};