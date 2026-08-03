// src/components/auth/Register.jsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, 
  FiLock, 
  FiEye, 
  FiEyeOff, 
  FiArrowRight,
  FiUser,
  FiCheckCircle,
  FiAlertCircle,
  FiShield,
  FiGlobe,
  FiUsers,
  FiStar,
  FiChevronLeft,
  FiZap,
  FiX,
  FiUserPlus
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck, BsBuilding, BsGraphUp } from 'react-icons/bs';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isFocused, setIsFocused] = useState({ 
    name: false, 
    email: false, 
    password: false, 
    confirmPassword: false 
  });
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordErrors, setPasswordErrors] = useState([]);
  const { register } = useAuth();
  const navigate = useNavigate();

  // Password strength checker
  const checkPasswordStrength = (pwd) => {
    let strength = 0;
    const errors = [];
    
    if (pwd.length >= 8) strength += 1;
    else errors.push('At least 8 characters');
    
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength += 1;
    else errors.push('Uppercase and lowercase letters');
    
    if (/\d/.test(pwd)) strength += 1;
    else errors.push('At least one number');
    
    if (/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) strength += 1;
    else errors.push('At least one special character');
    
    setPasswordStrength(strength);
    setPasswordErrors(errors);
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    if (pwd.length > 0) {
      checkPasswordStrength(pwd);
    } else {
      setPasswordStrength(0);
      setPasswordErrors([]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      toast.error('Passwords do not match');
      return;
    }

    if (passwordStrength < 3) {
      setError('Please choose a stronger password');
      toast.error('Please choose a stronger password');
      return;
    }

    setLoading(true);
    const result = await register({ fullName, email, password });
    setLoading(false);
    
    if (result.success) {
      toast.success('Account created successfully! Please login.');
      navigate('/login');
    } else if (result.error) {
      setError(result.error);
      toast.error(result.error);
    }
  };

  const enterpriseFeatures = [
    { icon: BsShieldCheck, text: 'Enterprise-grade security', color: 'text-emerald-400' },
    { icon: BsGraphUp, text: 'Real-time analytics', color: 'text-blue-400' },
    { icon: BsBuilding, text: 'Business compliance ready', color: 'text-purple-400' },
    { icon: FiStar, text: '5-star rated platform', color: 'text-amber-400' }
  ];

  const getStrengthColor = () => {
    if (passwordStrength === 0) return 'bg-slate-200';
    if (passwordStrength <= 1) return 'bg-red-500';
    if (passwordStrength === 2) return 'bg-amber-500';
    if (passwordStrength === 3) return 'bg-blue-500';
    return 'bg-emerald-500';
  };

  const getStrengthText = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength <= 1) return 'Weak';
    if (passwordStrength === 2) return 'Fair';
    if (passwordStrength === 3) return 'Good';
    return 'Strong';
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden">
      
      {/* Left Side - Form */}
      <div className="w-full lg:w-[45%] flex items-center justify-center px-6 lg:px-12 bg-white overflow-y-auto py-8">
        <div className="w-full max-w-md">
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
                <FiUserPlus className="text-white text-2xl" />
              </div>
              <div>
                <span className="text-2xl font-bold text-slate-900">CFI</span>
                <span className="text-2xl font-bold text-blue-600"> V2.0</span>
                <p className="text-xs text-slate-400 font-medium">Create Account</p>
              </div>
            </div>

            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create Account</h1>
              <p className="text-slate-500 text-sm mt-1">
                Join thousands of enterprises using CFI V2.0 for their business needs.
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
                    <p className="text-sm font-semibold text-red-700">Registration Error</p>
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
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <div className={`relative group transition-all duration-200 ${isFocused.name ? 'scale-[1.01]' : ''}`}>
                  <div className="relative">
                    <FiUser className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${isFocused.name ? 'text-blue-600' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      onFocus={() => setIsFocused({ ...isFocused, name: true })}
                      onBlur={() => setIsFocused({ ...isFocused, name: false })}
                      required
                      className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        error ? 'border-red-300' : 'border-slate-200'
                      } ${isFocused.name ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white' : ''}`}
                      placeholder="John Doe"
                      autoComplete="name"
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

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
                        if (error) setError('');
                      }}
                      onFocus={() => setIsFocused({ ...isFocused, email: true })}
                      onBlur={() => setIsFocused({ ...isFocused, email: false })}
                      required
                      className={`w-full pl-11 pr-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        error ? 'border-red-300' : 'border-slate-200'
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
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Password
                </label>
                <div className={`relative group transition-all duration-200 ${isFocused.password ? 'scale-[1.01]' : ''}`}>
                  <div className="relative">
                    <FiLock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${isFocused.password ? 'text-blue-600' : 'text-slate-400'}`} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={handlePasswordChange}
                      onFocus={() => setIsFocused({ ...isFocused, password: true })}
                      onBlur={() => setIsFocused({ ...isFocused, password: false })}
                      required
                      minLength={8}
                      className={`w-full pl-11 pr-11 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        error ? 'border-red-300' : 'border-slate-200'
                      } ${isFocused.password ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white' : ''}`}
                      placeholder="Enter your password"
                      autoComplete="new-password"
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

                {/* Password Strength Indicator */}
                {password.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(passwordStrength / 4) * 100}%` }}
                          className={`h-full ${getStrengthColor()} rounded-full transition-all duration-500`}
                        />
                      </div>
                      {passwordStrength > 0 && (
                        <span className={`text-xs font-medium ${
                          passwordStrength <= 1 ? 'text-red-500' :
                          passwordStrength === 2 ? 'text-amber-500' :
                          passwordStrength === 3 ? 'text-blue-500' :
                          'text-emerald-500'
                        }`}>
                          {getStrengthText()}
                        </span>
                      )}
                    </div>
                    {passwordErrors.length > 0 && passwordStrength < 4 && (
                      <div className="mt-1.5 space-y-0.5">
                        {passwordErrors.map((err, idx) => (
                          <p key={idx} className="text-xs text-red-400 flex items-center gap-1.5">
                            <FiAlertCircle className="w-3 h-3" />
                            {err}
                          </p>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </div>

              {/* Confirm Password Input */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Confirm Password
                </label>
                <div className={`relative group transition-all duration-200 ${isFocused.confirmPassword ? 'scale-[1.01]' : ''}`}>
                  <div className="relative">
                    <FiLock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors duration-200 ${isFocused.confirmPassword ? 'text-blue-600' : 'text-slate-400'}`} />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (error) setError('');
                      }}
                      onFocus={() => setIsFocused({ ...isFocused, confirmPassword: true })}
                      onBlur={() => setIsFocused({ ...isFocused, confirmPassword: false })}
                      required
                      className={`w-full pl-11 pr-11 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-all duration-200 bg-slate-50/50 hover:bg-white ${
                        error ? 'border-red-300' : 'border-slate-200'
                      } ${isFocused.confirmPassword ? 'border-blue-500 shadow-lg shadow-blue-500/10 bg-white' : ''}`}
                      placeholder="Confirm your password"
                      autoComplete="new-password"
                      disabled={loading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      disabled={loading}
                    >
                      {showConfirmPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                {confirmPassword.length > 0 && password.length > 0 && password !== confirmPassword && (
                  <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1.5">
                    <FiAlertCircle className="w-3 h-3" />
                    Passwords do not match
                  </p>
                )}
                {confirmPassword.length > 0 && password.length > 0 && password === confirmPassword && (
                  <p className="mt-1.5 text-xs text-emerald-500 flex items-center gap-1.5">
                    <FiCheckCircle className="w-3 h-3" />
                    Passwords match
                  </p>
                )}
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-0.5 w-4 h-4 border-2 border-slate-300 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label htmlFor="terms" className="text-xs text-slate-500 leading-relaxed">
                  I agree to the{' '}
                  <Link to="/terms" className="text-blue-600 hover:underline font-medium">
                    Terms of Service
                  </Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="text-blue-600 hover:underline font-medium">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              {/* Register Button */}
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
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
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
                <span className="px-4 bg-white text-slate-400 text-xs uppercase tracking-wider">
                  Already a member?
                </span>
              </div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <Link 
                to="/login" 
                className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors"
              >
                Sign In to your account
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
              <span className="text-xs font-medium text-white/80">Enterprise Suite v2.0</span>
            </div>

            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              Start your <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">journey</span> today
            </h2>
            <p className="text-blue-200/80 text-sm max-w-sm mx-auto leading-relaxed">
              Join thousands of businesses that trust CFI V2.0 for their compliance, registration, and growth needs.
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
                <FiUsers className="text-sm" />
                10K+ Active Users
              </span>
              <span className="w-px h-4 bg-white/10" />
              <span className="flex items-center gap-1.5">
                <FiStar className="text-sm text-amber-400" />
                4.9/5 Rating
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