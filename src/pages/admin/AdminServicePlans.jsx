// src/pages/admin/AdminServicePlans.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiEdit, 
  FiTrash2, 
  FiRefreshCw, 
  FiPlus, 
  FiSearch,
  FiDollarSign,
  FiCheck,
  FiX,
  FiStar,
  FiZap,
  FiSave,
  FiXCircle,
  FiEye,
  FiEyeOff,
  FiChevronDown,
  FiChevronUp,
  FiArrowLeft,
  FiCalendar,
  FiUsers,
  FiAward,
  FiCopy,
  FiClock,
  FiBox,
  FiTag,
  FiTrendingUp,
  FiHeart,
  FiShield,
  FiLayers,
  FiInfo,
  FiAlertCircle,
  FiPackage,
  FiCheckCircle
} from 'react-icons/fi';
import { BsLightningFill, BsRocket, BsStarFill } from 'react-icons/bs';
import { LuCrown } from "react-icons/lu";

import AdminLayout from './AdminLayout';
import DeleteModal from '../../components/admin/DeleteModal';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// PLAN CONFIGURATION
// ==========================================================

const PLAN_TIERS = [
  { 
    key: 'basic', 
    label: 'Basic', 
    icon: FiStar, 
    color: 'slate',
    gradient: 'from-slate-400 to-slate-500',
    description: 'Essential features for getting started'
  },
  { 
    key: 'standard', 
    label: 'Standard', 
    icon: FiTrendingUp, 
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
    description: 'Most popular plan with advanced features'
  },
  { 
    key: 'premium', 
    label: 'Premium', 
    icon: LuCrown, 
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    description: 'Complete solution with all features'
  },
  { 
    key: 'enterprise', 
    label: 'Enterprise', 
    icon: FiShield, 
    color: 'purple',
    gradient: 'from-purple-500 to-indigo-600',
    description: 'Custom solutions for large organizations'
  }
];

const getPlanColors = (key) => {
  const colors = {
    basic: 'from-slate-400 to-slate-500',
    standard: 'from-blue-500 to-blue-600',
    premium: 'from-amber-500 to-orange-500',
    enterprise: 'from-purple-500 to-indigo-600'
  };
  return colors[key] || 'from-slate-400 to-slate-500';
};

const getPlanIcon = (key) => {
  const icons = {
    basic: FiStar,
    standard: FiTrendingUp,
    premium: LuCrown,
    enterprise: FiShield
  };
  return icons[key] || FiStar;
};

const getPlanBadge = (key) => {
  const badges = {
    basic: 'Essential',
    standard: 'Popular',
    premium: 'Best Value',
    enterprise: 'Enterprise'
  };
  return badges[key] || key;
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminServicePlans = () => {
  const [plans, setPlans] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [expandedPlans, setExpandedPlans] = useState({});
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('plans');
  const [showInactive, setShowInactive] = useState(false);
  const [filterCategory, setFilterCategory] = useState('');
  const [categories, setCategories] = useState([]);
  
  // Form state for create/edit
  const [formData, setFormData] = useState({
    serviceId: '',
    plans: {},
    planOrder: ['basic', 'standard', 'premium']
  });

  useEffect(() => {
    fetchPlans();
    fetchServices();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getServicePlans({ limit: 100 });
      
      let plansData = [];
      if (response?.data?.data) {
        plansData = response.data.data;
      } else if (response?.data) {
        plansData = response.data;
      } else if (Array.isArray(response)) {
        plansData = response;
      }
      
      setPlans(plansData || []);
      
      // Auto-expand all plans
      const expanded = {};
      (plansData || []).forEach((plan, idx) => {
        expanded[idx] = true;
      });
      setExpandedPlans(expanded);
      
    } catch (error) {
      console.error('Error fetching plans:', error);
      showToast.error('Failed to fetch service plans');
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await adminApi.getServices({ limit: 100 });
      let servicesData = [];
      if (response?.data?.data) {
        servicesData = response.data.data;
      } else if (response?.data) {
        servicesData = response.data;
      } else if (Array.isArray(response)) {
        servicesData = response;
      }
      setServices(servicesData || []);
      
      // Extract categories
      const cats = [...new Set(servicesData.map(s => s.category).filter(Boolean))];
      setCategories(cats);
    } catch (error) {
      console.error('Error fetching services:', error);
      setServices([]);
    }
  };

  const handleDelete = async () => {
    try {
      await adminApi.deleteServicePlan(selectedPlan.serviceId);
      showToast.success('Service plan deleted successfully');
      fetchPlans();
      setShowDeleteModal(false);
    } catch (error) {
      showToast.error('Failed to delete service plan');
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      if (!formData.serviceId) {
        showToast.error('Please select a service');
        return;
      }

      const cleanPlans = {};
      const planKeys = formData.planOrder || ['basic', 'standard', 'premium'];
      
      planKeys.forEach(key => {
        const plan = formData.plans[key];
        if (plan && plan.price && parseFloat(plan.price) > 0) {
          cleanPlans[key] = {
            name: plan.name || key.charAt(0).toUpperCase() + key.slice(1),
            price: parseFloat(plan.price),
            discount: parseFloat(plan.discount) || 0,
            finalPrice: parseFloat(plan.finalPrice) || parseFloat(plan.price),
            features: (plan.features || []).filter(f => f && f.trim() !== ''),
            isRecommended: plan.isRecommended || false,
            isPopular: plan.isPopular || false,
            isAllIncluded: plan.isAllIncluded || false,
            description: plan.description || '',
            badge: plan.badge || '',
            isActive: plan.isActive !== false,
            order: plan.order || 0
          };
        }
      });

      if (Object.keys(cleanPlans).length === 0) {
        showToast.error('Please add at least one plan with price');
        return;
      }

      const serviceId = typeof formData.serviceId === 'object' 
        ? formData.serviceId._id || formData.serviceId.id 
        : formData.serviceId;

      const data = {
        serviceId: serviceId,
        plans: cleanPlans,
        planOrder: Object.keys(cleanPlans)
      };

      if (editingPlan) {
        await adminApi.updateServicePlan(serviceId, data);
        showToast.success('Service plan updated successfully');
      } else {
        await adminApi.createServicePlan(data);
        showToast.success('Service plan created successfully');
      }
      
      setEditingPlan(null);
      setIsCreating(false);
      resetForm();
      fetchPlans();
      
    } catch (error) {
      console.error('Save error:', error);
      showToast.error(error.response?.data?.message || 'Failed to save service plan');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    setIsCreating(true);
    
    const serviceId = plan.serviceId?._id || plan.serviceId || '';
    const planKeys = plan.planOrder || Object.keys(plan.plans || {});
    const formPlans = {};
    
    planKeys.forEach(key => {
      const p = plan.plans?.get ? plan.plans.get(key) : plan.plans?.[key];
      if (p) {
        formPlans[key] = {
          name: p.name || key.charAt(0).toUpperCase() + key.slice(1),
          price: p.price || '',
          discount: p.discount || 0,
          finalPrice: p.finalPrice || p.price || 0,
          features: p.features || [],
          isRecommended: p.isRecommended || false,
          isPopular: p.isPopular || false,
          isAllIncluded: p.isAllIncluded || false,
          description: p.description || '',
          badge: p.badge || '',
          isActive: p.isActive !== false,
          order: p.order || 0
        };
      }
    });
    
    setFormData({
      serviceId: serviceId,
      plans: formPlans,
      planOrder: plan.planOrder || ['basic', 'standard', 'premium']
    });
  };

  const resetForm = () => {
    const defaultPlans = {};
    ['basic', 'standard', 'premium'].forEach(key => {
      defaultPlans[key] = {
        name: key.charAt(0).toUpperCase() + key.slice(1),
        price: '',
        discount: '0',
        finalPrice: '',
        features: [],
        isRecommended: false,
        isPopular: false,
        isAllIncluded: false,
        description: '',
        badge: '',
        isActive: true,
        order: 0
      };
    });
    
    setFormData({
      serviceId: '',
      plans: defaultPlans,
      planOrder: ['basic', 'standard', 'premium']
    });
  };

  const updatePlanField = (planKey, field, value) => {
    setFormData({
      ...formData,
      plans: {
        ...formData.plans,
        [planKey]: {
          ...formData.plans[planKey],
          [field]: value
        }
      }
    });
  };

  const addFeature = (planKey) => {
    const features = [...(formData.plans[planKey]?.features || []), ''];
    updatePlanField(planKey, 'features', features);
  };

  const updateFeature = (planKey, index, value) => {
    const features = [...(formData.plans[planKey]?.features || [])];
    features[index] = value;
    updatePlanField(planKey, 'features', features);
  };

  const removeFeature = (planKey, index) => {
    const features = (formData.plans[planKey]?.features || []).filter((_, i) => i !== index);
    updatePlanField(planKey, 'features', features);
  };

  const togglePlanExpand = (index) => {
    setExpandedPlans({ ...expandedPlans, [index]: !expandedPlans[index] });
  };

  const filteredPlans = (plans || []).filter(plan => {
    const serviceName = plan.serviceId?.name || '';
    const category = plan.serviceId?.category || '';
    const matchesSearch = serviceName.toLowerCase().includes(search.toLowerCase()) ||
                         category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !filterCategory || category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  // ==========================================================
  // PLAN CARD COMPONENT
  // ==========================================================
  const PlanCard = ({ plan, index }) => {
    const planKeys = plan.planOrder || Object.keys(plan.plans || {});
    const isExpanded = expandedPlans[index] !== false;
    const hasPlans = planKeys.length > 0;
    const isActive = plan.isActive !== false;

    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white rounded-2xl border transition-all hover:shadow-md ${
          isActive ? 'border-slate-200' : 'border-slate-200 opacity-70'
        }`}
      >
        {/* Header */}
        <div 
          className="flex items-center justify-between p-5 bg-gradient-to-r from-slate-50 to-white cursor-pointer hover:from-slate-100 hover:to-slate-50 transition-all rounded-t-2xl"
          onClick={() => togglePlanExpand(index)}
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <button className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
              {isExpanded ? <FiChevronUp className="w-5 h-5" /> : <FiChevronDown className="w-5 h-5" />}
            </button>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm flex-shrink-0">
                  <FiPackage className="text-white text-sm" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-base truncate">
                    {plan.serviceId?.name || 'Unknown Service'}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${
                      isActive 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {isActive ? <FiCheck className="w-3 h-3" /> : <FiXCircle className="w-3 h-3" />}
                      {isActive ? 'Active' : 'Inactive'}
                    </span>
                    <span className="text-xs text-slate-400">
                      {planKeys.length} plan{planKeys.length > 1 ? 's' : ''}
                    </span>
                    {plan.serviceId?.category && (
                      <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                        {plan.serviceId.category}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => handleEdit(plan)}
              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
              title="Edit Plan"
            >
              <FiEdit className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setSelectedPlan(plan);
                setShowDeleteModal(true);
              }}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              title="Delete Plan"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <AnimatePresence>
          {isExpanded && hasPlans && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="p-5 pt-3 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {planKeys.map((key) => {
                    const p = plan.plans?.get ? plan.plans.get(key) : plan.plans?.[key];
                    if (!p) return null;
                    
                    const Icon = getPlanIcon(key);
                    const colors = getPlanColors(key);
                    const badge = getPlanBadge(key);
                    const isPopular = p.isRecommended || p.isPopular;
                    
                    return (
                      <motion.div
                        key={key}
                        whileHover={{ y: -2 }}
                        className={`relative bg-gradient-to-br ${colors} rounded-xl p-4 text-white shadow-lg`}
                      >
                        {isPopular && (
                          <div className="absolute -top-2 -right-2">
                            <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-400 text-amber-900 text-[8px] font-bold rounded-full shadow-lg">
                              <BsLightningFill className="w-2.5 h-2.5" />
                              POPULAR
                            </span>
                          </div>
                        )}
                        
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <Icon className="w-4 h-4 text-white/80" />
                              <h4 className="font-bold text-white capitalize text-sm">
                                {key}
                              </h4>
                            </div>
                            <span className="text-[10px] text-white/70">{badge}</span>
                          </div>
                          {p.isAllIncluded && (
                            <span className="px-1.5 py-0.5 bg-white/20 text-[8px] font-bold rounded-full">
                              ALL IN
                            </span>
                          )}
                        </div>
                        
                        <div className="mb-2">
                          <span className="text-2xl font-bold">₹{p.finalPrice || p.price}</span>
                          {p.discount > 0 && (
                            <>
                              <span className="ml-1.5 text-xs text-white/60 line-through">₹{p.price}</span>
                              <span className="ml-1.5 text-[10px] bg-emerald-400/30 text-emerald-100 px-1.5 py-0.5 rounded-full">
                                Save ₹{p.discount}
                              </span>
                            </>
                          )}
                        </div>

                        {p.description && (
                          <p className="text-xs text-white/80 mb-2 line-clamp-2">{p.description}</p>
                        )}

                        {(p.features || []).length > 0 && (
                          <div className="space-y-1">
                            {(p.features || []).slice(0, 3).map((feature, idx) => (
                              <div key={idx} className="flex items-center gap-1.5 text-[10px] text-white/90">
                                <FiCheck className="w-3 h-3 text-white/60 flex-shrink-0" />
                                <span className="truncate">{feature}</span>
                              </div>
                            ))}
                            {(p.features || []).length > 3 && (
                              <p className="text-[10px] text-white/60">+{(p.features || []).length - 3} more</p>
                            )}
                          </div>
                        )}

                        {p.badge && (
                          <span className="inline-block mt-2 text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full">
                            {p.badge}
                          </span>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  // ==========================================================
  // EDITOR VIEW
  // ==========================================================
  if (isCreating || editingPlan) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingPlan(null);
                  resetForm();
                }}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-2 transition-colors group"
              >
                <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                Back to Service Plans
              </button>
              <h1 className="text-2xl font-bold text-slate-900">
                {editingPlan ? 'Edit Service Plan' : 'Create Service Plan'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {editingPlan ? 'Update service plan details' : 'Add a new service plan'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingPlan(null);
                  resetForm();
                }}
                className="px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50"
              >
                <FiSave className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Plan'}
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-slate-200">
            <div className="flex gap-1 overflow-x-auto">
              {[
                { id: 'plans', label: 'Plan Details', icon: FiDollarSign },
                { id: 'features', label: 'Features', icon: FiCheck },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all border-b-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            {activeTab === 'plans' && (
              <div className="space-y-6">
                {/* Service Selection */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Select Service *
                  </label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={!!editingPlan}
                  >
                    <option value="">Select a service</option>
                    {services.map(service => (
                      <option key={service._id} value={service._id}>
                        {service.name} ({service.category || 'Uncategorized'})
                      </option>
                    ))}
                  </select>
                  {editingPlan && (
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <FiInfo className="w-3 h-3" />
                      Service cannot be changed when editing
                    </p>
                  )}
                </div>

                {/* Plan Tiers */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {['basic', 'standard', 'premium', 'enterprise'].filter(key => {
                    // Show enterprise only if it exists or in create mode
                    return key !== 'enterprise' || formData.plans[key] || !editingPlan;
                  }).map((key) => {
                    const plan = formData.plans[key] || {
                      name: key.charAt(0).toUpperCase() + key.slice(1),
                      price: '',
                      discount: '0',
                      finalPrice: '',
                      features: [],
                      isRecommended: false,
                      isPopular: false,
                      isAllIncluded: false,
                      description: '',
                      badge: '',
                      isActive: true,
                      order: 0
                    };
                    const colors = getPlanColors(key);
                    const Icon = getPlanIcon(key);
                    
                    return (
                      <div key={key} className={`border-2 rounded-xl p-4 transition-all ${
                        plan.isActive !== false ? 'border-slate-200' : 'border-slate-200 opacity-60'
                      } hover:shadow-md`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${colors} flex items-center justify-center`}>
                              <Icon className="text-white text-sm" />
                            </div>
                            <h3 className="font-semibold text-slate-800 capitalize">{key}</h3>
                          </div>
                          <label className="flex items-center gap-1 text-xs">
                            <input
                              type="checkbox"
                              checked={plan.isActive !== false}
                              onChange={(e) => updatePlanField(key, 'isActive', e.target.checked)}
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            />
                            Active
                          </label>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Plan Name</label>
                            <input
                              type="text"
                              value={plan.name || ''}
                              onChange={(e) => updatePlanField(key, 'name', e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)} Plan`}
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-xs font-medium text-slate-500 mb-1">Price (₹)</label>
                              <input
                                type="number"
                                value={plan.price || ''}
                                onChange={(e) => updatePlanField(key, 'price', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="0"
                                min="0"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-slate-500 mb-1">Discount (₹)</label>
                              <input
                                type="number"
                                value={plan.discount || 0}
                                onChange={(e) => updatePlanField(key, 'discount', e.target.value)}
                                className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="0"
                                min="0"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
                            <input
                              type="text"
                              value={plan.description || ''}
                              onChange={(e) => updatePlanField(key, 'description', e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="Brief plan description"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Badge</label>
                            <input
                              type="text"
                              value={plan.badge || ''}
                              onChange={(e) => updatePlanField(key, 'badge', e.target.value)}
                              className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              placeholder="e.g., Best Value"
                            />
                          </div>

                          <div className="flex flex-wrap gap-3">
                            <label className="flex items-center gap-1 text-xs">
                              <input
                                type="checkbox"
                                checked={plan.isRecommended || false}
                                onChange={(e) => updatePlanField(key, 'isRecommended', e.target.checked)}
                                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                              />
                              <FiStar className="w-3 h-3 text-amber-500" />
                              Recommended
                            </label>
                            <label className="flex items-center gap-1 text-xs">
                              <input
                                type="checkbox"
                                checked={plan.isPopular || false}
                                onChange={(e) => updatePlanField(key, 'isPopular', e.target.checked)}
                                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                              />
                              <FiHeart className="w-3 h-3 text-red-500" />
                              Popular
                            </label>
                            <label className="flex items-center gap-1 text-xs">
                              <input
                                type="checkbox"
                                checked={plan.isAllIncluded || false}
                                onChange={(e) => updatePlanField(key, 'isAllIncluded', e.target.checked)}
                                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                              />
                              <FiZap className="w-3 h-3 text-amber-500" />
                              All Included
                            </label>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
                  <FiInfo className="text-blue-500 text-lg mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-800">Add Features for Each Plan</p>
                    <p className="text-sm text-blue-600">Features will be displayed on the checkout page for customers to compare.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['basic', 'standard', 'premium', 'enterprise'].filter(key => {
                    return key !== 'enterprise' || formData.plans[key] || !editingPlan;
                  }).map((key) => {
                    const plan = formData.plans[key] || { features: [], isRecommended: false };
                    
                    return (
                      <div key={key} className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-all">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-slate-800 capitalize flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${plan.isRecommended ? 'bg-amber-500' : 'bg-slate-300'}`} />
                            {key.charAt(0).toUpperCase() + key.slice(1)} Plan
                            {plan.isRecommended && (
                              <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                <FiStar className="w-3 h-3" />
                                Popular
                              </span>
                            )}
                          </h4>
                          <span className="text-xs text-slate-400">{plan.features?.length || 0} features</span>
                        </div>
                        
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                          {(plan.features || []).map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 group">
                              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                                <FiCheck className="w-3 h-3 text-emerald-600" />
                              </div>
                              <input
                                type="text"
                                value={feature}
                                onChange={(e) => updateFeature(key, idx, e.target.value)}
                                className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                placeholder={`Feature ${idx + 1}`}
                              />
                              <button
                                onClick={() => removeFeature(key, idx)}
                                className="p-1 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                              >
                                <FiX className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                        
                        <button
                          onClick={() => addFeature(key)}
                          className="mt-3 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-all"
                        >
                          <FiPlus className="w-4 h-4" />
                          Add Feature
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <FiDollarSign className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Service Plans</h1>
                <p className="text-sm text-slate-500">
                  Manage pricing plans for all services • {filteredPlans.length} plans
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                resetForm();
                setEditingPlan(null);
                setIsCreating(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all"
            >
              <FiPlus className="w-4 h-4" />
              Add Plan
            </button>
            <button
              onClick={fetchPlans}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow"
            >
              <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label="Total Plans" value={plans.length} icon={FiPackage} color="blue" />
          <StatCard label="Active" value={plans.filter(p => p.isActive !== false).length} icon={FiCheckCircle} color="emerald" />
          <StatCard label="Inactive" value={plans.filter(p => p.isActive === false).length} icon={FiXCircle} color="red" />
          <StatCard label="Services" value={services.length} icon={FiBox} color="purple" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by service name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          {categories.length > 0 && (
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          )}
        </div>

        {/* Plans List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/4 mt-2"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
                    <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4">
                  {[...Array(3)].map((_, j) => (
                    <div key={j} className="h-32 bg-slate-200 rounded-xl"></div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : filteredPlans.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <FiDollarSign className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">No service plans found</h3>
            <p className="text-slate-500 mt-1">Create your first service plan to get started</p>
            <button
              onClick={() => {
                resetForm();
                setEditingPlan(null);
                setIsCreating(true);
              }}
              className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-medium"
            >
              Create Plan
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPlans.map((plan, index) => (
              <PlanCard key={plan._id || index} plan={plan} index={index} />
            ))}
          </div>
        )}

        {/* Delete Modal */}
        <DeleteModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
          title="Delete Service Plan"
          message={`Are you sure you want to delete the service plan for "${selectedPlan?.serviceId?.name}"?`}
        />
      </div>
    </AdminLayout>
  );
};

// ==========================================================
// STAT CARD COMPONENT
// ==========================================================

const StatCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors[color]} border rounded-xl p-3 text-center transition-all hover:shadow-sm`}
    >
      <div className="flex items-center justify-center gap-1.5">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="text-lg font-bold mt-0.5">{value}</p>
    </motion.div>
  );
};

export default AdminServicePlans;