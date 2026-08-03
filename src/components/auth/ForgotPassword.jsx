// src/components/auth/ForgotPassword.jsx

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, 
  FiArrowLeft, 
  FiCheckCircle, 
  FiAlertCircle,
  FiSend,
  FiKey,
  FiLock,
  FiClock,
  FiShield,
  FiGlobe,
  FiUsers,
  FiStar,
  FiChevronLeft,
  FiZap,
  FiX
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck, BsBuilding, BsGraphUp } from 'react-icons/bs';
import { authApi } from '../../api/authApi';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [resendCountdown, setResendCountdown] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  // Success state timer cleanup
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authApi.forgotPassword({ email });
      setSubmitted(true);
      toast.success('Password reset link sent to your email');
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong. Please try again.';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendCountdown > 0) return;
    
    setLoading(true);
    try {
      await authApi.forgotPassword({ email });
      toast.success('Reset link resent successfully');
      setResendCountdown(60);
    } catch (error) {
      toast.error('Failed to resend. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const enterpriseFeatures = [
    { icon: BsShieldCheck, text: 'Enterprise-grade security', color: 'text-emerald-400' },
    { icon: BsGraphUp, text: 'Real-time analytics', color: 'text-blue-400' },
    { icon: BsBuilding, text: 'Business compliance ready', color: 'text-purple-400' },
    { icon: FiStar, text: '5-star rated platform', color: 'text-amber-400' }
  ];

  // Success Screen
  if (submitted) {
    return (
      <div className="h-screen w-screen flex overflow-hidden">
        {/* Left Side - Success Message */}
        <div className="w-full lg:w-[45%] flex items-center justify-center px-6 lg:px-12 bg-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            {/* Back Button */}
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors group mb-8"
            >
              <FiChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Sign In</span>
            </Link>

            <div className="flex flex-col items-center text-center">
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center ring-8 ring-emerald-50/50 mb-6"
              >
                <FiCheckCircle className="w-12 h-12 text-emerald-500" />
              </motion.div>

              <h2 className="text-3xl font-bold text-slate-900 mb-2">Check Your Inbox</h2>
              <p className="text-slate-500 text-sm mb-1">
                We've sent a password reset link to
              </p>
              <p className="text-slate-900 font-semibold text-base mb-8 break-all">
                {email}
              </p>

              {/* Resend Card */}
              <div className="w-full bg-blue-50/80 rounded-2xl p-5 mb-8 border border-blue-100">
                <div className="flex items-start gap-3 text-left">
                  <FiMail className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-700 font-medium">Didn't receive the email?</p>
                    <p className="text-sm text-slate-500">
                      Check your spam folder or{' '}
                      <button
                        onClick={handleResend}
                        disabled={resendCountdown > 0 || loading}
                        className={`text-blue-600 hover:text-blue-700 font-semibold transition-colors ${
                          (resendCountdown > 0 || loading) ? 'opacity-50 cursor-not-allowed' : 'hover:underline'
                        }`}
                      >
                        {resendCountdown > 0 
                          ? `Resend in ${resendCountdown}s` 
                          : loading 
                          ? 'Sending...' 
                          : 'resend now'
                        }
                      </button>
                    </p>
                  </div>
                </div>
              </div>

              {/* Security Note */}
              <div className="w-full p-4 bg-amber-50/80 rounded-2xl border border-amber-100">
                <div className="flex items-start gap-3 text-left">
                  <div className="p-1.5 bg-amber-100 rounded-lg flex-shrink-0">
                    <FiClock className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-xs text-amber-800 leading-relaxed">
                    <span className="font-semibold">Security Note:</span> The reset link will expire in 
                    <span className="font-bold mx-1">10 minutes</span>
                    for your security. Check your spam folder if you don't see it in your inbox.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Background */}
        <div className="hidden lg:block lg:w-[55%] relative h-screen overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-950/70 to-indigo-950/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          {/* Animated Orbs */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          </div>

          <div className="relative h-full flex flex-col items-center justify-center p-12 text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-lg"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-8">
                <BsLightningFill className="text-amber-400 text-xs" />
                <span className="text-xs font-medium text-white/80">Enterprise Suite v2.0</span>
              </div>

              <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
                Secure password <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">recovery</span>
              </h2>
              <p className="text-blue-200/80 text-sm max-w-sm mx-auto leading-relaxed">
                We take your security seriously. Follow the link sent to your email to securely reset your password.
              </p>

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

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-8 flex items-center justify-center gap-6 text-white/40 text-xs"
              >
                <span className="flex items-center gap-1.5">
                  <FiShield className="text-sm" />
                  256-bit SSL
                </span>
                <span className="w-px h-4 bg-white/10" />
                <span className="flex items-center gap-1.5">
                  <FiUsers className="text-sm" />
                  Trusted by 10K+
                </span>
                <span className="w-px h-4 bg-white/10" />
                <span>
                  <FiGlobe className="inline text-sm" />
                  Global Coverage
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // Main Form Screen
  return (
    <div className="h-screen w-screen flex overflow-hidden">
      
      {/* Left Side - Form */}
      <div className="w-full lg:w-[45%] flex items-center justify-center px-6 lg:px-12 bg-white">
        <div className="w-full max-w-md py-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            {/* Back Button */}
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors group mb-6"
            >
              <FiChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Sign In</span>
            </Link>

            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-600/20">
                <FiKey className="text-white text-2xl" />
              </div>
              <div>
                <span className="text-2xl font-bold text-slate-900">CFI</span>
                <span className="text-2xl font-bold text-blue-600"> V2.0</span>
                <p className="text-xs text-slate-400 font-medium">Password Recovery</p>
              </div>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Forgot Password?</h1>
              <p className="text-slate-500 text-sm mt-1">
                Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            {/* Error Alert */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3"
                >
                  <FiAlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-red-700">Error</p>
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                  <button
                    onClick={() => setError('')}
                    className="text-slate-400 hover:text-slate-600 transition-colors flex-shrink-0"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <div className={`relative group transition-all duration-200 ${isFocused ? 'scale-[1.01]' : ''}`}>
                  <div className="relative">
                    <FiMail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${isFocused ? 'text-blue-600' : 'text-slate-400'}`} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      required
                      className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        error ? 'border-red-300' : 'border-slate-200'
                      } ${isFocused ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white' : ''}`}
                      placeholder="name@company.com"
                      autoComplete="email"
                      disabled={loading}
                    />
                  </div>
                </div>
                <p className="mt-1.5 text-xs text-slate-400">
                  We'll send a password reset link to this email
                </p>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading || !email}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group text-base"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Reset Link
                    <FiSend className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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
                <span className="px-4 bg-white text-slate-400 text-xs uppercase tracking-wider">
                  Remember your password?
                </span>
              </div>
            </div>

            {/* Links */}
            <div className="text-center space-y-2.5">
              <Link 
                to="/login" 
                className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors"
              >
                Sign In
              </Link>
              <div className="w-px h-4 bg-slate-200 mx-auto" />
              <Link 
                to="/register" 
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800 transition-colors group font-medium"
              >
                Create an account
                <FiArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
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
                <FiClock className="w-3.5 h-3.5 text-amber-500" />
                <span>10 min expiry</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Background */}
      <div className="hidden lg:block lg:w-[55%] relative h-screen overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-950/70 to-indigo-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative h-full flex flex-col items-center justify-center p-12 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-8">
              <BsLightningFill className="text-amber-400 text-xs" />
              <span className="text-xs font-medium text-white/80">Secure Recovery</span>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              We'll help you get <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">back in</span>
            </h2>
            <p className="text-blue-200/80 text-sm max-w-sm mx-auto leading-relaxed">
              Enter your email and we'll send you a secure link to reset your password and regain access to your account.
            </p>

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

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-8 flex items-center justify-center gap-6 text-white/40 text-xs"
            >
              <span className="flex items-center gap-1.5">
                <FiShield className="text-sm" />
                End-to-End Encrypted
              </span>
              <span className="w-px h-4 bg-white/10" />
              <span className="flex items-center gap-1.5">
                <FiLock className="text-sm" />
                Secure Protocol
              </span>
              <span className="w-px h-4 bg-white/10" />
              <span>
                <FiGlobe className="inline text-sm" />
                Global Coverage
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};