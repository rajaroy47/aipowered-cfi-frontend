// src/pages/UserDashboard.jsx

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiUser, FiMail, FiInfo, FiPhone, FiMapPin, FiPackage, FiShoppingBag,
  FiDollarSign, FiCalendar, FiClock, FiEdit2, FiCheckCircle,
  FiXCircle, FiArrowRight, FiLogOut, FiRefreshCw, FiFilter, FiSearch,
  FiChevronDown, FiAlertCircle, FiCheck, FiMinus, FiLoader, FiFileText,
  FiDownload, FiEye, FiPrinter, FiExternalLink, FiUpload, FiGrid,
  FiList, FiTrendingUp, FiAward, FiShield, FiZap, FiHeart, FiStar,
  FiActivity, FiBarChart2, FiUsers, FiBriefcase,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/userApi';
import { invoiceApi } from '../../api/invoiceApi';
import { documentApi } from '../../api/documentApi';
import { serviceApi } from '../../api/serviceApi';
import showToast from '../../components/common/Toast';

// ─── Helpers ────────────────────────────────────────────────────────────────

const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A';

const fmtCurrency = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;

// ─── Status Config ────────────────────────────────────────────────────────────

const STATUS = {
  active:     { label: 'Active',      dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70' },
  processing: { label: 'Processing',  dot: 'bg-blue-500',    badge: 'bg-blue-50 text-blue-700 ring-blue-200/70' },
  pending:    { label: 'Pending',     dot: 'bg-amber-400',   badge: 'bg-amber-50 text-amber-700 ring-amber-200/70' },
  completed:  { label: 'Completed',   dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70' },
  cancelled:  { label: 'Cancelled',   dot: 'bg-red-400',     badge: 'bg-red-50 text-red-600 ring-red-200/70' },
  expired:    { label: 'Expired',     dot: 'bg-slate-400',   badge: 'bg-slate-100 text-slate-500 ring-slate-200/70' },
  paused:     { label: 'Paused',      dot: 'bg-amber-400',   badge: 'bg-amber-50 text-amber-700 ring-amber-200/70' },
  failed:     { label: 'Failed',      dot: 'bg-red-400',     badge: 'bg-red-50 text-red-600 ring-red-200/70' },
};

const StatusBadge = ({ status, size = 'sm' }) => {
  const cfg = STATUS[status] || STATUS.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-medium ring-1 ring-inset
      ${size === 'xs' ? 'text-[10px]' : 'text-xs'} ${cfg.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
};

// ─── Stats Card ──────────────────────────────────────────────────────────────

const StatsCard = ({ label, value, icon: Icon, gradient, delay = 0, subtitle }) => {
  const gradients = {
    blue: 'from-blue-500 to-blue-600',
    emerald: 'from-emerald-500 to-emerald-600',
    purple: 'from-purple-500 to-purple-600',
    amber: 'from-amber-500 to-amber-600',
    red: 'from-red-500 to-red-600',
    slate: 'from-slate-500 to-slate-600',
    indigo: 'from-indigo-500 to-indigo-600',
    teal: 'from-teal-500 to-teal-600',
    cyan: 'from-cyan-500 to-cyan-600',
    pink: 'from-pink-500 to-pink-600',
    rose: 'from-rose-500 to-rose-600',
    violet: 'from-violet-500 to-violet-600',
  };

  const bg = gradients[gradient] || gradients.blue;
  const iconBgColors = {
    blue: 'bg-blue-50',
    emerald: 'bg-emerald-50',
    purple: 'bg-purple-50',
    amber: 'bg-amber-50',
    red: 'bg-red-50',
    slate: 'bg-slate-50',
    indigo: 'bg-indigo-50',
    teal: 'bg-teal-50',
    cyan: 'bg-cyan-50',
    pink: 'bg-pink-50',
    rose: 'bg-rose-50',
    violet: 'bg-violet-50',
  };

  const iconBg = iconBgColors[gradient] || iconBgColors.blue;
  const iconTextColors = {
    blue: 'text-blue-600',
    emerald: 'text-emerald-600',
    purple: 'text-purple-600',
    amber: 'text-amber-600',
    red: 'text-red-600',
    slate: 'text-slate-600',
    indigo: 'text-indigo-600',
    teal: 'text-teal-600',
    cyan: 'text-cyan-600',
    pink: 'text-pink-600',
    rose: 'text-rose-600',
    violet: 'text-violet-600',
  };

  const iconColor = iconTextColors[gradient] || iconTextColors.blue;
  const borderColors = {
    blue: 'hover:border-blue-200',
    emerald: 'hover:border-emerald-200',
    purple: 'hover:border-purple-200',
    amber: 'hover:border-amber-200',
    red: 'hover:border-red-200',
    slate: 'hover:border-slate-200',
    indigo: 'hover:border-indigo-200',
    teal: 'hover:border-teal-200',
    cyan: 'hover:border-cyan-200',
    pink: 'hover:border-pink-200',
    rose: 'hover:border-rose-200',
    violet: 'hover:border-violet-200',
  };

  const borderHover = borderColors[gradient] || borderColors.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: delay * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -4,
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      className={`group relative bg-white rounded-2xl border border-slate-200/80 p-5 ${borderHover} hover:shadow-xl transition-all duration-300 cursor-default overflow-hidden`}
    >
      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className={`absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-gradient-to-br ${bg} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

      <div className="relative z-10 flex items-start justify-between">
        <div className="space-y-1.5 flex-1 min-w-0">
          <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            {label}
          </span>
          <p className="text-2xl font-bold text-slate-900 tabular-nums tracking-tight">
            {value}
          </p>
          {subtitle && (
            <p className="text-[10px] text-slate-400 font-medium truncate">{subtitle}</p>
          )}
        </div>

        <div className={`w-11 h-11 rounded-2xl ${iconBg} flex items-center justify-center flex-shrink-0 ml-3 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
          <Icon className={`w-5 h-5 ${iconColor} transition-all duration-300 group-hover:scale-110`} />
        </div>
      </div>

      <div className={`absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </motion.div>
  );
};

// ─── Stats Grid ──────────────────────────────────────────────────────────────

const StatsGrid = ({ stats }) => {
  const items = [
    {
      label: 'Total Orders',
      value: stats.totalOrders,
      icon: FiShoppingBag,
      gradient: 'blue',
      delay: 0
    },
    {
      label: 'Active Services',
      value: stats.activeServices,
      icon: FiPackage,
      gradient: 'emerald',
      delay: 1
    },
    {
      label: 'Total Spent',
      value: fmtCurrency(stats.totalSpent),
      icon: FiDollarSign,
      gradient: 'purple',
      delay: 2
    },
    {
      label: 'Pending',
      value: stats.pendingOrders,
      icon: FiClock,
      gradient: 'amber',
      delay: 3,
      subtitle: 'Awaiting processing'
    },
    {
      label: 'Completed',
      value: stats.completedOrders,
      icon: FiCheckCircle,
      gradient: 'teal',
      delay: 4
    },
    {
      label: 'Cancelled',
      value: stats.cancelledOrders,
      icon: FiXCircle,
      gradient: 'red',
      delay: 5
    },
    {
      label: 'Invoices',
      value: stats.totalInvoices,
      icon: FiFileText,
      gradient: 'indigo',
      delay: 6,
      subtitle: stats.unpaidInvoices > 0 ? `${stats.unpaidInvoices} unpaid` : 'All paid'
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 mb-6">
      {items.map((item) => (
        <StatsCard key={item.label} {...item} />
      ))}
    </div>
  );
};

// ─── Document Status ──────────────────────────────────────────────────────────
// FIXED: reads the backend's already-computed flags directly from
// `data.data` (totalRequired, totalUploaded, totalApproved, allApproved,
// hasRejected, hasResubmit, etc.) instead of guessing from a nested/legacy
// response shape. This is what makes "approved => hide upload button" work
// reliably, since it no longer depends on client-side status inference.

const DocumentStatus = ({ serviceId, serviceName }) => {
  const [loading, setLoading] = useState(true);
  const [docStatus, setDocStatus] = useState(null);
  const [hasDocs, setHasDocs] = useState(false);

  useEffect(() => {
    if (serviceId) {
      fetchDocumentStatus();
    }
  }, [serviceId]);

  const fetchDocumentStatus = async () => {
    try {
      setLoading(true);

      const response = await documentApi.getUserServiceDocs(serviceId);
      const data = response?.data?.data;

      if (!data) {
        setHasDocs(false);
        setDocStatus(null);
        return;
      }

      let parsed = null;

      // ── Shape A: flat summary — { totalRequired, totalUploaded, totalApproved,
      //    documentBreakdown, allApproved, hasRejected, ... } ─────────────────
      if (typeof data.totalRequired === 'number' && data.documentBreakdown) {
        if (data.totalRequired > 0) {
          parsed = {
            totalRequired: data.totalRequired,
            uploaded: data.totalUploaded || 0,
            approved: data.totalApproved || 0,
            rejected: data.totalRejected || 0,
            resubmit: data.totalResubmit || 0,
            pendingReview: data.totalPendingReview || 0,
            allSubmitted: !!data.allSubmitted,
            allApproved: !!data.allApproved,
            hasRejected: !!data.hasRejected,
            hasResubmit: !!data.hasResubmit,
          };
        }
      }
      // ── Shape B: nested — { requirements: [...], overall: {...} } ──────────
      else if (Array.isArray(data.requirements)) {
        const requirements = data.requirements;
        const overall = data.overall || {};

        if (requirements.length > 0) {
          let instanceTotal = 0, approved = 0, rejected = 0, resubmit = 0, pendingReview = 0;

          requirements.forEach((req) => {
            instanceTotal += req.totalInstances || 0;
            approved += req.approvedCount || 0;
            rejected += req.rejectedCount || 0;
            resubmit += req.resubmitCount || 0;
            pendingReview += req.pendingReviewCount || 0;
          });

          parsed = {
            totalRequired: instanceTotal || overall.totalRequired || requirements.length,
            uploaded: approved + rejected + resubmit + pendingReview,
            approved,
            rejected,
            resubmit,
            pendingReview,
            allSubmitted: !!overall.allFullyUploaded,
            allApproved: !!overall.allFullyApproved,
            hasRejected: !!overall.hasAnyRejected,
            hasResubmit: !!overall.hasAnyResubmit,
          };
        }
      }

      if (!parsed) {
        setHasDocs(false);
        setDocStatus(null);
        return;
      }

      setDocStatus(parsed);
      setHasDocs(true);
    } catch (error) {
      console.error('❌ Error fetching document status:', error);
      setHasDocs(false);
      setDocStatus(null);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
        <span className="w-3 h-3 border-2 border-slate-300 border-t-blue-600 rounded-full animate-spin" />
        Loading docs…
      </span>
    );
  }

  // No documents required
  if (!hasDocs || !docStatus) {
    return (
      <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
        <FiInfo className="w-3.5 h-3.5" />
        No documents required
      </span>
    );
  }

  const {
    totalRequired,
    uploaded,
    approved,
    rejected,
    resubmit,
    allApproved,
    hasRejected,
    hasResubmit,
    allSubmitted
  } = docStatus;

  // ✅ ALL DOCUMENTS APPROVED — show only "All approved", NEVER an upload button
  if (allApproved) {
    return (
      <span className="text-[11px] text-emerald-600 flex items-center gap-1.5 font-medium bg-emerald-50/50 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-200/50">
        <FiCheckCircle className="w-3.5 h-3.5" />
        All approved ({approved}/{totalRequired})
      </span>
    );
  }

  // ❌ Has rejected documents — show rejected count with review link (locked, no upload)
  if (hasRejected) {
    return (
      <span className="text-[11px] text-red-500 flex items-center gap-2">
        <span className="flex items-center gap-1 bg-red-50/50 px-2.5 py-0.5 rounded-full ring-1 ring-red-200/50">
          <FiXCircle className="w-3.5 h-3.5" />
          {rejected} rejected
        </span>
        <Link
          to={`/documents/status/${serviceId}`}
          className="text-blue-600 hover:text-blue-700 font-medium hover:underline text-[10px] transition-colors"
        >
          Review →
        </Link>
      </span>
    );
  }

  // 🔄 Has resubmit requests — show resubmit count with resubmit link
  if (hasResubmit) {
    return (
      <span className="text-[11px] text-orange-500 flex items-center gap-2">
        <span className="flex items-center gap-1 bg-orange-50/50 px-2.5 py-0.5 rounded-full ring-1 ring-orange-200/50">
          <FiRefreshCw className="w-3.5 h-3.5" />
          {resubmit} need resubmit
        </span>
        <Link
          to={`/documents/upload/${serviceId}`}
          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-[10px] font-semibold px-3.5 py-1 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 inline-flex items-center gap-1.5 hover:scale-105"
        >
          <FiUpload className="w-3 h-3" />
          Resubmit
        </Link>
      </span>
    );
  }

  // ⏳ All submitted — under review (NO upload button while pending review)
  if (allSubmitted) {
    return (
      <span className="text-[11px] text-blue-600 flex items-center gap-2">
        <span className="flex items-center gap-1 bg-blue-50/50 px-2.5 py-0.5 rounded-full ring-1 ring-blue-200/50">
          <FiClock className="w-3.5 h-3.5" />
          Under review ({uploaded}/{totalRequired})
        </span>
        <Link
          to={`/documents/status/${serviceId}`}
          className="text-blue-600 hover:text-blue-700 font-medium hover:underline text-[10px] transition-colors"
        >
          View →
        </Link>
      </span>
    );
  }

  // 📤 In progress — some uploaded, show upload button for remaining
  if (uploaded > 0 && uploaded < totalRequired) {
    return (
      <span className="text-[11px] flex items-center gap-2 flex-wrap">
        <span className="text-amber-600 bg-amber-50/50 px-2.5 py-0.5 rounded-full ring-1 ring-amber-200/50 flex items-center gap-1">
          <FiUpload className="w-3 h-3" />
          {uploaded}/{totalRequired} uploaded
        </span>
        <Link
          to={`/documents/upload/${serviceId}`}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-semibold px-3.5 py-1 rounded-lg hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 inline-flex items-center gap-1.5 hover:scale-105"
        >
          <FiUpload className="w-3 h-3" />
          Upload More
        </Link>
        <Link
          to={`/documents/status/${serviceId}`}
          className="text-blue-600 hover:text-blue-700 font-medium hover:underline text-[10px] transition-colors"
        >
          View →
        </Link>
      </span>
    );
  }

  // 📋 Pending — no documents uploaded yet
  if (totalRequired > 0) {
    return (
      <span className="text-[11px] flex items-center gap-2 flex-wrap">
        <span className="text-slate-500 bg-slate-50/50 px-2.5 py-0.5 rounded-full ring-1 ring-slate-200/50 flex items-center gap-1">
          <FiUpload className="w-3 h-3" />
          0/{totalRequired} uploaded
        </span>
        <Link
          to={`/documents/upload/${serviceId}`}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-semibold px-3.5 py-1 rounded-lg hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 inline-flex items-center gap-1.5 hover:scale-105"
        >
          <FiUpload className="w-3 h-3" />
          Upload
        </Link>
        <Link
          to={`/documents/status/${serviceId}`}
          className="text-blue-600 hover:text-blue-700 font-medium hover:underline text-[10px] transition-colors"
        >
          View →
        </Link>
      </span>
    );
  }

  // Fallback
  return null;
};

// ─── Service Card ─────────────────────────────────────────────────────────────

const PROGRESS_STEPS = ['pending', 'processing', 'active', 'completed'];

const ServiceCard = ({ service, index }) => {
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const name = service.serviceId?.name || service.serviceName || service.name || 'Unknown Service';
  const id   = service.serviceId?._id || service.serviceId || service._id || 'N/A';

  const progressPct = (() => {
    const i = PROGRESS_STEPS.indexOf(service.status);
    return i < 0 ? 0 : Math.round((i / (PROGRESS_STEPS.length - 1)) * 100);
  })();

  const daysLeft = (() => {
    if (!service.expiresAt) return null;
    const d = Math.ceil((new Date(service.expiresAt) - new Date()) / 86400000);
    return d < 0 ? 'Expired' : d === 0 ? 'Today' : `${d}d`;
  })();

  const borderColors = {
    active: 'border-emerald-200/60 hover:border-emerald-300/80',
    processing: 'border-blue-200/60 hover:border-blue-300/80',
    pending: 'border-amber-200/60 hover:border-amber-300/80',
    completed: 'border-emerald-200/60 hover:border-emerald-300/80',
    cancelled: 'border-red-200/60 hover:border-red-300/80',
    expired: 'border-slate-200/60 hover:border-slate-300/80',
    paused: 'border-amber-200/60 hover:border-amber-300/80',
    failed: 'border-red-200/60 hover:border-red-300/80',
  };

  const progressColors = {
    completed: 'bg-emerald-500',
    active: 'bg-emerald-400',
    processing: 'bg-blue-500',
    pending: 'bg-amber-400',
    default: 'bg-slate-300',
  };

  const borderColor = borderColors[service.status] || borderColors.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${borderColor} ${isHovered ? 'shadow-xl -translate-y-1' : 'shadow-sm'}`}
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Avatar with status dot */}
          <div className="relative flex-shrink-0">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-white text-base font-bold shadow-lg transition-all duration-300 ${isHovered ? 'shadow-slate-800/30 scale-105' : ''}`}>
              {name.charAt(0).toUpperCase()}
            </div>
            {service.status === 'active' && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            {/* Title row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-slate-900 truncate hover:text-blue-600 transition-colors">
                  {name}
                </h4>
                <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                  <StatusBadge status={service.status} />
                  {service.plan && (
                    <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider ring-1 ring-slate-200/50">
                      {service.plan}
                    </span>
                  )}
                </div>
              </div>
              {service.expiresAt && (
                <div className="text-right flex-shrink-0 bg-slate-50/80 px-3.5 py-2 rounded-xl border border-slate-100/60">
                  <p className="text-[10px] text-slate-400 font-medium">Expires</p>
                  <p className="text-xs font-semibold text-slate-700">{fmtDate(service.expiresAt)}</p>
                  <p className={`text-[10px] font-medium ${daysLeft === 'Expired' ? 'text-red-500' : 'text-emerald-500'}`}>
                    {daysLeft}
                  </p>
                </div>
              )}
            </div>

            {/* Document status */}
            <div className="mt-3 pt-3 border-t border-slate-100/80">
              <DocumentStatus serviceId={id} serviceName={name} />
            </div>

            {/* Progress bar */}
            {PROGRESS_STEPS.includes(service.status) && (
              <div className="mt-3">
                <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                  <span className="font-medium">Progress</span>
                  <span className="font-bold">{progressPct}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${progressColors[service.status] || progressColors.default}`}
                  />
                </div>
              </div>
            )}

            {/* Toggle details */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2.5 text-[11px] text-slate-400 hover:text-slate-700 font-medium flex items-center gap-1 transition-colors hover:bg-slate-50 px-2.5 py-0.5 rounded-lg"
            >
              {expanded ? 'Hide details' : 'View details'}
              <FiChevronDown className={`w-3 h-3 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
                    {[
                      ['Service ID', <span className="font-mono text-slate-600 truncate bg-slate-50/80 px-2 py-0.5 rounded">{id}</span>],
                      ['Plan',       <span className="capitalize text-slate-700 font-medium">{service.plan || 'Standard'}</span>],
                      ['Started',    <span className="text-slate-600">{fmtDate(service.startedAt)}</span>],
                      ['Updated',    <span className="text-slate-600">{fmtDate(service.updatedAt)}</span>],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <p className="text-[10px] text-slate-400 mb-0.5 uppercase tracking-wider">{k}</p>
                        <p className="text-slate-700">{v}</p>
                      </div>
                    ))}
                    {service.notes && (
                      <div className="col-span-2">
                        <p className="text-[10px] text-slate-400 mb-0.5 uppercase tracking-wider">Notes</p>
                        <p className="text-slate-600 text-[11px] leading-relaxed bg-slate-50/80 p-2.5 rounded-xl whitespace-pre-wrap">
                          {service.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Invoice Card ─────────────────────────────────────────────────────────────

const INV_STATUS = {
  paid:      'bg-emerald-50 text-emerald-700 ring-emerald-200/70',
  generated: 'bg-blue-50 text-blue-700 ring-blue-200/70',
  sent:      'bg-violet-50 text-violet-700 ring-violet-200/70',
  viewed:    'bg-indigo-50 text-indigo-700 ring-indigo-200/70',
  overdue:   'bg-red-50 text-red-600 ring-red-200/70',
  cancelled: 'bg-slate-100 text-slate-500 ring-slate-200/70',
  draft:     'bg-amber-50 text-amber-700 ring-amber-200/70',
};

const InvoiceCard = ({ invoice }) => {
  const [hovered, setHovered] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const token = () => localStorage.getItem('accessToken') || localStorage.getItem('token');
  const open = (path) => window.open(`${API_URL}/api/invoices/${invoice._id}/${path}?token=${token()}`, '_blank');

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex items-center gap-4 px-4 py-3.5 border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-all duration-200 rounded-lg"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-sm font-semibold text-slate-900 font-mono tracking-tight">
            {invoice.invoiceNumber || 'INV-0000'}
          </span>
          <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ring-1 ring-inset uppercase tracking-wider
            ${INV_STATUS[invoice.status] || INV_STATUS.draft}`}>
            {invoice.status || 'draft'}
          </span>
          {invoice.paymentStatus === 'paid' && (
            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-200/70">
              Paid
            </span>
          )}
        </div>
        <p className="text-[11px] text-slate-400 mt-0.5 truncate">
          {invoice.serviceDetails?.name || invoice.service?.name || 'Service'} · {fmtDate(invoice.invoiceDate)}
        </p>
      </div>

      <span className="text-sm font-bold text-slate-900 tabular-nums flex-shrink-0">
        {fmtCurrency(invoice.totalAmount)}
      </span>

      <div className={`flex items-center gap-0.5 transition-all duration-200 ${hovered ? 'opacity-100' : 'opacity-0 md:group-hover:opacity-100'}`}>
        {[
          { icon: FiEye,       title: 'Preview',  fn: () => open('preview'),  cls: 'hover:text-blue-600 hover:bg-blue-50' },
          { icon: FiDownload,  title: 'Download', fn: () => open('download'), cls: 'hover:text-emerald-600 hover:bg-emerald-50' },
          { icon: FiPrinter,   title: 'Print',    fn: () => open('preview'),  cls: 'hover:text-slate-700 hover:bg-slate-100' },
        ].map(({ icon: Icon, title, fn, cls }) => (
          <button key={title} onClick={fn} title={title}
            className={`p-1.5 rounded-lg text-slate-400 transition-all duration-200 ${cls}`}>
            <Icon className="w-3.5 h-3.5" />
          </button>
        ))}
        <Link to={`/invoices/${invoice._id}`} title="Open"
          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200">
          <FiExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.div>
  );
};

