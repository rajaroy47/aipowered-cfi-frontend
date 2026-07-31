// src/api/invoiceApi.js

import api from './axios';

export const invoiceApi = {
  // ==========================================================
  // USER INVOICE METHODS
  // ==========================================================

  /**
   * Get my invoices with pagination
   */
  getMyInvoices: (params) => {
    return api.get('/api/invoices/my-invoices', { params });
  },

  /**
   * Get invoice by ID
   */
  getInvoiceById: (id) => {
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

  /**
   * Preview invoice in browser
   */
  previewInvoice: (id) => {
    return api.get(`/api/invoices/${id}/preview`);
  },

  /**
   * Send invoice email
   */
  sendInvoiceEmail: (id) => {
    return api.post(`/api/invoices/${id}/send-email`);
  },

  // ==========================================================
  // ADMIN INVOICE METHODS
  // ==========================================================

  /**
   * Generate invoice from payment (Admin only)
   */
  generateInvoiceFromPayment: (paymentId) => {
    return api.post(`/api/invoices/generate/${paymentId}`);
  },

  /**
   * Get all invoices (Admin only)
   */
  getAllInvoices: (params) => {
    return api.get('/api/invoices/admin/all', { params });
  },

  /**
   * Update invoice status (Admin only)
   */
  updateInvoiceStatus: (id, data) => {
    return api.put(`/api/invoices/admin/${id}/status`, data);
  },

  /**
   * Mark invoice as paid (Admin only)
   */
  markInvoiceAsPaid: (id) => {
    return api.put(`/api/invoices/admin/${id}/mark-paid`);
  },

  /**
   * Get invoice statistics (Admin only)
   */
  getInvoiceStats: () => {
    return api.get('/api/invoices/admin/stats');
  },

  /**
   * Bulk generate invoices (Admin only)
   */
  bulkGenerateInvoices: (data) => {
    return api.post('/api/invoices/admin/bulk-generate', data);
  },

  /**
   * Delete invoice (Admin only)
   */
  deleteInvoice: (id) => {
    return api.delete(`/api/invoices/admin/${id}`);
  },
};

export default invoiceApi;