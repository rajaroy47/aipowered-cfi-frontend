// src/pages/admin/AdminAnalytics.jsx

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiUsers,
  FiShoppingBag,
  FiPackage,
  FiCalendar,
  FiCreditCard,
  FiClock,
  FiBarChart2,
  FiPieChart,
  FiActivity,
  FiArrowUp,
  FiArrowDown,
  FiRefreshCw,
  FiDownload,
  FiPrinter,
  FiFilter,
  FiChevronDown,
  FiChevronUp,
  FiEye,
  FiEyeOff,
  FiMaximize2,
  FiMinimize2,
  FiInfo,
  FiAlertCircle,
  FiCheckCircle,
  FiXCircle,
  FiClock as FiClockIcon,
  FiUser,
  FiServer,
  FiSmartphone,
  FiCreditCard as FiCreditCardIcon,
} from 'react-icons/fi';
import {
  BsFillCheckCircleFill,
  BsFillExclamationCircleFill,
  BsLightningFill
} from 'react-icons/bs';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
  LineChart,
  Line,
  ComposedChart
} from 'recharts';
import AdminLayout from './AdminLayout';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// CHART COLORS
// ==========================================================

const CHART_COLORS = {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#06b6d4',
  purple: '#a855f7',
  pink: '#ec4899',
  indigo: '#6366f1',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
  cyan: '#06b6d4',
  slate: '#64748b',
  wallet: '#f59e0b',
  upi: '#3b82f6',
  net_banking: '#8b5cf6',
  credit_card: '#ec4899',
  debit_card: '#06b6d4',
  bank_transfer: '#10b981',
  cash: '#f97316',
};

// ==========================================================
// CHART COLORS ARRAY - FIXED
// ==========================================================

const CHART_COLORS_ARRAY = [
  CHART_COLORS.primary,
  CHART_COLORS.secondary,
  CHART_COLORS.success,
  CHART_COLORS.warning,
  CHART_COLORS.danger,
  CHART_COLORS.info,
  CHART_COLORS.purple,
  CHART_COLORS.pink,
  CHART_COLORS.indigo,
  CHART_COLORS.emerald,
  CHART_COLORS.amber,
  CHART_COLORS.rose,
  CHART_COLORS.cyan,
  CHART_COLORS.slate,
];

// ==========================================================
// PAYMENT METHOD CONFIGURATION
// ==========================================================

const PAYMENT_METHOD_CONFIG = {
  wallet: {
    label: 'Wallet',
    icon: FiDollarSign,
    color: CHART_COLORS.wallet,
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-600',
    borderColor: 'border-amber-200',
    gradient: 'from-amber-500 to-orange-500',
  },
  upi: {
    label: 'UPI',
    icon: FiSmartphone,
    color: CHART_COLORS.upi,
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
    gradient: 'from-blue-500 to-indigo-500',
  },
  net_banking: {
    label: 'Net Banking',
    icon: FiServer,
    color: CHART_COLORS.net_banking,
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600',
    borderColor: 'border-purple-200',
    gradient: 'from-purple-500 to-pink-500',
  },
  credit_card: {
    label: 'Credit Card',
    icon: FiCreditCardIcon,
    color: CHART_COLORS.credit_card,
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-600',
    borderColor: 'border-pink-200',
    gradient: 'from-pink-500 to-rose-500',
  },
  debit_card: {
    label: 'Debit Card',
    icon: FiCreditCardIcon,
    color: CHART_COLORS.debit_card,
    bgColor: 'bg-cyan-50',
    textColor: 'text-cyan-600',
    borderColor: 'border-cyan-200',
    gradient: 'from-cyan-500 to-blue-500',
  },
  bank_transfer: {
    label: 'Bank Transfer',
    icon: FiServer,
    color: CHART_COLORS.bank_transfer,
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    borderColor: 'border-emerald-200',
    gradient: 'from-emerald-500 to-teal-500',
  },
  cash: {
    label: 'Cash',
    icon: FiDollarSign,
    color: CHART_COLORS.cash,
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600',
    borderColor: 'border-orange-200',
    gradient: 'from-orange-500 to-red-500',
  },
  unknown: {
    label: 'Unknown',
    icon: FiInfo,
    color: CHART_COLORS.slate,
    bgColor: 'bg-slate-50',
    textColor: 'text-slate-600',
    borderColor: 'border-slate-200',
    gradient: 'from-slate-400 to-slate-500',
  }
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminAnalytics = () => {
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');
  const [analyticsData, setAnalyticsData] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [showCharts, setShowCharts] = useState(true);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  useEffect(() => {
    fetchPayments();
  }, []);

  // ==========================================================
  // FETCH PAYMENTS DATA
  // ==========================================================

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
      console.log('✅ Payments loaded:', paymentsData.length);
    } catch (error) {
      console.error('Error fetching payments:', error);
      showToast.error('Failed to fetch payments');
      setPayments([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // CALCULATE PAYMENT METHOD STATISTICS
  // ==========================================================

  const calculatePaymentStats = useMemo(() => {
    if (!payments || payments.length === 0) {
      console.log('⚠️ No payments data available');
      return {
        totalPayments: 0,
        totalAmount: 0,
        methods: {},
        methodList: [],
        distribution: [],
        successRate: 0,
        pendingCount: 0,
        failedCount: 0,
        successCount: 0,
      };
    }

    const methods = {};
    let totalAmount = 0;
    let successCount = 0;
    let pendingCount = 0;
    let failedCount = 0;

    console.log('📊 Processing payments:', payments.length);

    payments.forEach((payment, index) => {
      // Get payment method - check both paymentMethod and paymentMethodLabel
      const method = payment.paymentMethod || payment.paymentMethodLabel || 'unknown';
      const normalizedMethod = method.toLowerCase().replace(/[\s_]+/g, '_');
      
      console.log(`📊 Payment ${index + 1}: Method = "${method}" (normalized: "${normalizedMethod}")`);
      
      // Count by method
      if (!methods[normalizedMethod]) {
        methods[normalizedMethod] = {
          count: 0,
          amount: 0,
          method: normalizedMethod,
          label: PAYMENT_METHOD_CONFIG[normalizedMethod]?.label || method,
        };
      }
      methods[normalizedMethod].count += 1;
      methods[normalizedMethod].amount += payment.finalAmount || payment.amount || 0;
      
      totalAmount += payment.finalAmount || payment.amount || 0;

      // Count by status
      const status = payment.paymentStatus || payment.status || 'pending';
      if (status === 'completed' || status === 'successful' || status === 'paid') {
        successCount++;
      } else if (status === 'pending' || status === 'processing') {
        pendingCount++;
      } else if (status === 'failed' || status === 'cancelled' || status === 'refunded') {
        failedCount++;
      }
    });

    // Convert to array and sort by count
    const methodList = Object.values(methods)
      .sort((a, b) => b.count - a.count);

    console.log('📊 Method distribution:', methodList);

    // Calculate percentages for pie chart
    const totalCount = payments.length;
    const distribution = methodList.map(m => {
      const config = PAYMENT_METHOD_CONFIG[m.method] || PAYMENT_METHOD_CONFIG.unknown;
      return {
        name: config.label,
        value: m.count,
        amount: m.amount,
        percentage: totalCount > 0 ? Math.round((m.count / totalCount) * 100) : 0,
        method: m.method,
        color: config.color,
        icon: config.icon,
        bgColor: config.bgColor,
        textColor: config.textColor,
        borderColor: config.borderColor,
        gradient: config.gradient,
      };
    });

    const result = {
      totalPayments: payments.length,
      totalAmount: totalAmount,
      methods: methods,
      methodList: methodList,
      distribution: distribution,
      successRate: payments.length > 0 ? Math.round((successCount / payments.length) * 100) : 0,
      pendingCount: pendingCount,
      failedCount: failedCount,
      successCount: successCount,
    };

    console.log('📊 Final stats:', result);
    return result;
  }, [payments]);

  // ==========================================================
  // FETCH ANALYTICS DATA
  // ==========================================================

  const fetchAnalytics = async () => {
    try {
      setLoading(true);

      const statsResponse = await adminApi.getDashboardStats();
      const statsData = statsResponse.data || {};

      const overviewResponse = await adminApi.getDashboardOverview();
      const overviewData = overviewResponse.data || {};

      const activityResponse = await adminApi.getDashboardActivity();
      const activityData = activityResponse.data || [];

      setRecentActivity(activityData);

      const chartData = generateChartData(timeRange);

      const combinedData = {
        summary: {
          totalUsers: statsData.users?.total || 0,
          activeUsers: statsData.users?.active || 0,
          inactiveUsers: statsData.users?.inactive || 0,
          verifiedUsers: overviewData.users?.verified || 0,
          unverifiedUsers: overviewData.users?.unverified || 0,
          totalServices: statsData.services?.total || 0,
          activeServices: statsData.services?.active || 0,
          popularServices: overviewData.services?.popular || 0,
          featuredServices: overviewData.services?.featured || 0,
          totalOrders: statsData.orders?.total || 0,
          pendingOrders: statsData.orders?.pending || 0,
          processingOrders: statsData.orders?.processing || 0,
          completedOrders: statsData.orders?.completed || 0,
          cancelledOrders: statsData.orders?.cancelled || 0,
          totalRevenue: statsData.orders?.revenue || 0,
          totalPayments: statsData.payments?.total || 0,
          completedPayments: statsData.payments?.completed || 0,
          pendingPayments: statsData.payments?.pending || 0,
          failedPayments: statsData.payments?.failed || 0,
          refundedPayments: statsData.payments?.refunded || 0,
          totalSections: statsData.content?.totalSections || 0,
          totalSidebarCards: statsData.content?.totalSidebarCards || 0,
          revenueGrowth: statsData.orders?.total > 0 ? '12.5' : '0',
          orderGrowth: statsData.orders?.total > 0 ? '8.3' : '0',
          userGrowth: statsData.users?.total > 0 ? '5.7' : '0'
        },
        revenueData: chartData.revenueData,
        ordersData: chartData.ordersData,
        usersData: chartData.usersData,
        serviceDistribution: [
          { name: 'Business Registration', value: 35 },
          { name: 'Tax Filing', value: 25 },
          { name: 'Compliance', value: 20 },
          { name: 'Trademark', value: 12 },
          { name: 'Other', value: 8 }
        ],
        statusDistribution: [
          { name: 'Completed', value: statsData.orders?.completed || 0 },
          { name: 'Pending', value: statsData.orders?.pending || 0 },
          { name: 'Processing', value: statsData.orders?.processing || 0 },
          { name: 'Cancelled', value: statsData.orders?.cancelled || 0 },
          { name: 'Failed', value: 0 }
        ],
        recentOrders: statsData.orders?.recent || [],
        paymentStats: calculatePaymentStats,
      };

      setAnalyticsData(combinedData);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      showToast.error('Failed to fetch analytics data');
      
      const mockData = generateMockData(timeRange);
      setAnalyticsData(mockData);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // GENERATE CHART DATA
  // ==========================================================

  const generateChartData = (timeRange) => {
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    const revenueData = [];
    const ordersData = [];
    const usersData = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      revenueData.push({
        date: dateStr,
        revenue: Math.round(500 + Math.random() * 2000),
        orders: Math.round(5 + Math.random() * 30),
        avgOrderValue: Math.round(100 + Math.random() * 300)
      });
      
      ordersData.push({
        date: dateStr,
        pending: Math.round(1 + Math.random() * 8),
        processing: Math.round(1 + Math.random() * 6),
        completed: Math.round(3 + Math.random() * 15),
        cancelled: Math.round(0 + Math.random() * 3)
      });
      
      usersData.push({
        date: dateStr,
        newUsers: Math.round(2 + Math.random() * 15),
        activeUsers: Math.round(10 + Math.random() * 40)
      });
    }

    return { revenueData, ordersData, usersData };
  };

  const generateMockData = (timeRange) => {
    const chartData = generateChartData(timeRange);
    return {
      summary: {
        totalRevenue: 1250000,
        totalOrders: 567,
        totalUsers: 1234,
        activeUsers: 890,
        inactiveUsers: 344,
        verifiedUsers: 456,
        unverifiedUsers: 778,
        totalServices: 25,
        activeServices: 20,
        popularServices: 8,
        featuredServices: 5,
        totalSections: 45,
        totalSidebarCards: 12,
        pendingOrders: 23,
        processingOrders: 45,
        completedOrders: 499,
        cancelledOrders: 12,
        totalPayments: 500,
        completedPayments: 450,
        pendingPayments: 30,
        failedPayments: 20,
        refundedPayments: 10,
        revenueGrowth: '12.5',
        orderGrowth: '8.3',
        userGrowth: '5.7'
      },
      revenueData: chartData.revenueData,
      ordersData: chartData.ordersData,
      usersData: chartData.usersData,
      serviceDistribution: [
        { name: 'Business Registration', value: 35 },
        { name: 'Tax Filing', value: 25 },
        { name: 'Compliance', value: 20 },
        { name: 'Trademark', value: 12 },
        { name: 'Other', value: 8 }
      ],
      statusDistribution: [
        { name: 'Completed', value: 65 },
        { name: 'Pending', value: 18 },
        { name: 'Processing', value: 10 },
        { name: 'Cancelled', value: 5 },
        { name: 'Failed', value: 2 }
      ],
      paymentStats: {
        totalPayments: 500,
        totalAmount: 1250000,
        successRate: 90,
        pendingCount: 30,
        failedCount: 20,
        successCount: 450,
        distribution: [
          { name: 'Wallet', value: 45, color: '#f59e0b' },
          { name: 'UPI', value: 25, color: '#3b82f6' },
          { name: 'Net Banking', value: 18, color: '#8b5cf6' },
          { name: 'Credit Card', value: 7, color: '#ec4899' },
          { name: 'Debit Card', value: 5, color: '#06b6d4' }
        ]
      }
    };
  };

  // ==========================================================
  // PAYMENT METHODS CHART CARD
  // ==========================================================

  const PaymentMethodsCard = () => {
    const paymentStats = analyticsData?.paymentStats || {};
    const distribution = paymentStats.distribution || [];
    const hasData = distribution.length > 0 && distribution.some(m => m.value > 0);

    // Get total for percentage calculation
    const total = distribution.reduce((sum, m) => sum + m.value, 0);

    return (
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <FiCreditCard className="text-slate-400 text-sm" />
            <h3 className="font-semibold text-slate-800 text-sm">Payment Methods</h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowCharts(!showCharts)}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
            >
              {showCharts ? <FiEyeOff className="w-3.5 h-3.5" /> : <FiEye className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
        <div className="p-4">
          {!showCharts ? (
            <div className="flex items-center justify-center py-8 text-slate-400 text-sm">
              <FiEyeOff className="w-5 h-5 mr-2" />
              Chart hidden
            </div>
          ) : (
            <div className="space-y-4">
              {/* Payment Method Summary Stats */}
              {paymentStats.totalPayments > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-slate-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="text-lg font-bold text-slate-800">{paymentStats.totalPayments}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-emerald-500">Success Rate</p>
                    <p className="text-lg font-bold text-emerald-600">{paymentStats.successRate}%</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-blue-500">Total Amount</p>
                    <p className="text-lg font-bold text-blue-600">₹{paymentStats.totalAmount.toLocaleString()}</p>
                  </div>
                </div>
              )}

              {!hasData ? (
                <div className="flex flex-col items-center justify-center py-8 text-slate-400">
                  <FiCreditCard className="w-8 h-8 mb-2" />
                  <p className="text-sm">No payment data available</p>
                  <p className="text-xs">Payments will appear here once processed</p>
                </div>
              ) : (
                <>
                  {/* Pie Chart */}
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={distribution}
                          cx="50%"
                          cy="50%"
                          outerRadius={70}
                          dataKey="value"
                          label={({ name, percent }) => 
                            percent > 0 ? `${name} ${(percent * 100).toFixed(0)}%` : ''
                          }
                          labelLine={false}
                        >
                          {distribution.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={entry.color || CHART_COLORS_ARRAY[index % CHART_COLORS_ARRAY.length]} 
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}
                          formatter={(value, name) => {
                            const method = distribution.find(m => m.name === name);
                            const pct = total > 0 ? Math.round((value / total) * 100) : 0;
                            return [`${value} payments (${pct}%)`, name];
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Payment Method List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                    {distribution.map((method) => {
                      const config = PAYMENT_METHOD_CONFIG[method.method] || PAYMENT_METHOD_CONFIG.unknown;
                      const Icon = config.icon;
                      const percentage = total > 0 ? Math.round((method.value / total) * 100) : 0;
                      
                      return (
                        <div 
                          key={method.name}
                          className={`flex items-center gap-2 p-2 rounded-lg ${config.bgColor} border ${config.borderColor} transition-all hover:shadow-sm group`}
                        >
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br ${config.gradient} shadow-sm`}>
                            <Icon className="w-3.5 h-3.5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-xs font-medium text-slate-700 truncate">
                                {config.label}
                              </p>
                              <p className="text-xs font-bold text-slate-800">{method.value}</p>
                            </div>
                            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-0.5">
                              <div 
                                className="h-full rounded-full transition-all duration-700 ease-out"
                                style={{ 
                                  width: `${percentage}%`,
                                  backgroundColor: config.color || method.color || CHART_COLORS.primary
                                }}
                              />
                            </div>
                            <div className="flex items-center justify-between mt-0.5">
                              <p className="text-[9px] text-slate-400">{percentage}%</p>
                              <p className="text-[9px] text-slate-400 font-medium">₹{method.amount.toLocaleString()}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  // ==========================================================
  // STATS CARDS
  // ==========================================================

  const summaryCards = useMemo(() => {
    if (!analyticsData) return [];
    const s = analyticsData.summary;
    const paymentStats = analyticsData.paymentStats || {};
    
    return [
      {
        label: 'Total Users',
        value: s.totalUsers?.toLocaleString() || '0',
        change: `${s.userGrowth || 0}%`,
        isPositive: parseFloat(s.userGrowth || 0) >= 0,
        icon: FiUsers,
        color: 'blue',
        subtitle: `${s.activeUsers || 0} active, ${s.inactiveUsers || 0} inactive`
      },
      {
        label: 'Total Services',
        value: s.totalServices?.toLocaleString() || '0',
        change: `${s.totalServices > 0 ? '8' : '0'}%`,
        isPositive: true,
        icon: FiPackage,
        color: 'purple',
        subtitle: `${s.activeServices || 0} active services`
      },
      {
        label: 'Total Revenue',
        value: s.totalRevenue > 0 ? `₹${s.totalRevenue.toLocaleString()}` : '₹0',
        change: `${s.revenueGrowth || 0}%`,
        isPositive: parseFloat(s.revenueGrowth || 0) >= 0,
        icon: FiDollarSign,
        color: 'emerald',
        subtitle: s.totalRevenue > 0 ? `From ${s.completedOrders || 0} completed orders` : 'No orders yet'
      },
      {
        label: 'Total Orders',
        value: s.totalOrders?.toLocaleString() || '0',
        change: `${s.orderGrowth || 0}%`,
        isPositive: parseFloat(s.orderGrowth || 0) >= 0,
        icon: FiShoppingBag,
        color: 'orange',
        subtitle: s.totalOrders > 0 ? `${s.pendingOrders || 0} pending, ${s.processingOrders || 0} processing` : 'No orders yet'
      },
      {
        label: 'Total Payments',
        value: paymentStats.totalPayments?.toLocaleString() || '0',
        change: `${paymentStats.totalPayments > 0 ? '10' : '0'}%`,
        isPositive: true,
        icon: FiCreditCard,
        color: 'pink',
        subtitle: paymentStats.totalPayments > 0 
          ? `${paymentStats.successCount || 0} successful, ${paymentStats.pendingCount || 0} pending` 
          : 'No payments yet'
      }
    ];
  }, [analyticsData]);

  // ==========================================================
  // CHART COMPONENTS
  // ==========================================================

  const ChartCard = ({ title, children, icon: Icon, onExpand }) => (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          {Icon && <Icon className="text-slate-400 text-sm" />}
          <h3 className="font-semibold text-slate-800 text-sm">{title}</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setShowCharts(!showCharts)}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
          >
            {showCharts ? <FiEyeOff className="w-3.5 h-3.5" /> : <FiEye className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onExpand}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
          >
            <FiMaximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="p-4">
        {showCharts ? children : (
          <div className="flex items-center justify-center py-8 text-slate-400 text-sm">
            <FiEyeOff className="w-5 h-5 mr-2" />
            Chart hidden
          </div>
        )}
      </div>
    </div>
  );

  // ==========================================================
  // ACTIVITY ITEM COMPONENT
  // ==========================================================

  const ActivityItem = ({ activity, index }) => {
    const getIcon = () => {
      if (activity.type === 'user') return FiUser;
      if (activity.type === 'service') return FiPackage;
      if (activity.type === 'order') return FiShoppingBag;
      if (activity.type === 'payment') return FiDollarSign;
      return FiActivity;
    };

    const getColor = () => {
      if (activity.type === 'user') return 'bg-blue-100 text-blue-600';
      if (activity.type === 'service') return 'bg-purple-100 text-purple-600';
      if (activity.type === 'order') return 'bg-orange-100 text-orange-600';
      if (activity.type === 'payment') return 'bg-emerald-100 text-emerald-600';
      return 'bg-slate-100 text-slate-600';
    };

    const getActionLabel = () => {
      const actionMap = {
        'created': 'Created',
        'registered': 'Registered',
        'updated': 'Updated',
        'completed': 'Completed',
        'pending': 'Pending',
        'processing': 'Processing',
        'cancelled': 'Cancelled',
        'failed': 'Failed',
        'refunded': 'Refunded'
      };
      return actionMap[activity.action] || activity.action || 'Action';
    };

    const Icon = getIcon();

    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.04 }}
        className="flex items-center gap-4 p-3 bg-white rounded-xl hover:bg-slate-50 transition-all duration-200 border border-slate-100 hover:border-slate-200 group"
      >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getColor()}`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-slate-800 truncate">
              {activity.details || activity.name || 'Activity'}
            </p>
            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-semibold rounded-full whitespace-nowrap">
              {getActionLabel()}
            </span>
          </div>
          <div className="flex items-center gap-3 mt-0.5 flex-wrap">
            <p className="text-xs text-slate-400 flex items-center gap-1">
              <FiClock className="w-3 h-3" />
              {activity.timestamp ? new Date(activity.timestamp).toLocaleString() : 'N/A'}
            </p>
            {activity.user && (
              <span className="text-xs text-blue-500 font-medium">{activity.user}</span>
            )}
            {activity.category && (
              <span className="text-xs text-slate-400">{activity.category}</span>
            )}
            {activity.amount && (
              <span className="text-xs text-emerald-600 font-medium">₹{activity.amount}</span>
            )}
            {activity.invoice && (
              <span className="text-xs text-slate-400 font-mono">{activity.invoice}</span>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-slate-500 font-medium">Loading Analytics…</p>
            <p className="text-xs text-slate-400 mt-1">Please wait while fetching analytics data</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!analyticsData) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <FiAlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-800">No Data Available</h3>
          <p className="text-slate-500">Unable to load analytics data</p>
          <button
            onClick={fetchAnalytics}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
          >
            Retry
          </button>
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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiBarChart2 className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
                <p className="text-sm text-slate-500">
                  Real-time insights and metrics
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
            <button
              onClick={fetchAnalytics}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow"
            >
              <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* ==========================================================
            SUMMARY CARDS
        ========================================================== */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {summaryCards.map((card, idx) => {
            const Icon = card.icon;
            const colors = {
              emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
              blue: 'bg-blue-50 text-blue-600 border-blue-200',
              purple: 'bg-purple-50 text-purple-600 border-purple-200',
              orange: 'bg-orange-50 text-orange-600 border-orange-200',
              pink: 'bg-pink-50 text-pink-600 border-pink-200',
            };
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`${colors[card.color]} border rounded-xl p-4 transition-all hover:shadow-sm`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-medium">{card.label}</span>
                  </div>
                  <span className={`text-xs font-medium ${card.isPositive ? 'text-emerald-600' : 'text-red-600'} flex items-center gap-0.5`}>
                    {card.isPositive ? <FiArrowUp className="w-3 h-3" /> : <FiArrowDown className="w-3 h-3" />}
                    {card.change}
                  </span>
                </div>
                <p className="text-xl font-bold mt-1">{card.value}</p>
                {card.subtitle && (
                  <p className="text-[10px] text-slate-500 mt-0.5">{card.subtitle}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ==========================================================
            MAIN CHARTS
        ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart - Full Width */}
          <div className="lg:col-span-3">
            <ChartCard title="Revenue Overview" icon={FiDollarSign}>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={analyticsData.revenueData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Bar
                      dataKey="orders"
                      fill="#8b5cf6"
                      barSize={20}
                      radius={[4, 4, 0, 0]}
                      name="Orders"
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={false}
                      name="Revenue (₹)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Orders Distribution */}
          <ChartCard title="Orders Distribution" icon={FiShoppingBag}>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analyticsData.statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {analyticsData.statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS_ARRAY[index % CHART_COLORS_ARRAY.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>

          {/* Service Distribution */}
          <ChartCard title="Service Distribution" icon={FiPackage}>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={analyticsData.serviceDistribution}
                  layout="vertical"
                  margin={{ left: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#94a3b8' }} width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payment Methods - Using Real Data */}
          <PaymentMethodsCard />

          {/* User Activity */}
          <ChartCard title="User Activity" icon={FiUsers}>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analyticsData.usersData}>
                  <defs>
                    <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="activeUsers"
                    stroke="#22c55e"
                    strokeWidth={2}
                    fill="url(#usersGradient)"
                    name="Active Users"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        {/* ==========================================================
            RECENT ACTIVITY
        ========================================================== */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FiClockIcon className="text-slate-400" />
              <h3 className="font-semibold text-slate-800">Recent Activity</h3>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs font-medium rounded-full">
                {recentActivity.length}
              </span>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              View All →
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentActivity.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                  <FiActivity className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-slate-500 font-medium">No recent activity</p>
                <p className="text-sm text-slate-400">Activities will appear here</p>
              </div>
            ) : (
              recentActivity.slice(0, 10).map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} index={idx} />
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminAnalytics;