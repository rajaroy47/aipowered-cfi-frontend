// // src/api/documentApi.js

// import api from './axios';

// export const documentApi = {
//   // ==========================================================
//   // USER DOCUMENT METHODS
//   // ==========================================================

//   /**
//    * Get required documents for a service (from service model)
//    * @param {string} serviceId - Service ID
//    */
//   getServiceRequiredDocs: (serviceId) => {
//     return api.get(`/api/documents/required/${serviceId}`);
//   },

//   /**
//    * Get user's documents for a service
//    * @param {string} serviceId - Service ID
//    */
//   getUserServiceDocs: (serviceId) => {
//     return api.get(`/api/documents/service/${serviceId}`);
//   },

//   /**
//    * Get submission status for a service
//    * @param {string} serviceId - Service ID
//    */
//   getSubmissionStatus: (serviceId) => {
//     return api.get(`/api/documents/status/${serviceId}`);
//   },

//   /**
//    * Upload a document
//    * @param {string} serviceId - Service ID
//    * @param {string} docType - Document type
//    * @param {File} file - File to upload
//    */
//   uploadDocument: (serviceId, docType, file) => {
//     const formData = new FormData();
//     formData.append('serviceId', serviceId);
//     formData.append('docType', docType);
//     formData.append('file', file);
//     return api.post('/api/documents/upload', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' }
//     });
//   },

//   /**
//    * Get single document by ID (User)
//    * @param {string} docId - Document ID
//    */
//   getDocument: (docId) => {
//     return api.get(`/api/documents/${docId}`);
//   },

//   /**
//    * Delete document (only if pending or rejected)
//    * @param {string} docId - Document ID
//    */
//   deleteDocument: (docId) => {
//     return api.delete(`/api/documents/${docId}`);
//   },

//   /**
//    * Get dashboard status for all services
//    */
//   getDashboardStatus: () => {
//     return api.get('/api/documents/dashboard');
//   },

//   // ==========================================================
//   // ADMIN DOCUMENT METHODS
//   // ==========================================================

//   /**
//    * ✅ NEW: Get all documents with user and service details
//    * @param {Object} params - Query parameters
//    * @param {number} params.limit - Results per page (default: 20)
//    * @param {number} params.skip - Number to skip (default: 0)
//    * @param {string} params.status - Filter by status (all, pending, uploaded, etc.)
//    * @param {string} params.serviceId - Filter by service ID
//    * @param {string} params.userId - Filter by user ID
//    * @param {string} params.search - Search term (name, email, service, filename)
//    * @param {string} params.docType - Filter by document type
//    * @param {string} params.startDate - Filter by start date
//    * @param {string} params.endDate - Filter by end date
//    * @param {string} params.sortBy - Sort field (createdAt, updatedAt, fileName, status)
//    * @param {string} params.sortOrder - Sort order (asc, desc)
//    */
//   getAllDocumentsWithDetails: (params) => {
//     return api.get('/api/documents/admin/all', { params });
//   },

//   /**
//    * ✅ NEW: Get single document with full details (admin)
//    * @param {string} docId - Document ID
//    */
//   getDocumentByIdWithDetails: (docId) => {
//     return api.get(`/api/documents/admin/${docId}`);
//   },

//   /**
//    * Get all pending reviews (admin)
//    * @param {Object} params - Query parameters
//    * @param {number} params.limit - Results per page (default: 20)
//    * @param {number} params.skip - Number to skip (default: 0)
//    * @param {string} params.serviceId - Filter by service ID
//    */
//   getPendingReviews: (params) => {
//     return api.get('/api/documents/admin/pending', { params });
//   },

//   /**
//    * Get document statistics (admin)
//    * @param {Object} params - Query parameters
//    * @param {string} params.serviceId - Filter by service ID
//    */
//   getDocumentStats: (params) => {
//     return api.get('/api/documents/admin/stats', { params });
//   },

//   /**
//    * Approve document (admin)
//    * @param {string} docId - Document ID
//    * @param {string} comments - Optional approval comments
//    */
//   approveDocument: (docId, comments) => {
//     return api.put(`/api/documents/admin/approve/${docId}`, { comments });
//   },

//   /**
//    * Reject document (admin)
//    * @param {string} docId - Document ID
//    * @param {string} reason - Rejection reason (required)
//    */
//   rejectDocument: (docId, reason) => {
//     return api.put(`/api/documents/admin/reject/${docId}`, { reason });
//   },

//   /**
//    * Request resubmission (admin)
//    * @param {string} docId - Document ID
//    * @param {string} feedback - Feedback for resubmission (required)
//    */
//   requestResubmit: (docId, feedback) => {
//     return api.put(`/api/documents/admin/resubmit/${docId}`, { feedback });
//   },

//   // ==========================================================
//   // HELPER METHODS
//   // ==========================================================

//   /**
//    * Get document status color for UI
//    * @param {string} status - Document status
//    */
//   getStatusColor: (status) => {
//     const colors = {
//       pending: 'bg-slate-100 text-slate-600 border-slate-200',
//       uploaded: 'bg-blue-100 text-blue-700 border-blue-200',
//       under_review: 'bg-purple-100 text-purple-700 border-purple-200',
//       approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
//       rejected: 'bg-red-100 text-red-700 border-red-200',
//       resubmit: 'bg-orange-100 text-orange-700 border-orange-200',
//     };
//     return colors[status] || colors.pending;
//   },

//   /**
//    * Get document status label
//    * @param {string} status - Document status
//    */
//   getStatusLabel: (status) => {
//     const labels = {
//       pending: 'Pending',
//       uploaded: 'Uploaded',
//       under_review: 'Under Review',
//       approved: 'Approved',
//       rejected: 'Rejected',
//       resubmit: 'Resubmit Required',
//     };
//     return labels[status] || status || 'Unknown';
//   },

//   /**
//    * Get document type label
//    * @param {string} docType - Document type
//    */
//   getDocTypeLabel: (docType) => {
//     const labels = {
//       aadhar_card: 'Aadhar Card',
//       pan_card: 'PAN Card',
//       passport: 'Passport',
//       voter_id: 'Voter ID',
//       driving_license: 'Driving License',
//       address_proof: 'Address Proof',
//       utility_bill: 'Utility Bill',
//       bank_statement: 'Bank Statement',
//       rental_agreement: 'Rental Agreement',
//       business_license: 'Business License',
//       gst_certificate: 'GST Certificate',
//       company_registration: 'Company Registration',
//       incorporation_certificate: 'Incorporation Certificate',
//       passport_photo: 'Passport Size Photo',
//       profile_photo: 'Profile Photo',
//       identity_proof: 'Identity Proof',
//       income_tax_return: 'Income Tax Return',
//       financial_statement: 'Financial Statement',
//       audit_report: 'Audit Report',
//       offer_letter: 'Offer Letter',
//       employment_contract: 'Employment Contract',
//       salary_slip: 'Salary Slip',
//       experience_certificate: 'Experience Certificate',
//       degree_certificate: 'Degree Certificate',
//       transcript: 'Transcript',
//       professional_certification: 'Professional Certification',
//       service_application: 'Service Application',
//       project_proposal: 'Project Proposal',
//       requirement_document: 'Requirement Document',
//       testimonial: 'Testimonial',
//       consent_form: 'Consent Form',
//       other: 'Other Document',
//     };
//     return labels[docType] || docType || 'Unknown';
//   },

//   /**
//    * Get document icon name
//    * @param {string} docType - Document type
//    */
//   getDocTypeIcon: (docType) => {
//     const icons = {
//       aadhar_card: 'FiUser',
//       pan_card: 'FiFileText',
//       passport: 'FiUser',
//       voter_id: 'FiUser',
//       driving_license: 'FiUser',
//       address_proof: 'FiMapPin',
//       utility_bill: 'FiFileText',
//       bank_statement: 'FiFileText',
//       rental_agreement: 'FiFileText',
//       business_license: 'FiBriefcase',
//       gst_certificate: 'FiShield',
//       company_registration: 'FiBuilding',
//       incorporation_certificate: 'FiAward',
//       passport_photo: 'FiCamera',
//       profile_photo: 'FiUser',
//       identity_proof: 'FiUser',
//       income_tax_return: 'FiDollarSign',
//       financial_statement: 'FiTrendingUp',
//       audit_report: 'FiFile',
//       offer_letter: 'FiFile',
//       employment_contract: 'FiFile',
//       salary_slip: 'FiDollarSign',
//       experience_certificate: 'FiAward',
//       degree_certificate: 'FiAward',
//       transcript: 'FiFile',
//       professional_certification: 'FiAward',
//       service_application: 'FiFile',
//       project_proposal: 'FiFile',
//       requirement_document: 'FiFile',
//       testimonial: 'FiFile',
//       consent_form: 'FiFile',
//       other: 'FiFile',
//     };
//     return icons[docType] || 'FiFile';
//   },

//   /**
//    * Format file size
//    * @param {number} bytes - File size in bytes
//    */
//   formatFileSize: (bytes) => {
//     if (!bytes) return 'N/A';
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(1024));
//     return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
//   },

//   /**
//    * Format date
//    * @param {string|Date} date - Date to format
//    */
//   formatDate: (date) => {
//     if (!date) return 'N/A';
//     return new Date(date).toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit',
//     });
//   },

//   /**
//    * Get document status badge config
//    * @param {string} status - Document status
//    */
//   getStatusBadge: (status) => {
//     const config = {
//       pending: {
//         label: 'Pending',
//         color: 'bg-slate-100 text-slate-700',
//         icon: 'FiClock',
//         borderColor: 'border-slate-200',
//       },
//       uploaded: {
//         label: 'Uploaded',
//         color: 'bg-blue-100 text-blue-700',
//         icon: 'FiClock',
//         borderColor: 'border-blue-200',
//       },
//       under_review: {
//         label: 'Under Review',
//         color: 'bg-purple-100 text-purple-700',
//         icon: 'FiAlertCircle',
//         borderColor: 'border-purple-200',
//       },
//       approved: {
//         label: 'Approved',
//         color: 'bg-emerald-100 text-emerald-700',
//         icon: 'FiCheckCircle',
//         borderColor: 'border-emerald-200',
//       },
//       rejected: {
//         label: 'Rejected',
//         color: 'bg-red-100 text-red-700',
//         icon: 'FiXCircle',
//         borderColor: 'border-red-200',
//       },
//       resubmit: {
//         label: 'Resubmit Required',
//         color: 'bg-orange-100 text-orange-700',
//         icon: 'FiRefreshCw',
//         borderColor: 'border-orange-200',
//       },
//     };
//     return config[status] || config.pending;
//   },
// };

// export default documentApi;
























// src/api/documentApi.js

import api from './axios';

export const documentApi = {
  // ==========================================================
  // USER DOCUMENT METHODS
  // ==========================================================

  /**
   * Get required documents for a service (from service model)
   * @param {string} serviceId - Service ID
   */
  getServiceRequiredDocs: (serviceId) => {
    return api.get(`/api/documents/required/${serviceId}`);
  },

  /**
   * Get user's documents for a service (with multi-instance support)
   * @param {string} serviceId - Service ID
   */
  getUserServiceDocs: (serviceId) => {
    return api.get(`/api/documents/service/${serviceId}`);
  },

  /**
   * Get submission status for a service (with multi-instance support)
   * @param {string} serviceId - Service ID
   */
  getSubmissionStatus: (serviceId) => {
    return api.get(`/api/documents/status/${serviceId}`);
  },

  /**
   * ✅ Upload a document (supports multi-instance)
   * @param {string} serviceId - Service ID
   * @param {string} docType - Document type
   * @param {File} file - File to upload
   * @param {Object} options - Additional options
   * @param {number} options.instanceIndex - Person number (1, 2, 3...)
   * @param {string} options.directorName - Name of the person
   * @param {string} options.directorRole - Role of the person
   * @param {Object} options.formData - Additional metadata
   */
  uploadDocument: (serviceId, docType, file, options = {}) => {
    const formData = new FormData();
    formData.append('serviceId', serviceId);
    formData.append('docType', docType);
    formData.append('file', file);
    
    // Add multi-instance options
    if (options.instanceIndex) {
      formData.append('instanceIndex', options.instanceIndex);
    }
    if (options.directorName) {
      formData.append('directorName', options.directorName);
    }
    if (options.directorRole) {
      formData.append('directorRole', options.directorRole);
    }
    if (options.customLabel) {
      formData.append('customLabel', options.customLabel);
    }
    if (options.formData) {
      formData.append('formData', JSON.stringify(options.formData));
    }
    
    return api.post('/api/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  /**
   * ✅ Bulk upload multiple documents (for multiple persons)
   * @param {string} serviceId - Service ID
   * @param {Array} documents - Array of document data
   * @param {Array} files - Array of files (same order as documents)
   */
  bulkUploadDocuments: (serviceId, documents, files) => {
    const formData = new FormData();
    formData.append('serviceId', serviceId);
    
    // Add documents data
    documents.forEach((doc, index) => {
      formData.append(`documents[${index}][docType]`, doc.docType);
      if (doc.instanceIndex) {
        formData.append(`documents[${index}][instanceIndex]`, doc.instanceIndex);
      }
      if (doc.directorName) {
        formData.append(`documents[${index}][directorName]`, doc.directorName);
      }
      if (doc.directorRole) {
        formData.append(`documents[${index}][directorRole]`, doc.directorRole);
      }
      if (doc.customLabel) {
        formData.append(`documents[${index}][customLabel]`, doc.customLabel);
      }
      if (doc.formData) {
        formData.append(`documents[${index}][formData]`, JSON.stringify(doc.formData));
      }
    });
    
    // Add files
    files.forEach((file, index) => {
      formData.append(`files[${index}]`, file);
    });
    
    return api.post('/api/documents/bulk-upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  /**
   * ✅ Get all instances for a document type
   * @param {string} serviceId - Service ID
   * @param {string} docType - Document type
   */
  getDocumentInstances: (serviceId, docType) => {
    return api.get(`/api/documents/instances/${serviceId}/${docType}`);
  },

  /**
   * Get single document by ID (User)
   * @param {string} docId - Document ID
   */
  getDocument: (docId) => {
    return api.get(`/api/documents/${docId}`);
  },

  /**
   * Delete document (only if pending or rejected)
   * @param {string} docId - Document ID
   */
  deleteDocument: (docId) => {
    return api.delete(`/api/documents/${docId}`);
  },

  /**
   * Get dashboard status for all services (with multi-instance support)
   */
  getDashboardStatus: () => {
    return api.get('/api/documents/dashboard');
  },

  // ==========================================================
  // ADMIN DOCUMENT METHODS
  // ==========================================================

  /**
   * Get all documents with user and service details (with multi-instance support)
   * @param {Object} params - Query parameters
   * @param {number} params.limit - Results per page (default: 20)
   * @param {number} params.skip - Number to skip (default: 0)
   * @param {string} params.status - Filter by status
   * @param {string} params.serviceId - Filter by service ID
   * @param {string} params.userId - Filter by user ID
   * @param {string} params.search - Search term
   * @param {string} params.docType - Filter by document type
   * @param {string} params.startDate - Filter by start date
   * @param {string} params.endDate - Filter by end date
   * @param {string} params.sortBy - Sort field
   * @param {string} params.sortOrder - Sort order (asc, desc)
   */
  getAllDocumentsWithDetails: (params) => {
    return api.get('/api/documents/admin/all', { params });
  },

  /**
   * Get single document with full details (admin)
   * @param {string} docId - Document ID
   */
  getDocumentByIdWithDetails: (docId) => {
    return api.get(`/api/documents/admin/${docId}`);
  },

  /**
   * Get all pending reviews (admin)
   * @param {Object} params - Query parameters
   * @param {number} params.limit - Results per page (default: 20)
   * @param {number} params.skip - Number to skip (default: 0)
   * @param {string} params.serviceId - Filter by service ID
   */
  getPendingReviews: (params) => {
    return api.get('/api/documents/admin/pending', { params });
  },

  /**
   * Get document statistics (admin)
   * @param {Object} params - Query parameters
   * @param {string} params.serviceId - Filter by service ID
   */
  getDocumentStats: (params) => {
    return api.get('/api/documents/admin/stats', { params });
  },

  /**
   * Approve document (admin)
   * @param {string} docId - Document ID
   * @param {string} comments - Optional approval comments
   */
  approveDocument: (docId, comments = '') => {
    return api.put(`/api/documents/admin/approve/${docId}`, { comments });
  },

  /**
   * ✅ Run Google Gemini AI verification on a document
   * @param {string} docId - Document ID
   */
  verifyDocumentAI: (docId) => {
    return api.post(`/api/documents/admin/ai-verify/${docId}`);
  },

  /**
   * Reject document (admin)
   * @param {string} docId - Document ID
   * @param {string} reason - Rejection reason (required)
   */
  rejectDocument: (docId, reason) => {
    return api.put(`/api/documents/admin/reject/${docId}`, { reason });
  },

  /**
   * Request resubmission (admin)
   * @param {string} docId - Document ID
   * @param {string} feedback - Feedback for resubmission (required)
   */
  requestResubmit: (docId, feedback) => {
    return api.put(`/api/documents/admin/resubmit/${docId}`, { feedback });
  },

  /**
   * ✅ Manually activate service (admin)
   * @param {string} serviceId - Service ID
   * @param {string} userId - User ID
   */
  activateServiceManually: (serviceId, userId) => {
    return api.post('/api/documents/admin/activate-service', { serviceId, userId });
  },

  // ==========================================================
  // VIEW & DOWNLOAD DOCUMENTS
  // ==========================================================

  /**
   * View a document (redirects to Cloudinary URL)
   * @param {string} docId - Document ID
   * @param {string} token - JWT token
   */
  viewDocument: (docId, token) => {
    return api.get(`/api/documents/view/${docId}?token=${token}`);
  },

  /**
   * Download a document
   * @param {string} docId - Document ID
   * @param {string} token - JWT token
   */
  downloadDocument: (docId, token) => {
    return api.get(`/api/documents/download/${docId}?token=${token}`, {
      responseType: 'blob'
    });
  },

  // ==========================================================
  // ✅ HELPER METHODS (Multi-Instance Support)
  // ==========================================================

  /**
   * Get document status color for UI
   * @param {string} status - Document status
   */
  getStatusColor: (status) => {
    const colors = {
      pending: 'bg-slate-100 text-slate-600 border-slate-200',
      uploaded: 'bg-blue-100 text-blue-700 border-blue-200',
      under_review: 'bg-purple-100 text-purple-700 border-purple-200',
      approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      rejected: 'bg-red-100 text-red-700 border-red-200',
      resubmit: 'bg-orange-100 text-orange-700 border-orange-200',
    };
    return colors[status] || colors.pending;
  },

  /**
   * Get document status label
   * @param {string} status - Document status
   */
  getStatusLabel: (status) => {
    const labels = {
      pending: 'Pending Upload',
      uploaded: 'Uploaded - Awaiting Review',
      under_review: 'Under Review',
      approved: 'Approved ✅',
      rejected: 'Rejected ❌',
      resubmit: 'Resubmission Required 🔄',
    };
    return labels[status] || status || 'Unknown';
  },

  /**
   * Get document type label
   * @param {string} docType - Document type
   */
  getDocTypeLabel: (docType) => {
    const labels = {
      aadhar_card: 'Aadhar Card',
      pan_card: 'PAN Card',
      passport: 'Passport',
      voter_id: 'Voter ID',
      driving_license: 'Driving License',
      address_proof: 'Address Proof',
      utility_bill: 'Utility Bill',
      bank_statement: 'Bank Statement',
      rental_agreement: 'Rental Agreement',
      business_license: 'Business License',
      gst_certificate: 'GST Certificate',
      company_registration: 'Company Registration',
      incorporation_certificate: 'Incorporation Certificate',
      passport_photo: 'Passport Size Photo',
      profile_photo: 'Profile Photo',
      identity_proof: 'Identity Proof',
      income_tax_return: 'Income Tax Return',
      financial_statement: 'Financial Statement',
      audit_report: 'Audit Report',
      offer_letter: 'Offer Letter',
      employment_contract: 'Employment Contract',
      salary_slip: 'Salary Slip',
      experience_certificate: 'Experience Certificate',
      degree_certificate: 'Degree Certificate',
      transcript: 'Transcript',
      professional_certification: 'Professional Certification',
      service_application: 'Service Application',
      project_proposal: 'Project Proposal',
      requirement_document: 'Requirement Document',
      testimonial: 'Testimonial',
      consent_form: 'Consent Form',
      family_declaration: 'Family Declaration',
      other: 'Other Document',
    };
    return labels[docType] || docType || 'Unknown';
  },

  /**
   * Get document icon name
   * @param {string} docType - Document type
   */
  getDocTypeIcon: (docType) => {
    const icons = {
      aadhar_card: 'FiUser',
      pan_card: 'FiFileText',
      passport: 'FiUser',
      voter_id: 'FiUser',
      driving_license: 'FiUser',
      address_proof: 'FiMapPin',
      utility_bill: 'FiFileText',
      bank_statement: 'FiFileText',
      rental_agreement: 'FiFileText',
      business_license: 'FiBriefcase',
      gst_certificate: 'FiShield',
      company_registration: 'FiBuilding',
      incorporation_certificate: 'FiAward',
      passport_photo: 'FiCamera',
      profile_photo: 'FiUser',
      identity_proof: 'FiUser',
      income_tax_return: 'FiDollarSign',
      financial_statement: 'FiTrendingUp',
      audit_report: 'FiFile',
      offer_letter: 'FiFile',
      employment_contract: 'FiFile',
      salary_slip: 'FiDollarSign',
      experience_certificate: 'FiAward',
      degree_certificate: 'FiAward',
      transcript: 'FiFile',
      professional_certification: 'FiAward',
      service_application: 'FiFile',
      project_proposal: 'FiFile',
      requirement_document: 'FiFile',
      testimonial: 'FiFile',
      consent_form: 'FiFile',
      family_declaration: 'FiUsers',
      other: 'FiFile',
    };
    return icons[docType] || 'FiFile';
  },

  /**
   * ✅ Generate instance label (e.g., "Director 1 Aadhar Card")
   * @param {string} docType - Document type
   * @param {number} instanceIndex - Instance index (1, 2, 3...)
   * @param {string} role - Role (director, proprietor, etc.)
   */
  generateInstanceLabel: (docType, instanceIndex, role = 'Director') => {
    const docLabel = documentApi.getDocTypeLabel(docType);
    return `${role} ${instanceIndex} ${docLabel}`;
  },

  /**
   * ✅ Get instance info from doc label
   * @param {string} docLabel - Document label (e.g., "Director 1 Aadhar Card")
   */
  getInstanceInfo: (docLabel) => {
    if (!docLabel) return null;
    
    const patterns = [
      /^(?:Director|Proprietor|Partner|Member|Family|Person)\s+(\d+)\s+(.+)$/i,
      /^(.+?)\s+(\d+)$/,
    ];
    
    for (const pattern of patterns) {
      const match = docLabel.match(pattern);
      if (match) {
        return {
          index: parseInt(match[1]),
          label: match[2] || match[1],
        };
      }
    }
    return null;
  },

  /**
   * Format file size
   * @param {number} bytes - File size in bytes
   */
  formatFileSize: (bytes) => {
    if (!bytes) return 'N/A';
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  },

  /**
   * Format date
   * @param {string|Date} date - Date to format
   */
  formatDate: (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  /**
   * Get document status badge config
   * @param {string} status - Document status
   */
  getStatusBadge: (status) => {
    const config = {
      pending: {
        label: 'Pending',
        color: 'bg-slate-100 text-slate-700',
        icon: 'FiClock',
        borderColor: 'border-slate-200',
      },
      uploaded: {
        label: 'Uploaded',
        color: 'bg-blue-100 text-blue-700',
        icon: 'FiClock',
        borderColor: 'border-blue-200',
      },
      under_review: {
        label: 'Under Review',
        color: 'bg-purple-100 text-purple-700',
        icon: 'FiAlertCircle',
        borderColor: 'border-purple-200',
      },
      approved: {
        label: 'Approved',
        color: 'bg-emerald-100 text-emerald-700',
        icon: 'FiCheckCircle',
        borderColor: 'border-emerald-200',
      },
      rejected: {
        label: 'Rejected',
        color: 'bg-red-100 text-red-700',
        icon: 'FiXCircle',
        borderColor: 'border-red-200',
      },
      resubmit: {
        label: 'Resubmit Required',
        color: 'bg-orange-100 text-orange-700',
        icon: 'FiRefreshCw',
        borderColor: 'border-orange-200',
      },
    };
    return config[status] || config.pending;
  },

  /**
   * ✅ Check if document is multi-instance
   * @param {Object} doc - Document object
   */
  isMultiInstance: (doc) => {
    return doc?.isMultiInstance || false;
  },

  /**
   * ✅ Get instance count from service requirement
   * @param {Object} requirement - Service requirement object
   */
  getInstanceCount: (requirement) => {
    if (!requirement) return 0;
    if (requirement.isMultiInstance) {
      return requirement.defaultCount || 1;
    }
    return 1;
  },

  /**
   * ✅ Get all instances for a requirement
   * @param {Object} requirement - Service requirement object
   */
  getInstances: (requirement) => {
    if (!requirement || !requirement.isMultiInstance) {
      return [];
    }
    
    const count = requirement.defaultCount || 1;
    const role = requirement.instanceNaming || 'director';
    const roleMap = {
      director: 'Director',
      proprietor: 'Proprietor',
      partner: 'Partner',
      member: 'Member',
      family: 'Family Member',
      custom: 'Person',
    };
    const roleLabel = roleMap[role] || 'Person';
    const docLabel = requirement.docLabel || requirement.docType;
    
    const instances = [];
    for (let i = 1; i <= count; i++) {
      instances.push({
        index: i,
        label: `${roleLabel} ${i} ${docLabel}`,
        required: i <= (requirement.minCount || 1),
        fields: requirement.personFields || ['name', 'role'],
      });
    }
    return instances;
  },
};

export default documentApi;