// ─── Order Row ────────────────────────────────────────────────────────────────

const OrderRow = ({ order }) => {
  const status = order.orderStatus === 'completed' ? 'completed' :
                 order.orderStatus === 'cancelled' ? 'cancelled' :
                 order.orderStatus === 'processing' ? 'processing' : 'pending';

  return (
    <div className="flex items-center gap-4 px-4 py-3.5 border-b border-slate-100 last:border-0 hover:bg-slate-50/70 transition-colors duration-200 rounded-lg">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-xs font-mono font-semibold text-slate-900">
            #{order.invoiceNumber || order._id?.slice(-6) || '—'}
          </span>
          <StatusBadge status={status} size="xs" />
        </div>
        <p className="text-[11px] text-slate-400 mt-0.5 truncate">
          {order.service?.name || order.serviceName || 'Unknown service'} · {fmtDate(order.createdAt)}
        </p>
      </div>
      <span className="text-sm font-bold text-slate-900 tabular-nums flex-shrink-0">
        {fmtCurrency(order.amount)}
      </span>
    </div>
  );
};

// ─── Section Shell ────────────────────────────────────────────────────────────

const Section = ({ title, subtitle, icon: Icon, gradient, action, children, className = '' }) => {
  const gradients = {
    blue: 'from-blue-500 to-indigo-600',
    emerald: 'from-emerald-500 to-teal-600',
    purple: 'from-purple-500 to-pink-600',
    amber: 'from-amber-500 to-orange-600',
    indigo: 'from-indigo-500 to-purple-600',
    slate: 'from-slate-500 to-slate-700',
    rose: 'from-rose-500 to-pink-600',
    cyan: 'from-cyan-500 to-blue-600',
  };

  const bg = gradients[gradient] || gradients.blue;

  return (
    <div className={`bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${className}`}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100/80">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${bg} flex items-center justify-center shadow-lg opacity-90`}>
              <Icon className="w-4 h-4 text-white" />
            </div>
          )}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
            {subtitle && <p className="text-[11px] text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
      <div className="p-1">
        {children}
      </div>
    </div>
  );
};

