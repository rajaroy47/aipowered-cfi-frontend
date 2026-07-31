// src/components/common/ProtectedRoute.jsx

import { Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export const ProtectedRoute = ({ 
  children, 
  requireAdmin = false,
  requireVerified = false,
  redirectTo = null 
}) => {
  const { isAuthenticated, isAdmin, loading, user, loadUser } = useAuth();
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  const [accountError, setAccountError] = useState(null); // 'blocked', 'deactivated', 'deleted'

  useEffect(() => {
    const checkUserStatus = async () => {
      if (isAuthenticated) {
        try {
          const userData = await loadUser();
          if (!userData) {
            // loadUser handles the error and redirect
            setAccountError('error');
          }
        } catch (error) {
          console.error('Error checking user status:', error);
        }
      }
      setChecking(false);
    };

    checkUserStatus();
  }, [isAuthenticated, loadUser]);

  // Loading State
  if (loading || checking) {
    // return (
    //   <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
    //     <div className="text-center">
    //       <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
    //       <p className="text-sm text-slate-500 font-medium">Loading Service…</p>
    //       <p className="text-xs text-slate-400 mt-1">Please wait while fetching service</p>
    //     </div>
    //   </div>
    // );
    return

  }

  // Account Error States (Blocked, Deactivated, Deleted)
  if (accountError || user?.isBlocked || user?.isActive === false || user?.isDeleted === true) {
    let title = 'Account Issue';
    let message = 'Please contact support for assistance.';
    let icon = '⚠️';
    
    if (user?.isBlocked) {
      title = 'Account Blocked';
      message = 'Your account has been blocked. Please contact support.';
      icon = '🚫';
    } else if (user?.isActive === false) {
      title = 'Account Deactivated';
      message = 'Your account has been deactivated. Please contact support.';
      icon = '⏸️';
    } else if (user?.isDeleted === true) {
      title = 'Account Deleted';
      message = 'Your account has been deleted.';
      icon = '🗑️';
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <div className="text-6xl mb-4">{icon}</div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">{title}</h2>
          <p className="text-slate-500 mb-6">{message}</p>
          <button
            onClick={() => window.location.href = '/support'}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all"
          >
            Contact Support
          </button>
        </motion.div>
      </div>
    );
  }

  // Not Authenticated
  if (!isAuthenticated) {
    sessionStorage.setItem('redirectAfterLogin', location.pathname + location.search);
    return <Navigate to={redirectTo || '/login'} state={{ from: location }} replace />;
  }

  // Email Verification Required
  if (requireVerified && !user?.isVerified) {
    return <Navigate to="/verify-email" state={{ from: location }} replace />;
  }

  // Admin Access Required
  if (requireAdmin && !isAdmin) {
    toast.error('Admin access required');
    return <Navigate to={redirectTo || '/services'} state={{ from: location }} replace />;
  }

  return children;
};

export const useRedirectAfterLogin = () => {
  const redirectPath = sessionStorage.getItem('redirectAfterLogin');
  sessionStorage.removeItem('redirectAfterLogin');
  return redirectPath || '/services';
};