// src/pages/admin/AdminPayments.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiEye, 
  FiRefreshCw, 
  FiSearch,
  FiDollarSign,
  FiUser,
  FiCreditCard,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiRefreshCcw,
  FiMail,
  FiPhone,
  FiCalendar,
  FiPackage,
  FiInfo,
  FiCopy,
  FiCheck,
  FiAlertCircle,
  FiLoader,
  FiArrowLeft,
  FiArrowRight,
  FiSend,
  FiPrinter,
  FiDownload,
  FiShare2,
  FiXCircle as FiClose
} from 'react-icons/fi';
import { 
  FaCreditCard, 
  FaMoneyBillWave, 
  FaWallet, 
  FaUniversity,
  FaGooglePay,
  FaPhoneAlt
} from 'react-icons/fa';
import { SiRazorpay } from "react-icons/si";
import AdminLayout from './AdminLayout';
import DataTable from '../../components/admin/DataTable';
import DeleteModal from '../../components/admin/DeleteModal';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// ✅ COMPLETE BANK MAPPING WITH ALL VARIATIONS
// ==========================================================

const BANK_MAPPING = {
  // ==========================================================
  // Public Sector Banks (Government Owned)
  // ==========================================================
  'SBIN': 'State Bank of India',
  'SBIN_R': 'State Bank of India',
  'SBIN_R_1': 'State Bank of India',
  'SBIN_R_2': 'State Bank of India',
  'STATEBANK': 'State Bank of India',
  'SBI': 'State Bank of India',
  
  'BARB': 'Bank of Baroda',
  'BARB_R': 'Bank of Baroda',
  'BANKBARODA': 'Bank of Baroda',
  'BOB': 'Bank of Baroda',
  'BANKOFBARODA': 'Bank of Baroda',
  
  'BKID': 'Bank of India',
  'BKID_C': 'Bank of India',  // 👈 Your specific case
  'BKID_R': 'Bank of India',
  'BANKINDIA': 'Bank of India',
  'BOI': 'Bank of India',
  
  'MAHB': 'Bank of Maharashtra',
  'MAHB_R': 'Bank of Maharashtra',
  'BANKMAHARASHTRA': 'Bank of Maharashtra',
  'BOM': 'Bank of Maharashtra',
  
  'CNRB': 'Canara Bank',
  'CNRB_R': 'Canara Bank',
  'CANARA': 'Canara Bank',
  'CANB': 'Canara Bank',
  'CANARABANK': 'Canara Bank',
  
  'CBIN': 'Central Bank of India',
  'CBIN_R': 'Central Bank of India',
  'CENTRALBANK': 'Central Bank of India',
  'CBI': 'Central Bank of India',
  
  'IDIB': 'Indian Bank',
  'IDIB_R': 'Indian Bank',
  'INDIANB': 'Indian Bank',
  'INDIANBANK': 'Indian Bank',
  
  'IOBA': 'Indian Overseas Bank',
  'IOBA_R': 'Indian Overseas Bank',
  'INDIANOVERSEAS': 'Indian Overseas Bank',
  'IOB': 'Indian Overseas Bank',
  'IOBANK': 'Indian Overseas Bank',
  
  'PUNB': 'Punjab National Bank',
  'PUNB_R': 'Punjab National Bank',
  'PUNB_R_1': 'Punjab National Bank',
  'PNB': 'Punjab National Bank',
  'PUNJABNATIONAL': 'Punjab National Bank',
  
  'PSIB': 'Punjab & Sind Bank',
  'PSIB_R': 'Punjab & Sind Bank',
  'PUNJABSIND': 'Punjab & Sind Bank',
  'PSB': 'Punjab & Sind Bank',
  
  'UCBA': 'UCO Bank',
  'UCBA_R': 'UCO Bank',
  'UCO': 'UCO Bank',
  'UCOBANK': 'UCO Bank',
  
  'UBIN': 'Union Bank of India',
  'UBIN_R': 'Union Bank of India',
  'UNIONBANK': 'Union Bank of India',
  'UNION': 'Union Bank of India',
  'UBI': 'Union Bank of India',

  // ==========================================================
  // Major Private Sector Banks
  // ==========================================================
  'HDFC': 'HDFC Bank',
  'HDFC_R': 'HDFC Bank',
  'HDFCBANK': 'HDFC Bank',
  'HDFC_BANK': 'HDFC Bank',
  
  'ICIC': 'ICICI Bank',
  'ICIC_R': 'ICICI Bank',
  'ICICI': 'ICICI Bank',
  'ICICIBANK': 'ICICI Bank',
  
  'UTIB': 'Axis Bank',
  'UTIB_R': 'Axis Bank',
  'AXIS': 'Axis Bank',
  'AXISBANK': 'Axis Bank',
  
  'KKBK': 'Kotak Mahindra Bank',
  'KKBK_R': 'Kotak Mahindra Bank',
  'KOTAK': 'Kotak Mahindra Bank',
  'KOTAKMAHINDRA': 'Kotak Mahindra Bank',
  
  'INDB': 'IndusInd Bank',
  'INDB_R': 'IndusInd Bank',
  'INDUSIND': 'IndusInd Bank',
  'INDUS': 'IndusInd Bank',
  
  'IDFB': 'IDFC First Bank',
  'IDFB_R': 'IDFC First Bank',
  'IDFC': 'IDFC First Bank',
  'IDFCFIRST': 'IDFC First Bank',
  
  'YESB': 'Yes Bank',
  'YESB_R': 'Yes Bank',
  'YES': 'Yes Bank',
  'YESBANK': 'Yes Bank',
  
  'FDRL': 'Federal Bank',
  'FDRL_R': 'Federal Bank',
  'FEDERAL': 'Federal Bank',
  'FEDERALBANK': 'Federal Bank',
  
  'BDBL': 'Bandhan Bank',
  'BDBL_R': 'Bandhan Bank',
  'BANDHAN': 'Bandhan Bank',
  'BANDHANBANK': 'Bandhan Bank',
  
  'IBKL': 'IDBI Bank',
  'IBKL_R': 'IDBI Bank',
  'IDBI': 'IDBI Bank',
  'IDBIBANK': 'IDBI Bank',
  
  'SIBL': 'South Indian Bank',
  'SIBL_R': 'South Indian Bank',
  'SOUTHINDIAN': 'South Indian Bank',
  'SIB': 'South Indian Bank',
  
  'KARB': 'Karnataka Bank',
  'KARB_R': 'Karnataka Bank',
  'KARNATAKA': 'Karnataka Bank',
  'KAR': 'Karnataka Bank',
  
  'KVBL': 'Karur Vysya Bank',
  'KVBL_R': 'Karur Vysya Bank',
  'KVB': 'Karur Vysya Bank',
  'KARURVYSYA': 'Karur Vysya Bank',
  
  'CIUB': 'City Union Bank',
  'CIUB_R': 'City Union Bank',
  'CITYUNION': 'City Union Bank',
  'CUB': 'City Union Bank',
  
  'RATN': 'RBL Bank',
  'RATN_R': 'RBL Bank',
  'RBL': 'RBL Bank',
  'RBLBANK': 'RBL Bank',
  
  'CSBK': 'CSB Bank',
  'CSBK_R': 'CSB Bank',
  'CSB': 'CSB Bank',
  'CATHOLICSYRIAN': 'CSB Bank',
  
  'DCBL': 'DCB Bank',
  'DCBL_R': 'DCB Bank',
  'DCB': 'DCB Bank',
  'DEVELOPMENTCREDIT': 'DCB Bank',
  
  'DLXB': 'Dhanlaxmi Bank',
  'DLXB_R': 'Dhanlaxmi Bank',
  'DHANLAXMI': 'Dhanlaxmi Bank',
  
  'JAKA': 'Jammu & Kashmir Bank',
  'JAKA_R': 'Jammu & Kashmir Bank',
  'JK': 'Jammu & Kashmir Bank',
  'JAMMUKASHMIR': 'Jammu & Kashmir Bank',
  
  'TMBL': 'Tamilnad Mercantile Bank',
  'TMBL_R': 'Tamilnad Mercantile Bank',
  'TMB': 'Tamilnad Mercantile Bank',
  'TAMILNADMERCANTILE': 'Tamilnad Mercantile Bank',
  
  'NTBL': 'Nainital Bank',
  'NTBL_R': 'Nainital Bank',
  'NAINITAL': 'Nainital Bank',

  // ==========================================================
  // Small Finance Banks & Others
  // ==========================================================
  'EQUITAS': 'Equitas Small Finance Bank',
  'SURYODAY': 'Suryoday Small Finance Bank',
  'AU': 'AU Small Finance Bank',
  'AUBANK': 'AU Small Finance Bank',
  'JANATA': 'Janata Sahakari Bank',
  'COSMOS': 'Cosmos Co-operative Bank',
  'TJSB': 'TJSB Sahakari Bank',
  'SBM': 'SBM Bank India',
  'SBMINDIA': 'SBM Bank India',
  
  // Foreign Banks
  'CITI': 'Citibank',
  'CITIBANK': 'Citibank',
  'HSBC': 'HSBC Bank',
  'SCB': 'Standard Chartered Bank',
  'SCBINDIA': 'Standard Chartered Bank',
  'DBS': 'DBS Bank',
  'DBSINDIA': 'DBS Bank',
  
  // Payment Gateways (if they appear as bank)
  'RAZORPAY': 'Razorpay',
  'PAYU': 'PayU',
  'PAYTM': 'Paytm',
};

// ==========================================================
// ✅ HELPER: Get Bank Display Name with Smart Matching
// ==========================================================

const getBankDisplayName = (bankCode) => {
  if (!bankCode) return null;
  
  // Clean the bank code
  const cleanCode = bankCode.trim().toUpperCase();
  
  // Try exact match first
  if (BANK_MAPPING[cleanCode]) {
    return BANK_MAPPING[cleanCode];
  }
  
  // Try removing suffix like _R, _C, _1, _2, etc.
  const baseCode = cleanCode.replace(/_[A-Z0-9]+$/, '');
  if (BANK_MAPPING[baseCode]) {
    return BANK_MAPPING[baseCode];
  }
  
  // Try removing prefix like R_, C_, etc.
  const simpleCode = cleanCode.replace(/^[A-Z]+_/, '');
  if (BANK_MAPPING[simpleCode]) {
    return BANK_MAPPING[simpleCode];
  }
  
  // Try to find partial match
  const keys = Object.keys(BANK_MAPPING);
  for (const key of keys) {
    if (key.includes(baseCode) || baseCode.includes(key)) {
      return BANK_MAPPING[key];
    }
  }
  
  // Return the original code if not found
  return bankCode;
};

// ==========================================================
// ✅ HELPER: Get Bank Short Name (for compact display)
// ==========================================================

const getBankShortName = (bankCode) => {
  const fullName = getBankDisplayName(bankCode);
  if (!fullName) return null;
  
  // Remove common suffixes for compact display
  let shortName = fullName
    .replace(/ Bank$/, '')
    .replace(/ Limited$/, '')
    .replace(/ Ltd\.?$/, '')
    .replace(/ Corporation$/, '')
    .replace(/ Corp\.?$/, '')
    .replace(/ Co-operative$/, ' Co-op.')
    .replace(/ Small Finance Bank$/, ' SFB')
    .trim();
  
  // For very long names, truncate
  if (shortName.length > 20) {
    shortName = shortName.substring(0, 18) + '…';
  }
  
  return shortName;
};

// ==========================================================
// ✅ HELPER: Check if bank is public or private
// ==========================================================

const getBankType = (bankCode) => {
  const publicBanks = ['SBIN', 'BARB', 'BKID', 'MAHB', 'CNRB', 'CBIN', 'IDIB', 'IOBA', 'PUNB', 'PSIB', 'UCBA', 'UBIN'];
  const privateBanks = ['HDFC', 'ICIC', 'UTIB', 'KKBK', 'INDB', 'IDFB', 'YESB', 'FDRL', 'BDBL', 'IBKL', 'SIBL', 'KARB', 'KVBL', 'CIUB', 'RATN', 'CSBK', 'DCBL', 'DLXB', 'JAKA', 'TMBL', 'NTBL'];
  
  const cleanCode = bankCode?.trim().toUpperCase() || '';
  const baseCode = cleanCode.replace(/_[A-Z0-9]+$/, '');
  
  if (publicBanks.includes(baseCode) || publicBanks.includes(cleanCode)) {
    return 'public';
  }
  if (privateBanks.includes(baseCode) || privateBanks.includes(cleanCode)) {
    return 'private';
  }
  return 'other';
};

// ==========================================================
// PAYMENT METHOD ICONS
// ==========================================================

const getPaymentMethodIcon = (method) => {
  const methodMap = {
    'razorpay': SiRazorpay,
    'credit_card': FaCreditCard,
    'debit_card': FaCreditCard,
    'upi': FaGooglePay,
    'net_banking': FaUniversity,
    'wallet': FaWallet,
    'card': FaCreditCard,
  };
  return methodMap[method?.toLowerCase()] || FaCreditCard;
};

const getPaymentMethodLabel = (method) => {
  const methodMap = {
    'razorpay': 'Razorpay',
    'credit_card': 'Credit Card',
    'debit_card': 'Debit Card',
    'upi': 'UPI',
    'net_banking': 'Net Banking',
    'wallet': 'Wallet',
    'card': 'Card',
  };
  return methodMap[method?.toLowerCase()] || method || 'Unknown';
};

// ==========================================================
// PAYMENT STATUS CONFIG
// ==========================================================

const PAYMENT_STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    icon: FiClock,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700'
  },
  completed: {
    label: 'Completed',
    icon: FiCheckCircle,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700'
  },
  failed: {
    label: 'Failed',
    icon: FiXCircle,
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700'
  },
  refunded: {
    label: 'Refunded',
    icon: FiRefreshCcw,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700'
  },
  partially_refunded: {
    label: 'Partially Refunded',
    icon: FiRefreshCcw,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700'
  }
};

// ==========================================================
// ✅ COMPACT BANK DISPLAY COMPONENT
// ==========================================================

const BankDisplay = ({ bankCode }) => {
  if (!bankCode) return null;
  
  const fullName = getBankDisplayName(bankCode);
  const shortName = getBankShortName(bankCode);
  const bankType = getBankType(bankCode);
  const isMapped = fullName !== bankCode;
  
  // Bank type colors
  const typeColors = {
    public: 'bg-blue-50 text-blue-600',
    private: 'bg-purple-50 text-purple-600',
    other: 'bg-slate-50 text-slate-600',
  };
  
  return (
    <div className="flex items-center gap-1 group relative cursor-help">
      <span className={`text-[10px] font-medium truncate max-w-[80px] sm:max-w-[100px] md:max-w-[120px] ${
        isMapped ? 'text-slate-700' : 'text-amber-600'
      }`}>
        {shortName || fullName}
      </span>
      {bankType === 'public' && (
        <span className="text-[7px] px-1 py-0.5 bg-blue-50 text-blue-600 rounded font-medium flex-shrink-0">
          Govt
        </span>
      )}
      {bankType === 'private' && (
        <span className="text-[7px] px-1 py-0.5 bg-purple-50 text-purple-600 rounded font-medium flex-shrink-0">
          Pvt
        </span>
      )}
      {/* Tooltip on hover */}
      <div className="hidden group-hover:block absolute -top-8 left-0 bg-slate-800 text-white text-[9px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-50">
        {fullName}
        {!isMapped && (
          <span className="text-[8px] text-amber-300 ml-1">(Code: {bankCode})</span>
        )}
      </div>
    </div>
  );
};

// ==========================================================
// ✅ COMPACT PAYMENT METHOD DISPLAY
// ==========================================================

const PaymentMethodDisplay = ({ payment }) => {
  const Icon = getPaymentMethodIcon(payment.paymentMethod);
  const methodLabel = getPaymentMethodLabel(payment.paymentMethod);
  const isNetBanking = payment.paymentMethod === 'net_banking';
  const bankCode = payment.bankName || payment.metadata?.razorpayResponse?.bank;

  console.log("payment: => ", payment);
  
  return (
    <div className="flex flex-col gap-0.5 min-w-[60px]">
      <div className="flex items-center gap-1.5">
        <Icon className="text-slate-400 text-[10px] flex-shrink-0" />
        <span className="text-[11px] font-medium text-slate-700 capitalize">
          {methodLabel}
        </span>
      </div>
      {isNetBanking && bankCode && (
        <div className="flex items-center gap-1 ml-4">
          <span className="text-[9px] text-slate-400">🏦</span>
          <BankDisplay bankCode={bankCode} />
        </div>
      )}
    </div>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminPayments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ status: '', method: '' });
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundAmount, setRefundAmount] = useState('');
  const [refundReason, setRefundReason] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getPayments({ limit: 100 });
      
      let paymentsData = [];
      if (response?.data?.data) {
        paymentsData = response.data.data;
      } else if (response?.data) {
        paymentsData = response.data;
      } else if (Array.isArray(response)) {
        paymentsData = response;
      }
      
      setPayments(paymentsData || []);
    } catch (error) {
      console.error('Error fetching payments:', error);
      showToast.error('Failed to fetch payments');
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefund = async () => {
    if (!refundAmount || parseFloat(refundAmount) <= 0) {
      showToast.error('Please enter a valid refund amount');
      return;
    }

    try {
      await adminApi.refundPayment(selectedPayment._id, {
        amount: parseFloat(refundAmount),
        reason: refundReason || 'Refund requested'
      });
      showToast.success('Payment refunded successfully');
      fetchPayments();
      setShowRefundModal(false);
      setRefundAmount('');
      setRefundReason('');
      setSelectedPayment(null);
    } catch (error) {
      showToast.error(error.response?.data?.message || 'Failed to process refund');
    }
  };

  const getPaymentStats = () => {
    const stats = {
      total: payments.length,
      completed: payments.filter(p => p.paymentStatus === 'completed').length,
      pending: payments.filter(p => p.paymentStatus === 'pending').length,
      failed: payments.filter(p => p.paymentStatus === 'failed').length,
      refunded: payments.filter(p => p.paymentStatus === 'refunded' || p.paymentStatus === 'partially_refunded').length,
      totalRevenue: payments.filter(p => p.paymentStatus === 'completed')
        .reduce((sum, p) => sum + (p.amount || 0), 0),
      netBanking: payments.filter(p => p.paymentMethod === 'net_banking').length,
    };
    return stats;
  };

  const stats = getPaymentStats();

  const columns = [
    {
      key: 'paymentId',
      label: 'Payment ID',
      render: (row) => (
        <span className="font-mono text-[10px] font-semibold text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">
          #{row._id?.slice(-6) || 'N/A'}
        </span>
      )
    },
    {
      key: 'user',
      label: 'Customer',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
            {row.user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-slate-800 text-[12px] truncate max-w-[80px] sm:max-w-[120px]">
              {row.user?.fullName || 'Unknown'}
            </p>
            <p className="text-[9px] text-slate-400 truncate max-w-[80px] sm:max-w-[120px]">
              {row.user?.email || ''}
            </p>
          </div>
        </div>
      )
    },
    {
      key: 'service',
      label: 'Service',
      render: (row) => (
        <div className="min-w-0">
          <p className="font-medium text-slate-800 text-[12px] truncate max-w-[100px] sm:max-w-[140px]">
            {row.service?.name || 'Unknown'}
          </p>
          <p className="text-[9px] text-slate-400 capitalize flex items-center gap-1">
            <FiPackage className="text-[8px]" />
            {row.plan}
          </p>
        </div>
      )
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => (
        <span className="font-bold text-slate-900 text-[13px]">₹{row.amount?.toLocaleString()}</span>
      )
    },
    {
      key: 'paymentMethod',
      label: 'Method',
      render: (row) => <PaymentMethodDisplay payment={row} />
    },
    {
      key: 'paymentStatus',
      label: 'Status',
      render: (row) => {
        const config = PAYMENT_STATUS_CONFIG[row.paymentStatus] || PAYMENT_STATUS_CONFIG.pending;
        const StatusIcon = config.icon;
        return (
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${config.bg} ${config.text} border ${config.border}`}>
            <StatusIcon className="w-2.5 h-2.5" />
            {config.label}
          </span>
        );
      }
    },
    {
      key: 'createdAt',
      label: 'Date',
      render: (row) => (
        <div className="text-[11px] text-slate-600">
          <div>{new Date(row.createdAt).toLocaleDateString()}</div>
          <div className="text-[9px] text-slate-400">{new Date(row.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <div className="flex gap-0.5">
          <button
            onClick={() => setSelectedPayment(row)}
            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
          >
            <FiEye className="w-3.5 h-3.5" />
          </button>
          {row.paymentStatus === 'completed' && (
            <button
              onClick={() => {
                setSelectedPayment(row);
                setRefundAmount(row.amount.toString());
                setShowRefundModal(true);
              }}
              className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
            >
              <FiRefreshCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )
    }
  ];

  const filteredPayments = (payments || []).filter(payment => {
    const searchLower = search.toLowerCase();
    const bankName = getBankDisplayName(payment.bankName || payment.metadata?.razorpayResponse?.bank);
    
    const matchesSearch = 
      payment.user?.fullName?.toLowerCase().includes(searchLower) ||
      payment.user?.email?.toLowerCase().includes(searchLower) ||
      payment.service?.name?.toLowerCase().includes(searchLower) ||
      payment._id?.toLowerCase().includes(searchLower) ||
      payment.bankName?.toLowerCase().includes(searchLower) ||
      bankName?.toLowerCase().includes(searchLower);
    
    const matchesStatus = !filter.status || payment.paymentStatus === filter.status;
    const matchesMethod = !filter.method || payment.paymentMethod === filter.method;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  return (
    <AdminLayout>
      <div className="space-y-4">
        {/* ==========================================================
            HEADER
        ========================================================== */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <FiDollarSign className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Payments</h1>
                <p className="text-xs text-slate-500">
                  {filteredPayments.length} transactions
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={fetchPayments}
            className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all text-xs"
          >
            <FiRefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* ==========================================================
            STATS CARDS - Compact
        ========================================================== */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          <CompactStatCard label="Total" value={stats.total} icon={FiDollarSign} color="blue" />
          <CompactStatCard label="Completed" value={stats.completed} icon={FiCheckCircle} color="emerald" />
          <CompactStatCard label="Pending" value={stats.pending} icon={FiClock} color="amber" />
          <CompactStatCard label="Failed" value={stats.failed} icon={FiXCircle} color="red" />
          <CompactStatCard label="Refunded" value={stats.refunded} icon={FiRefreshCcw} color="purple" />
          <CompactStatCard label="Net Banking" value={stats.netBanking} icon={FaUniversity} color="cyan" />
        </div>

        {/* ==========================================================
            FILTERS - Compact
        ========================================================== */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search payments, customers, banks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            value={filter.status}
            onChange={(e) => setFilter({ ...filter, status: e.target.value })}
            className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[120px]"
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
            <option value="partially_refunded">Partially Refunded</option>
          </select>
          <select
            value={filter.method}
            onChange={(e) => setFilter({ ...filter, method: e.target.value })}
            className="px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[120px]"
          >
            <option value="">All Methods</option>
            <option value="razorpay">Razorpay</option>
            <option value="credit_card">Credit Card</option>
            <option value="debit_card">Debit Card</option>
            <option value="upi">UPI</option>
            <option value="net_banking">Net Banking</option>
          </select>
        </div>

        {/* ==========================================================
            TABLE - Compact
        ========================================================== */}
        <DataTable
          columns={columns}
          data={filteredPayments}
          loading={loading}
          msg={["Loading Payment Details...", "Please wait while fetching the payment details"]}
          emptyMessage="No payments found"
          compact
        />

        {/* ==========================================================
            PAYMENT DETAILS MODAL
        ========================================================== */}
        <AnimatePresence>
          {selectedPayment && !showRefundModal && (
            <PaymentDetailsModal
              payment={selectedPayment}
              onClose={() => setSelectedPayment(null)}
              onRefund={() => {
                setRefundAmount(selectedPayment.amount.toString());
                setShowRefundModal(true);
              }}
            />
          )}
        </AnimatePresence>

        {/* ==========================================================
            REFUND MODAL
        ========================================================== */}
        <DeleteModal
          isOpen={showRefundModal}
          onClose={() => {
            setShowRefundModal(false);
            setRefundAmount('');
            setRefundReason('');
            setSelectedPayment(null);
          }}
          onConfirm={handleRefund}
          title="Process Refund"
          message={
            <div className="space-y-3">
              <div className="flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
                <FiAlertCircle className="text-amber-500 text-base" />
                <div>
                  <p className="text-xs font-medium text-amber-800">Refund Payment</p>
                  <p className="text-[10px] text-amber-600">
                    Refund for <strong>{selectedPayment?.user?.fullName}</strong>
                  </p>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Refund Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-xs">₹</span>
                  <input
                    type="number"
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(e.target.value)}
                    max={selectedPayment?.amount}
                    step="0.01"
                    className="w-full pl-7 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter refund amount"
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1">
                  Max: ₹{selectedPayment?.amount?.toLocaleString()}
                </p>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Reason (Optional)
                </label>
                <textarea
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows="2"
                  placeholder="Reason for refund"
                />
              </div>
            </div>
          }
          confirmText="Process Refund"
          confirmColor="amber"
        />
      </div>
    </AdminLayout>
  );
};

// ==========================================================
// ✅ COMPACT STAT CARD
// ==========================================================

const CompactStatCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    cyan: 'bg-cyan-50 text-cyan-600 border-cyan-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors[color]} border rounded-lg px-2 py-1.5 text-center`}
    >
      <div className="flex items-center justify-center gap-1">
        <Icon className="w-3 h-3" />
        <span className="text-[9px] font-medium">{label}</span>
      </div>
      <p className="text-sm font-bold">{value}</p>
    </motion.div>
  );
};

// ==========================================================
// PAYMENT DETAILS MODAL (UPDATED)
// ==========================================================

const PaymentDetailsModal = ({ payment, onClose, onRefund }) => {
  const statusConfig = PAYMENT_STATUS_CONFIG[payment.paymentStatus] || PAYMENT_STATUS_CONFIG.pending;
  const StatusIcon = statusConfig.icon;
  const MethodIcon = getPaymentMethodIcon(payment.paymentMethod);
  const methodLabel = getPaymentMethodLabel(payment.paymentMethod);
  const isNetBanking = payment.paymentMethod === 'net_banking';
  const bankCode = payment.bankName || payment.metadata?.razorpayResponse?.bank;
  const bankFullName = getBankDisplayName(bankCode);
  const bankType = getBankType(bankCode);

  const handleCopyId = () => {
    navigator.clipboard.writeText(payment._id);
    showToast.success('Payment ID copied');
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-3"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="relative bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-5 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <FiDollarSign className="text-white text-lg" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Payment Details</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-mono text-[10px] text-slate-400">
                  #{payment._id?.slice(-8)}
                </span>
                <button
                  onClick={handleCopyId}
                  className="p-0.5 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  <FiCopy className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
          >
            <FiClose className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto max-h-[calc(90vh-70px)]">
          {/* Status Badge */}
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg ${statusConfig.bg} ${statusConfig.border} border mb-4`}>
            <StatusIcon className={`w-3.5 h-3.5 ${statusConfig.color}`} />
            <span className={`text-xs font-semibold ${statusConfig.text}`}>
              {statusConfig.label}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Payment Info */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="flex items-center gap-1.5 mb-2.5">
                <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FiCreditCard className="text-blue-500 text-xs" />
                </div>
                <h3 className="font-semibold text-slate-800 text-xs">Payment Info</h3>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">Amount</span>
                  <span className="text-base font-bold text-slate-900">₹{payment.amount?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">Method</span>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                    <MethodIcon className="text-slate-400 text-xs" />
                    {methodLabel}
                  </span>
                </div>
                {isNetBanking && bankCode && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">Bank</span>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                      <FaUniversity className="text-slate-400 text-[10px]" />
                      <span>
                        {bankFullName || bankCode}
                        {bankType === 'public' && (
                          <span className="text-[8px] text-blue-500 ml-1">(Govt)</span>
                        )}
                        {bankType === 'private' && (
                          <span className="text-[8px] text-purple-500 ml-1">(Pvt)</span>
                        )}
                      </span>
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500">Date</span>
                  <span className="text-xs text-slate-600">{formatDate(payment.createdAt)}</span>
                </div>
                {payment.paymentStatus === 'refunded' && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-500">Refund Amount</span>
                    <span className="text-xs font-medium text-purple-600">₹{payment.refundAmount?.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Customer Info */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="flex items-center gap-1.5 mb-2.5">
                <div className="w-6 h-6 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <FiUser className="text-emerald-500 text-xs" />
                </div>
                <h3 className="font-semibold text-slate-800 text-xs">Customer</h3>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {payment.user?.fullName?.charAt(0) || 'U'}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-800 text-sm truncate">{payment.user?.fullName || 'Unknown'}</p>
                    <p className="text-[10px] text-slate-400 truncate">{payment.user?.email || 'No email'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <FiMail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{payment.user?.email || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <FiPhone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{payment.user?.phone || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service Info */}
          <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
            <div className="flex items-center gap-1.5 mb-2">
              <div className="w-6 h-6 rounded-lg bg-purple-50 flex items-center justify-center">
                <FiPackage className="text-purple-500 text-xs" />
              </div>
              <h3 className="font-semibold text-slate-800 text-xs">Service Details</h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <p className="font-medium text-slate-800 text-sm">{payment.service?.name || 'Unknown'}</p>
                <p className="text-[10px] text-slate-400 capitalize">Plan: {payment.plan}</p>
              </div>
              {payment.transactionId && (
                <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                  <FiInfo className="w-3 h-3 text-slate-400" />
                  <span className="text-[10px] text-slate-500">Txn: {payment.transactionId}</span>
                </div>
              )}
            </div>
          </div>

          {/* Refund Button */}
          {payment.paymentStatus === 'completed' && (
            <button
              onClick={onRefund}
              className="w-full mt-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-amber-500/25 transition-all flex items-center justify-center gap-2 group"
            >
              <FiRefreshCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              Process Refund
            </button>
          )}

          {payment.paymentStatus === 'refunded' && (
            <div className="mt-4 p-2.5 bg-purple-50 border border-purple-200 rounded-lg flex items-center gap-2.5">
              <FiRefreshCcw className="text-purple-500 text-base" />
              <div>
                <p className="text-xs font-medium text-purple-800">Refund Processed</p>
                <p className="text-[10px] text-purple-600">
                  ₹{payment.refundAmount?.toLocaleString()} • {payment.refundedAt && formatDate(payment.refundedAt)}
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdminPayments;