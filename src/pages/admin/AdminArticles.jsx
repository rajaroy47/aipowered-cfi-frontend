// src/pages/admin/AdminArticles.jsx

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus,
  FiSearch,
  FiEdit,
  FiTrash2,
  FiRefreshCw,
  FiCalendar,
  FiUser,
  FiTag,
  FiStar,
  FiChevronDown,
  FiChevronUp,
  FiArrowLeft,
  FiSave,
  FiX,
  FiClock,
  FiCheckCircle,
  FiInfo,
  FiBookOpen,
  FiFileText,
  FiGrid,
  FiList,
  FiArchive,
  FiZap,
  FiEye as FiEyeIcon,
  FiImage,
  FiLink,
  FiLoader,
  FiFilter,
  FiAlertCircle,
  FiEyeOff,
  FiPlusCircle,
} from 'react-icons/fi';
import { BsStarFill, BsLightningFill } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { adminApi } from '../../api/adminApi';
import RichTextEditor from '../../components/editor/RichTextEditor';
import toast from 'react-hot-toast';
import DeleteModal from '../../components/admin/DeleteModal';

// ==========================================================
// CONFIGURATION
// ==========================================================

const CATEGORIES = [
  'Technology', 'Business', 'Health', 'Lifestyle', 'Education',
  'Finance', 'Marketing', 'Design', 'Development', 'Productivity',
  'News', 'Tutorial', 'Case Study', 'Interview', 'Opinion',
  'Review', 'Other'
];

const STATUSES = [
  { value: 'all', label: 'All Articles', icon: FiFileText, color: 'slate' },
  { value: 'published', label: 'Published', icon: FiCheckCircle, color: 'emerald' },
  { value: 'draft', label: 'Drafts', icon: FiEdit, color: 'amber' },
  { value: 'archived', label: 'Archived', icon: FiArchive, color: 'purple' },
  { value: 'scheduled', label: 'Scheduled', icon: FiClock, color: 'blue' },
];

// ==========================================================
// STATUS BADGE COMPONENT
// ==========================================================

