// src/pages/admin/AdminServiceStatus.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiRefreshCw, 
  FiSearch, 
  FiFilter, 
  FiCheckCircle, 
  FiXCircle, 
  FiClock, 
  FiAlertCircle,
  FiUser,
  FiPackage,
  FiCalendar,
  FiEdit,
  FiTrash2,
  FiEye,
  FiEyeOff,
  FiActivity,
  FiTrendingUp,
  FiTrendingDown,
  FiArrowUp,
  FiArrowDown,
  FiMoreVertical,
  FiDownload,
  FiPrinter,
  FiChevronDown,
  FiChevronUp,
  FiCheck,
  FiX
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck } from 'react-icons/bs';
import AdminLayout from './AdminLayout';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// STATUS CONFIG
// ==========================================================

const STATUS_CONFIG = {
  active: {
    label: 'Active',
    icon: FiCheckCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500'
  },
  inactive: {
    label: 'Inactive',
    icon: FiXCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    dot: 'bg-red-500'
  },
  pending: {
    label: 'Pending',
    icon: FiClock,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    dot: 'bg-amber-500'
  },
  processing: {
    label: 'Processing',
    icon: FiActivity,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    dot: 'bg-blue-500'
  },
  cancelled: {
    label: 'Cancelled',
    icon: FiAlertCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200',
    dot: 'bg-red-500'
  },
  completed: {
    label: 'Completed',
    icon: FiCheckCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500'
  }
};

// ==========================================================
// STATS CARD COMPONENT
// ==========================================================

const StatCard = ({ label, value, icon: Icon, color, subtitle }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors[color]} border rounded-xl p-4 transition-all hover:shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4" />
          <span className="text-xs font-medium">{label}</span>
        </div>
      </div>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {subtitle && <p className="text-[10px] text-slate-500 mt-0.5">{subtitle}</p>}
    </motion.div>
  );
};

// ==========================================================
// STATUS BADGE COMPONENT
// ==========================================================

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.color} border ${config.border}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminServiceStatus = () => {
  const [loading, setLoading] = useState(true);
  const [statuses, setStatuses] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionType, setActionType] = useState(null); // 'activate', 'complete', 'cancel'
  const [actionNote, setActionNote] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch statuses
      const statusesRes = await adminApi.getServiceStatuses();
      
      let statusesData = [];
      
      if (statusesRes && statusesRes.data) {
        if (Array.isArray(statusesRes.data)) {
          statusesData = statusesRes.data;
        } else if (statusesRes.data.data && Array.isArray(statusesRes.data.data)) {
          statusesData = statusesRes.data.data;
        }
      } else if (Array.isArray(statusesRes)) {
        statusesData = statusesRes;
      }
      
      if (!Array.isArray(statusesData)) {
        statusesData = [];
      }
      
      // Calculate stats from the data
      const total = statusesData.length;
      const active = statusesData.filter(s => s.status === 'active').length;
      const processing = statusesData.filter(s => s.status === 'processing').length;
      const pending = statusesData.filter(s => s.status === 'pending').length;
      const completed = statusesData.filter(s => s.status === 'completed').length;
      const cancelled = statusesData.filter(s => s.status === 'cancelled').length;
      
      setStats({
        total,
        active,
        processing,
        pending,
        completed,
        cancelled
      });
      
      setStatuses(statusesData);
    } catch (error) {
      console.error('Error fetching service status:', error);
      showToast.error('Failed to fetch service status data');
      setStatuses([]);
      setStats({});
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async () => {
    if (!selectedStatus) return;

    try {
      let response;
      let successMessage;

      switch (actionType) {
        case 'activate':
          response = await adminApi.activateService(selectedStatus._id);
          successMessage = 'Service activated successfully';
          break;
        case 'complete':
          response = await adminApi.completeService(selectedStatus._id, { notes: actionNote });
          successMessage = 'Service marked as completed successfully';
          break;
        case 'cancel':
          response = await adminApi.cancelService(selectedStatus._id, { reason: actionNote });
          successMessage = 'Service cancelled successfully';
          break;
        default:
          return;
      }

      showToast.success(successMessage);
      fetchData();
      setShowActionModal(false);
      setActionNote('');
      setSelectedStatus(null);
    } catch (error) {
      showToast.error('Failed to perform action');
    }
  };

  const handleDelete = async (id) => {
    try {
      await adminApi.deleteServiceStatus(id);
      showToast.success('Service status deleted successfully');
      fetchData();
      setShowDeleteModal(false);
    } catch (error) {
      showToast.error('Failed to delete service status');
    }
  };

  const openActionModal = (status, action) => {
    setSelectedStatus(status);
    setActionType(action);
    setActionNote('');
    setShowActionModal(true);
  };

  // Map the API response fields to our component fields
  const mappedStatuses = statuses.map(item => ({
    ...item,
    user: item.subscribedBy || item.user || {},
    service: item.serviceId || item.service || {},
  }));

  const filteredStatuses = Array.isArray(mappedStatuses) ? mappedStatuses.filter(item => {
    const matchesSearch = 
      (item.user?.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.service?.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.plan || '').toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !filterStatus || item.status === filterStatus;
    return matchesSearch && matchesStatus;
  }) : [];

  const getActionButtons = (item) => {
    const buttons = [];
    
    if (item.status === 'processing') {
      buttons.push(
        <button
          key="activate"
          onClick={() => openActionModal(item, 'activate')}
          className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
          title="Activate Service"
        >
          <FiCheckCircle className="w-4 h-4" />
        </button>
      );
    }
    
    if (item.status === 'active') {
      buttons.push(
        <button
          key="complete"
          onClick={() => openActionModal(item, 'complete')}
          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
          title="Mark as Completed"
        >
          <FiCheck className="w-4 h-4" />
        </button>
      );
    }
    
    if (item.status !== 'cancelled' && item.status !== 'completed') {
      buttons.push(
        <button
          key="cancel"
          onClick={() => openActionModal(item, 'cancel')}
          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-all"
          title="Cancel Service"
        >
          <FiX className="w-4 h-4" />
        </button>
      );
    }
    
    buttons.push(
      <button
        key="delete"
        onClick={() => {
          setSelectedStatus(item);
          setShowDeleteModal(true);
        }}
        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
        title="Delete"
      >
        <FiTrash2 className="w-4 h-4" />
      </button>
    );
    
    return buttons;
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-slate-500 font-medium">Loading Service Status…</p>
            <p className="text-xs text-slate-400 mt-1">Please wait while fetching service status</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* ==========================================================
            HEADER
        ========================================================== */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <FiCheckCircle className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Service Status</h1>
                <p className="text-sm text-slate-500">
                  Manage service subscriptions and statuses
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={fetchData}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow"
            >
              <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* ==========================================================
            STATS CARDS
        ========================================================== */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <StatCard
            label="Total"
            value={stats.total || 0}
            icon={FiPackage}
            color="blue"
            subtitle="All subscriptions"
          />
          <StatCard
            label="Active"
            value={stats.active || 0}
            icon={FiCheckCircle}
            color="emerald"
            subtitle="Active services"
          />
          <StatCard
            label="Processing"
            value={stats.processing || 0}
            icon={FiActivity}
            color="orange"
            subtitle="In progress"
          />
          <StatCard
            label="Pending"
            value={stats.pending || 0}
            icon={FiClock}
            color="amber"
            subtitle="Pending"
          />
          <StatCard
            label="Completed"
            value={stats.completed || 0}
            icon={FiCheck}
            color="purple"
            subtitle="Completed"
          />
          <StatCard
            label="Cancelled"
            value={stats.cancelled || 0}
            icon={FiXCircle}
            color="red"
            subtitle="Cancelled"
          />
        </div>

        {/* ==========================================================
            FILTERS
        ========================================================== */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by user, service or plan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="processing">Processing</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* ==========================================================
            STATUSES TABLE
        ========================================================== */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Service</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Plan</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Started</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Updated</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStatuses.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center gap-2">
                        <FiPackage className="w-8 h-8 text-slate-300" />
                        <p>No service statuses found</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredStatuses.map((item, idx) => (
                    <motion.tr
                      key={item._id || idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                            {item.user?.fullName?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-800">{item.user?.fullName || 'Unknown'}</p>
                            <p className="text-xs text-slate-400">{item.user?.email || ''}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3">
                        <p className="text-sm font-medium text-slate-800">{item.service?.name || 'Unknown'}</p>
                        <p className="text-xs text-slate-400">{item.service?.category || ''}</p>
                      </td>
                      <td className="px-6 py-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-purple-50 text-purple-600 text-xs font-medium rounded-full border border-purple-200">
                          <FiPackage className="w-3 h-3" />
                          {item.plan || 'N/A'}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-500">
                        {item.startedAt ? new Date(item.startedAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-500">
                        {item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          {getActionButtons(item)}
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ==========================================================
          ACTION MODAL (Activate / Complete / Cancel)
      ========================================================== */}
      <AnimatePresence>
        {showActionModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowActionModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                {actionType === 'activate' && 'Activate Service'}
                {actionType === 'complete' && 'Complete Service'}
                {actionType === 'cancel' && 'Cancel Service'}
              </h2>
              <p className="text-slate-500 text-sm">
                {actionType === 'activate' && `Are you sure you want to activate this service for ${selectedStatus?.user?.fullName || 'Unknown'}?`}
                {actionType === 'complete' && `Are you sure you want to mark this service as completed for ${selectedStatus?.user?.fullName || 'Unknown'}?`}
                {actionType === 'cancel' && `Are you sure you want to cancel this service for ${selectedStatus?.user?.fullName || 'Unknown'}?`}
              </p>
              
              {(actionType === 'complete' || actionType === 'cancel') && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {actionType === 'complete' ? 'Completion Notes (Optional)' : 'Cancellation Reason (Optional)'}
                  </label>
                  <textarea
                    value={actionNote}
                    onChange={(e) => setActionNote(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    placeholder={actionType === 'complete' ? 'Add completion notes...' : 'Why is this service being cancelled?'}
                  />
                </div>
              )}
              
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowActionModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAction}
                  className={`px-4 py-2 text-white rounded-lg transition-all ${
                    actionType === 'activate' ? 'bg-emerald-600 hover:bg-emerald-700' :
                    actionType === 'complete' ? 'bg-blue-600 hover:bg-blue-700' :
                    'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {actionType === 'activate' && 'Activate'}
                  {actionType === 'complete' && 'Complete'}
                  {actionType === 'cancel' && 'Cancel'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==========================================================
          DELETE MODAL
      ========================================================== */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl"
            >
              <h2 className="text-xl font-bold text-slate-900 mb-2">Delete Service Status</h2>
              <p className="text-slate-500 text-sm">
                Are you sure you want to delete the service status for{' '}
                <strong>{selectedStatus?.user?.fullName || 'Unknown'}</strong> -{' '}
                <strong>{selectedStatus?.service?.name || 'Unknown'}</strong>?
              </p>
              <p className="text-xs text-red-500 mt-2">This action cannot be undone.</p>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDelete(selectedStatus?._id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default AdminServiceStatus;