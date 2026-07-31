// src/pages/user/InvoicesList.jsx

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiFileText, 
  FiDownload, 
  FiEye, 
  FiPrinter,
  FiArrowLeft,
  FiSearch,
  FiFilter,
  FiChevronDown,
  FiExternalLink,
  FiCalendar,
  FiDollarSign,
  FiPackage,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiAlertCircle,
  FiRefreshCw
} from 'react-icons/fi';
import { invoiceApi } from '../../api/invoiceApi';
import showToast from '../../components/common/Toast';

const InvoicesList = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    paid: 0,
    pending: 0,
    overdue: 0
  });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const getAuthToken = () => {
    return localStorage.getItem('accessToken') || localStorage.getItem('token');
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const response = await invoiceApi.getMyInvoices({ limit: 100 });
      
      let invoicesData = [];
      if (response?.data?.data && Array.isArray(response.data.data)) {
        invoicesData = response.data.data;
      } else if (response?.data && Array.isArray(response.data)) {
        invoicesData = response.data;
      }
      
      setInvoices(invoicesData);
      
      const paid = invoicesData.filter(inv => inv.status === 'paid' || inv.paymentStatus === 'paid').length;
      const overdue = invoicesData.filter(inv => inv.status === 'overdue').length;
      const pending = invoicesData.filter(inv => inv.status !== 'paid' && inv.status !== 'cancelled' && inv.status !== 'overdue').length;
      
      setStats({
        total: invoicesData.length,
        paid,
        pending,
        overdue
      });
      
    } catch (error) {
      console.error('Error fetching invoices:', error);
      showToast.error('Failed to load invoices');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchInvoices();
    showToast.success('Invoices refreshed');
  };

  const handleDownload = (id) => {
    const token = getAuthToken();
    if (!token) {
      showToast.error('Please login to download invoices');
      return;
    }
    window.open(`${API_URL}/api/invoices/${id}/download?token=${token}`, '_blank');
  };

  const handlePreview = (id) => {
    const token = getAuthToken();
    if (!token) {
      showToast.error('Please login to preview invoices');
      return;
    }
    window.open(`${API_URL}/api/invoices/${id}/preview?token=${token}`, '_blank');
  };

  const handlePrint = (id) => {
    const token = getAuthToken();
    if (!token) {
      showToast.error('Please login to print invoices');
      return;
    }
    window.open(`${API_URL}/api/invoices/${id}/preview?token=${token}`, '_blank');
  };

  const getStatusColor = (status) => {
    const colors = {
      'paid': 'bg-emerald-50 text-emerald-700 border-emerald-200',
      'generated': 'bg-blue-50 text-blue-700 border-blue-200',
      'sent': 'bg-purple-50 text-purple-700 border-purple-200',
      'viewed': 'bg-indigo-50 text-indigo-700 border-indigo-200',
      'overdue': 'bg-red-50 text-red-700 border-red-200',
      'cancelled': 'bg-slate-50 text-slate-700 border-slate-200',
      'draft': 'bg-amber-50 text-amber-700 border-amber-200',
    };
    return colors[status] || 'bg-slate-50 text-slate-700 border-slate-200';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'paid': FiCheckCircle,
      'overdue': FiAlertCircle,
      'cancelled': FiXCircle,
      'generated': FiClock,
      'sent': FiClock,
      'viewed': FiClock,
    };
    return icons[status] || FiClock;
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.invoiceNumber?.toLowerCase().includes(search.toLowerCase()) ||
      invoice.serviceDetails?.name?.toLowerCase().includes(search.toLowerCase()) ||
      invoice.customerDetails?.name?.toLowerCase().includes(search.toLowerCase());
    
    const matchesFilter = filter === 'all' || invoice.status === filter;
    
    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return `₹${amount?.toLocaleString() || 0}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Invoices…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching invoices</p>
      </div>
    </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
        <div>
          <div className="flex items-center gap-3">
            <Link 
              to="/dashboard" 
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
            >
              <FiArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Invoices</h1>
              <p className="text-sm text-slate-500">
                {filteredInvoices.length} invoice{filteredInvoices.length !== 1 ? 's' : ''} found
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all text-sm disabled:opacity-50"
        >
          <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {/* Stats - More Compact */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-5">
        <StatCard label="Total" value={stats.total} color="blue" />
        <StatCard label="Paid" value={stats.paid} color="emerald" />
        <StatCard label="Pending" value={stats.pending} color="amber" />
        <StatCard label="Overdue" value={stats.overdue} color="red" />
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by invoice number, service, customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-4 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-w-[140px]"
        >
          <option value="all">All Statuses</option>
          <option value="generated">Generated</option>
          <option value="sent">Sent</option>
          <option value="viewed">Viewed</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {/* Invoices List - More Compact */}
      {filteredInvoices.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-100 flex items-center justify-center">
            <FiFileText className="w-8 h-8 text-slate-300" />
          </div>
          <h3 className="text-lg font-semibold text-slate-800">No Invoices Found</h3>
          <p className="text-sm text-slate-500 mt-1">
            {search || filter !== 'all' 
              ? 'Try adjusting your search or filters'
              : 'You don\'t have any invoices yet'}
          </p>
          {!search && filter === 'all' && (
            <Link to="/services" className="mt-3 inline-block text-blue-600 font-medium hover:text-blue-700 text-sm">
              Browse Services →
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredInvoices.map((invoice, index) => {
            const StatusIcon = getStatusIcon(invoice.status);
            
            return (
              <motion.div
                key={invoice._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="bg-white border border-slate-200 rounded-lg hover:shadow-md transition-all overflow-hidden"
              >
                <div className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* Icon */}
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0 shadow-lg shadow-blue-500/20">
                      <FiFileText className="w-4 h-4" />
                    </div>

                    {/* Invoice Info - Compact */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-slate-900">
                          {invoice.invoiceNumber}
                        </span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${getStatusColor(invoice.status)}`}>
                          {invoice.status?.toUpperCase() || 'GENERATED'}
                        </span>
                        {invoice.paymentStatus === 'paid' && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">
                            PAID
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                        <span className="flex items-center gap-1 truncate">
                          <FiPackage className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{invoice.serviceDetails?.name || invoice.service?.name || 'Service'}</span>
                        </span>
                        <span className="flex items-center gap-1 flex-shrink-0">
                          <FiCalendar className="w-3 h-3" />
                          {formatDate(invoice.invoiceDate)}
                        </span>
                      </div>
                    </div>

                    {/* Amount & Actions */}
                    <div className="flex items-center gap-4 flex-shrink-0">
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-900">
                          {formatCurrency(invoice.totalAmount)}
                        </p>
                        <p className="text-[10px] text-slate-400 capitalize">
                          {invoice.paymentMethod?.replace('_', ' ') || 'N/A'}
                        </p>
                      </div>
                      <div className="flex gap-0.5">
                        <button
                          onClick={() => handlePreview(invoice._id)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                          title="Preview Invoice"
                        >
                          <FiEye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDownload(invoice._id)}
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-all"
                          title="Download PDF"
                        >
                          <FiDownload className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handlePrint(invoice._id)}
                          className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded transition-all"
                          title="Print Invoice"
                        >
                          <FiPrinter className="w-3.5 h-3.5" />
                        </button>
                        <Link
                          to={`/invoices/${invoice._id}`}
                          className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-all"
                          title="View Details"
                        >
                          <FiExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ==========================================================
// STAT CARD COMPONENT - More Compact
// ==========================================================

const StatCard = ({ label, value, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
    red: 'bg-red-50 text-red-600 border-red-200',
  };

  return (
    <div className={`${colors[color]} border rounded-lg px-3 py-2 text-center`}>
      <p className="text-[10px] font-medium uppercase tracking-wider">{label}</p>
      <p className="text-lg font-bold">{value}</p>
    </div>
  );
};

export default InvoicesList;