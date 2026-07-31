// src/pages/user/InvoiceDetails.jsx

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiDownload, 
  FiPrinter, 
  FiExternalLink, 
  FiFileText, 
  FiCalendar, 
  FiDollarSign, 
  FiPackage, 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiRefreshCw,
  FiAlertCircle,
  FiCheckCircle,
  FiClock
} from 'react-icons/fi';
import { invoiceApi } from '../../api/invoiceApi';
import showToast from '../../components/common/Toast';

const InvoiceDetails = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // ✅ Get auth token from localStorage
  const getAuthToken = () => {
    return localStorage.getItem('accessToken') || localStorage.getItem('token');
  };

  useEffect(() => {
    fetchInvoice();
  }, [id]);

  const fetchInvoice = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await invoiceApi.getInvoiceById(id);
      
      let invoiceData = response?.data?.data || response?.data || response;
      
      if (!invoiceData || Object.keys(invoiceData).length === 0) {
        setError('Invoice not found');
        setInvoice(null);
      } else {
        setInvoice(invoiceData);
      }
      
    } catch (error) {
      console.error('Error fetching invoice:', error);
      setError(error.response?.data?.message || 'Failed to load invoice details');
      showToast.error('Failed to load invoice details');
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: Handle download with token
  const handleDownload = () => {
    const token = getAuthToken();
    if (!token) {
      showToast.error('Please login to download invoice');
      return;
    }
    window.open(`${API_URL}/api/invoices/${id}/download?token=${token}`, '_blank');
  };

  // ✅ FIXED: Handle preview with token
  const handlePreview = () => {
    const token = getAuthToken();
    if (!token) {
      showToast.error('Please login to preview invoice');
      return;
    }
    window.open(`${API_URL}/api/invoices/${id}/preview?token=${token}`, '_blank');
  };

  // ✅ FIXED: Handle print with token
  const handlePrint = () => {
    const token = getAuthToken();
    if (!token) {
      showToast.error('Please login to print invoice');
      return;
    }
    window.open(`${API_URL}/api/invoices/${id}/preview?token=${token}`, '_blank');
  };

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

  const getStatusColor = (status) => {
    const colors = {
      'paid': 'bg-emerald-100 text-emerald-700 border-emerald-200',
      'generated': 'bg-blue-100 text-blue-700 border-blue-200',
      'sent': 'bg-purple-100 text-purple-700 border-purple-200',
      'viewed': 'bg-indigo-100 text-indigo-700 border-indigo-200',
      'overdue': 'bg-red-100 text-red-700 border-red-200',
      'cancelled': 'bg-slate-100 text-slate-700 border-slate-200',
      'draft': 'bg-amber-100 text-amber-700 border-amber-200',
    };
    return colors[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const getStatusIcon = (status) => {
    const icons = {
      'paid': FiCheckCircle,
      'overdue': FiAlertCircle,
      'cancelled': FiAlertCircle,
      'generated': FiClock,
      'sent': FiClock,
      'viewed': FiClock,
    };
    return icons[status] || FiClock;
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Invoice…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching invoice</p>
      </div>
    </div>
    );
  }

  // Error State
  if (error || !invoice) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
          <FiAlertCircle className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Invoice Not Found</h2>
        <p className="text-slate-500 mt-2">{error || 'The invoice you\'re looking for doesn\'t exist.'}</p>
        <Link to="/invoices" className="mt-4 inline-block text-blue-600 font-medium hover:text-blue-700">
          ← Back to Invoices
        </Link>
      </div>
    );
  }

  const StatusIcon = getStatusIcon(invoice.status);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Link to="/invoices" className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
            <FiArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Invoice Details</h1>
            <p className="text-sm text-slate-500">{invoice.invoiceNumber}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handlePreview}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all text-sm"
          >
            <FiExternalLink className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-all text-sm"
          >
            <FiDownload className="w-4 h-4" />
            Download PDF
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-all text-sm"
          >
            <FiPrinter className="w-4 h-4" />
            Print
          </button>
        </div>
      </div>

      {/* Invoice Card */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        {/* Invoice Header */}
        <div className="bg-gradient-to-r from-slate-50 to-white p-6 border-b border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {invoice.invoiceNumber}
                </h2>
                <span className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium border ${getStatusColor(invoice.status)}`}>
                  <StatusIcon className="w-3.5 h-3.5" />
                  {invoice.status?.toUpperCase() || 'GENERATED'}
                </span>
                {invoice.paymentStatus === 'paid' && (
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">
                    <FiCheckCircle className="w-3.5 h-3.5" />
                    PAID
                  </span>
                )}
                {invoice.status === 'overdue' && (
                  <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium bg-red-100 text-red-700 border border-red-200 animate-pulse">
                    <FiAlertCircle className="w-3.5 h-3.5" />
                    OVERDUE
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Total Amount</p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900">
                {formatCurrency(invoice.totalAmount)}
              </p>
            </div>
          </div>
        </div>

        {/* Invoice Body */}
        <div className="p-6 space-y-6">
          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500">Invoice Date</p>
              <p className="font-medium text-slate-900">{formatDate(invoice.invoiceDate)}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500">Due Date</p>
              <p className="font-medium text-slate-900">{formatDate(invoice.dueDate)}</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500">Payment Status</p>
              <p className="font-medium text-slate-900 capitalize">{invoice.paymentStatus || 'N/A'}</p>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Customer & Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <FiUser className="w-4 h-4 text-slate-400" />
                Billed To
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                <p className="font-medium text-slate-900">{invoice.customerDetails?.name || 'N/A'}</p>
                <p className="text-sm text-slate-600 flex items-center gap-2">
                  <FiMail className="w-4 h-4 text-slate-400" />
                  {invoice.customerDetails?.email || 'N/A'}
                </p>
                <p className="text-sm text-slate-600 flex items-center gap-2">
                  <FiPhone className="w-4 h-4 text-slate-400" />
                  {invoice.customerDetails?.phone || 'N/A'}
                </p>
                {invoice.customerDetails?.address?.street && (
                  <p className="text-sm text-slate-600 flex items-start gap-2">
                    <FiMapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                    {invoice.customerDetails.address.street}
                    {invoice.customerDetails.address.city && `, ${invoice.customerDetails.address.city}`}
                    {invoice.customerDetails.address.pincode && ` - ${invoice.customerDetails.address.pincode}`}
                  </p>
                )}
                {invoice.customerDetails?.gstin && (
                  <p className="text-sm text-slate-600"><strong>GSTIN:</strong> {invoice.customerDetails.gstin}</p>
                )}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <FiPackage className="w-4 h-4 text-slate-400" />
                From
              </h3>
              <div className="bg-slate-50 rounded-xl p-4 space-y-1">
                <p className="font-medium text-slate-900">{invoice.companyDetails?.name || 'CFI V2.0'}</p>
                <p className="text-sm text-slate-600">{invoice.companyDetails?.address || 'N/A'}</p>
                <p className="text-sm text-slate-600">{invoice.companyDetails?.email || 'support@cfiv2.com'}</p>
                <p className="text-sm text-slate-600">{invoice.companyDetails?.phone || 'N/A'}</p>
                {invoice.companyDetails?.gstin && (
                  <p className="text-sm text-slate-600"><strong>GSTIN:</strong> {invoice.companyDetails.gstin}</p>
                )}
              </div>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Service Details */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <FiPackage className="w-4 h-4 text-slate-400" />
              Service Details
            </h3>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <p className="font-medium text-slate-900">{invoice.serviceDetails?.name || 'Service'}</p>
                  <p className="text-sm text-slate-500 capitalize">Plan: {invoice.serviceDetails?.plan || 'Standard'}</p>
                  {invoice.serviceDetails?.description && (
                    <p className="text-sm text-slate-600 mt-1">{invoice.serviceDetails.description}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Amount</p>
                  <p className="text-lg font-bold text-slate-900">{formatCurrency(invoice.subtotal)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Amount Breakdown */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <FiDollarSign className="w-4 h-4 text-slate-400" />
              Amount Breakdown
            </h3>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-slate-900">{formatCurrency(invoice.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">GST ({invoice.taxRate ?? 0}%)</span>
                  <span className="text-slate-900">{formatCurrency(invoice.taxAmount)}</span>
                </div>
                {invoice.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Discount</span>
                    <span className="text-red-500">-{formatCurrency(invoice.discount)}</span>
                  </div>
                )}
                <div className="border-t border-slate-200 pt-2 flex justify-between font-bold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-slate-900">{formatCurrency(invoice.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div>
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <FiFileText className="w-4 h-4 text-slate-400" />
              Payment Information
            </h3>
            <div className="bg-slate-50 rounded-xl p-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-slate-500">Method</p>
                  <p className="font-medium text-slate-900 capitalize">{invoice.paymentMethod?.replace('_', ' ') || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-slate-500">Transaction ID</p>
                  <p className="font-medium text-slate-900 truncate">{invoice.transactionId || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-slate-500">Payment Date</p>
                  <p className="font-medium text-slate-900">{formatDate(invoice.paymentDate)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Notes */}
          {invoice.notes && (
            <>
              <hr className="border-slate-200" />
              <div>
                <h3 className="text-sm font-semibold text-slate-700 mb-2">Notes</h3>
                <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-4 whitespace-pre-wrap">{invoice.notes}</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetails;