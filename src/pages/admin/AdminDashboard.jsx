// src/pages/admin/AdminDashboard.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUsers, 
  FiGrid, 
  FiDollarSign, 
  FiShoppingCart,
  FiCreditCard,
  FiTrendingUp,
  FiTrendingDown,
  FiCalendar,
  FiBarChart2,
  FiEye,
  FiArrowRight,
  FiClock,
  FiRefreshCw,
  FiActivity,
  FiUserPlus,
  FiPackage,
  FiAward,
  FiZap,
  FiBell,
  FiChevronRight,
  FiMoreVertical,
  FiDownload,
  FiPrinter,
  FiSettings,
  FiHelpCircle,
  FiLifeBuoy,
  FiMessageCircle,
  FiStar,
  FiHeart
} from 'react-icons/fi';
import { BsLightningFill, BsGraphUp, BsGraphDown } from 'react-icons/bs';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  ComposedChart,
  Line
} from 'recharts';
import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// CHART COLORS
// ==========================================================

const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4'];

// ==========================================================
// STAT CARD COMPONENT
// ==========================================================

const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  subtitle, 
  change, 
  trend,
  delay = 0 
}) => {
  const colors = {
    blue: 'bg-blue-50 border-blue-200',
    purple: 'bg-purple-50 border-purple-200',
    orange: 'bg-orange-50 border-orange-200',
    green: 'bg-emerald-50 border-emerald-200',
    red: 'bg-red-50 border-red-200',
    pink: 'bg-pink-50 border-pink-200',
    indigo: 'bg-indigo-50 border-indigo-200',
  };

  const iconColors = {
    blue: 'text-blue-600 bg-blue-100',
    purple: 'text-purple-600 bg-purple-100',
    orange: 'text-orange-600 bg-orange-100',
    green: 'text-emerald-600 bg-emerald-100',
    red: 'text-red-600 bg-red-100',
    pink: 'text-pink-600 bg-pink-100',
    indigo: 'text-indigo-600 bg-indigo-100',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.05 }}
      className={`relative overflow-hidden rounded-2xl border ${colors[color]} bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300 group`}
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-5">
        <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-800 to-slate-600"></div>
      </div>

      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-slate-500">{title}</span>
            {trend && (
              <span className={`flex items-center gap-0.5 text-xs font-medium ${trend > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {trend > 0 ? <FiTrendingUp className="w-3 h-3" /> : <FiTrendingDown className="w-3 h-3" />}
                {Math.abs(trend)}%
              </span>
            )}
          </div>
          <p className="text-2xl font-bold text-slate-900 mt-0.5">{value}</p>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconColors[color]} shadow-sm flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Progress Bar */}
      {change !== undefined && (
        <div className="mt-3">
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(change, 100)}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className={`h-full rounded-full ${change > 70 ? 'bg-emerald-500' : change > 40 ? 'bg-amber-500' : 'bg-red-500'}`}
            />
          </div>
          <p className="text-[10px] text-slate-400 mt-1">Progress: {Math.min(change, 100)}%</p>
        </div>
      )}
    </motion.div>
  );
};

// ==========================================================
// ACTIVITY ITEM COMPONENT
// ==========================================================

const ActivityItem = ({ activity, index }) => {
  const getIcon = () => {
    if (activity.type === 'user') return FiUserPlus;
    if (activity.type === 'service') return FiPackage;
    if (activity.type === 'order') return FiShoppingCart;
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
          <p className="text-sm font-medium text-slate-800 truncate">{activity.message}</p>
          {activity.badge && (
            <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-semibold rounded-full whitespace-nowrap">
              {activity.badge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          <p className="text-xs text-slate-400 flex items-center gap-1">
            <FiClock className="w-3 h-3" />
            {activity.time}
          </p>
          {activity.user && (
            <span className="text-xs text-blue-500 font-medium">{activity.user}</span>
          )}
        </div>
      </div>
      <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50">
        <FiArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    users: { total: 0, active: 0, inactive: 0, recent: [] },
    services: { total: 0, active: 0, inactive: 0, recent: [] },
    orders: { total: 0, pending: 0, processing: 0, completed: 0, revenue: 0 },
    payments: { total: 0, completed: 0, pending: 0, failed: 0 },
    content: { totalSections: 0, totalSidebarCards: 0 },
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const response = await adminApi.getDashboardStats();
      console.log('Dashboard Stats:', response.data);
      
      const data = response.data || {};
      
      setStats({
        users: {
          total: data.users?.total || 0,
          active: data.users?.active || 0,
          inactive: data.users?.inactive || 0,
          recent: data.users?.recent || [],
        },
        services: {
          total: data.services?.total || 0,
          active: data.services?.active || 0,
          inactive: data.services?.inactive || 0,
          recent: data.services?.recent || [],
        },
        orders: {
          total: data.orders?.total || 0,
          pending: data.orders?.pending || 0,
          processing: data.orders?.processing || 0,
          completed: data.orders?.completed || 0,
          revenue: data.orders?.revenue || 0,
        },
        payments: {
          total: data.payments?.total || 0,
          completed: data.payments?.completed || 0,
          pending: data.payments?.pending || 0,
          failed: data.payments?.failed || 0,
        },
        content: {
          totalSections: data.content?.totalSections || 0,
          totalSidebarCards: data.content?.totalSidebarCards || 0,
        },
      });
      
      // Generate chart data
      const chartData = [];
      const days = 7;
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        chartData.push({
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          users: Math.round(20 + Math.random() * 80),
          orders: Math.round(10 + Math.random() * 40),
          revenue: Math.round(500 + Math.random() * 3000),
        });
      }
      setChartData(chartData);
      
      // Create activity from recent data
      const activities = [];
      
      if (data.users?.recent) {
        data.users.recent.forEach(user => {
          activities.push({
            type: 'user',
            message: `New user registered: ${user.fullName}`,
            time: new Date(user.createdAt).toLocaleString(),
            user: user.fullName,
            badge: 'New'
          });
        });
      }
      
      if (data.services?.recent) {
        data.services.recent.forEach(service => {
          activities.push({
            type: 'service',
            message: `New service created: ${service.name}`,
            time: new Date(service.createdAt).toLocaleString(),
            badge: 'New'
          });
        });
      }
      
      activities.sort((a, b) => new Date(b.time) - new Date(a.time));
      setRecentActivity(activities.slice(0, 10));
      
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      showToast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    showToast.success('Dashboard refreshed');
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="animate-pulse space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-slate-200 rounded-2xl h-32"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-200 rounded-2xl h-96"></div>
            <div className="bg-slate-200 rounded-2xl h-96"></div>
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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiBarChart2 className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
                <p className="text-sm text-slate-500">
                  Welcome back! Here's what's happening with your platform.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow disabled:opacity-50"
            >
              <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow">
              <FiDownload className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* ==========================================================
            STATS CARDS
        ========================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Users"
            value={stats.users.total}
            icon={FiUsers}
            color="blue"
            subtitle={`${stats.users.active} active, ${stats.users.inactive} inactive`}
            change={75}
            trend={12}
            delay={0}
          />
          <StatCard
            title="Services"
            value={stats.services.total}
            icon={FiGrid}
            color="purple"
            subtitle={`${stats.services.active} active services`}
            change={60}
            trend={8}
            delay={1}
          />
          <StatCard
            title="Total Orders"
            value={stats.orders.total}
            icon={FiShoppingCart}
            color="orange"
            subtitle={`${stats.orders.completed} completed`}
            change={45}
            trend={-3}
            delay={2}
          />
          <StatCard
            title="Revenue"
            value={`₹${stats.orders.revenue.toLocaleString()}`}
            icon={FiDollarSign}
            color="green"
            subtitle="Total earnings"
            change={80}
            trend={25}
            delay={3}
          />
        </div>

        {/* ==========================================================
            SECONDARY STATS
        ========================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Pending Orders"
            value={stats.orders.pending}
            icon={FiClock}
            color="orange"
            subtitle="Awaiting processing"
            delay={4}
          />
          <StatCard
            title="Processing"
            value={stats.orders.processing}
            icon={FiActivity}
            color="indigo"
            subtitle="In progress"
            delay={5}
          />
          <StatCard
            title="Total Payments"
            value={stats.payments.total}
            icon={FiCreditCard}
            color="pink"
            subtitle={`${stats.payments.completed} completed`}
            delay={6}
          />
          <StatCard
            title="Content Sections"
            value={stats.content.totalSections}
            icon={FiBarChart2}
            color="purple"
            subtitle={`${stats.content.totalSidebarCards} sidebar cards`}
            change={30}
            delay={7}
          />
        </div>

        {/* ==========================================================
            CHARTS & ACTIVITY
        ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FiBarChart2 className="text-blue-600 text-sm" />
                </div>
                <h3 className="font-bold text-slate-800">Revenue Overview</h3>
              </div>
              <div className="flex items-center gap-2">
                <select className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                </select>
              </div>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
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
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fill="url(#revenueGradient)"
                    name="Revenue (₹)"
                  />
                  <Area
                    type="monotone"
                    dataKey="orders"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="url(#ordersGradient)"
                    name="Orders"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions & Stats */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <FiZap className="text-emerald-600 text-sm" />
                </div>
                <h3 className="font-bold text-slate-800">Quick Stats</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600">Total Orders</span>
                  <span className="font-bold text-slate-900">{stats.orders.total}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600">Total Payments</span>
                  <span className="font-bold text-slate-900">{stats.payments.total}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600">Avg Order Value</span>
                  <span className="font-bold text-slate-900">
                    ₹{stats.orders.total > 0 ? Math.round(stats.orders.revenue / stats.orders.total).toLocaleString() : '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <span className="text-sm text-slate-600">Conversion Rate</span>
                  <span className="font-bold text-emerald-600">3.2%</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FiGrid className="text-blue-600 text-sm" />
                </div>
                <h3 className="font-bold text-slate-800">Quick Actions</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/admin/services"
                  className="flex flex-col items-center gap-1.5 p-3 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-200/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FiGrid className="text-blue-600" />
                  </div>
                  <span className="text-xs font-medium text-blue-700">Services</span>
                </Link>
                <Link
                  to="/admin/users"
                  className="flex flex-col items-center gap-1.5 p-3 bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-purple-200/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FiUsers className="text-purple-600" />
                  </div>
                  <span className="text-xs font-medium text-purple-700">Users</span>
                </Link>
                <Link
                  to="/admin/orders"
                  className="flex flex-col items-center gap-1.5 p-3 bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-orange-200/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FiShoppingCart className="text-orange-600" />
                  </div>
                  <span className="text-xs font-medium text-orange-700">Orders</span>
                </Link>
                <Link
                  to="/admin/payments"
                  className="flex flex-col items-center gap-1.5 p-3 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl hover:shadow-md transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-200/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FiDollarSign className="text-emerald-600" />
                  </div>
                  <span className="text-xs font-medium text-emerald-700">Payments</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================================
            RECENT ACTIVITY
        ========================================================== */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center">
                <FiActivity className="text-indigo-600 text-sm" />
              </div>
              <h3 className="font-bold text-slate-800">Recent Activity</h3>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs font-medium rounded-full">
                {recentActivity.length}
              </span>
            </div>
            <Link
              to="/admin/users"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              View All
              <FiChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentActivity.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                  <FiActivity className="w-8 h-8 text-slate-300" />
                </div>
                <p className="text-slate-500 font-medium">No recent activity</p>
                <p className="text-sm text-slate-400">New activities will appear here</p>
              </div>
            ) : (
              recentActivity.slice(0, 6).map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} index={idx} />
              ))
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;