// ─── Quick Action Button ─────────────────────────────────────────────────────

const QuickAction = ({ to, icon: Icon, label, gradient, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay || 0 }}
    whileHover={{ y: -3, scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
  >
    <Link
      to={to}
      className="group block bg-white border border-slate-200/80 rounded-2xl p-4 hover:shadow-xl hover:border-slate-300/80 transition-all duration-300 text-center"
    >
      <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <span className="text-xs font-medium text-slate-600 mt-3 block group-hover:text-slate-900 transition-colors">
        {label}
      </span>
    </Link>
  </motion.div>
);

// ─── Welcome Banner ──────────────────────────────────────────────────────────

const WelcomeBanner = ({ user, stats }) => {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return (<>Good <span className="text-orange-400">Morning</span></>);
    if (hour < 17) return (<>Good <span className="text-blue-400">Afternoon</span></>);
    if (hour < 21) return (<>Good <span className="text-purple-400">Evening</span></>);
    return (<>Good <span className="text-gray-400">Night</span></>);
  };

  const getDate = () => {
    return new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-6 mb-6 shadow-xl shadow-slate-900/20"
    >
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />

      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-3xl">👋</span>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">
                {getGreeting()}, {user?.fullName?.split(' ')[0] || 'User'}!
              </h2>
              <p className="text-sm text-slate-300/80 mt-0.5">
                {getDate()}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-300/70 mt-2 max-w-lg leading-relaxed">
            Here's what's happening with your services and orders today.
          </p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </motion.div>
  );
};

// ─── Main Dashboard ───────────────────────────────────────────────────────────

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loading,       setLoading]       = useState(true);
  const [refreshing,    setRefreshing]    = useState(false);
  const [stats,         setStats]         = useState({
    totalOrders: 0, activeServices: 0, totalSpent: 0,
    pendingOrders: 0, completedOrders: 0, cancelledOrders: 0,
    totalInvoices: 0, unpaidInvoices: 0,
  });
  const [recentOrders,     setRecentOrders]     = useState([]);
  const [serviceStatuses,  setServiceStatuses]  = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [statusFilter,     setStatusFilter]     = useState('all');
  const [searchQuery,      setSearchQuery]      = useState('');
  const [invoices,         setInvoices]         = useState([]);
  const [invoiceLoading,   setInvoiceLoading]   = useState(false);
  const [invoiceFilter,    setInvoiceFilter]    = useState('all');

  useEffect(() => { fetchAll(); }, []);
  useEffect(() => { filterServices(); }, [serviceStatuses, statusFilter, searchQuery]);

  const fetchAll = async () => {
    setLoading(true);
    try { await Promise.all([loadOrders(), loadInvoices()]); }
    catch { showToast.error('Failed to load dashboard'); }
    finally { setLoading(false); setRefreshing(false); }
  };

  const loadOrders = async () => {
    try {
      const [oRes, sRes] = await Promise.all([
        userApi.getMyOrders(),
        userApi.getMyServiceStatuses(),
      ]);

      const orders   = oRes?.data?.data || oRes?.data || oRes?.data?.orders || [];
      const services = sRes?.data?.data || sRes?.data || sRes?.data?.statuses || [];

      setServiceStatuses(Array.isArray(services) ? services : []);
      setFilteredServices(Array.isArray(services) ? services : []);
      setRecentOrders((Array.isArray(orders) ? orders : []).slice(0, 5));

      const o = Array.isArray(orders) ? orders : [];
      const s = Array.isArray(services) ? services : [];
      setStats(prev => ({
        ...prev,
        totalOrders:     o.length,
        activeServices:  s.filter(x => ['active','processing'].includes(x.status)).length,
        pendingOrders:   o.filter(x => ['pending','processing'].includes(x.orderStatus)).length,
        completedOrders: o.filter(x => x.orderStatus === 'completed').length,
        cancelledOrders: o.filter(x => x.orderStatus === 'cancelled').length,
        totalSpent:      o.filter(x => x.orderStatus === 'completed').reduce((s, x) => s + (x.amount || 0), 0),
      }));
    } catch (error) {
      console.error('❌ Error loading orders:', error);
    }
  };

  const loadInvoices = async () => {
    if (!user) return;
    setInvoiceLoading(true);
    try {
      const r = await invoiceApi.getMyInvoices({ limit: 10 });
      const list = r?.data?.data || r?.data?.invoices || (Array.isArray(r?.data) ? r.data : []);
      setInvoices(Array.isArray(list) ? list : []);
      setStats(prev => ({
        ...prev,
        totalInvoices: list.length,
        unpaidInvoices: list.filter(i => !['paid','cancelled'].includes(i.status)).length,
      }));
    } catch (error) {
      console.error('❌ Error loading invoices:', error);
    } finally {
      setInvoiceLoading(false);
    }
  };

  const filterServices = () => {
    let f = [...serviceStatuses];
    if (statusFilter !== 'all') f = f.filter(s => s.status === statusFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      f = f.filter(s =>
        [s.serviceId?.name, s.serviceName, s.name, s.category, s.status, s.plan]
          .some(v => v?.toLowerCase().includes(q))
      );
    }
    f.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    setFilteredServices(f);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAll();
    showToast.success('Dashboard refreshed');
  };

  const handleLogout = async () => { await logout(); navigate('/login'); };

  const filteredInvoices = invoiceFilter === 'all'
    ? invoices
    : invoices.filter(i => i.status === invoiceFilter);

  const STATUS_FILTERS = [
    { value: 'all',        label: 'All', icon: FiGrid },
    { value: 'active',     label: 'Active', icon: FiCheck },
    { value: 'processing', label: 'Processing', icon: FiLoader },
    { value: 'pending',    label: 'Pending', icon: FiClock },
    { value: 'completed',  label: 'Completed', icon: FiCheckCircle },
    { value: 'cancelled',  label: 'Cancelled', icon: FiXCircle },
    { value: 'expired',    label: 'Expired', icon: FiAlertCircle },
  ];

  const INV_FILTERS = [
    { value: 'all', label: 'All Statuses' },
    { value: 'paid', label: 'Paid' },
    { value: 'generated', label: 'Generated' },
    { value: 'sent', label: 'Sent' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  // ── Loading ──────────────────────────────────────────────────────────────────

  if (loading) return (
    <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading dashboard…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while we fetch your data</p>
      </div>
    </div>
  );

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">

        {/* ── Header ─────────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shadow-lg shadow-slate-800/20">
              <FiUser className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
              <p className="text-sm text-slate-500">
                Welcome back, <span className="text-slate-700 font-medium">{user?.fullName || 'User'}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow disabled:opacity-50"
            >
              <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing…' : 'Refresh'}
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link to="/profile/edit"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow">
                <FiEdit2 className="w-4 h-4" />
                Edit Profile
              </Link>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-xl hover:bg-red-50 hover:border-red-300 transition-all shadow-sm hover:shadow"
            >
              <FiLogOut className="w-4 h-4" />
              Logout
            </motion.button>
          </div>
        </div>

        {/* ── Welcome Banner ──────────────────────────────────────────────────── */}
        <WelcomeBanner user={user} />

        {/* ── Profile Card ────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="relative bg-white border border-slate-200/80 rounded-2xl p-6 mb-6 shadow-sm hover:shadow-xl hover:border-slate-300/80 transition-all duration-300 overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/5 rounded-full blur-2xl" />

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative flex-shrink-0">
              <div className="relative w-20 h-20 rounded-full flex-shrink-0">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-2xl font-bold overflow-hidden shadow-lg shadow-blue-500/20 ring-2 ring-white/10 ring-offset-1.2 ring-offset-gray-800">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
                  ) : (
                    user?.fullName?.charAt(0)?.toUpperCase() || 'U'
                  )}
                </div>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-lg font-bold text-slate-900">
                  {user?.fullName || 'Unknown'}
                </h2>

                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50/80 ring-1 ring-emerald-200/70 ring-inset px-3 py-0.5 rounded-full uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Active
                </span>

                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-slate-500 bg-slate-100 px-3 py-0.5 rounded-full">
                  <FiCalendar className="w-3 h-3" />
                  Member since {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '—'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3">
                {[
                  { icon: FiMail, value: user?.email || '—', label: 'Email' },
                  { icon: FiPhone, value: user?.phone || '—', label: 'Phone' },
                  { icon: FiMapPin, value: user?.userDetails?.address?.city || '—', label: 'Location' },
                ].map(({ icon: Icon, value, label }, i) => (
                  <div
                    key={i}
                    className="group/item flex items-center gap-2.5 text-xs text-slate-600 bg-slate-50/80 hover:bg-slate-100/80 px-3.5 py-2.5 rounded-xl border border-slate-100/60 hover:border-slate-200/80 transition-all duration-200"
                  >
                    <div className="w-7 h-7 rounded-lg bg-white/80 flex items-center justify-center flex-shrink-0 border border-slate-100/60 group-hover/item:border-slate-200/80 transition-all">
                      <Icon className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-slate-600 transition-colors" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] text-slate-400 uppercase tracking-wider font-medium">{label}</p>
                      <p className="text-xs font-medium text-slate-700 truncate">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/profile/edit"
              className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-all shadow-sm hover:shadow"
            >
              <FiEdit2 className="w-4 h-4" />
              Edit Profile
            </Link>
          </div>
        </motion.div>

        {/* ── Stats Grid ──────────────────────────────────────────────────────── */}
        <StatsGrid stats={stats} />

        {/* ── Two-column grid ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">

          {/* Invoices */}
          <Section
            title="Invoices"
            subtitle={`${filteredInvoices.length} invoice${filteredInvoices.length !== 1 ? 's' : ''}`}
            icon={FiFileText}
            gradient="indigo"
            action={
              <div className="flex items-center gap-2">
                <select
                  value={invoiceFilter}
                  onChange={e => setInvoiceFilter(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                >
                  {INV_FILTERS.map(({ value, label }) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
                <Link to="/invoices"
                  className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all whitespace-nowrap">
                  View all <FiArrowRight className="w-3 h-3" />
                </Link>
              </div>
            }
          >
            {invoiceLoading ? (
              <div className="py-12 flex flex-col items-center gap-2 text-slate-400">
                <div className="w-8 h-8 border-3 border-slate-200 border-t-indigo-600 rounded-full animate-spin" />
                <span className="text-xs font-medium">Loading invoices…</span>
              </div>
            ) : filteredInvoices.length === 0 ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <FiFileText className="w-7 h-7 text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-500">No invoices yet</p>
                <p className="text-xs text-slate-400 mt-1">Invoices appear after your first payment</p>
                <Link to="/services" className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">
                  Explore services →
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredInvoices.slice(0, 6).map(inv => <InvoiceCard key={inv._id} invoice={inv} />)}
                {filteredInvoices.length > 6 && (
                  <div className="px-4 py-3 text-center border-t border-slate-100">
                    <Link to="/invoices" className="text-xs text-blue-600 hover:text-blue-700 font-medium hover:underline">
                      View all {filteredInvoices.length} invoices →
                    </Link>
                  </div>
                )}
              </div>
            )}
          </Section>

          {/* Recent Orders */}
          <Section
            title="Recent Orders"
            subtitle={`${recentOrders.length} order${recentOrders.length !== 1 ? 's' : ''}`}
            icon={FiShoppingBag}
            gradient="emerald"
            action={
              <Link to="/orders"
                className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all">
                View all <FiArrowRight className="w-3 h-3" />
              </Link>
            }
          >
            {recentOrders.length === 0 ? (
              <div className="py-12 text-center">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <FiShoppingBag className="w-7 h-7 text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-500">No orders yet</p>
                <p className="text-xs text-slate-400 mt-1">Start exploring our services</p>
                <Link to="/services" className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">
                  Browse services →
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {recentOrders.map((order, i) => (
                  <OrderRow key={i} order={order} />
                ))}
              </div>
            )}
          </Section>
        </div>

        {/* ── Services Section ─────────────────────────────────────────────────── */}
        <Section
          title="Services"
          subtitle={`${filteredServices.length} service${filteredServices.length !== 1 ? 's' : ''}`}
          icon={FiPackage}
          gradient="blue"
          className="mb-5"
          action={
            <div className="flex items-center gap-2 flex-wrap justify-end">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                <input
                  type="text"
                  placeholder="Search services…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg w-40 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
              <div className="flex gap-1 flex-wrap">
                {STATUS_FILTERS.map(opt => {
                  const Icon = opt.icon;
                  const isActive = statusFilter === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setStatusFilter(opt.value)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all duration-200 flex items-center gap-1
                        ${isActive
                          ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                          : 'bg-white border border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                      {Icon && <Icon className={`w-3 h-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          }
        >
          <div className="p-5">
            {filteredServices.length === 0 ? (
              <div className="py-16 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FiPackage className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-base font-semibold text-slate-500">No services found</p>
                <p className="text-sm text-slate-400 mt-1">
                  {searchQuery || statusFilter !== 'all' ? 'Try adjusting your filters' : 'Purchase a service to get started'}
                </p>
                {!searchQuery && statusFilter === 'all' && (
                  <Link to="/services" className="mt-4 inline-block text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">
                    Browse services →
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filteredServices.map((svc, i) => (
                  <ServiceCard key={svc._id || i} service={svc} index={i} />
                ))}
              </div>
            )}
          </div>
        </Section>

        {/* ── Quick Actions ─────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <QuickAction to="/services" icon={FiPackage} label="Services" gradient="from-blue-500 to-indigo-600" delay={0.3} />
          <QuickAction to="/orders" icon={FiShoppingBag} label="Orders" gradient="from-emerald-500 to-teal-600" delay={0.35} />
          <QuickAction to="/invoices" icon={FiFileText} label="Invoices" gradient="from-indigo-500 to-purple-600" delay={0.4} />
          <QuickAction to="/profile/edit" icon={FiUser} label="Profile" gradient="from-purple-500 to-pink-600" delay={0.45} />
          <QuickAction to="/support" icon={FiAlertCircle} label="Support" gradient="from-amber-500 to-orange-600" delay={0.5} />
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;