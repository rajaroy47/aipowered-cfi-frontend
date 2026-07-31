// src/components/auth/Login.jsx

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, 
  FiLock, 
  FiEye, 
  FiEyeOff, 
  FiArrowRight,
  FiZap,
  FiShield,
  FiCheckCircle,
  FiAlertCircle,
  FiX,
  FiUserX,
  FiTrash2,
  FiGlobe,
  FiUsers,
  FiTrendingUp,
  FiAward,
  FiBriefcase,
  FiStar,
  FiBarChart2,
  FiChevronRight
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck, BsBuilding, BsGraphUp } from 'react-icons/bs';
import { useAuth } from '../../context/AuthContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errorState, setErrorState] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isFocused, setIsFocused] = useState({ email: false, password: false });
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorState(null);
    setErrorMessage('');
    setLoading(true);
    
    const result = await login({ email, password });
    setLoading(false);
    
    if (result.success) {
      navigate('/');
    } else if (result.blocked) {
      setErrorState('blocked');
      setErrorMessage('Your account has been blocked. Please contact support.');
    } else if (result.deactivated) {
      setErrorState('deactivated');
      setErrorMessage('Your account has been deactivated. Please contact support.');
    } else if (result.deleted) {
      setErrorState('deleted');
      setErrorMessage('Your account has been deleted.');
    } else if (result.error) {
      setErrorState('general');
      setErrorMessage(result.error);
    }
  };

  const getErrorIcon = () => {
    switch (errorState) {
      case 'blocked': return <FiUserX className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />;
      case 'deactivated': return <FiAlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />;
      case 'deleted': return <FiTrash2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />;
      default: return <FiAlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />;
    }
  };

  const getErrorColor = () => {
    switch (errorState) {
      case 'blocked': return 'border-red-300 bg-red-50';
      case 'deactivated': return 'border-amber-300 bg-amber-50';
      case 'deleted': return 'border-red-300 bg-red-50';
      default: return 'border-red-300 bg-red-50';
    }
  };

  const getErrorTitle = () => {
    switch (errorState) {
      case 'blocked': return 'Account Blocked';
      case 'deactivated': return 'Account Deactivated';
      case 'deleted': return 'Account Deleted';
      default: return 'Login Error';
    }
  };

  const enterpriseFeatures = [
    { icon: BsShieldCheck, text: 'Enterprise-grade security', color: 'text-emerald-400' },
    { icon: BsGraphUp, text: 'Real-time analytics', color: 'text-blue-400' },
    { icon: BsBuilding, text: 'Business compliance ready', color: 'text-purple-400' },
    { icon: FiStar, text: '5-star rated platform', color: 'text-amber-400' }
  ];

  const testimonial = {
    quote: "CFI V2.0 transformed our business operations. The compliance and registration process was seamless.",
    author: "Rajesh Sharma",
    role: "CEO, TechSolutions Pvt Ltd",
    rating: 5
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden">
      
      {/* ==========================================================
          LEFT SIDE - LOGIN FORM (No scroll, perfectly centered)
      ========================================================== */}
      <div className="w-full lg:w-[45%] flex items-center justify-center px-6 lg:px-12 bg-white">
        <div className="w-full max-w-md py-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-600/20">
                <FiZap className="text-white text-2xl" />
              </div>
              <div>
                <span className="text-2xl font-bold text-slate-900">CFI</span>
                <span className="text-2xl font-bold text-blue-600"> V2.0</span>
                <p className="text-xs text-slate-400 font-medium">Business Solutions Platform</p>
              </div>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back</h1>
              <p className="text-slate-500 text-sm mt-1">
                Sign in to access your dashboard and manage your business services.
              </p>
            </div>

            {/* Error Alert */}
            <AnimatePresence>
              {errorState && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className={`mb-4 p-3 ${getErrorColor()} border rounded-xl flex items-start gap-3`}
                >
                  {getErrorIcon()}
                  <div className="flex-1">
                    <p className={`text-sm font-semibold ${errorState === 'deactivated' ? 'text-amber-700' : 'text-red-700'}`}>
                      {getErrorTitle()}
                    </p>
                    <p className={`text-sm ${errorState === 'deactivated' ? 'text-amber-600' : 'text-red-600'}`}>
                      {errorMessage}
                    </p>
                    {(errorState === 'blocked' || errorState === 'deactivated') && (
                      <p className="text-xs text-slate-500 mt-1">
                        Contact support at support@cfi.com
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => { setErrorState(null); setErrorMessage(''); }}
                    className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <div className={`relative group transition-all duration-200 ${isFocused.email ? 'scale-[1.01]' : ''}`}>
                  <div className="relative">
                    <FiMail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${isFocused.email ? 'text-blue-600' : 'text-slate-400'}`} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorState) { setErrorState(null); setErrorMessage(''); }
                      }}
                      onFocus={() => setIsFocused({ ...isFocused, email: true })}
                      onBlur={() => setIsFocused({ ...isFocused, email: false })}
                      required
                      className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        errorState ? 'border-red-300' : 'border-slate-200'
                      } ${isFocused.email ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white' : ''}`}
                      placeholder="name@company.com"
                      autoComplete="email"
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <Link 
                    to="/forgot-password" 
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className={`relative group transition-all duration-200 ${isFocused.password ? 'scale-[1.01]' : ''}`}>
                  <div className="relative">
                    <FiLock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${isFocused.password ? 'text-blue-600' : 'text-slate-400'}`} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onFocus={() => setIsFocused({ ...isFocused, password: true })}
                      onBlur={() => setIsFocused({ ...isFocused, password: false })}
                      required
                      className={`w-full pl-11 pr-11 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        errorState ? 'border-red-300' : 'border-slate-200'
                      } ${isFocused.password ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white' : ''}`}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      disabled={loading}
                    >
                      {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Remember Me & Options */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="peer sr-only"
                      disabled={loading}
                    />
                    <div className="w-5 h-5 border-2 border-slate-300 rounded-lg peer-checked:border-blue-600 peer-checked:bg-blue-600 transition-all duration-200 flex items-center justify-center">
                      {rememberMe && <FiCheckCircle className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                  <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">
                    Remember me
                  </span>
                </label>
                <button 
                  type="button"
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
                >
                  Need help?
                </button>
              </div>

              {/* Login Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group text-base"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </motion.button>
            </form>

            {/* Divider */}
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-slate-400">
                  New to CFI?
                </span>
              </div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <Link 
                to="/register" 
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 transition-colors group font-medium"
              >
                Create an account
                <FiChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Security Badges */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <FiShield className="w-3.5 h-3.5 text-emerald-500" />
                <span>256-bit SSL</span>
              </div>
              <div className="w-px h-3 bg-slate-200" />
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <BsShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                <span>PCI Compliant</span>
              </div>
              <div className="w-px h-3 bg-slate-200" />
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <FiGlobe className="w-3.5 h-3.5 text-purple-500" />
                <span>ISO Certified</span>
              </div>
            </div>

            {/* Demo Credentials */}
            
          </motion.div>
        </div>
      </div>

      {/* ==========================================================
          RIGHT SIDE - FULL BACKGROUND IMAGE WITH OVERLAY
      ========================================================== */}
      <div className="hidden lg:block lg:w-[55%] relative h-screen overflow-hidden">
        
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        
        {/* Dark Overlay Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-950/70 to-indigo-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col items-center justify-center p-12 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg"
          >
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-8">
              <BsLightningFill className="text-amber-400 text-xs" />
              <span className="text-xs font-medium text-white/80">Enterprise Suite v2.0</span>
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Trusted by <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">leading businesses</span>
            </h2>
            <p className="text-blue-200/80 text-sm max-w-sm mx-auto leading-relaxed">
              Join thousands of enterprises that rely on CFI V2.0 for their business compliance and registration needs.
            </p>

            {/* Enterprise Features */}
            <div className="mt-8 grid grid-cols-2 gap-3 max-w-sm mx-auto">
              {enterpriseFeatures.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center text-center gap-1.5">
                      <Icon className={`${feature.color} text-xl`} />
                      <span className="text-xs text-white/80">{feature.text}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Testimonial */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
            >
              <div className="flex items-center gap-1 mb-2 justify-center">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="text-amber-400 fill-current w-4 h-4" />
                ))}
              </div>
              <p className="text-sm text-blue-100/80 italic">"{testimonial.quote}"</p>
              <p className="text-xs text-white/60 mt-2">
                <span className="font-semibold text-white">{testimonial.author}</span>
                <span className="mx-1">•</span>
                {testimonial.role}
              </p>
            </motion.div>

            {/* Live Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-6 flex items-center justify-center gap-6 text-white/40 text-xs"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
              <span className="w-px h-4 bg-white/10" />
              <span className="flex items-center gap-1.5">
                <FiUsers className="text-sm" />
                2.4K online
              </span>
              <span className="w-px h-4 bg-white/10" />
              <span>
                <BsLightningFill className="inline text-amber-400/60 text-xs" />
                24/7 Support
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};