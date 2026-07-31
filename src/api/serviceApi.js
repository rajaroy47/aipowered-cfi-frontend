// // src/api/serviceApi.js

// import api from './axios';

// export const serviceApi = {
//   getAll: (params) => api.get('/api/public/services', { params }),
  
//   getBySlug: (slug) => {
//     console.log('🔍 Fetching service by slug:', slug);
//     return api.get(`/api/public/services/${slug}`);
//   },
  
//   getFeatured: () => api.get('/api/public/services/featured'),
  
//   getPopular: () => api.get('/api/public/services/popular'),
  
//   getCategories: () => api.get('/api/public/services/categories'),
  
//   getPlans: (serviceId) => {
//     console.log('📡 Fetching plans for service ID:', serviceId);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     return api.get(`/api/service-plans/${serviceId}/formatted`);
//   },
// };


// src/api/serviceApi.js

// import api from './axios';

// export const serviceApi = {
//   // ==========================================================
//   // PUBLIC ROUTES (No authentication required)
//   // ==========================================================
  
//   // ✅ Get all services with pagination and filters
//   getAll: (params) => api.get('/api/services', { params }),
  
//   // ✅ Get single service by slug OR ID (backend handles both)
//   // Backend route: GET /api/services/:identifier
//   getService: (identifier) => {
//     console.log('🔍 Fetching service by identifier:', identifier);
    
//     if (!identifier || identifier === 'undefined' || identifier === 'null') {
//       console.error('❌ Invalid service identifier:', identifier);
//       return Promise.reject(new Error('Invalid service identifier'));
//     }
    
//     return api.get(`/api/services/${identifier}`);
//   },
  
//   // ✅ Get service by slug (explicit)
//   getBySlug: (slug) => {
//     console.log('🔍 Fetching service by slug:', slug);
//     return api.get(`/api/services/${slug}`);
//   },
  
//   // ✅ Get service by ID (explicit)
//   getById: (id) => {
//     console.log('🔍 Fetching service by ID:', id);
//     if (!id || id === 'undefined' || id === 'null') {
//       console.error('❌ Invalid service ID:', id);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     return api.get(`/api/services/${id}`);
//   },
  
//   // ✅ Get featured services
//   // Backend route: GET /api/services/featured
//   getFeatured: () => api.get('/api/services/featured'),
  
//   // ✅ Get popular services
//   // Backend route: GET /api/services/popular
//   getPopular: () => api.get('/api/services/popular'),
  
//   // ✅ Get all categories with counts
//   // Backend route: GET /api/services/categories
//   getCategories: () => api.get('/api/services/categories'),
  
//   // ✅ Get services by category
//   // Backend route: GET /api/services/category/:category
//   getByCategory: (category) => api.get(`/api/services/category/${category}`),
  
//   // ✅ Get services with required documents (for document upload)
//   // Backend route: GET /api/services/with-docs
//   getWithDocs: () => api.get('/api/services/with-docs'),
  
//   // ==========================================================
//   // SERVICE PLANS (Separate route)
//   // ==========================================================
  
//   // ✅ Get service plans
//   // Backend route: GET /api/service-plans/:serviceId/formatted
//   getPlans: (serviceId) => {
//     console.log('📡 Fetching plans for service ID:', serviceId);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     return api.get(`/api/service-plans/${serviceId}/formatted`);
//   },
  
//   // ==========================================================
//   // DOCUMENT MANAGEMENT ROUTES (Public - No Auth)
//   // ==========================================================
  
//   // ✅ Get required documents for a service with per-person config
//   // Backend route: GET /api/services/:serviceId/required-docs
//   getRequiredDocs: (serviceId) => {
//     console.log('📄 Fetching required docs for service:', serviceId);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     return api.get(`/api/services/${serviceId}/required-docs`);
//   },
  
//   // ==========================================================
//   // ADMIN DOCUMENT MANAGEMENT ROUTES (Requires Auth)
//   // ==========================================================
  
//   // ✅ Update entire required docs array (replace all)
//   // Backend route: PUT /api/services/:serviceId/required-docs
//   updateRequiredDocs: (serviceId, requiredDocs) => {
//     console.log('📝 Updating required docs for service:', serviceId);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     return api.put(`/api/services/${serviceId}/required-docs`, { requiredDocs });
//   },
  
//   // ✅ Add a single document with per-person config
//   // Backend route: POST /api/services/:serviceId/required-docs/add
//   addRequiredDoc: (serviceId, docConfig) => {
//     console.log('📄 Adding document to service:', serviceId, docConfig);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
    
//     // Support both string (legacy) and object (new) formats
//     if (typeof docConfig === 'string') {
//       // Legacy format: just the document key
//       return api.post(`/api/services/${serviceId}/required-docs/add`, { documentKey: docConfig });
//     }
    
//     // New format: full document config object
//     if (!docConfig.docKey) {
//       console.error('❌ Document key is required in config');
//       return Promise.reject(new Error('Document key is required'));
//     }
    
//     return api.post(`/api/services/${serviceId}/required-docs/add`, docConfig);
//   },
  
//   // ✅ Update a specific document's per-person config
//   // Backend route: PUT /api/services/:serviceId/required-docs/:docKey
//   updateRequiredDoc: (serviceId, docKey, config) => {
//     console.log('📝 Updating document config:', serviceId, docKey, config);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     if (!docKey) {
//       console.error('❌ Document key is required');
//       return Promise.reject(new Error('Document key is required'));
//     }
//     if (!config || typeof config !== 'object') {
//       console.error('❌ Config object is required');
//       return Promise.reject(new Error('Config object is required'));
//     }
//     return api.put(`/api/services/${serviceId}/required-docs/${docKey}`, config);
//   },
  
//   // ✅ Remove a single document from a service
//   // Backend route: DELETE /api/services/:serviceId/required-docs/remove/:documentKey
//   removeRequiredDoc: (serviceId, documentKey) => {
//     console.log('🗑️ Removing document from service:', serviceId, documentKey);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     if (!documentKey) {
//       console.error('❌ Document key is required');
//       return Promise.reject(new Error('Document key is required'));
//     }
//     return api.delete(`/api/services/${serviceId}/required-docs/remove/${documentKey}`);
//   },
  
//   // ✅ Update person count for a document
//   // Backend route: PUT /api/services/:serviceId/required-docs/:docKey/person-count
//   updatePersonCount: (serviceId, docKey, numberOfPersons) => {
//     console.log('👥 Updating person count:', serviceId, docKey, numberOfPersons);
//     if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
//       console.error('❌ Invalid service ID:', serviceId);
//       return Promise.reject(new Error('Invalid service ID'));
//     }
//     if (!docKey) {
//       console.error('❌ Document key is required');
//       return Promise.reject(new Error('Document key is required'));
//     }
//     if (typeof numberOfPersons !== 'number' || numberOfPersons < 1) {
//       console.error('❌ Number of persons must be a positive number');
//       return Promise.reject(new Error('Number of persons must be a positive number'));
//     }
//     return api.put(`/api/services/${serviceId}/required-docs/${docKey}/person-count`, { numberOfPersons });
//   },
  
//   // ==========================================================
//   // ADMIN BULK DOCUMENT OPERATIONS
//   // ==========================================================
  
//   // ✅ Bulk add document to multiple services with per-person config
//   // Backend route: POST /api/services/bulk/add-doc
//   bulkAddRequiredDocs: (serviceIds, docConfig) => {
//     console.log('📦 Bulk adding document to services:', serviceIds.length, docConfig);
//     if (!serviceIds || !Array.isArray(serviceIds) || serviceIds.length === 0) {
//       console.error('❌ serviceIds must be a non-empty array');
//       return Promise.reject(new Error('serviceIds must be a non-empty array'));
//     }
    
//     // Support both string (legacy) and object (new) formats
//     if (typeof docConfig === 'string') {
//       // Legacy format: just the document key
//       return api.post('/api/services/bulk/add-doc', { serviceIds, documentKey: docConfig });
//     }
    
//     // New format: full document config object
//     if (!docConfig.docKey) {
//       console.error('❌ Document key is required in config');
//       return Promise.reject(new Error('Document key is required'));
//     }
    
//     return api.post('/api/services/bulk/add-doc', { serviceIds, docConfig });
//   },
  
//   // ✅ Bulk remove document from multiple services
//   // Backend route: DELETE /api/services/bulk/remove-doc
//   bulkRemoveRequiredDocs: (serviceIds, documentKey) => {
//     console.log('📦 Bulk removing document from services:', serviceIds.length, documentKey);
//     if (!serviceIds || !Array.isArray(serviceIds) || serviceIds.length === 0) {
//       console.error('❌ serviceIds must be a non-empty array');
//       return Promise.reject(new Error('serviceIds must be a non-empty array'));
//     }
//     if (!documentKey) {
//       console.error('❌ Document key is required');
//       return Promise.reject(new Error('Document key is required'));
//     }
//     return api.delete('/api/services/bulk/remove-doc', { data: { serviceIds, documentKey } });
//   },
  
//   // ✅ Bulk update required docs for multiple services
//   // Backend route: PATCH /api/services/bulk/required-docs
//   bulkUpdateRequiredDocs: (updates) => {
//     console.log('📦 Bulk updating required docs for services:', updates.length);
//     if (!updates || !Array.isArray(updates) || updates.length === 0) {
//       console.error('❌ updates must be a non-empty array');
//       return Promise.reject(new Error('updates must be a non-empty array'));
//     }
//     return api.patch('/api/services/bulk/required-docs', { updates });
//   },
  
