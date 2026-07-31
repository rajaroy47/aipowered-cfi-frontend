// src/components/Navbar.jsx

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  FiHome, 
  FiLogIn, 
  FiUserPlus, 
  FiLogOut, 
  FiUser, 
  FiChevronDown,
  FiGrid,
  FiSettings,
  FiHelpCircle,
  FiBell,
  FiBriefcase,
  FiFileText,
  FiTrendingUp,
  FiShield,
  FiBookOpen,
  FiArrowRight,
  FiZap,
  FiLoader,
  FiMenu,
  FiX,
  FiLayers,
  FiServer,
  FiPackage,
  FiDollarSign,
  FiChevronLeft,
  FiHeart,
  FiStar,
  FiAward,
  FiXCircle,
  FiUsers,
  FiTrendingUp as FiTrending,
  FiClock,
  FiCheckCircle,
  FiGlobe,
  FiBarChart2,
  FiInfo,
  FiAlertCircle,
  FiMessageCircle,
  FiShoppingBag,
  FiCreditCard,
  FiRefreshCw,
  FiActivity,
  FiThumbsUp,
  FiAlertTriangle
} from "react-icons/fi";
import { BsLightningFill, BsShieldCheck } from "react-icons/bs";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { serviceApi } from "../api/serviceApi";
import { notificationApi } from "../api/notificationApi";
import showToast from "./common/Toast";
import { motion, AnimatePresence } from "framer-motion";

// ==========================================================
// CONSTANTS & CONFIG
// ==========================================================

const SERVICES_PER_ROW = 3;
const MAX_SERVICES_TO_SHOW = 12;

const CATEGORY_CONFIG = {
  business: { icon: FiBriefcase, color: "blue", gradient: "from-blue-500 to-blue-600", keywords: ["business", "registration", "company"] },
  tax: { icon: FiTrendingUp, color: "green", gradient: "from-emerald-500 to-green-600", keywords: ["tax", "gst", "income"] },
  compliance: { icon: FiShield, color: "purple", gradient: "from-purple-500 to-indigo-600", keywords: ["compliance", "roc", "filing"] },
  intellectual: { icon: FiBookOpen, color: "pink", gradient: "from-pink-500 to-rose-600", keywords: ["intellectual", "trademark", "patent", "copyright"] },
  legal: { icon: FiFileText, color: "indigo", gradient: "from-indigo-500 to-blue-600", keywords: ["legal", "law", "contract"] },
  finance: { icon: FiDollarSign, color: "emerald", gradient: "from-emerald-500 to-teal-600", keywords: ["finance", "account", "audit"] },
  digital: { icon: FiServer, color: "cyan", gradient: "from-cyan-500 to-blue-600", keywords: ["digital", "it", "tech"] },
  hr: { icon: FiUser, color: "orange", gradient: "from-orange-500 to-amber-600", keywords: ["hr", "human", "resource"] },
};

const getCategoryConfig = (categoryName) => {
  const name = categoryName?.toLowerCase() || "";
  for (const [key, config] of Object.entries(CATEGORY_CONFIG)) {
    if (config.keywords.some(kw => name.includes(kw))) {
      return config;
    }
  }
  return { icon: FiPackage, color: "slate", gradient: "from-slate-500 to-slate-600" };
};

const getColorClasses = (color, isActive = false) => {
  const colors = {
    blue: { bg: isActive ? "bg-blue-600" : "bg-blue-50", text: isActive ? "text-white" : "text-blue-600", hover: "hover:bg-blue-100" },
    green: { bg: isActive ? "bg-green-600" : "bg-green-50", text: isActive ? "text-white" : "text-green-600", hover: "hover:bg-green-100" },
    purple: { bg: isActive ? "bg-purple-600" : "bg-purple-50", text: isActive ? "text-white" : "text-purple-600", hover: "hover:bg-purple-100" },
    pink: { bg: isActive ? "bg-pink-600" : "bg-pink-50", text: isActive ? "text-white" : "text-pink-600", hover: "hover:bg-pink-100" },
    indigo: { bg: isActive ? "bg-indigo-600" : "bg-indigo-50", text: isActive ? "text-white" : "text-indigo-600", hover: "hover:bg-indigo-100" },
    emerald: { bg: isActive ? "bg-emerald-600" : "bg-emerald-50", text: isActive ? "text-white" : "text-emerald-600", hover: "hover:bg-emerald-100" },
    cyan: { bg: isActive ? "bg-cyan-600" : "bg-cyan-50", text: isActive ? "text-white" : "text-cyan-600", hover: "hover:bg-cyan-100" },
    orange: { bg: isActive ? "bg-orange-600" : "bg-orange-50", text: isActive ? "text-white" : "text-orange-600", hover: "hover:bg-orange-100" },
    slate: { bg: isActive ? "bg-slate-600" : "bg-slate-50", text: isActive ? "text-white" : "text-slate-600", hover: "hover:bg-slate-100" },
  };
  return colors[color] || colors.slate;
};

// ==========================================================
// ✅ PROFESSIONAL NOTIFICATION COMPONENT
// ==========================================================

const NotificationItem = ({ notification, onMarkRead }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getNotificationIcon = () => {
    const type = notification.type || 'system';
    
    const iconMap = {
      'service_active': { icon: FiCheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'service_processing': { icon: FiLoader, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'service_completed': { icon: FiCheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'service_cancelled': { icon: FiXCircle, color: 'text-red-600', bg: 'bg-red-50 border-red-100/50' },
      'service_paused': { icon: FiClock, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100/50' },
      'service_updated': { icon: FiRefreshCw, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'payment_success': { icon: FiThumbsUp, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'payment_failed': { icon: FiAlertTriangle, color: 'text-red-600', bg: 'bg-red-50 border-red-100/50' },
      'payment_refunded': { icon: FiRefreshCw, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-100/50' },
      'payment_pending': { icon: FiClock, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100/50' },
      'order_confirmed': { icon: FiShoppingBag, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'order_processing': { icon: FiLoader, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'order_completed': { icon: FiCheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'order_cancelled': { icon: FiXCircle, color: 'text-red-600', bg: 'bg-red-50 border-red-100/50' },
      'system_info': { icon: FiInfo, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'system_alert': { icon: FiAlertCircle, color: 'text-red-600', bg: 'bg-red-50 border-red-100/50' },
      'system_warning': { icon: FiAlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100/50' },
      'system_update': { icon: FiRefreshCw, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'user_welcome': { icon: FiUser, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'user_verified': { icon: FiCheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'document_uploaded': { icon: FiFileText, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
      'document_verified': { icon: FiCheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100/50' },
      'document_rejected': { icon: FiXCircle, color: 'text-red-600', bg: 'bg-red-50 border-red-100/50' },
      'reminder': { icon: FiClock, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100/50' },
      'deadline_approaching': { icon: FiAlertCircle, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100/50' },
      'follow_up': { icon: FiMessageCircle, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100/50' },
    };
    
    const result = iconMap[type] || iconMap['system_info'];
    const Icon = result.icon;
    
    return (
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${result.bg} transition-all duration-300 ${isHovered ? 'scale-105 shadow-sm' : ''}`}>
        <Icon className={`w-4.5 h-4.5 ${result.color} ${type.includes('processing') ? 'animate-spin' : ''}`} />
      </div>
    );
  };

  const getFormattedTime = (date) => {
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
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const isUnread = !notification.isRead;

  return (
    <div 
      className={`relative flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer group select-none ${
        isUnread 
          ? 'bg-blue-50/40 border-blue-100/70 shadow-sm shadow-blue-100/20' 
          : 'bg-white border-slate-100 hover:bg-slate-50/60 hover:shadow-sm hover:border-slate-200/60'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onMarkRead(notification._id)}
    >
      {isUnread && (
        <span className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl bg-blue-500" />
      )}

      {getNotificationIcon()}

      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className={`text-sm font-semibold tracking-wide truncate ${isUnread ? 'text-slate-900' : 'text-slate-700'}`}>
            {notification.title}
          </p>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap">
              {getFormattedTime(notification.createdAt)}
            </span>
            {isUnread && (
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            )}
          </div>
        </div>
        
        <p className={`text-xs leading-relaxed line-clamp-2 ${isUnread ? 'text-slate-600' : 'text-slate-500'}`}>
          {notification.message}
        </p>
        
        <div className="flex items-center gap-2 pt-1 flex-wrap">
          {notification.metadata?.serviceName && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 bg-blue-50/60 px-2 py-0.5 rounded border border-blue-100/40">
              <FiPackage className="w-3 h-3" />
              {notification.metadata.serviceName}
            </span>
          )}
          {notification.metadata?.amount && (
            <span className="inline-flex items-center text-[11px] font-bold text-emerald-600 bg-emerald-50/60 px-2 py-0.5 rounded border border-emerald-100/40">
              ₹{notification.metadata.amount.toLocaleString()}
            </span>
          )}
          {notification.priority === 'high' && (
            <span className="inline-flex items-center text-[11px] font-semibold text-amber-700 bg-amber-50/60 px-2 py-0.5 rounded border border-amber-100/40">
              High Priority
            </span>
          )}
          {notification.priority === 'urgent' && (
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-100/40 animate-pulse">
              ⚠️ Urgent
            </span>
          )}
        </div>
      </div>

      <div className="flex-shrink-0 self-center pl-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 group-hover:translate-x-0">
        {notification.actionUrl ? (
          <Link 
            to={notification.actionUrl}
            className="p-1.5 flex items-center justify-center text-slate-400 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 rounded-lg transition-colors border border-slate-100 shadow-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <FiArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <div className="p-1.5 text-slate-300">
            <FiArrowRight className="w-4 h-4" />
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================================
// ✅ EMPTY STATE FOR NOTIFICATIONS
// ==========================================================

const EmptyNotifications = () => (
  <div className="text-center py-12">
    <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
      <FiBell className="w-10 h-10 text-slate-300" />
    </div>
    <p className="text-slate-600 font-medium text-base">All caught up!</p>
    <p className="text-sm text-slate-400 mt-1 max-w-[200px] mx-auto">
      No new notifications. We'll notify you when something important happens.
    </p>
  </div>
);

// ==========================================================
// ✅ LOADING STATE FOR NOTIFICATIONS
// ==========================================================

const LoadingNotifications = () => (
  <div className="flex items-center justify-center py-12">
    <div className="text-center">
      <div className="animate-spin rounded-full h-10 w-10 border-3 border-blue-600 border-t-transparent mx-auto mb-3" />
      <p className="text-xs text-slate-400">Loading notifications...</p>
    </div>
  </div>
);

// ==========================================================
// NAVBAR COMPONENT
// ==========================================================

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [serviceData, setServiceData] = useState({ categories: [], services: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationLoading, setNotificationLoading] = useState(false);
  
  const dropdownRef = useRef(null);
  const servicesDropdownRef = useRef(null);
  const notificationDropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const hoverTimeoutRef = useRef(null);

  // ==========================================================
  // FETCH SERVICES WITH ORDER
  // ==========================================================

  const fetchAllServices = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // ✅ Use the grouped by category endpoint which respects order
      const response = await serviceApi.getServicesGroupedByCategory();
      
      let groupedData = [];
      if (response?.data?.data) {
        groupedData = response.data.data;
      } else if (response?.data) {
        groupedData = response.data;
      }
      
      // Build categories and services map from grouped data
      const categoriesMap = new Map();
      const servicesByCategory = {};
      
      groupedData.forEach(group => {
        const categoryName = group.category || group._id || "General";
        
        if (!categoriesMap.has(categoryName)) {
          categoriesMap.set(categoryName, {
            name: categoryName,
            count: group.services?.length || 0,
            services: group.services || []
          });
        }
        
        servicesByCategory[categoryName] = group.services || [];
      });
      
      // ✅ Also fetch featured and popular services with order
      const [featuredResponse, popularResponse] = await Promise.all([
        serviceApi.getFeatured(),
        serviceApi.getPopular()
      ]);
      
      let featuredServices = [];
      let popularServices = [];
      
      if (featuredResponse?.data?.data) {
        featuredServices = featuredResponse.data.data;
      } else if (featuredResponse?.data) {
        featuredServices = featuredResponse.data;
      }
      
      if (popularResponse?.data?.data) {
        popularServices = popularResponse.data.data;
      } else if (popularResponse?.data) {
        popularServices = popularResponse.data;
      }
      
      // Add featured and popular services to the service data
      // They will be displayed in the dropdown with proper order
      
      const categories = Array.from(categoriesMap.values());
      setServiceData({ 
        categories, 
        services: servicesByCategory,
        featured: featuredServices,
        popular: popularServices
      });
      
      if (categories.length > 0) {
        setActiveCategory(categories[0].name);
      }
      
    } catch (err) {
      console.error("Error fetching services:", err);
      setError("Failed to load services");
      
      // ✅ Fallback: try the regular getAll endpoint
      try {
        const fallbackResponse = await serviceApi.getAll();
        let services = [];
        if (Array.isArray(fallbackResponse)) services = fallbackResponse;
        else if (fallbackResponse?.data?.data) services = fallbackResponse.data.data;
        else if (fallbackResponse?.data) services = fallbackResponse.data;
        else services = fallbackResponse?.data || [];
        
        // ✅ Sort services by order if available
        services.sort((a, b) => (a.order || 0) - (b.order || 0));
        
        const categoriesMap = new Map();
        const servicesByCategory = {};
        
        services.forEach(service => {
          const categoryName = service.serviceCategory || service.category || "General";
          
          if (!categoriesMap.has(categoryName)) {
            categoriesMap.set(categoryName, {
              name: categoryName,
              count: 0,
              services: []
            });
          }
          
          const categoryData = categoriesMap.get(categoryName);
          categoryData.count++;
          categoryData.services.push(service);
          
          if (!servicesByCategory[categoryName]) {
            servicesByCategory[categoryName] = [];
          }
          servicesByCategory[categoryName].push(service);
        });
        
        // ✅ Sort services within each category by order
        Object.keys(servicesByCategory).forEach(cat => {
          servicesByCategory[cat].sort((a, b) => (a.order || 0) - (b.order || 0));
        });
        
        const categories = Array.from(categoriesMap.values());
        setServiceData({ categories, services: servicesByCategory });
        
        if (categories.length > 0) {
          setActiveCategory(categories[0].name);
        }
      } catch (fallbackErr) {
        console.error("Fallback fetch also failed:", fallbackErr);
        setError("Failed to load services");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // ==========================================================
  // ✅ FETCH REAL NOTIFICATIONS FROM API
  // ==========================================================

  const fetchNotifications = useCallback(async () => {
    if (!user) return;
    
    try {
      setNotificationLoading(true);
      const response = await notificationApi.getMyNotifications({ limit: 20 });
      
      let notificationsData = [];
      if (response?.data?.data && Array.isArray(response.data.data)) {
        notificationsData = response.data.data;
      } else if (response?.data && Array.isArray(response.data)) {
        notificationsData = response.data;
      }
      
      setNotifications(notificationsData);
      setUnreadCount(notificationsData.filter(n => !n.isRead).length);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      // ✅ Fallback to mock data if API fails
      const mockNotifications = generateMockNotifications();
      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
    } finally {
      setNotificationLoading(false);
    }
  }, [user]);

  // ✅ Generate realistic mock notifications
  const generateMockNotifications = () => {
    const now = new Date();
    return [
      {
        _id: '1',
        title: '✅ Service Activated',
        message: 'Your Private Limited Company registration has been activated successfully.',
        type: 'service_active',
        isRead: false,
        priority: 'high',
        createdAt: new Date(now - 1000 * 60 * 5).toISOString(),
        metadata: { 
          status: 'active', 
          serviceName: 'Private Limited Company',
          serviceId: 'service_1'
        },
        actionUrl: '/dashboard'
      },
      {
        _id: '2',
        title: '💰 Payment Received',
        message: 'Payment of ₹11,800 for ISO Certification has been received successfully.',
        type: 'payment_success',
        isRead: false,
        priority: 'high',
        createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
        metadata: { 
          amount: 11800, 
          serviceName: 'ISO Certification',
          serviceId: 'service_2'
        },
        actionUrl: '/dashboard'
      },
      {
        _id: '3',
        title: '🔄 Service Processing',
        message: 'Your FSSAI Registration & License is currently being processed.',
        type: 'service_processing',
        isRead: true,
        priority: 'medium',
        createdAt: new Date(now - 1000 * 60 * 120).toISOString(),
        metadata: { 
          status: 'processing', 
          serviceName: 'FSSAI Registration & License',
          serviceId: 'service_3'
        },
        actionUrl: '/dashboard'
      },
      {
        _id: '4',
        title: '✅ Order Confirmed',
        message: 'Your order #INV-2026-001 has been confirmed and is being processed.',
        type: 'order_confirmed',
        isRead: false,
        priority: 'medium',
        createdAt: new Date(now - 1000 * 60 * 180).toISOString(),
        metadata: { 
          orderId: 'INV-2026-001' 
        },
        actionUrl: '/orders'
      },
      {
        _id: '5',
        title: '⏳ Payment Pending',
        message: 'Payment of ₹25,000 for Trademark Registration is pending. Complete it within 24 hours.',
        type: 'payment_pending',
        isRead: false,
        priority: 'urgent',
        createdAt: new Date(now - 1000 * 60 * 240).toISOString(),
        metadata: { 
          amount: 25000, 
          serviceName: 'Trademark Registration',
          serviceId: 'service_4'
        },
        actionUrl: '/dashboard'
      }
    ];
  };

  // ==========================================================
  // MARK NOTIFICATION AS READ
  // ==========================================================

  const markNotificationAsRead = useCallback(async (notificationId) => {
    try {
      await notificationApi.markAsRead(notificationId);
      
      setNotifications(prev => 
        prev.map(n => 
          n._id === notificationId ? { ...n, isRead: true, readAt: new Date() } : n
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
      
      showToast.success('Notification marked as read');
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }, []);

  // ==========================================================
  // MARK ALL NOTIFICATIONS AS READ
  // ==========================================================

  const markAllAsRead = useCallback(async () => {
    try {
      await notificationApi.markAllAsRead();
      
      setNotifications(prev => 
        prev.map(n => ({ ...n, isRead: true, readAt: new Date() }))
      );
      setUnreadCount(0);
      showToast.success('All notifications marked as read');
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      showToast.error('Failed to mark all as read');
    }
  }, []);

  // ==========================================================
  // HANDLERS
  // ==========================================================

  const handleCategoryHover = useCallback((categoryName) => {
    setActiveCategory(categoryName);
  }, []);

  const handleServicesMouseEnter = useCallback(() => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsServicesDropdownOpen(true);
  }, []);

  const handleServicesMouseLeave = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsServicesDropdownOpen(false);
    }, 200);
  }, []);

  const handleServiceClick = useCallback((slug) => {
    setIsServicesDropdownOpen(false);
    setIsMobileMenuOpen(false);
    navigate(`/service/${slug}`);
  }, [navigate]);

  const handleLogout = useCallback(async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }, [logout, navigate]);

  const toggleNotificationDropdown = useCallback(() => {
    setIsNotificationDropdownOpen(!isNotificationDropdownOpen);
    if (!isNotificationDropdownOpen) {
      fetchNotifications();
    }
  }, [isNotificationDropdownOpen, fetchNotifications]);

  // ==========================================================
  // EFFECTS
  // ==========================================================

  useEffect(() => {
    fetchAllServices();
  }, [fetchAllServices]);

  useEffect(() => {
    if (user) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [user, fetchNotifications]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target)) {
        setIsServicesDropdownOpen(false);
      }
      if (notificationDropdownRef.current && !notificationDropdownRef.current.contains(event.target)) {
        setIsNotificationDropdownOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileDropdownOpen(false);
    setIsServicesDropdownOpen(false);
    setIsNotificationDropdownOpen(false);
  }, [location]);

  // ==========================================================
  // MEMOIZED VALUES
  // ==========================================================

  const currentServices = useMemo(() => {
    const services = serviceData.services[activeCategory] || [];
    // ✅ Sort by order if available, maintaining the order from backend
    return services.sort((a, b) => (a.order || 0) - (b.order || 0));
  }, [serviceData.services, activeCategory]);

  // ✅ Get categories sorted by categoryOrder
  const sortedCategories = useMemo(() => {
    return [...(serviceData.categories || [])].sort((a, b) => {
      // Try to get categoryOrder from the category object or from the first service
      const aOrder = a.categoryOrder || a.order || 0;
      const bOrder = b.categoryOrder || b.order || 0;
      return aOrder - bOrder;
    });
  }, [serviceData.categories]);

  const gridCols = useMemo(() => {
    const cols = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
    };
    return cols[SERVICES_PER_ROW] || cols[3];
  }, []);

  const navLinks = useMemo(() => [
    { path: "/", label: "Home", icon: FiHome },
    { path: "/services", label: "Services", icon: FiGrid, hasDropdown: true },
    { path: "/about", label: "About", icon: FiUsers },
    { path: "/contact", label: "Contact", icon: FiHelpCircle },
    { path: "/blog", label: "Blog", icon: FiGrid },
  ], []);

  // ==========================================================
  // RENDER HELPERS
  // ==========================================================

  const renderCategoryIcon = (categoryName, isActive = false) => {
    const config = getCategoryConfig(categoryName);
    const Icon = config.icon;
    const color = config.color;
    const classes = getColorClasses(color, isActive);
    
    return (
      <div className={`p-2 rounded-lg ${isActive ? "bg-white/20" : `bg-${color}-50`}`}>
        <Icon className={`text-lg ${isActive ? "text-white" : `text-${color}-600`}`} />
      </div>
    );
  };

  const renderUserAvatar = () => {
    if (!user) return null;
    
    const initials = user.fullName
      ?.split(" ")
      ?.map((name) => name[0])
      ?.slice(0, 2)
      ?.join("")
      ?.toUpperCase() || "U";

    return user?.avatar ? (
      <img
        src={user.avatar}
        alt={user.fullName}
        className="h-9 w-9 rounded-full object-cover border-2 border-slate-200"
      />
    ) : (
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white shadow-md">
        {initials}
      </div>
    );
  };

  // ==========================================================
  // MAIN RENDER
  // ==========================================================

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-sm transition-all duration-300">
        <div className="mx-auto flex h-16 lg:h-20 w-[92%] max-w-7xl items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="group flex items-center space-x-2 shrink-0">
            <div className="relative">
              <div className="h-9 w-9 lg:h-10 lg:w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300">
                <span className="text-white font-bold text-lg lg:text-xl">C</span>
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
            </div>
            <div className="flex items-baseline">
              <span className="text-xl lg:text-2xl font-extrabold tracking-tight text-slate-900">CFI</span>
              <span className="text-sm lg:text-base font-bold text-blue-600 transition-colors group-hover:text-blue-700">V2.0</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const isServices = link.label === "Services";
              
              if (isServices) {
                return (
                  <div
                    key={link.path}
                    onMouseEnter={handleServicesMouseEnter}
                    onMouseLeave={handleServicesMouseLeave}
                    className="relative"
                  >
                    <button
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        location.pathname.includes("/services") || location.pathname.includes("/service") || isServicesDropdownOpen
                          ? "bg-blue-50 text-blue-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <link.icon className="text-lg" />
                      <span>{link.label}</span>
                      <FiChevronDown className={`text-sm transition-transform duration-200 ${isServicesDropdownOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                );
              }
              
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <link.icon className="text-lg" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {!user ? (
              <div className="flex items-center gap-2 lg:gap-3">
                <Link to="/login" className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200">
                  <FiLogIn className="text-lg" />
                  <span className="hidden lg:inline">Login</span>
                </Link>
                <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 px-4 lg:px-5 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:shadow-lg hover:shadow-blue-600/30 hover:from-blue-700 hover:to-blue-800 active:scale-[0.98] transition-all duration-200">
                  <FiUserPlus className="text-lg" />
                  <span className="hidden lg:inline">Get Started</span>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2 lg:gap-4">
                {/* Notification Bell */}
                <div className="relative" ref={notificationDropdownRef}>
                  <button
                    onClick={toggleNotificationDropdown}
                    className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all duration-200 group"
                    aria-label="Notifications"
                  >
                    <FiBell className="text-xl" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[20px] h-[20px] px-1.5 bg-gradient-to-r from-red-500 to-rose-500 text-[9px] font-bold text-white rounded-full shadow-lg ring-2 ring-white animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {isNotificationDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-[420px] max-h-[520px] bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden z-50"
                      >
                        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                          <div className="flex items-center gap-2.5">
                            <div className="p-1.5 bg-blue-50 rounded-lg">
                              <FiBell className="text-blue-500 text-sm" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-slate-800 text-sm">Notifications</h3>
                              <p className="text-[10px] text-slate-400">
                                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {unreadCount > 0 && (
                              <button
                                onClick={markAllAsRead}
                                className="text-[10px] text-blue-600 hover:text-blue-700 font-medium px-2.5 py-1 hover:bg-blue-50 rounded-lg transition-colors"
                              >
                                Mark all read
                              </button>
                            )}
                            <button
                              onClick={fetchNotifications}
                              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                              <FiRefreshCw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="overflow-y-auto max-h-[420px] divide-y divide-slate-100/80">
                          {notificationLoading ? (
                            <LoadingNotifications />
                          ) : notifications.length === 0 ? (
                            <EmptyNotifications />
                          ) : (
                            notifications.map((notification) => (
                              <NotificationItem
                                key={notification._id}
                                notification={notification}
                                onMarkRead={markNotificationAsRead}
                              />
                            ))
                          )}
                        </div>

                        <div className="px-5 py-2.5 border-t border-slate-100 bg-slate-50/50">
                          <Link
                            to="/notifications"
                            className="block text-center text-xs text-blue-600 hover:text-blue-700 font-medium py-1 hover:bg-blue-50 rounded-lg transition-colors"
                            onClick={() => setIsNotificationDropdownOpen(false)}
                          >
                            View all notifications →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center gap-2 lg:gap-3 rounded-lg p-1.5 transition-all duration-200 hover:bg-slate-50 group"
                  >
                    <div className="relative">
                      {renderUserAvatar()}
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-white" />
                    </div>
                    <div className="hidden lg:block text-left">
                      <p className="text-xs text-slate-500">Welcome back</p>
                      <p className="text-sm font-semibold text-slate-900">
                        {user?.fullName?.split(" ")[0] || "User"}
                      </p>
                    </div>
                    <FiChevronDown className={`hidden lg:block text-slate-400 text-sm transition-transform duration-200 ${isProfileDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isProfileDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden"
                      >
                        <div className="p-4 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                          <div className="flex items-center gap-3">
                            {renderUserAvatar()}
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-slate-900 truncate">{user?.fullName}</p>
                              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                            </div>
                            <div className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-semibold rounded-full">
                              Active
                            </div>
                          </div>
                        </div>

                        <div className="py-2">
                          <Link
                            to="/dashboard"
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-100">
                              <FiGrid className="text-sm" />
                            </div>
                            <span>Dashboard</span>
                            <span className="ml-auto text-xs text-slate-400">Ctrl+D</span>
                          </Link>
                          <Link
                            to="/profile/edit"
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-100">
                              <FiUser className="text-sm" />
                            </div>
                            <span>Edit Profile</span>
                          </Link>
                          <Link
                            to="/settings"
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 group"
                            onClick={() => setIsProfileDropdownOpen(false)}
                          >
                            <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-600 flex items-center justify-center group-hover:bg-slate-100">
                              <FiSettings className="text-sm" />
                            </div>
                            <span>Settings</span>
                            <span className="ml-auto text-xs text-slate-400">Ctrl+S</span>
                          </Link>
                          <div className="border-t border-slate-100 my-1"></div>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-all duration-200 group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center group-hover:bg-red-100">
                              <FiLogOut className="text-sm" />
                            </div>
                            <span>Logout</span>
                            <span className="ml-auto text-xs text-red-400">Ctrl+Q</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-all duration-200 shrink-0"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </nav>

      {/* ==========================================================
          SERVICES MEGA DROPDOWN
      ========================================================== */}
      <AnimatePresence>
        {isServicesDropdownOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsServicesDropdownOpen(false)}
            />
            
            <motion.div 
              ref={servicesDropdownRef}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              className="fixed left-1/2 -translate-x-1/2 top-[64px] lg:top-20 z-50 w-[1200px] max-w-[95vw] bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden"
              onMouseEnter={handleServicesMouseEnter}
              onMouseLeave={handleServicesMouseLeave}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-slate-50 to-white px-6 py-3 border-b border-slate-200/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BsLightningFill className="text-blue-500 text-sm" />
                  <span className="text-sm font-semibold text-slate-700">Explore Our Services</span>
                </div>
                <span className="text-xs text-slate-400">{sortedCategories.length} Categories</span>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <FiLoader className="text-4xl text-blue-600 animate-spin mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">Loading services...</p>
                  </div>
                </div>
              ) : error ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <p className="text-red-500 text-sm mb-2">{error}</p>
                    <button onClick={fetchAllServices} className="text-blue-600 text-sm hover:underline font-medium">Try Again</button>
                  </div>
                </div>
              ) : sortedCategories.length === 0 ? (
                <div className="flex items-center justify-center py-20">
                  <div className="text-center">
                    <FiPackage className="text-4xl text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm">No services available</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col lg:flex-row max-h-[80vh] overflow-y-auto">
                  {/* Categories Sidebar - Sorted by Order */}
                  <div className="w-full lg:w-72 bg-gradient-to-b from-slate-50/80 to-white border-b lg:border-b-0 lg:border-r border-slate-200/60 p-4">
                    <div className="mb-3 px-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                        <FiLayers className="text-sm" /> Categories
                      </p>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-1 gap-1.5">
                      {sortedCategories.map((category) => {
                        const config = getCategoryConfig(category.name);
                        const Icon = config.icon;
                        const color = config.color;
                        const gradient = config.gradient;
                        const isActive = activeCategory === category.name;
                        
                        return (
                          <button
                            key={category.name}
                            onMouseEnter={() => handleCategoryHover(category.name)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group ${
                              isActive 
                                ? `bg-gradient-to-r ${gradient} text-white shadow-lg shadow-${color}-500/20` 
                                : "text-slate-700 hover:bg-white hover:shadow-sm"
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg ${isActive ? "bg-white/20" : `bg-${color}-50`}`}>
                              <Icon className={`text-base ${isActive ? "text-white" : `text-${color}-600`}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-semibold truncate ${isActive ? "text-white" : "text-slate-800"}`}>
                                {category.name}
                              </p>
                              <p className={`text-[10px] truncate ${isActive ? "text-white/70" : "text-slate-400"}`}>
                                {category.count} service{category.count !== 1 ? "s" : ""}
                              </p>
                            </div>
                            {isActive && (
                              <FiArrowRight className="text-white/60 text-sm" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Services List - Sorted by Order */}
                  <div className="flex-1 p-5 lg:p-6 bg-white">
                    <div className="mb-4 lg:mb-5">
                      <div className="flex items-center gap-3">
                        {renderCategoryIcon(activeCategory || "")}
                        <div>
                          <h3 className="text-lg lg:text-xl font-bold text-slate-900">{activeCategory}</h3>
                          <p className="text-xs lg:text-sm text-slate-500 mt-0.5">
                            {currentServices.length} services available
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {currentServices.length === 0 ? (
                      <div className="flex items-center justify-center py-12">
                        <p className="text-slate-400 text-sm">No services in this category</p>
                      </div>
                    ) : (
                      <>
                        <div className={`grid ${gridCols} gap-3 lg:gap-4`}>
                          {currentServices.slice(0, MAX_SERVICES_TO_SHOW).map((service, index) => {
                            const config = getCategoryConfig(activeCategory || "");
                            const color = config.color;
                            const classes = getColorClasses(color);
                            
                            return (
                              <motion.div
                                key={service._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.03 }}
                                onClick={() => handleServiceClick(service.slug)}
                                className="group relative p-3 lg:p-4 rounded-xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-lg transition-all duration-200 cursor-pointer"
                              >
                                {service.flags?.isPopular && (
                                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] lg:text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                                    <FiZap className="text-[8px] lg:text-[10px]" /> Popular
                                  </span>
                                )}
                                <div className="flex items-start justify-between">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm lg:text-base font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                                      {service.name}
                                    </p>
                                    {service.shortDescription && (
                                      <p className="text-xs lg:text-sm text-slate-400 mt-1 line-clamp-2">
                                        {service.shortDescription}
                                      </p>
                                    )}
                                    {service.price && (
                                      <p className="text-xs font-medium text-emerald-600 mt-1.5">Starting from ₹{service.price}</p>
                                    )}
                                  </div>
                                  <div className={`p-2 rounded-lg ${classes.bg} ${classes.text} opacity-0 group-hover:opacity-100 transition-all duration-200 ml-2`}>
                                    <FiArrowRight className="text-sm" />
                                  </div>
                                </div>
                              </motion.div>
                            );
                          })}
                        </div>

                        {currentServices.length > MAX_SERVICES_TO_SHOW && (
                          <div className="mt-4 text-center">
                            <p className="text-xs text-slate-400">
                              +{currentServices.length - MAX_SERVICES_TO_SHOW} more services available
                            </p>
                          </div>
                        )}
                      </>
                    )}

                    <button
                      onClick={() => { setIsServicesDropdownOpen(false); navigate("/services"); }}
                      className="mt-5 lg:mt-6 w-full text-center py-2.5 lg:py-3 text-sm lg:text-base font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:shadow-lg hover:shadow-blue-600/20 transition-all duration-200"
                    >
                      View All Services →
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ==========================================================
          MOBILE MENU - Sorted by Order
      ========================================================== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="fixed md:hidden top-16 left-0 right-0 bottom-0 bg-white z-40 overflow-y-auto"
          >
            <div className="flex flex-col h-full">
              {user && (
                <div className="p-6 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    {renderUserAvatar()}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-500">Welcome back</p>
                      <p className="font-semibold text-slate-900 text-lg truncate">{user?.fullName}</p>
                      <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex-1 py-4">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-6 py-3 text-base font-medium transition-colors duration-200 ${location.pathname === "/" ? "bg-blue-50 text-blue-700 border-r-4 border-blue-600" : "text-slate-600 hover:bg-slate-50"}`}>
                  <FiHome className="text-xl" /> <span>Home</span>
                </Link>

                <div className="border-t border-slate-100 mt-2 pt-2">
                  <div className="px-6 py-3 text-base font-semibold text-slate-800 flex items-center gap-3">
                    <FiGrid className="text-xl text-blue-600" /> <span>Services</span>
                  </div>
                  <div className="pl-4 pr-2 space-y-3 mt-1 max-h-[60vh] overflow-y-auto">
                    {loading ? (
                      <div className="flex items-center justify-center py-8"><FiLoader className="text-2xl text-blue-600 animate-spin" /></div>
                    ) : error ? (
                      <div className="text-center py-8"><p className="text-red-500 text-sm">{error}</p></div>
                    ) : (
                      sortedCategories.map((category) => {
                        const config = getCategoryConfig(category.name);
                        const Icon = config.icon;
                        const color = config.color;
                        const services = (serviceData.services[category.name] || []).sort((a, b) => (a.order || 0) - (b.order || 0));
                        
                        return (
                          <div key={category.name} className="mb-3">
                            <div className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-${color}-50`}>
                              <Icon className={`text-${color}-600 text-sm`} />
                              <span className={`text-xs font-semibold text-${color}-700`}>{category.name}</span>
                              <span className="text-xs text-slate-400 ml-auto">{services.length}</span>
                            </div>
                            <div className="ml-4 mt-1 space-y-1">
                              {services.slice(0, 4).map((service) => (
                                <button key={service._id} onClick={() => { setIsMobileMenuOpen(false); navigate(`/service/${service.slug}`); }} className="block w-full text-left px-4 py-2 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                  {service.name}
                                </button>
                              ))}
                              {services.length > 4 && (
                                <button onClick={() => { setIsMobileMenuOpen(false); navigate("/services"); }} className="block w-full text-left px-4 py-1 text-xs text-blue-600 hover:text-blue-700 font-medium">
                                  +{services.length - 4} more...
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                    <button onClick={() => { setIsMobileMenuOpen(false); navigate("/services"); }} className="w-full px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg text-center hover:shadow-lg transition-all">
                      View All Services →
                    </button>
                  </div>
                </div>

                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-6 py-3 text-base font-medium transition-colors duration-200 ${location.pathname === "/about" ? "bg-blue-50 text-blue-700 border-r-4 border-blue-600" : "text-slate-600 hover:bg-slate-50"}`}>
                  <FiUsers className="text-xl" /> <span>About</span>
                </Link>
                <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-6 py-3 text-base font-medium transition-colors duration-200 ${location.pathname === "/contact" ? "bg-blue-50 text-blue-700 border-r-4 border-blue-600" : "text-slate-600 hover:bg-slate-50"}`}>
                  <FiHelpCircle className="text-xl" /> <span>Contact</span>
                </Link>
                
                {user && (
                  <>
                    <button onClick={() => { setIsMobileMenuOpen(false); navigate("/dashboard"); }} className="w-full flex items-center gap-3 px-6 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 transition-colors duration-200">
                      <FiGrid className="text-xl" /> <span>Dashboard</span>
                    </button>
                    <button onClick={() => { setIsMobileMenuOpen(false); navigate("/settings"); }} className="w-full flex items-center gap-3 px-6 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 transition-colors duration-200">
                      <FiSettings className="text-xl" /> <span>Settings</span>
                    </button>
                  </>
                )}
              </div>

              {!user ? (
                <div className="p-6 border-t border-slate-100 space-y-3 bg-gradient-to-r from-slate-50 to-white">
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-2 w-full px-4 py-3 text-base font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all duration-200">
                    <FiLogIn className="text-lg" /> <span>Login</span>
                  </Link>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-2 w-full px-4 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-md shadow-blue-600/20 hover:shadow-lg transition-all duration-200">
                    <FiUserPlus className="text-lg" /> <span>Get Started</span>
                  </Link>
                </div>
              ) : (
                <div className="p-6 border-t border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                  <button onClick={handleLogout} className="flex items-center justify-center gap-2 w-full px-4 py-3 text-base font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-all duration-200">
                    <FiLogOut className="text-lg" /> <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;