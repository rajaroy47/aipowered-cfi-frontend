// src/components/admin/StatsCard.jsx

import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, color, subtitle, trend, trendValue }) => {
  const colors = {
    blue: 'bg-gradient-to-br from-blue-500 to-blue-600',
    green: 'bg-gradient-to-br from-emerald-500 to-green-600',
    purple: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    orange: 'bg-gradient-to-br from-orange-500 to-amber-600',
    pink: 'bg-gradient-to-br from-pink-500 to-rose-600',
    teal: 'bg-gradient-to-br from-teal-500 to-cyan-600',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
          )}
          {trend && (
            <p className={`text-xs font-medium mt-2 ${
              trend === 'up' ? 'text-emerald-600' : 'text-red-600'
            }`}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}%
            </p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl ${colors[color]} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;