//   // ==========================================================
//   // DOCUMENT VALIDATION HELPERS
//   // ==========================================================
  
//   // ✅ Validate document config before sending to API
//   validateDocConfig: (config) => {
//     const errors = [];
    
//     if (!config.docKey) {
//       errors.push('Document key is required');
//     }
    
//     if (config.numberOfPersons && (config.numberOfPersons < 1 || config.numberOfPersons > 50)) {
//       errors.push('Number of persons must be between 1 and 50');
//     }
    
//     if (config.minPersons && config.maxPersons && config.minPersons > config.maxPersons) {
//       errors.push('Min persons cannot be greater than max persons');
//     }
    
//     if (config.numberOfPersons && config.minPersons && config.numberOfPersons < config.minPersons) {
//       errors.push(`Number of persons must be at least ${config.minPersons}`);
//     }
    
//     if (config.numberOfPersons && config.maxPersons && config.numberOfPersons > config.maxPersons) {
//       errors.push(`Number of persons must be at most ${config.maxPersons}`);
//     }
    
//     if (config.acceptedFormats && (!Array.isArray(config.acceptedFormats) || config.acceptedFormats.length === 0)) {
//       errors.push('At least one accepted format is required');
//     }
    
//     if (config.maxFileSize && (config.maxFileSize < 0.5 || config.maxFileSize > 50)) {
//       errors.push('Max file size must be between 0.5 and 50 MB');
//     }
    
//     return {
//       isValid: errors.length === 0,
//       errors,
//     };
//   },
// };

// // ==========================================================
// // DOCUMENT TYPE CONFIGURATION FOR FRONTEND
// // ==========================================================

// export const DOC_TYPE_CONFIG = {
//   aadhar_card: {
//     label: 'Aadhar Card',
//     icon: 'FiUser',
//     category: 'Identity Proof',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 10,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Government issued identity proof',
//   },
//   pan_card: {
//     label: 'PAN Card',
//     icon: 'FiFileText',
//     category: 'Identity Proof',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 10,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Permanent Account Number',
//   },
//   passport: {
//     label: 'Passport',
//     icon: 'FiUser',
//     category: 'Identity Proof',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 10,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Copy of passport (first and last page)',
//   },
//   gst_certificate: {
//     label: 'GST Certificate',
//     icon: 'FiShield',
//     category: 'Tax',
//     personType: 'Business',
//     defaultPersons: 1,
//     maxPersons: 5,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'GST registration certificate',
//   },
//   incorporation_certificate: {
//     label: 'Incorporation Certificate',
//     icon: 'FiAward',
//     category: 'Business',
//     personType: 'Business',
//     defaultPersons: 1,
//     maxPersons: 5,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Certificate of Incorporation',
//   },
//   company_registration: {
//     label: 'Company Registration',
//     icon: 'LuBuilding',
//     category: 'Business',
//     personType: 'Business',
//     defaultPersons: 1,
//     maxPersons: 5,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Company registration certificate',
//   },
//   address_proof: {
//     label: 'Address Proof',
//     icon: 'FiMapPin',
//     category: 'Address Proof',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 5,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Utility bill, rental agreement, or bank statement',
//   },
//   bank_statement: {
//     label: 'Bank Statement',
//     icon: 'FiFileText',
//     category: 'Financial',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 5,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Bank statement with address (not older than 3 months)',
//   },
//   income_tax_return: {
//     label: 'Income Tax Return',
//     icon: 'FiDollarSign',
//     category: 'Tax',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 5,
//     acceptedFormats: ['.pdf'],
//     maxSize: 5,
//     description: 'Latest ITR filed',
//   },
//   digital_signature: {
//     label: 'Digital Signature Certificate',
//     icon: 'FiShield',
//     category: 'Identity Proof',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 10,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Class 2 or Class 3 DSC',
//   },
//   // Add more document types as needed
// };

// // ==========================================================
// // HELPER FUNCTIONS
// // ==========================================================

// export const getDocInfo = (docKey) => {
//   return DOC_TYPE_CONFIG[docKey] || {
//     label: docKey.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
//     icon: 'FiFile',
//     category: 'Other',
//     personType: 'Individual',
//     defaultPersons: 1,
//     maxPersons: 10,
//     acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
//     maxSize: 5,
//     description: 'Custom document',
//   };
// };

// export const getDocCategories = () => {
//   const categories = new Set();
//   Object.values(DOC_TYPE_CONFIG).forEach(doc => {
//     if (doc.category) categories.add(doc.category);
//   });
//   return ['All Categories', ...Array.from(categories)];
// };

// // ==========================================================
// // EXPORT DEFAULT
// // ==========================================================

// export default serviceApi;

















// src/api/serviceApi.js

import api from './axios';

export const serviceApi = {
  // ==========================================================
  // PUBLIC ROUTES (No authentication required)
  // ==========================================================
  
  // ✅ Get all services with pagination and filters
  getAll: (params) => api.get('/api/services', { params }),
  
  // ✅ Get single service by slug OR ID (backend handles both)
  getService: (identifier) => {
    console.log('🔍 Fetching service by identifier:', identifier);
    
    if (!identifier || identifier === 'undefined' || identifier === 'null') {
      console.error('❌ Invalid service identifier:', identifier);
      return Promise.reject(new Error('Invalid service identifier'));
    }
    
    return api.get(`/api/services/${identifier}`);
  },
  
  // ✅ Get service by slug (explicit)
  getBySlug: (slug) => {
    console.log('🔍 Fetching service by slug:', slug);
    return api.get(`/api/services/${slug}`);
  },
  
  // ✅ Get service by ID (explicit)
  getById: (id) => {
    console.log('🔍 Fetching service by ID:', id);
    if (!id || id === 'undefined' || id === 'null') {
      console.error('❌ Invalid service ID:', id);
      return Promise.reject(new Error('Invalid service ID'));
    }
    return api.get(`/api/services/${id}`);
  },
  
  // ✅ Get featured services
  getFeatured: () => api.get('/api/services/featured'),
  
  // ✅ Get popular services
  getPopular: () => api.get('/api/services/popular'),
  
  // ✅ Get all categories with counts
  getCategories: () => api.get('/api/services/categories/list'),
  
  // ✅ Get services by category
  getByCategory: (category) => api.get(`/api/services/category/${category}`),
  
  // ✅ Get services with required documents (for document upload)
  getWithDocs: (params) => api.get('/api/services/with-docs', { params }),
  
  // ✅ Get all document types across services
  getAllDocumentTypes: () => api.get('/api/services/doc-types'),
  
  // ==========================================================
  // SERVICE PLANS
  // ==========================================================
  
  // ✅ Get service plans
  getPlans: (serviceId) => {
    console.log('📡 Fetching plans for service ID:', serviceId);
    if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
      console.error('❌ Invalid service ID:', serviceId);
      return Promise.reject(new Error('Invalid service ID'));
    }
    return api.get(`/api/service-plans/${serviceId}/formatted`);
  },
  
  // ==========================================================
  // ✅ REQUIRED DOCS MANAGEMENT (Multi-Instance Support)
  // ==========================================================
  
  /**
   * Get required documents for a service with multi-instance details
   * Backend route: GET /api/services/:serviceId/required-docs
   * @param {string} serviceId - Service ID
   */
  getRequiredDocs: (serviceId) => {
    console.log('📄 Fetching required docs for service:', serviceId);
    if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
      console.error('❌ Invalid service ID:', serviceId);
      return Promise.reject(new Error('Invalid service ID'));
    }
    return api.get(`/api/services/${serviceId}/required-docs`);
  },
  
  /**
   * Add a document to service required docs (supports multi-instance)
   * Backend route: POST /api/services/:serviceId/required-docs/add
   * @param {string} serviceId - Service ID
   * @param {Object} docConfig - Document config with multi-instance support
   */
  addRequiredDoc: (serviceId, docConfig) => {
    console.log('📄 Adding document to service:', serviceId, docConfig);
    if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
      console.error('❌ Invalid service ID:', serviceId);
      return Promise.reject(new Error('Invalid service ID'));
    }
    
    // Support both string (legacy) and object (new) formats
    if (typeof docConfig === 'string') {
      // Legacy format: just the document key
      return api.post(`/api/services/${serviceId}/required-docs/add`, { 
        docType: docConfig,
        label: docConfig.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        isMultiInstance: false,
        defaultCount: 1,
        maxCount: 1,
        minCount: 1,
        isRequired: true,
        instanceNaming: 'director',
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personFields: ['name', 'role'],
        displayConfig: {
          icon: 'FiFile',
          color: 'blue',
          showInChecklist: true,
        }
      });
    }
    
    // New format: full document config object with multi-instance support
    if (!docConfig.docType) {
      console.error('❌ Document type (docType) is required in config');
      return Promise.reject(new Error('Document type (docType) is required'));
    }
    
    // Validate multi-instance config
    if (docConfig.isMultiInstance) {
      if (docConfig.defaultCount && docConfig.defaultCount < (docConfig.minCount || 1)) {
        console.warn('⚠️ defaultCount should be >= minCount');
        docConfig.defaultCount = docConfig.minCount || 1;
      }
      if (docConfig.defaultCount && docConfig.defaultCount > (docConfig.maxCount || 10)) {
        console.warn('⚠️ defaultCount should be <= maxCount');
        docConfig.defaultCount = docConfig.maxCount || 10;
      }
    }
    
    return api.post(`/api/services/${serviceId}/required-docs/add`, docConfig);
  },
  
  /**
   * Update a specific document in required docs
   * Backend route: PUT /api/services/:serviceId/required-docs/:docType
   * @param {string} serviceId - Service ID
   * @param {string} docType - Document type to update
   * @param {Object} config - Fields to update
   */
  updateRequiredDoc: (serviceId, docType, config) => {
    console.log('📝 Updating document config:', serviceId, docType, config);
    if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
      console.error('❌ Invalid service ID:', serviceId);
      return Promise.reject(new Error('Invalid service ID'));
    }
    if (!docType) {
      console.error('❌ Document type is required');
      return Promise.reject(new Error('Document type is required'));
    }
    if (!config || typeof config !== 'object') {
      console.error('❌ Config object is required');
      return Promise.reject(new Error('Config object is required'));
    }
    return api.put(`/api/services/${serviceId}/required-docs/${docType}`, config);
  },
  
  /**
   * Remove a document from service required docs
   * Backend route: DELETE /api/services/:serviceId/required-docs/remove/:docType
   * @param {string} serviceId - Service ID
   * @param {string} docType - Document type to remove
   */
  removeRequiredDoc: (serviceId, docType) => {
    console.log('🗑️ Removing document from service:', serviceId, docType);
    if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
      console.error('❌ Invalid service ID:', serviceId);
      return Promise.reject(new Error('Invalid service ID'));
    }
    if (!docType) {
      console.error('❌ Document type is required');
      return Promise.reject(new Error('Document type is required'));
    }
    return api.delete(`/api/services/${serviceId}/required-docs/remove/${docType}`);
  },
  
  /**
   * Replace entire required docs array (bulk update)
   * Backend route: PUT /api/services/:serviceId/required-docs
   * @param {string} serviceId - Service ID
   * @param {Array} requiredDocs - Array of document configs
   */
  updateRequiredDocs: (serviceId, requiredDocs) => {
    console.log('📝 Updating required docs for service:', serviceId);
    if (!serviceId || serviceId === 'undefined' || serviceId === 'null') {
      console.error('❌ Invalid service ID:', serviceId);
      return Promise.reject(new Error('Invalid service ID'));
    }
    if (!requiredDocs || !Array.isArray(requiredDocs)) {
      console.error('❌ requiredDocs must be an array');
      return Promise.reject(new Error('requiredDocs must be an array'));
    }
    return api.put(`/api/services/${serviceId}/required-docs`, { requiredDocs });
  },
  
  // ==========================================================
  // ✅ BULK DOCUMENT OPERATIONS
  // ==========================================================
  
  /**
   * Bulk add document to multiple services with multi-instance config
   * Backend route: POST /api/services/bulk/add-doc
   * @param {Array} serviceIds - Array of service IDs
   * @param {Object} docConfig - Document config with multi-instance support
   */
  bulkAddRequiredDocs: (serviceIds, docConfig) => {
    console.log('📦 Bulk adding document to services:', serviceIds.length, docConfig);
    if (!serviceIds || !Array.isArray(serviceIds) || serviceIds.length === 0) {
      console.error('❌ serviceIds must be a non-empty array');
      return Promise.reject(new Error('serviceIds must be a non-empty array'));
    }
    
    // Support both string (legacy) and object (new) formats
    if (typeof docConfig === 'string') {
      // Legacy format: just the document key
      return api.post('/api/services/bulk/add-doc', { 
        serviceIds, 
        docData: {
          docType: docConfig,
          label: docConfig.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          isMultiInstance: false,
          defaultCount: 1,
          maxCount: 1,
          minCount: 1,
        }
      });
    }
    
    // New format: full document config object
    if (!docConfig.docType) {
      console.error('❌ Document type (docType) is required in config');
      return Promise.reject(new Error('Document type (docType) is required'));
    }
    
    return api.post('/api/services/bulk/add-doc', { serviceIds, docData: docConfig });
  },
  
  /**
   * Bulk remove document from multiple services
   * Backend route: DELETE /api/services/bulk/remove-doc
   * @param {Array} serviceIds - Array of service IDs
   * @param {string} docType - Document type to remove
   */
  bulkRemoveRequiredDocs: (serviceIds, docType) => {
    console.log('📦 Bulk removing document from services:', serviceIds.length, docType);
    if (!serviceIds || !Array.isArray(serviceIds) || serviceIds.length === 0) {
      console.error('❌ serviceIds must be a non-empty array');
      return Promise.reject(new Error('serviceIds must be a non-empty array'));
    }
    if (!docType) {
      console.error('❌ Document type is required');
      return Promise.reject(new Error('Document type is required'));
    }
    return api.delete('/api/services/bulk/remove-doc', { data: { serviceIds, docType } });
  },
  
  /**
   * Bulk update required docs for multiple services
   * Backend route: PATCH /api/services/bulk/required-docs
   * @param {Array} updates - Array of { serviceId, requiredDocs }
   */
  bulkUpdateRequiredDocs: (updates) => {
    console.log('📦 Bulk updating required docs for services:', updates.length);
    if (!updates || !Array.isArray(updates) || updates.length === 0) {
      console.error('❌ updates must be a non-empty array');
      return Promise.reject(new Error('updates must be a non-empty array'));
    }
    return api.patch('/api/services/bulk/required-docs', { updates });
  },
  
  // ==========================================================
  // ADMIN CRUD OPERATIONS
  // ==========================================================






  // src/api/serviceApi.js - Add these methods inside the serviceApi object

// ==========================================================
// ✅ CATEGORY ORDER FUNCTIONS
// ==========================================================

/**
 * Get all categories with their services sorted by order
 * Backend route: GET /api/services/categories/with-order
 * @returns {Promise} Categories with services sorted by categoryOrder and service order
 */
getCategoriesWithOrder: () => {
  console.log('📂 Fetching categories with order');
  return api.get('/api/services/categories/with-order');
},

/**
 * Get services grouped by category with order
 * Backend route: GET /api/services/grouped-by-category
 * @returns {Promise} Services grouped by category, sorted by order within each category
 */
getServicesGroupedByCategory: () => {
  console.log('📂 Fetching services grouped by category');
  return api.get('/api/services/grouped-by-category');
},

/**
 * Update category order (Admin only)
 * Backend route: PUT /api/services/categories/order
 * @param {Array} categories - Array of {category: string, order: number}
 * @returns {Promise} Update result
 */
updateCategoryOrder: (categories) => {
  console.log('🔄 Updating category order:', categories);
  return api.put('/api/services/categories/order', { categories });
},

/**
 * Update a single service's order within its category (Admin only)
 * Backend route: PUT /api/services/order
 * @param {string} serviceId - Service ID
 * @param {number} order - New order number
 * @returns {Promise} Updated service
 */
updateServiceOrder: (serviceId, order) => {
  console.log('🔄 Updating service order:', serviceId, order);
  return api.put('/api/services/order', { serviceId, order });
},

/**
 * Bulk update service orders (Admin only)
 * Backend route: PUT /api/services/bulk-order
 * @param {Array} services - Array of {_id: string, order: number}
 * @returns {Promise} Bulk update result
 */
bulkUpdateServiceOrders: (services) => {
  console.log('📦 Bulk updating service orders:', services);
  return api.put('/api/services/bulk-order', { services });
},

/**
 * Reorder all services within a specific category (Admin only)
 * Backend route: PUT /api/services/category/reorder
 * @param {string} category - Category name
 * @param {Array} serviceOrders - Array of {_id: string, order: number}
 * @returns {Promise} Reorder result
 */
reorderServicesInCategory: (category, serviceOrders) => {
  console.log('🔄 Reordering services in category:', category, serviceOrders);
  return api.put('/api/services/category/reorder', { category, serviceOrders });
},







  
  // ✅ Create service
  createService: (data) => {
    console.log('📝 Creating service:', data.name);
    return api.post('/api/services/', data);
  },
  
  // ✅ Update service
  updateService: (id, data) => {
    console.log('📝 Updating service:', id);
    return api.put(`/api/services/${id}`, data);
  },
  
  // ✅ Delete service (soft delete)
  deleteService: (id) => {
    console.log('🗑️ Deleting service:', id);
    return api.delete(`/api/services/${id}`);
  },
  
  // ✅ Permanently delete service (hard delete)
  permanentlyDeleteService: (id) => {
    console.log('🔥 Permanently deleting service:', id);
    return api.delete(`/api/services/${id}/permanent`);
  },
  
  // ✅ Restore service
  restoreService: (id) => {
    console.log('♻️ Restoring service:', id);
    return api.post(`/api/services/${id}/restore`);
  },
  
  // ✅ Duplicate service
  duplicateService: (id) => {
    console.log('📋 Duplicating service:', id);
    return api.post(`/api/services/${id}/duplicate`);
  },
  
  // ✅ Bulk update service status
  bulkUpdateStatus: (data) => {
    console.log('📦 Bulk updating service status:', data);
    return api.patch('/api/services/bulk/status', data);
  },
  
  // ✅ Bulk delete services
  bulkDeleteServices: (data) => {
    console.log('📦 Bulk deleting services:', data);
    return api.delete('/api/services/bulk', { data });
  },
  
  // ==========================================================
  // SECTION MANAGEMENT
  // ==========================================================
  
  addSection: (id, data) => {
    console.log('📝 Adding section to service:', id);
    return api.post(`/api/services/${id}/sections`, data);
  },
  
  updateSection: (id, sectionId, data) => {
    console.log('📝 Updating section:', sectionId);
    return api.put(`/api/services/${id}/sections/${sectionId}`, data);
  },
  
  deleteSection: (id, sectionId) => {
    console.log('🗑️ Deleting section:', sectionId);
    return api.delete(`/api/services/${id}/sections/${sectionId}`);
  },
  
  reorderSections: (id, data) => {
    console.log('🔄 Reordering sections for service:', id);
    return api.put(`/api/services/${id}/sections/reorder`, data);
  },
  
  // ==========================================================
  // SIDEBAR MANAGEMENT
  // ==========================================================
  
  addSidebarCard: (id, data) => {
    console.log('📝 Adding sidebar card to service:', id);
    return api.post(`/api/services/${id}/sidebar`, data);
  },
  
  updateSidebarCard: (id, cardId, data) => {
    console.log('📝 Updating sidebar card:', cardId);
    return api.put(`/api/services/${id}/sidebar/${cardId}`, data);
  },
  
  deleteSidebarCard: (id, cardId) => {
    console.log('🗑️ Deleting sidebar card:', cardId);
    return api.delete(`/api/services/${id}/sidebar/${cardId}`);
  },
  
  // ==========================================================
  // IMAGE MANAGEMENT
  // ==========================================================
  
  uploadImage: (id, data) => {
    console.log('📤 Uploading image for service:', id);
    return api.post(`/api/services/${id}/upload-image`, data);
  },
  
  deleteImage: (id, data) => {
    console.log('🗑️ Deleting image from service:', id);
    return api.delete(`/api/services/${id}/image`, { data });
  },
  
  // ==========================================================
  // ✅ DOCUMENT VALIDATION HELPERS
  // ==========================================================
  
  /**
   * Validate document config before sending to API
   * @param {Object} config - Document config to validate
   * @returns {Object} { isValid, errors }
   */
  validateDocConfig: (config) => {
    const errors = [];
    
    if (!config.docType) {
      errors.push('Document type (docType) is required');
    }
    
    if (config.isMultiInstance) {
      if (config.defaultCount && config.defaultCount < (config.minCount || 1)) {
        errors.push(`Default count (${config.defaultCount}) cannot be less than min count (${config.minCount || 1})`);
      }
      if (config.defaultCount && config.defaultCount > (config.maxCount || 10)) {
        errors.push(`Default count (${config.defaultCount}) cannot be greater than max count (${config.maxCount || 10})`);
      }
      if (config.minCount && config.maxCount && config.minCount > config.maxCount) {
        errors.push('Min count cannot be greater than max count');
      }
      if (config.defaultCount && config.maxCount && config.defaultCount > config.maxCount) {
        errors.push('Default count cannot be greater than max count');
      }
    }
    
    if (config.acceptedFormats && (!Array.isArray(config.acceptedFormats) || config.acceptedFormats.length === 0)) {
      errors.push('At least one accepted format is required');
    }
    
    if (config.maxSize && (config.maxSize < 0.5 || config.maxSize > 50)) {
      errors.push('Max file size must be between 0.5 and 50 MB');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
    };
  },
  
  /**
   * Get default document config for a doc type
   * @param {string} docType - Document type
   * @param {Object} overrides - Override defaults
   * @returns {Object} Default config
   */
  getDefaultDocConfig: (docType, overrides = {}) => {
    const defaults = {
      docType: docType,
      label: docType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      description: `Upload ${docType.replace(/_/g, ' ')}`,
      isMultiInstance: false,
      defaultCount: 1,
      maxCount: 1,
      minCount: 1,
      isRequired: true,
      instanceNaming: 'director',
      instanceLabelTemplate: '{{role}} {{index}} {{docLabel}}',
      personFields: ['name', 'role'],
      acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
      maxSize: 5,
      displayConfig: {
        icon: 'FiFile',
        color: 'blue',
        showInChecklist: true,
      },
      metadata: {},
    };
    
    // If it's a multi-instance document, adjust defaults
    if (overrides.isMultiInstance) {
      defaults.maxCount = 10;
      defaults.instanceNaming = 'director';
    }
    
    return { ...defaults, ...overrides };
  },
};

// ==========================================================
// ✅ DOCUMENT TYPE CONFIGURATION FOR FRONTEND
// ==========================================================

export const DOC_TYPE_CONFIG = {
  aadhar_card: {
    label: 'Aadhar Card',
    icon: 'FiUser',
    category: 'Identity Proof',
    personType: 'Individual',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Government issued identity proof',
    personFields: ['name', 'email', 'phone', 'role', 'dateOfBirth'],
  },
  pan_card: {
    label: 'PAN Card',
    icon: 'FiFileText',
    category: 'Identity Proof',
    personType: 'Individual',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Permanent Account Number',
    personFields: ['name', 'pan'],
  },
  passport: {
    label: 'Passport',
    icon: 'FiUser',
    category: 'Identity Proof',
    personType: 'Individual',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Copy of passport (first and last page)',
    personFields: ['name', 'passportNumber'],
  },
  gst_certificate: {
    label: 'GST Certificate',
    icon: 'FiShield',
    category: 'Tax',
    personType: 'Business',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'GST registration certificate',
    personFields: [],
  },
  incorporation_certificate: {
    label: 'Incorporation Certificate',
    icon: 'FiAward',
    category: 'Business',
    personType: 'Business',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Certificate of Incorporation',
    personFields: [],
  },
  company_registration: {
    label: 'Company Registration',
    icon: 'FiBuilding',
    category: 'Business',
    personType: 'Business',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Company registration certificate',
    personFields: [],
  },
  address_proof: {
    label: 'Address Proof',
    icon: 'FiMapPin',
    category: 'Address Proof',
    personType: 'Individual',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Utility bill, rental agreement, or bank statement',
    personFields: ['address'],
  },
  bank_statement: {
    label: 'Bank Statement',
    icon: 'FiFileText',
    category: 'Financial',
    personType: 'Individual',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Bank statement with address (not older than 3 months)',
    personFields: ['accountNumber'],
  },
  income_tax_return: {
    label: 'Income Tax Return',
    icon: 'FiDollarSign',
    category: 'Tax',
    personType: 'Individual',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    description: 'Latest ITR filed',
    personFields: ['financialYear'],
  },
  family_declaration: {
    label: 'Family Declaration',
    icon: 'FiUsers',
    category: 'Personal',
    personType: 'Family',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'family',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    description: 'Family member declaration form',
    personFields: ['name', 'relationship', 'age', 'occupation'],
  },
  digital_signature: {
    label: 'Digital Signature Certificate',
    icon: 'FiShield',
    category: 'Identity Proof',
    personType: 'Individual',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Class 2 or Class 3 DSC',
    personFields: ['name', 'dscNumber'],
  },
};

// ==========================================================
// ✅ HELPER FUNCTIONS
// ==========================================================

/**
 * Get document info by doc type
 * @param {string} docType - Document type
 * @returns {Object} Document config
 */
export const getDocInfo = (docType) => {
  return DOC_TYPE_CONFIG[docType] || {
    label: docType.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
    icon: 'FiFile',
    category: 'Other',
    personType: 'Individual',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    description: 'Custom document',
    personFields: ['name'],
  };
};

/**
 * Get all document categories
 * @returns {Array} Unique categories
 */
export const getDocCategories = () => {
  const categories = new Set();
  Object.values(DOC_TYPE_CONFIG).forEach(doc => {
    if (doc.category) categories.add(doc.category);
  });
  return ['All Categories', ...Array.from(categories)];
};

/**
 * Get documents by category
 * @param {string} category - Category name
 * @returns {Array} Documents in category
 */
export const getDocsByCategory = (category) => {
  if (!category || category === 'All Categories') {
    return Object.keys(DOC_TYPE_CONFIG);
  }
  return Object.keys(DOC_TYPE_CONFIG).filter(key => 
    DOC_TYPE_CONFIG[key].category === category
  );
};

/**
 * Check if document supports multi-instance
 * @param {string} docType - Document type
 * @returns {boolean}
 */
export const isMultiInstanceDoc = (docType) => {
  return DOC_TYPE_CONFIG[docType]?.isMultiInstance || false;
};

/**
 * Get instance role for a document
 * @param {string} docType - Document type
 * @returns {string} Role name (director, proprietor, etc.)
 */
export const getInstanceRole = (docType) => {
  return DOC_TYPE_CONFIG[docType]?.instanceNaming || 'director';
};

/**
 * Generate instance label
 * @param {string} docType - Document type
 * @param {number} index - Instance index
 * @param {string} role - Role override
 * @returns {string} Instance label
 */
export const generateInstanceLabel = (docType, index, role = null) => {
  const config = getDocInfo(docType);
  const roleMap = {
    director: 'Director',
    proprietor: 'Proprietor',
    partner: 'Partner',
    member: 'Member',
    family: 'Family Member',
    custom: 'Person',
  };
  const roleLabel = role || roleMap[config.instanceNaming] || 'Person';
  return `${roleLabel} ${index} ${config.label}`;
};

// ==========================================================
// EXPORT DEFAULT
// ==========================================================

export default serviceApi;