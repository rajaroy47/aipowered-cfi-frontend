// src/api/authApi.js

import api from './axios';

export const authApi = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData),
  logout: () => api.post('/api/auth/logout'),
  getCurrentUser: () => api.get('/api/auth/me'),
  refreshToken: (refreshToken) => api.post('/api/auth/refresh-token', { refreshToken }),
  
  // Password Reset - NEW
  forgotPassword: (email) => api.post('/api/auth/forgot-password', email),
  resetPassword: (token, data) => api.post(`/api/auth/reset-password/${token}`, data),
  verifyEmail: (token) => api.get(`/api/auth/verify-email/${token}`),
  resendVerification: () => api.post('/api/auth/resend-verification'),
};