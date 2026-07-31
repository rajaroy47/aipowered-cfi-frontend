// src/pages/admin/AdminOrders.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiEye, 
  FiRefreshCw, 
  FiSearch,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiDollarSign,
  FiUser,
  FiPackage,
  FiCalendar,
  FiMail,
  FiPhone,
  FiMapPin,
  FiFileText,
  FiBox,
  FiShoppingBag,
  FiCreditCard,
  FiArrowRight,
  FiInfo,
  FiDownload,
  FiPrinter,
  FiShare2,
  FiChevronLeft,
  FiChevronRight,
  FiCopy,
  FiCheck,
  FiAlertCircle,
  FiLoader,
  FiSend,
  FiArchive
} from 'react-icons/fi';
import { LuUsers, LuClock, LuDollarSign, LuPackage, LuTruck } from "react-icons/lu";
import { BsFillCheckCircleFill, BsFillExclamationCircleFill } from "react-icons/bs";
import AdminLayout from './AdminLayout';
import DataTable from '../../components/admin/DataTable';
import StatusBadge from '../../components/admin/StatusBadge';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// STATUS CONFIGURATION
// ==========================================================

const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    icon: FiClock,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    progress: 'w-1/4'
  },
  processing: {
    label: 'Processing',
    icon: FiLoader,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    progress: 'w-1/2'
  },
  completed: {
    label: 'Completed',
    icon: FiCheckCircle,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    progress: 'w-full'
  },
  cancelled: {
    label: 'Cancelled',
    icon: FiXCircle,
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
    progress: 'w-0'
  },
  failed: {
    label: 'Failed',
    icon: FiAlertCircle,
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-700',
    progress: 'w-0'
  }
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ status: '' });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getOrders({ limit: 100 });
      
      let ordersData = [];
      if (response?.data?.data) {
        ordersData = response.data.data;
      } else if (response?.data) {
        ordersData = response.data;
      } else if (Array.isArray(response)) {
        ordersData = response;
      }
      
      setOrders(ordersData || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      showToast.error('Failed to fetch orders');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId);
      await adminApi.updateOrderStatus(orderId, { orderStatus: status });
      showToast.success(`Order status updated to ${status}`);
      fetchOrders();
    } catch (error) {
      showToast.error('Failed to update order status');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const getOrderStats = () => {
    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.orderStatus === 'pending').length,
      processing: orders.filter(o => o.orderStatus === 'processing').length,
      completed: orders.filter(o => o.orderStatus === 'completed').length,
      cancelled: orders.filter(o => o.orderStatus === 'cancelled').length,
      failed: orders.filter(o => o.orderStatus === 'failed').length,
      totalRevenue: orders.filter(o => o.orderStatus === 'completed')
        .reduce((sum, o) => sum + (o.amount || 0), 0)
    };
    return stats;
  };

  const stats = getOrderStats();

  const columns = [
    {
      key: 'orderId',
      label: 'Order ID',
      render: (row) => (
        <span className="font-mono text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-1 rounded-lg">
          #{row._id?.slice(-6) || 'N/A'}
        </span>
      )
    },
    {
      key: 'user',
      label: 'Customer',
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
            {row.user?.fullName?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="font-medium text-slate-800 text-sm">{row.user?.fullName || 'Unknown'}</p>
            <p className="text-xs text-slate-400">{row.user?.email || ''}</p>
          </div>
        </div>
      )
    },
    {
      key: 'service',
      label: 'Service',
      render: (row) => (
        <div>
          <p className="font-medium text-slate-800 text-sm">{row.service?.name || 'Unknown'}</p>
          <p className="text-xs text-slate-400 capitalize flex items-center gap-1">
            <FiPackage className="text-[10px]" />
            {row.plan}
          </p>
        </div>
      )
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => (
        <span className="font-bold text-slate-900 text-sm">₹{row.amount?.toLocaleString()}</span>
      )
    },
    {
      key: 'orderStatus',
      label: 'Status',
      render: (row) => {
        const config = STATUS_CONFIG[row.orderStatus] || STATUS_CONFIG.pending;
        return (
          <select
            value={row.orderStatus}
            onChange={(e) => handleUpdateStatus(row._id, e.target.value)}
            disabled={updatingOrderId === row._id}
            className={`px-3 py-1.5 rounded-lg border text-sm font-medium focus:outline-none focus:ring-2 transition-all ${
              config.bg
            } ${config.border} ${config.text} ${
              updatingOrderId === row._id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-sm'
            }`}
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="failed">Failed</option>
          </select>
        );
      }
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => (
        <div className="text-sm text-slate-600">
          <div>{new Date(row.createdAt).toLocaleDateString()}</div>
          <div className="text-xs text-slate-400">{new Date(row.createdAt).toLocaleTimeString()}</div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <button
          onClick={() => setSelectedOrder(row)}
          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200 group"
        >
          <FiEye className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>
      )
    }
  ];

  const filteredOrders = (orders || []).filter(order => {
    const matchesSearch = order.user?.fullName?.toLowerCase().includes(search.toLowerCase()) ||
                         order.user?.email?.toLowerCase().includes(search.toLowerCase()) ||
                         order.service?.name?.toLowerCase().includes(search.toLowerCase()) ||
                         order._id?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !filter.status || order.orderStatus === filter.status;
    return matchesSearch && matchesStatus;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* ==========================================================
            HEADER
        ========================================================== */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiShoppingBag className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
                <p className="text-sm text-slate-500">
                  Manage all orders • {filteredOrders.length} orders
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={fetchOrders}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow"
          >
            <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* ==========================================================
            STATS CARDS
        ========================================================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          <StatCard
            label="Total"
            value={stats.total}
            icon={FiShoppingBag}
            color="blue"
          />
          <StatCard
            label="Pending"
            value={stats.pending}
            icon={FiClock}
            color="amber"
          />
          <StatCard
            label="Processing"
            value={stats.processing}
            icon={FiLoader}
            color="blue"
          />
          <StatCard
            label="Completed"
            value={stats.completed}
            icon={FiCheckCircle}
            color="emerald"
          />
          <StatCard
            label="Cancelled"
            value={stats.cancelled}
            icon={FiXCircle}
            color="red"
          />
          <StatCard
            label="Revenue"
            value={`₹${stats.totalRevenue.toLocaleString()}`}
            icon={FiDollarSign}
            color="purple"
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
              placeholder="Search by customer, service or order ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <select
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        {/* ==========================================================
            TABLE
        ========================================================== */}
        <DataTable
          columns={columns}
          data={filteredOrders}
          loading={loading}
          msg={["Loading Order Details...", "Please wait while fetching order details"]}
          emptyMessage="No orders found"
        />

        {/* {loading && (
          <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Service…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching service</p>
      </div>
    </div>
        )} */}

        {/* ==========================================================
            ORDER DETAILS MODAL
        ========================================================== */}
        <AnimatePresence>
          {selectedOrder && (
            <OrderDetailsModal
              order={selectedOrder}
              onClose={() => setSelectedOrder(null)}
              onUpdateStatus={handleUpdateStatus}
              isUpdating={updatingOrderId === selectedOrder._id}
            />
          )}
        </AnimatePresence>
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
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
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

// ==========================================================
// ORDER DETAILS MODAL
// ==========================================================

const OrderDetailsModal = ({ order, onClose, onUpdateStatus, isUpdating }) => {
  const statusConfig = STATUS_CONFIG[order.orderStatus] || STATUS_CONFIG.pending;
  const StatusIcon = statusConfig.icon;

  const handleCopyId = () => {
    navigator.clipboard.writeText(order._id);
    showToast.success('Order ID copied');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <FiPackage className="text-white text-xl" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Order Details</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-mono text-sm text-slate-400">
                  #{order._id?.slice(-8)}
                </span>
                <button
                  onClick={handleCopyId}
                  className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <FiCopy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            <FiXCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(92vh-80px)]">
          {/* Status Bar */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${statusConfig.bg}`}>
                  <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                </div>
                <span className={`font-semibold ${statusConfig.text}`}>
                  {statusConfig.label}
                </span>
              </div>
              <span className="text-xs text-slate-400">
                {new Date(order.createdAt).toLocaleString()}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div className={`h-full ${statusConfig.progress} bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-1000`} />
            </div>
            <div className="flex justify-between mt-1.5 text-[10px] text-slate-400">
              <span>Created</span>
              <span>{order.orderStatus}</span>
              <span>Delivered</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Customer Info */}
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FiUser className="text-blue-500 text-sm" />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm">Customer Details</h3>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {order.user?.fullName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{order.user?.fullName || 'Unknown'}</p>
                    <p className="text-xs text-slate-400">{order.user?.email || 'No email'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <FiMail className="w-4 h-4 text-slate-400" />
                  <span>{order.user?.email || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <FiPhone className="w-4 h-4 text-slate-400" />
                  <span>{order.user?.phone || 'N/A'}</span>
                </div>
              </div>
            </div>

            {/* Service Info */}
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center">
                  <FiPackage className="text-purple-500 text-sm" />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm">Service Details</h3>
              </div>
              <div className="space-y-2.5">
                <div>
                  <p className="font-medium text-slate-800 text-sm">{order.service?.name || 'Unknown'}</p>
                  <p className="text-xs text-slate-400 capitalize">Plan: {order.plan}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <FiDollarSign className="w-4 h-4 text-slate-400" />
                  <span className="font-bold text-slate-900">₹{order.amount?.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <FiCalendar className="w-4 h-4 text-slate-400" />
                  <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          {order.planFeatures?.length > 0 && (
            <div className="mt-5 bg-white border border-slate-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <FiCheckCircle className="text-emerald-500 text-sm" />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm">Features</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {order.planFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Status Update */}
          <div className="mt-5 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center">
                <FiClock className="text-amber-500 text-sm" />
              </div>
              <h3 className="font-semibold text-slate-800 text-sm">Update Status</h3>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={order.orderStatus}
                onChange={(e) => onUpdateStatus(order._id, e.target.value)}
                disabled={isUpdating}
                className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="failed">Failed</option>
              </select>
              <button
                onClick={() => {
                  const currentStatus = order.orderStatus;
                  const newStatus = document.querySelector('select')?.value;
                  if (newStatus && newStatus !== currentStatus) {
                    onUpdateStatus(order._id, newStatus);
                  }
                }}
                disabled={isUpdating}
                className="px-4 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isUpdating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                    Updating...
                  </>
                ) : (
                  <>
                    <FiSend className="w-4 h-4" />
                    Update
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminOrders;