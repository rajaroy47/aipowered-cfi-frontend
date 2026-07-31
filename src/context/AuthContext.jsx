// src/context/AuthContext.jsx - COMPLETE VERSION

import { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';
import { authApi } from '../api/authApi';
import showToast from '../components/common/Toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('accessToken'));
  const refreshTimeoutRef = useRef(null);
  const refreshAttemptsRef = useRef(0);
  const MAX_REFRESH_ATTEMPTS = 3;
  const isTabActiveRef = useRef(true);

  // ==========================================================
  // CLEAR AUTH DATA
  // ==========================================================

  const clearAuthData = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    refreshAttemptsRef.current = 0;
    
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
      refreshTimeoutRef.current = null;
    }
  }, []);

  // ==========================================================
  // CHECK TOKEN EXPIRY
  // ==========================================================

  const isTokenExpiringSoon = useCallback((accessToken) => {
    try {
      const payload = JSON.parse(atob(accessToken.split('.')[1]));
      const expiresIn = payload.exp * 1000 - Date.now();
      return expiresIn < 5 * 60 * 1000; // Less than 5 minutes
    } catch {
      return true;
    }
  }, []);

  // ==========================================================
  // SETUP REFRESH TIMER WITH VISIBILITY CHECK
  // ==========================================================

  const setupRefreshTimer = useCallback((accessToken) => {
    if (refreshTimeoutRef.current) {
      clearTimeout(refreshTimeoutRef.current);
      refreshTimeoutRef.current = null;
    }

    try {
      const payload = JSON.parse(atob(accessToken.split('.')[1]));
      const expiresIn = payload.exp * 1000 - Date.now();
      
      // If token expires in less than 2 minutes, refresh immediately
      if (expiresIn < 120000) {
        refreshAccessToken();
        return;
      }

      // Refresh 2 minutes before expiry (for 15-min token, refresh at 13 min)
      const refreshTime = Math.max(expiresIn - 120000, 30000);
      
      if (refreshTime > 0) {
        refreshTimeoutRef.current = setTimeout(() => {
          // Only refresh if tab is active
          if (isTabActiveRef.current) {
            refreshAccessToken();
          } else {
            // If tab is inactive, wait for it to become active
            console.log('Tab inactive, waiting for user return...');
            refreshTimeoutRef.current = setTimeout(() => {
              refreshAccessToken();
            }, 60000); // Check again in 1 minute
          }
        }, refreshTime);
      }
    } catch (error) {
      console.error('Error setting up refresh timer:', error);
    }
  }, []);

  // ==========================================================
  // HANDLE TAB VISIBILITY CHANGE
  // ==========================================================

  useEffect(() => {
    const handleVisibilityChange = () => {
      const isActive = !document.hidden;
      isTabActiveRef.current = isActive;
      
      if (isActive) {
        console.log('Tab active, checking token status...');
        // When tab becomes active, check if token needs refresh
        const currentToken = localStorage.getItem('accessToken');
        if (currentToken && isTokenExpiringSoon(currentToken)) {
          refreshAccessToken();
        }
      } else {
        console.log('Tab inactive, pausing refresh timer...');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isTokenExpiringSoon]);

  // ==========================================================
  // REFRESH ACCESS TOKEN
  // ==========================================================

  const refreshAccessToken = useCallback(async () => {
    // Only refresh if tab is active
    if (!isTabActiveRef.current) {
      console.log('Tab inactive, skipping refresh');
      return null;
    }

    try {
      if (refreshAttemptsRef.current >= MAX_REFRESH_ATTEMPTS) {
        console.warn('Max refresh attempts reached');
        clearAuthData();
        showToast.error('Session expired. Please login again.', { 
          title: 'Session Expired' 
        });
        window.location.href = '/login';
        return null;
      }

      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      refreshAttemptsRef.current += 1;
      
      const response = await authApi.refreshToken({ refreshToken });
      const { accessToken } = response.data.data;
      
      refreshAttemptsRef.current = 0;
      
      localStorage.setItem('accessToken', accessToken);
      setToken(accessToken);
      
      setupRefreshTimer(accessToken);
      
      return accessToken;
    } catch (error) {
      console.error('Token refresh failed:', error);
      clearAuthData();
      showToast.error('Session expired. Please login again.', { 
        title: 'Session Expired' 
      });
      
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
      return null;
    }
  }, [clearAuthData, setupRefreshTimer]);

  // ==========================================================
  // LOAD USER FROM TOKEN
  // ==========================================================

  const loadUser = useCallback(async () => {
    try {
      const response = await authApi.getCurrentUser();
      const userData = response.data.data;
      
      // Check for blocked/deactivated/deleted status
      if (userData.isBlocked) {
        clearAuthData();
        showToast.error('Your account has been blocked. Please contact support.', {
          title: 'Account Blocked'
        });
        window.location.href = '/login';
        return null;
      }
      
      if (userData.isActive === false) {
        clearAuthData();
        showToast.error('Your account has been deactivated. Please contact support.', {
          title: 'Account Deactivated'
        });
        window.location.href = '/login';
        return null;
      }
      
      if (userData.isDeleted === true) {
        clearAuthData();
        showToast.error('Your account has been deleted.', {
          title: 'Account Deleted'
        });
        window.location.href = '/login';
        return null;
      }
      
      setUser(userData);
      return userData;
    } catch (error) {
      const errorMessage = error.response?.data?.message?.toLowerCase() || '';
      
      if (error.response?.status === 401) {
        if (errorMessage.includes('deactivated')) {
          clearAuthData();
          showToast.error('Your account has been deactivated. Please contact support.', {
            title: 'Account Deactivated'
          });
          window.location.href = '/login';
          return null;
        } else if (errorMessage.includes('deleted')) {
          clearAuthData();
          showToast.error('Your account has been deleted.', {
            title: 'Account Deleted'
          });
          window.location.href = '/login';
          return null;
        } else if (errorMessage.includes('blocked')) {
          clearAuthData();
          showToast.error('Your account has been blocked. Please contact support.', {
            title: 'Account Blocked'
          });
          window.location.href = '/login';
          return null;
        } else {
          // Token expired - try to refresh
          const newToken = await refreshAccessToken();
          if (newToken) {
            return loadUser(); // Retry loading user with new token
          }
          return null;
        }
      } else {
        console.error('Failed to load user:', error);
        clearAuthData();
        return null;
      }
    }
  }, [clearAuthData, refreshAccessToken]);

  // ==========================================================
  // INITIALIZE AUTH ON MOUNT
  // ==========================================================

  useEffect(() => {
    const initAuth = async () => {
      setLoading(true);
      
      const accessToken = localStorage.getItem('accessToken');
      const refreshToken = localStorage.getItem('refreshToken');

      if (accessToken && refreshToken) {
        try {
          // Setup refresh timer
          setupRefreshTimer(accessToken);
          
          // Load user
          const userData = await loadUser();
          if (userData) {
            setToken(accessToken);
          }
        } catch (error) {
          console.error('Auth initialization error:', error);
          clearAuthData();
        }
      } else if (refreshToken) {
        // If we have refresh token but no access token, try to refresh
        try {
          const newToken = await refreshAccessToken();
          if (newToken) {
            await loadUser();
          }
        } catch (error) {
          clearAuthData();
        }
      } else {
        clearAuthData();
      }
      
      setLoading(false);
    };

    initAuth();

    // Cleanup on unmount
    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
    };
  }, []);

  // ==========================================================
  // LOGIN
  // ==========================================================

  const login = useCallback(async (credentials) => {
    try {
      const response = await authApi.login(credentials);
      const { accessToken, refreshToken, user: userData } = response.data.data;

      // Check user status from backend response
      if (userData.isBlocked) {
        showToast.error('Your account has been blocked. Please contact support.', {
          title: 'Account Blocked'
        });
        return { success: false, blocked: true };
      }
      
      if (userData.isActive === false) {
        showToast.error('Your account has been deactivated. Please contact support.', {
          title: 'Account Deactivated'
        });
        return { success: false, deactivated: true };
      }
      
      if (userData.isDeleted === true) {
        showToast.error('Your account has been deleted.', {
          title: 'Account Deleted'
        });
        return { success: false, deleted: true };
      }

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      setToken(accessToken);
      setUser(userData);
      
      // Setup auto refresh timer
      setupRefreshTimer(accessToken);
      
      showToast.success(`Welcome back, ${userData.fullName || 'User'}!`, {
        title: 'Welcome'
      });
      
      return { success: true, user: userData };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
      const lowerCaseMsg = errorMessage.toLowerCase();
      
      if (lowerCaseMsg.includes('blocked')) {
        showToast.error('Your account has been blocked. Please contact support.', {
          title: 'Account Blocked'
        });
        return { success: false, blocked: true };
      }
      
      if (lowerCaseMsg.includes('deactivated')) {
        showToast.error('Your account has been deactivated. Please contact support.', {
          title: 'Account Deactivated'
        });
        return { success: false, deactivated: true };
      }
      
      if (lowerCaseMsg.includes('deleted')) {
        showToast.error('Your account has been deleted.', {
          title: 'Account Deleted'
        });
        return { success: false, deleted: true };
      }
      
      showToast.error(errorMessage, {
        title: 'Login Failed'
      });
      
      return { success: false, error: errorMessage };
    }
  }, [setupRefreshTimer]);

  // ==========================================================
  // REGISTER
  // ==========================================================

  const register = useCallback(async (userData) => {
    try {
      const response = await authApi.register(userData);
      showToast.success('Registration successful! Please verify your email.', {
        title: 'Registration Successful'
      });
      return { success: true, data: response.data.data };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
      showToast.error(errorMessage, {
        title: 'Registration Failed'
      });
      return { success: false, error: errorMessage };
    }
  }, []);

  // ==========================================================
  // LOGOUT
  // ==========================================================

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearAuthData();
      showToast.success('Logged out successfully', {
        title: 'Goodbye'
      });
      window.location.href = '/login';
    }
  }, [clearAuthData]);

  // ==========================================================
  // CONTEXT VALUE
  // ==========================================================

  const value = {
    user,
    loading,
    token,
    login,
    register,
    logout,
    loadUser,
    refreshAccessToken,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};