const StatusBadge = ({ status }) => {
  const statusMap = {
    draft: { label: 'Draft', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    published: { label: 'Published', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    archived: { label: 'Archived', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    scheduled: { label: 'Scheduled', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  };

  const s = statusMap[status] || statusMap.draft;
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${s.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === 'published' ? 'bg-emerald-500' :
        status === 'draft' ? 'bg-slate-500' :
        status === 'archived' ? 'bg-amber-500' :
        'bg-blue-500'
      }`} />
      {s.label}
    </span>
  );
};

// ==========================================================
// STAT CARD COMPONENT
// ==========================================================

const StatCard = ({ label, value, icon: Icon, color, subtitle, onClick, isActive }) => {
  const colors = {
    blue: 'bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-600 hover:bg-emerald-100',
    amber: 'bg-amber-50 border-amber-200 text-amber-600 hover:bg-amber-100',
    purple: 'bg-purple-50 border-purple-200 text-purple-600 hover:bg-purple-100',
    slate: 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onClick}
      className={`border rounded-xl p-4 ${colors[color]} text-center transition-all cursor-pointer hover:shadow-md ${
        isActive ? 'ring-2 ring-offset-1 ring-' + color + '-400 shadow-md' : ''
      }`}
    >
      <div className="flex items-center justify-center gap-2 mb-1">
        <Icon className="w-4 h-4" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      {subtitle && <p className="text-[10px] opacity-70 mt-0.5">{subtitle}</p>}
    </motion.div>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminArticles = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeStatus, setActiveStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [expandedArticles, setExpandedArticles] = useState({});
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    draft: 0,
    archived: 0,
    scheduled: 0,
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featuredImage: '',
    images: [],
    category: '',
    tags: [],
    status: 'draft',
    scheduledFor: '',
    isFeatured: false,
    isPremium: false,
    metaTitle: '',
    metaDescription: '',
    metaKeywords: [],
    canonicalUrl: '',
    ogImage: '',
    relatedArticles: [],
  });

  // ==========================================================
  // FETCH DATA
  // ==========================================================

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true);
      const response = await adminApi.getArticles({ 
        limit: 100,
        includeDrafts: 'true',
      });
      
      let articlesData = [];
      if (response?.data?.data?.articles) {
        articlesData = response.data.data.articles;
      } else if (response?.data?.data) {
        articlesData = response.data.data;
      } else if (Array.isArray(response)) {
        articlesData = response;
      }
      
      setArticles(articlesData || []);
      
      // Calculate stats
      const total = articlesData.length;
      const published = articlesData.filter(a => a.status === 'published').length;
      const draft = articlesData.filter(a => a.status === 'draft').length;
      const archived = articlesData.filter(a => a.status === 'archived').length;
      const scheduled = articlesData.filter(a => a.status === 'scheduled').length;
      setStats({ total, published, draft, archived, scheduled });
      
      // Auto-expand all articles
      const expanded = {};
      articlesData.forEach((_, idx) => {
        expanded[idx] = false;
      });
      setExpandedArticles(expanded);
      
    } catch (error) {
      console.error('Error fetching articles:', error);
      toast.error('Failed to fetch articles');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  // ==========================================================
  // VALIDATION
  // ==========================================================

  const validateForm = () => {
    const errors = {};
    
    if (!formData.title || formData.title.trim() === '') {
      errors.title = 'Title is required';
    }
    
    if (!formData.content || formData.content.trim() === '') {
      errors.content = 'Content is required';
    }
    
    if (!formData.category || formData.category.trim() === '') {
      errors.category = 'Category is required';
    }
    
    if (!formData.featuredImage || formData.featuredImage.trim() === '') {
      errors.featuredImage = 'Featured image URL is required';
    }
    
    // Auto-generate slug if not provided
    if (!formData.slug || formData.slug.trim() === '') {
      const generatedSlug = formData.title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .substring(0, 100);
      setFormData(prev => ({ ...prev, slug: generatedSlug }));
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ==========================================================
  // CRUD OPERATIONS
  // ==========================================================

  const handleCreate = async () => {
    try {
      if (!validateForm()) {
        toast.error('Please fix all validation errors');
        return;
      }

      setIsSubmitting(true);
      setSaving(true);
      
      const data = {
        title: formData.title.trim(),
        slug: formData.slug.trim() || formData.title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-'),
        content: formData.content,
        category: formData.category,
        featuredImage: formData.featuredImage.trim(),
        excerpt: formData.excerpt?.trim() || '',
        images: formData.images || [],
        tags: Array.isArray(formData.tags) ? formData.tags : formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        status: formData.status || 'draft',
        scheduledFor: formData.scheduledFor || '',
        isFeatured: formData.isFeatured || false,
        isPremium: formData.isPremium || false,
        metaTitle: formData.metaTitle || '',
        metaDescription: formData.metaDescription || '',
        metaKeywords: Array.isArray(formData.metaKeywords) ? formData.metaKeywords : formData.metaKeywords.split(',').map(k => k.trim()).filter(Boolean),
        canonicalUrl: formData.canonicalUrl || '',
        ogImage: formData.ogImage || formData.featuredImage || '',
        relatedArticles: Array.isArray(formData.relatedArticles) ? formData.relatedArticles : formData.relatedArticles.split(',').map(id => id.trim()).filter(Boolean),
      };
      
      await adminApi.createArticle(data);
      toast.success('Article created successfully');
      resetForm();
      setIsCreating(false);
      await fetchArticles();
      
    } catch (error) {
      console.error('Create error:', error);
      const errorMessage = error.response?.data?.message || 'Failed to create article';
      toast.error(errorMessage);
      
      if (error.response?.data?.errors) {
        const serverErrors = error.response.data.errors;
        setValidationErrors(serverErrors);
      }
    } finally {
      setSaving(false);
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async () => {
    try {
      if (!validateForm()) {
        toast.error('Please fix all validation errors');
        return;
      }

      setIsSubmitting(true);
      setSaving(true);
      
      const data = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        content: formData.content,
        category: formData.category,
        featuredImage: formData.featuredImage.trim(),
        excerpt: formData.excerpt?.trim() || '',
        images: formData.images || [],
        tags: Array.isArray(formData.tags) ? formData.tags : formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        status: formData.status || 'draft',
        scheduledFor: formData.scheduledFor || '',
        isFeatured: formData.isFeatured || false,
        isPremium: formData.isPremium || false,
        metaTitle: formData.metaTitle || '',
        metaDescription: formData.metaDescription || '',
        metaKeywords: Array.isArray(formData.metaKeywords) ? formData.metaKeywords : formData.metaKeywords.split(',').map(k => k.trim()).filter(Boolean),
        canonicalUrl: formData.canonicalUrl || '',
        ogImage: formData.ogImage || formData.featuredImage || '',
        relatedArticles: Array.isArray(formData.relatedArticles) ? formData.relatedArticles : formData.relatedArticles.split(',').map(id => id.trim()).filter(Boolean),
      };
      
      await adminApi.updateArticle(editingArticle._id, data);
      toast.success('Article updated successfully');
      resetForm();
      setEditingArticle(null);
      setIsCreating(false);
      await fetchArticles();
      
    } catch (error) {
      console.error('Update error:', error);
      const errorMessage = error.response?.data?.message || 'Failed to update article';
      toast.error(errorMessage);
      
      if (error.response?.data?.errors) {
        const serverErrors = error.response.data.errors;
        setValidationErrors(serverErrors);
      }
    } finally {
      setSaving(false);
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    try {
      await adminApi.deleteArticle(selectedArticle._id);
      toast.success('Article deleted successfully');
      setShowDeleteModal(false);
      await fetchArticles();
    } catch (error) {
      toast.error('Failed to delete article');
    }
  };

  const handlePublish = async (article) => {
    try {
      await adminApi.updateArticle(article._id, { status: 'published' });
      toast.success('Article published successfully');
      await fetchArticles();
    } catch (error) {
      toast.error('Failed to publish article');
    }
  };

  const handleArchive = async (article) => {
    try {
      await adminApi.updateArticle(article._id, { status: 'archived' });
      toast.success('Article archived successfully');
      await fetchArticles();
    } catch (error) {
      toast.error('Failed to archive article');
    }
  };

  const handleUnarchive = async (article) => {
    try {
      await adminApi.updateArticle(article._id, { status: 'draft' });
      toast.success('Article restored from archive');
      await fetchArticles();
    } catch (error) {
      toast.error('Failed to restore article');
    }
  };

  // ==========================================================
  // FORM HANDLING
  // ==========================================================

  const resetForm = () => {
    setFormData({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      featuredImage: '',
      images: [],
      category: '',
      tags: [],
      status: 'draft',
      scheduledFor: '',
      isFeatured: false,
      isPremium: false,
      metaTitle: '',
      metaDescription: '',
      metaKeywords: [],
      canonicalUrl: '',
      ogImage: '',
      relatedArticles: [],
    });
    setValidationErrors({});
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setIsCreating(true);
    
    setFormData({
      title: article.title || '',
      slug: article.slug || '',
      excerpt: article.excerpt || '',
      content: article.content || '',
      featuredImage: article.featuredImage || '',
      images: article.images || [],
      category: article.category || '',
      tags: article.tags || [],
      status: article.status || 'draft',
      scheduledFor: article.scheduledFor ? new Date(article.scheduledFor).toISOString().slice(0, 16) : '',
      isFeatured: article.isFeatured || false,
      isPremium: article.isPremium || false,
      metaTitle: article.metaTitle || '',
      metaDescription: article.metaDescription || '',
      metaKeywords: article.metaKeywords || [],
      canonicalUrl: article.canonicalUrl || '',
      ogImage: article.ogImage || '',
      relatedArticles: article.relatedArticles || [],
    });
    setValidationErrors({});
  };

  const handleFormChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (validationErrors[field]) {
      setValidationErrors({ ...validationErrors, [field]: '' });
    }
  };

  const toggleExpand = (index) => {
    setExpandedArticles({ ...expandedArticles, [index]: !expandedArticles[index] });
  };

  const handleTitleChange = (value) => {
    const slug = value
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 100);
    setFormData({ ...formData, title: value, slug });
  };

  // ==========================================================
  // FILTERING
  // ==========================================================

  const getFilteredArticles = () => {
    let filtered = articles;
    
    // Filter by status
    if (activeStatus !== 'all') {
      filtered = filtered.filter(a => a.status === activeStatus);
    }
    
    // Filter by category
    if (filterCategory) {
      filtered = filtered.filter(a => a.category === filterCategory);
    }
    
    // Filter by search
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(a => 
        a.title?.toLowerCase().includes(searchLower) ||
        a.excerpt?.toLowerCase().includes(searchLower) ||
        a.category?.toLowerCase().includes(searchLower) ||
        a.tags?.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }
    
    return filtered;
  };

  const filteredArticles = getFilteredArticles();

  // ==========================================================
  // RENDER CREATE/EDIT VIEW
  // ==========================================================

  if (isCreating || editingArticle) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingArticle(null);
                  resetForm();
                }}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-2 transition-colors group"
              >
                <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                Back to Articles
              </button>
              <h1 className="text-2xl font-bold text-slate-900">
                {editingArticle ? 'Edit Article' : 'Create New Article'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {editingArticle ? 'Update article content and settings' : 'Write and publish your article'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingArticle(null);
                  resetForm();
                }}
                className="px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={editingArticle ? handleUpdate : handleCreate}
                disabled={saving || isSubmitting}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50"
              >
                {saving || isSubmitting ? (
                  <>
                    <FiLoader className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FiSave className="w-4 h-4" />
                    {editingArticle ? 'Update Article' : 'Create Article'}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Validation Errors Summary */}
          {Object.keys(validationErrors).length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <FiAlertCircle className="text-red-500 text-lg mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800">Please fix the following errors:</p>
                  <ul className="list-disc list-inside text-sm text-red-700 mt-1">
                    {Object.entries(validationErrors).map(([field, message]) => (
                      message && <li key={field}>{field}: {message}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Form - Same as before but keep it clean */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="xl:col-span-2 space-y-6">
              {/* Title */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    validationErrors.title ? 'border-red-500' : 'border-slate-200'
                  }`}
                  placeholder="Enter article title"
                />
                {validationErrors.title && (
                  <p className="text-xs text-red-500 mt-1">{validationErrors.title}</p>
                )}
              </div>

              {/* Slug */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Slug (URL)
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-400">/blog/</span>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => handleFormChange('slug', e.target.value)}
                    className={`flex-1 px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      validationErrors.slug ? 'border-red-500' : 'border-slate-200'
                    }`}
                    placeholder="article-slug"
                  />
                </div>
                {validationErrors.slug && (
                  <p className="text-xs text-red-500 mt-1">{validationErrors.slug}</p>
                )}
                <p className="text-xs text-slate-400 mt-1">Auto-generated from title if left empty</p>
              </div>

              {/* Content */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Content *
                </label>
                <RichTextEditor
                  value={formData.content}
                  onChange={(content) => handleFormChange('content', content)}
                  placeholder="Write your article content here..."
                  minHeight={400}
                  enableFullscreen={true}
                  enablePreview={true}
                  enableImageUpload={true}
                  enableLink={true}
                />
                {validationErrors.content && (
                  <p className="text-xs text-red-500 mt-1">{validationErrors.content}</p>
                )}
              </div>

              {/* Excerpt */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Excerpt / Summary
                </label>
                <textarea
                  value={formData.excerpt}
                  onChange={(e) => handleFormChange('excerpt', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                  placeholder="Brief summary of the article (max 500 characters)"
                  maxLength={500}
                />
                <div className="text-xs text-slate-400 mt-1 text-right">
                  {formData.excerpt?.length || 0}/500
                </div>
              </div>
            </div>

            {/* Sidebar - Same as before */}
            <div className="xl:col-span-1 space-y-6">
              {/* Status & Meta */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-semibold text-slate-800">Status & Meta</h3>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleFormChange('status', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {STATUSES.filter(s => s.value !== 'all').map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                {formData.status === 'scheduled' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Schedule For
                    </label>
                    <input
                      type="datetime-local"
                      value={formData.scheduledFor}
                      onChange={(e) => handleFormChange('scheduledFor', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}

                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => handleFormChange('isFeatured', e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <FiStar className="w-4 h-4 text-amber-500" />
                    Featured
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={formData.isPremium}
                      onChange={(e) => handleFormChange('isPremium', e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <FiZap className="w-4 h-4 text-amber-500" />
                    Premium
                  </label>
                </div>
              </div>

              {/* Category & Tags */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-semibold text-slate-800">Category & Tags</h3>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleFormChange('category', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      validationErrors.category ? 'border-red-500' : 'border-slate-200'
                    }`}
                  >
                    <option value="">Select Category</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                  {validationErrors.category && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.category}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={Array.isArray(formData.tags) ? formData.tags.join(', ') : formData.tags}
                    onChange={(e) => handleFormChange('tags', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="react, javascript, web development"
                  />
                </div>
              </div>

              {/* Images */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-semibold text-slate-800">Images</h3>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Featured Image URL *
                  </label>
                  <input
                    type="url"
                    value={formData.featuredImage}
                    onChange={(e) => handleFormChange('featuredImage', e.target.value)}
                    className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      validationErrors.featuredImage ? 'border-red-500' : 'border-slate-200'
                    }`}
                    placeholder="https://example.com/image.jpg"
                  />
                  {validationErrors.featuredImage && (
                    <p className="text-xs text-red-500 mt-1">{validationErrors.featuredImage}</p>
                  )}
                  {formData.featuredImage && (
                    <div className="mt-2 rounded-lg overflow-hidden border border-slate-200">
                      <img
                        src={formData.featuredImage}
                        alt="Featured"
                        className="w-full h-32 object-cover"
                        onError={(e) => e.target.src = 'https://placehold.co/600x400?text=Invalid+Image'}
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    OG Image (Social Share)
                  </label>
                  <input
                    type="url"
                    value={formData.ogImage}
                    onChange={(e) => handleFormChange('ogImage', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/og-image.jpg"
                  />
                  {formData.ogImage && (
                    <div className="mt-2 rounded-lg overflow-hidden border border-slate-200">
                      <img
                        src={formData.ogImage}
                        alt="OG Image"
                        className="w-full h-24 object-cover"
                        onError={(e) => e.target.src = 'https://placehold.co/600x400?text=Invalid+Image'}
                      />
                    </div>
                  )}
                  {!formData.ogImage && formData.featuredImage && (
                    <p className="text-xs text-slate-400 mt-1">Using featured image as OG image</p>
                  )}
                </div>
              </div>

              {/* SEO */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-semibold text-slate-800">SEO</h3>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Meta Title (max 60 chars)
                  </label>
                  <input
                    type="text"
                    value={formData.metaTitle}
                    onChange={(e) => handleFormChange('metaTitle', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="SEO optimized title"
                    maxLength={60}
                  />
                  <div className="text-xs text-slate-400 mt-1 text-right">
                    {formData.metaTitle?.length || 0}/60
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Meta Description (max 160 chars)
                  </label>
                  <textarea
                    value={formData.metaDescription}
                    onChange={(e) => handleFormChange('metaDescription', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder="SEO optimized description"
                    maxLength={160}
                  />
                  <div className="text-xs text-slate-400 mt-1 text-right">
                    {formData.metaDescription?.length || 0}/160
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Meta Keywords (comma separated)
                  </label>
                  <input
                    type="text"
                    value={Array.isArray(formData.metaKeywords) ? formData.metaKeywords.join(', ') : formData.metaKeywords}
                    onChange={(e) => handleFormChange('metaKeywords', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="keyword1, keyword2, keyword3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Canonical URL
                  </label>
                  <input
                    type="url"
                    value={formData.canonicalUrl}
                    onChange={(e) => handleFormChange('canonicalUrl', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="https://example.com/canonical-url"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  // ==========================================================
  // LIST VIEW
  // ==========================================================

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiBookOpen className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Articles</h1>
                <p className="text-sm text-slate-500">
                  Manage your blog articles and content • {stats.total} total
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                resetForm();
                setEditingArticle(null);
                setIsCreating(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all"
            >
              <FiPlus className="w-4 h-4" />
              New Article
            </button>
            <button
              onClick={fetchArticles}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-sm disabled:opacity-50"
            >
              <FiLoader className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Loading...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <StatCard 
            label="Total" 
            value={stats.total} 
            icon={FiFileText} 
            color="slate"
            onClick={() => setActiveStatus('all')}
            isActive={activeStatus === 'all'}
            subtitle={`${stats.published} published`}
          />
          <StatCard 
            label="Published" 
            value={stats.published} 
            icon={FiCheckCircle} 
            color="emerald"
            onClick={() => setActiveStatus('published')}
            isActive={activeStatus === 'published'}
          />
          <StatCard 
            label="Drafts" 
            value={stats.draft} 
            icon={FiEdit} 
            color="amber"
            onClick={() => setActiveStatus('draft')}
            isActive={activeStatus === 'draft'}
          />
          <StatCard 
            label="Archived" 
            value={stats.archived} 
            icon={FiArchive} 
            color="purple"
            onClick={() => setActiveStatus('archived')}
            isActive={activeStatus === 'archived'}
          />
          <StatCard 
            label="Scheduled" 
            value={stats.scheduled} 
            icon={FiClock} 
            color="blue"
            onClick={() => setActiveStatus('scheduled')}
            isActive={activeStatus === 'scheduled'}
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="flex-1 min-w-[200px]">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search articles by title, excerpt, category or tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <div className="flex border border-slate-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2.5 transition-colors ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
              title="List View"
            >
              <FiList className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2.5 transition-colors ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
              title="Grid View"
            >
              <FiGrid className="w-4 h-4" />
            </button>
          </div>

          {activeStatus !== 'all' && (
            <button
              onClick={() => setActiveStatus('all')}
              className="flex items-center gap-1.5 px-3 py-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all text-sm"
            >
              <FiX className="w-3 h-3" />
              Clear Filter
            </button>
          )}
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
          {STATUSES.map((status) => {
            const Icon = status.icon;
            const count = stats[status.value] || 0;
            const isActive = activeStatus === status.value;
            
            return (
              <button
                key={status.value}
                onClick={() => setActiveStatus(status.value)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? `bg-${status.color}-100 text-${status.color}-700 ring-2 ring-${status.color}-300`
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {status.label}
                {count > 0 && (
                  <span className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold ${
                    isActive ? `bg-${status.color}-200 text-${status.color}-800` : 'bg-slate-200 text-slate-600'
                  }`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Articles List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse">
                <div className="flex items-start gap-4">
                  <div className="w-24 h-24 bg-slate-200 rounded-xl flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3 mt-2"></div>
                    <div className="flex gap-2 mt-3">
                      <div className="h-6 bg-slate-200 rounded w-16"></div>
                      <div className="h-6 bg-slate-200 rounded w-16"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              {activeStatus !== 'all' ? (
                <FiEyeOff className="w-8 h-8 text-slate-300" />
              ) : (
                <FiBookOpen className="w-8 h-8 text-slate-300" />
              )}
            </div>
            <h3 className="text-lg font-semibold text-slate-800">
              {activeStatus !== 'all' 
                ? `No ${activeStatus} articles found`
                : 'No articles found'}
            </h3>
            <p className="text-slate-500 mt-1">
              {activeStatus !== 'all'
                ? `You don't have any ${activeStatus} articles yet`
                : 'Create your first article to get started'}
            </p>
            <button
              onClick={() => {
                resetForm();
                setEditingArticle(null);
                setIsCreating(true);
              }}
              className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium"
            >
              {activeStatus !== 'all' ? `Create ${activeStatus} Article` : 'Create Article'}
            </button>
          </div>
        ) : viewMode === 'list' ? (
          <div className="space-y-4">
            {filteredArticles.map((article, index) => (
              <motion.div
                key={article._id || index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-slate-200 hover:shadow-md transition-all overflow-hidden"
              >
                <div
                  className="flex items-start gap-4 p-4 cursor-pointer hover:bg-slate-50/50 transition-colors"
                  onClick={() => toggleExpand(index)}
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                    <img
                      src={article.featuredImage || 'https://placehold.co/200x200?text=No+Image'}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      onError={(e) => e.target.src = 'https://placehold.co/200x200?text=No+Image'}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-slate-800 truncate">
                            {article.title}
                          </h3>
                          {article.isFeatured && (
                            <BsStarFill className="w-3 h-3 text-amber-500 flex-shrink-0" />
                          )}
                          {article.isPremium && (
                            <BsLightningFill className="w-3 h-3 text-amber-500 flex-shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs text-slate-400 flex-wrap">
                          <span className="flex items-center gap-1">
                            <FiCalendar className="w-3 h-3" />
                            {new Date(article.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiUser className="w-3 h-3" />
                            {article.author?.firstName || 'Unknown'}
                          </span>
                          <span className="flex items-center gap-1">
                            <FiTag className="w-3 h-3" />
                            {article.category}
                          </span>
                          {article.readingTime > 0 && (
                            <span className="flex items-center gap-1">
                              <FiClock className="w-3 h-3" />
                              {article.readingTime} min read
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StatusBadge status={article.status} />
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleEdit(article)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                            title="Edit"
                          >
                            <FiEdit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedArticle(article);
                              setShowDeleteModal(true);
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                            title="Delete"
                          >
                            <FiTrash2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => toggleExpand(index)}
                            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition-all"
                          >
                            {expandedArticles[index] ? (
                              <FiChevronUp className="w-4 h-4" />
                            ) : (
                              <FiChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                    {article.excerpt && (
                      <p className="text-sm text-slate-500 mt-1 line-clamp-2">{article.excerpt}</p>
                    )}
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedArticles[index] && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 border-t border-slate-100">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          <div>
                            <span className="text-xs text-slate-400">Views</span>
                            <p className="font-semibold text-slate-800">{article.views || 0}</p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Likes</span>
                            <p className="font-semibold text-slate-800">{article.likes || 0}</p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Shares</span>
                            <p className="font-semibold text-slate-800">{article.shares || 0}</p>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400">Reading Time</span>
                            <p className="font-semibold text-slate-800">{article.readingTime || 0} min</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {article.tags?.map((tag, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {article.status === 'draft' && (
                            <button
                              onClick={() => handlePublish(article)}
                              className="px-3 py-1.5 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-all"
                            >
                              Publish Now
                            </button>
                          )}
                          {article.status === 'published' && (
                            <button
                              onClick={() => handleArchive(article)}
                              className="px-3 py-1.5 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 transition-all"
                            >
                              Archive
                            </button>
                          )}
                          {article.status === 'archived' && (
                            <button
                              onClick={() => handleUnarchive(article)}
                              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-all"
                            >
                              Restore to Draft
                            </button>
                          )}
                          {article.status === 'scheduled' && (
                            <>
                              <button
                                onClick={() => handlePublish(article)}
                                className="px-3 py-1.5 bg-emerald-600 text-white text-sm rounded-lg hover:bg-emerald-700 transition-all"
                              >
                                Publish Now
                              </button>
                              <button
                                onClick={() => handleArchive(article)}
                                className="px-3 py-1.5 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 transition-all"
                              >
                                Archive
                              </button>
                            </>
                          )}
                          <Link
                            to={`/blog/${article.slug}`}
                            target="_blank"
                            className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-all"
                          >
                            View
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        ) : (
          // Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredArticles.map((article) => (
              <motion.div
                key={article._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-md transition-all group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.featuredImage || 'https://placehold.co/400x300?text=No+Image'}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => e.target.src = 'https://placehold.co/400x300?text=No+Image'}
                  />
                  <div className="absolute top-2 right-2">
                    <StatusBadge status={article.status} />
                  </div>
                  {article.isFeatured && (
                    <div className="absolute top-2 left-2">
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-500 text-white text-xs font-bold rounded-full">
                        <BsStarFill className="w-3 h-3" />
                        Featured
                      </span>
                    </div>
                  )}
                  {article.isPremium && (
                    <div className="absolute bottom-2 left-2">
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-500 text-white text-xs font-bold rounded-full">
                        <BsLightningFill className="w-3 h-3" />
                        Premium
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-800 line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mt-1">{article.excerpt}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <FiCalendar className="w-3 h-3" />
                      {new Date(article.createdAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiTag className="w-3 h-3" />
                      {article.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => handleEdit(article)}
                      className="flex-1 px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded-lg hover:bg-blue-100 transition-all flex items-center justify-center gap-1"
                    >
                      <FiEdit className="w-3 h-3" />
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        setSelectedArticle(article);
                        setShowDeleteModal(true);
                      }}
                      className="px-3 py-1.5 bg-red-50 text-red-600 text-sm rounded-lg hover:bg-red-100 transition-all flex items-center justify-center gap-1"
                    >
                      <FiTrash2 className="w-3 h-3" />
                    </button>
                    <Link
                      to={`/blog/${article.slug}`}
                      target="_blank"
                      className="px-3 py-1.5 bg-slate-50 text-slate-600 text-sm rounded-lg hover:bg-slate-100 transition-all flex items-center justify-center gap-1"
                    >
                      <FiEyeIcon className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Delete Modal */}
        <DeleteModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
          title="Delete Article"
          message={`Are you sure you want to delete "${selectedArticle?.title}"? This action cannot be undone.`}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminArticles;