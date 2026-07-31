// src/components/admin/Sidebar.jsx

import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome,
  FiUsers,
  FiGrid,
  FiDollarSign,
  FiShoppingCart,
  FiCreditCard,
  FiSettings,
  FiLogOut,
  FiChevronLeft,
  FiChevronDown,
  FiBarChart2,
  FiZap,
  FiHelpCircle,
  FiMenu,
  FiX,
  FiFile,
  FiUserCheck,
  FiActivity,
  FiCheckCircle,
  FiBookOpen
} from 'react-icons/fi';

import { useAuth } from '../../context/AuthContext';

// ==========================================================
// MENU ITEMS CONFIG
// ==========================================================

const MENU_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: FiHome, color: 'blue' },
  { path: '/admin/users', label: 'Users', icon: FiUsers, color: 'purple' },
  { path: '/admin/services', label: 'Services', icon: FiGrid, color: 'green' },
  { path: '/admin/service-plans', label: 'Service Plans', icon: FiDollarSign, color: 'orange' },
  { path: '/admin/orders', label: 'Orders', icon: FiShoppingCart, color: 'red' },
  { path: '/admin/payments', label: 'Payments', icon: FiCreditCard, color: 'teal' },
  { path: '/admin/documents', label: 'Documents', icon: FiFile, color: 'cyan' },
  { path: '/admin/service-status', label: 'Service Status', icon: FiCheckCircle, color: 'emerald' },
  { path: '/admin/articles', label:  'Articles', icon: FiBookOpen, color: 'red' },
  { path: '/admin/analytics', label: 'Analytics', icon: FiBarChart2, color: 'indigo' },
  { path: '/admin/settings', label: 'Settings', icon: FiSettings, color: 'slate' }
];

// ==========================================================
// SIDEBAR HEADER COMPONENT
// ==========================================================

const SidebarHeader = ({ collapsed, toggleCollapse }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="relative flex items-center justify-between px-4 py-3.5 border-b border-white/5 h-16 min-h-[64px]">
      {/* Click on Logo to toggle sidebar */}
      <div 
        className="flex items-center gap-3 cursor-pointer overflow-hidden flex-1 min-w-0"
        onClick={toggleCollapse}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Logo - Always visible, fixed size */}
        <div className="relative w-9 h-9 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20 transition-transform duration-300 hover:scale-105">
            <FiZap className="text-white text-lg" />
          </div>
          {!collapsed && (
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse" />
          )}
        </div>
        
        {/* Text - Hidden when collapsed */}
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col whitespace-nowrap overflow-hidden"
          >
            <span className="font-bold text-sm tracking-tight text-white">CFI Admin</span>
            <span className="text-[10px] text-white/40 font-medium tracking-wider uppercase transition-colors duration-200">
              {isHovered ? '✨ Management' : '● Online'}
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

// ==========================================================
// MENU ITEM COMPONENT
// ==========================================================

const MenuItem = ({ item, isActive, collapsed }) => {
  const Icon = item.icon;
  
  const colorMap = {
    blue: 'text-blue-400 bg-blue-500/10',
    purple: 'text-purple-400 bg-purple-500/10',
    green: 'text-emerald-400 bg-emerald-500/10',
    orange: 'text-orange-400 bg-orange-500/10',
    red: 'text-red-400 bg-red-500/10',
    teal: 'text-teal-400 bg-teal-500/10',
    emerald: 'text-emerald-400 bg-emerald-500/10',
    indigo: 'text-indigo-400 bg-indigo-500/10',
    slate: 'text-slate-400 bg-slate-500/10'
  };

  return (
    <Link
      to={item.path}
      className={`relative flex items-center rounded-xl transition-all duration-200 group h-11 ${
        collapsed ? 'justify-center px-0 mx-1' : 'px-3 gap-3 mx-0'
      } ${isActive ? 'bg-white/5 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
    >
      {/* Active Indicator - Only visible when expanded */}
      {isActive && !collapsed && (
        <motion.div 
          layoutId="activeIndicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-blue-400 to-indigo-500 rounded-r-full"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}

      {/* Icon - Clean, no heavy shadows */}
      <div className={`relative flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
        isActive ? colorMap[item.color] : 'text-white/40 group-hover:text-white/80'
      }`}>
        <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'scale-105' : 'group-hover:scale-105'}`} />
      </div>

      {/* Label - Hidden when collapsed */}
      {!collapsed && (
        <motion.span 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 'auto' }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ duration: 0.15 }}
          className="text-sm font-medium truncate overflow-hidden whitespace-nowrap"
        >
          {item.label}
        </motion.span>
      )}

      {/* Tooltip for collapsed state */}
      {collapsed && (
        <div className="absolute left-14 invisible opacity-0 translate-x-2 group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 pointer-events-none">
          <div className="bg-slate-900 text-white text-xs px-2.5 py-1.5 rounded-lg shadow-2xl border border-white/5 whitespace-nowrap">
            {item.label}
          </div>
        </div>
      )}
    </Link>
  );
};

// ==========================================================
// SECTION DIVIDER
// ==========================================================

const SectionDivider = ({ collapsed, label }) => {
  return (
    <div className="flex items-center gap-3 my-3 px-3 h-4 min-h-[16px] overflow-hidden">
      <div className="flex-1 h-px bg-white/5 min-w-[4px]" />
      {!collapsed && (
        <motion.span 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: 'auto' }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ duration: 0.15 }}
          className="text-[10px] font-bold text-white/20 uppercase tracking-wider whitespace-nowrap overflow-hidden"
        >
          {label}
        </motion.span>
      )}
      {!collapsed && <div className="flex-1 h-px bg-white/5" />}
    </div>
  );
};

// ==========================================================
// USER PROFILE SECTION
// ==========================================================

const UserProfile = ({ collapsed, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  if (!user) return null;

  const initials = user.fullName?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'U';

  return (
    <div className="relative border-t border-white/5 pt-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center rounded-xl transition-all duration-200 hover:bg-white/5 h-11 ${
          isOpen ? 'bg-white/5' : ''
        } ${collapsed ? 'justify-center px-0 mx-1' : 'px-3 gap-3 mx-0'}`}
      >
        <div className="relative w-8 h-8 flex-shrink-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
            {initials}
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950" />
        </div>
        
        {!collapsed && (
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-1 text-left min-w-0 overflow-hidden"
          >
            <p className="text-xs font-semibold text-white truncate">{user.fullName}</p>
            <p className="text-[10px] text-white/40 truncate">{user.email}</p>
          </motion.div>
        )}
        {!collapsed && (
          <motion.div 
            animate={{ rotate: isOpen ? 180 : 0 }} 
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <FiChevronDown className="text-white/30 text-xs" />
          </motion.div>
        )}
      </button>

      <AnimatePresence>
        {isOpen && !collapsed && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1 overflow-hidden space-y-0.5"
          >
            <Link to="/profile" className="flex items-center gap-2.5 px-3 py-1.5 text-xs text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-colors ml-3">
              <FiUserCheck className="w-3.5 h-3.5" />
              My Profile
            </Link>
            <Link to="/settings" className="flex items-center gap-2.5 px-3 py-1.5 text-xs text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-colors ml-3">
              <FiSettings className="w-3.5 h-3.5" />
              Settings
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================================
// MAIN SIDEBAR COMPONENT
// ==========================================================

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // Check mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Load collapsed state
  useEffect(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    if (saved !== null) setCollapsed(saved === 'true');
  }, []);

  // Save collapsed state
  useEffect(() => {
    localStorage.setItem('sidebarCollapsed', String(collapsed));
  }, [collapsed]);

  // Close mobile on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  const COLLAPSED_WIDTH = 72;
  const EXPANDED_WIDTH = 240;

  return (
    <>
      {/* Mobile Toggle Button */}
      {isMobile && (
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white p-3 rounded-full shadow-xl border border-white/10 active:scale-95 transition-transform"
        >
          {isMobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
        </button>
      )}

      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMobile && isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar - overflow-hidden prevents horizontal scrolling */}
      <motion.div
        animate={{ 
          width: isMobile ? (isMobileOpen ? EXPANDED_WIDTH : 0) : (collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH),
          x: isMobile ? (isMobileOpen ? 0 : -EXPANDED_WIDTH) : 0
        }}
        transition={{ type: 'spring', damping: 24, stiffness: 220 }}
        className="fixed lg:sticky inset-y-0 left-0 h-screen bg-slate-950 text-white border-r border-white/5 flex flex-col z-50 overflow-hidden shadow-xl lg:shadow-none"
        style={{
          minWidth: isMobile ? 0 : (collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH),
          flexShrink: 0,
          overflowX: 'hidden' // Prevents horizontal scrolling
        }}
      >
        {/* Background Accent */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-500 rounded-full blur-3xl" />
        </div>

        {/* Header - Click on logo toggles sidebar */}
        <SidebarHeader 
          collapsed={collapsed} 
          toggleCollapse={() => !isMobile && setCollapsed(!collapsed)} 
        />

        {/* Navigation - scrollable but no horizontal scroll */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 space-y-0.5 scrollbar-thin scrollbar-thumb-white/5 scrollbar-track-transparent">
          <SectionDivider collapsed={collapsed} label="Main Menu" />
          
          {MENU_ITEMS.map((item) => (
            <MenuItem
              key={item.path}
              item={item}
              isActive={item.path === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(item.path)}
              collapsed={collapsed}
            />
          ))}

          <SectionDivider collapsed={collapsed} label="Support" />
          
          <Link
            to="/admin/help"
            className={`flex items-center rounded-xl transition-all duration-200 group h-11 ${
              location.pathname === '/admin/help' ? 'bg-white/5 text-white' : 'text-white/50 hover:bg-white/5 hover:text-white'
            } ${collapsed ? 'justify-center px-0 mx-1' : 'px-3 gap-3 mx-0'}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
              location.pathname === '/admin/help' ? 'text-white/70' : 'text-white/30 group-hover:text-white/70'
            }`}>
              <FiHelpCircle className="w-4 h-4" />
            </div>
            {!collapsed && (
              <motion.span 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className="text-sm font-medium truncate overflow-hidden whitespace-nowrap"
              >
                Help & Support
              </motion.span>
            )}
          </Link>
        </nav>

        {/* Footer */}
        <div className="px-2 pb-3 pt-1 bg-slate-950/60 border-t border-white/5 space-y-1 overflow-hidden">
          <UserProfile collapsed={collapsed} user={user} />

          <button
            onClick={handleLogout}
            className={`flex items-center rounded-xl transition-all duration-200 text-white/40 hover:bg-red-500/10 hover:text-red-400 group h-11 ${
              collapsed ? 'justify-center px-0 mx-1' : 'px-3 gap-3 mx-0'
            }`}
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 group-hover:text-red-400 transition-colors">
              <FiLogOut className="w-4 h-4" />
            </div>
            {!collapsed && (
              <motion.span 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.15 }}
                className="text-sm font-medium truncate overflow-hidden whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </button>

          {!collapsed && (
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-[9px] text-white/10 font-mono py-1 overflow-hidden"
            >
              v2.0.0 • <span className="text-emerald-400/20">●</span> Stable
            </motion.p>
          )}
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;