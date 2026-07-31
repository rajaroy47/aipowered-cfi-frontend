// src/components/payment/Checkout.jsx

import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { usePayment } from '../../hooks/usePayment';
import { serviceApi } from '../../api/serviceApi';
import { 
  FiCheck, 
  FiShield, 
  FiClock, 
  FiArrowLeft, 
  FiLock, 
  FiCreditCard, 
  FiZap,
  FiDollarSign,
  FiShoppingBag,
  FiUser,
  FiMail,
  FiPhone,
  FiAlertCircle,
  FiHeart,
  FiStar,
  FiAward,
  FiTrendingUp,
  FiPackage,
  FiClock as FiClockIcon,
  FiCheckCircle
} from 'react-icons/fi';
import { SiRazorpay } from "react-icons/si";
import { FaRegCreditCard } from "react-icons/fa6";
import { LuLandmark, LuCrown } from "react-icons/lu";
import { MdQrCodeScanner } from "react-icons/md";
import { BsLightningFill, BsShieldCheck } from "react-icons/bs";
import { motion, AnimatePresence } from 'framer-motion';

// ==========================================================
// CHECKOUT COMPONENT
// ==========================================================

export const Checkout = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const { initiatePayment, loading } = usePayment();

  const [service, setService] = useState(null);
  const [plans, setPlans] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('standard');
  const [processing, setProcessing] = useState(false);
  const [serviceId, setServiceId] = useState(null);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (slug) {
      fetchServiceData();
    }
  }, [slug]);

  const fetchServiceData = async () => {
    try {
      const response = await serviceApi.getBySlug(slug);
      const serviceData = response.data?.data || response.data;
      setService(serviceData);

      const id = serviceData?._id;
      if (id) {
        setServiceId(id);
        const plansResponse = await serviceApi.getPlans(id);
        const plansData = plansResponse?.data?.data?.plans || 
                         plansResponse?.data?.plans || 
                         plansResponse?.plans || 
                         {};
        setPlans(plansData);
        const planKeys = Object.keys(plansData);
        if (planKeys.length > 0) {
          setSelectedPlan(planKeys[0]);
        }
      }
    } catch (error) {
      console.error('Error fetching service:', error);
    }
  };

  const handlePayment = async () => {
    if (!selectedPlan || !service) return;
    if (!serviceId) return;

    setProcessing(true);
    try {
      await initiatePayment(serviceId, selectedPlan, user);
      navigate('/payment/success', {
        state: {
          serviceName: service.name,
          plan: selectedPlan,
        },
      });
    } catch (error) {
      if (error.message !== 'Payment cancelled') {
        navigate('/payment/failed');
      }
    } finally {
      setProcessing(false);
    }
  };

  if (!service || !plans) {
    return (
      <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Checkout…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching checkout</p>
      </div>
    </div>
    );
  }

// if (loading) return (
//     <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
//       <div className="text-center">
//         <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
//         <p className="text-sm text-slate-500 font-medium">Loading Service…</p>
//         <p className="text-xs text-slate-400 mt-1">Please wait while fetching service</p>
//       </div>
//     </div>
//   );



  const planKeys = Object.keys(plans);
  const selectedPlanData = plans[selectedPlan];
  const isPopular = selectedPlanData?.isRecommended || selectedPlanData?.isPopular;

  const savings = selectedPlanData?.price && selectedPlanData?.finalPrice 
    ? selectedPlanData.price - selectedPlanData.finalPrice 
    : 0;

  const getPlanIcon = (key) => {
    const icons = {
      basic: FiPackage,
      standard: FiTrendingUp,
      premium: LuCrown,
      enterprise: FiAward
    };
    return icons[key] || FiPackage;
  };

  const getPlanColor = (key) => {
    const colors = {
      basic: 'from-slate-400 to-slate-500',
      standard: 'from-blue-500 to-blue-600',
      premium: 'from-amber-500 to-orange-500',
      enterprise: 'from-purple-500 to-indigo-600'
    };
    return colors[key] || 'from-blue-500 to-blue-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        
        {/* ==========================================================
            HEADER
        ========================================================== */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors group"
          >
            <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-200/50">
            <FiLock className="text-emerald-500 w-4 h-4" />
            <span className="text-xs font-medium text-slate-500">Secure Checkout</span>
            <BsShieldCheck className="text-blue-500 w-3.5 h-3.5" />
          </div>
        </div>

        {/* ==========================================================
            PROGRESS STEPS
        ========================================================== */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {[
            { id: 1, label: 'Select Plan' },
            { id: 2, label: 'Details' },
            { id: 3, label: 'Payment' }
          ].map((s) => (
            <div key={s.id} className="flex items-center">
              <div className={`flex items-center justify-center w-9 h-9 rounded-full border-2 transition-all text-sm font-semibold ${
                s.id === step 
                  ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                  : s.id < step 
                    ? 'border-emerald-500 bg-emerald-500 text-white' 
                    : 'border-slate-300 text-slate-400'
              }`}>
                {s.id < step ? <FiCheck className="w-4 h-4" /> : s.id}
              </div>
              <span className={`text-xs font-medium ml-1.5 ${
                s.id === step ? 'text-blue-600' : s.id < step ? 'text-emerald-500' : 'text-slate-400'
              }`}>
                {s.label}
              </span>
              {s.id < 3 && (
                <div className={`w-10 h-0.5 mx-2 transition-all ${
                  s.id < step ? 'bg-emerald-500' : 'bg-slate-300'
                }`} />
              )}
            </div>
          ))}
        </div>

        {/* ==========================================================
            MAIN CONTENT
        ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN - 8/12 */}
          <div className="lg:col-span-8 space-y-5">
            
            {/* Service Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100 shadow-sm">
                    <img
                      src={service.serviceImage || 'https://placehold.co/100x100?text=Service'}
                      alt={service.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = 'https://placehold.co/100x100?text=Service'; }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h1 className="text-lg font-bold text-slate-900 truncate">{service.name}</h1>
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium ml-2 whitespace-nowrap">
                        Service
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              </div>

              {/* Plan Selection */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                    <FiShoppingBag className="w-4 h-4 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-slate-800">Select Your Plan</h3>
                  <span className="text-xs text-slate-400 ml-auto">Choose the best plan for you</span>
                </div>
                <div className="space-y-3">
                  {planKeys.map((key, index) => {
                    const plan = plans[key];
                    const isSelected = selectedPlan === key;
                    const isPopularPlan = plan.isRecommended || plan.isPopular;
                    const planSavings = plan.price && plan.finalPrice ? plan.price - plan.finalPrice : 0;
                    const PlanIcon = getPlanIcon(key);
                    const color = getPlanColor(key);
                    const isBestValue = key === 'standard';

                    return (
                      <motion.button
                        key={key}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPlan(key)}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 relative ${
                          isSelected
                            ? 'border-blue-600 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 shadow-lg shadow-blue-600/10'
                            : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50/50'
                        }`}
                      >
                        {isPopularPlan && (
                          <div className="absolute -top-2.5 -right-2.5">
                            <span className="flex items-center gap-1 text-[10px] font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2.5 py-0.5 rounded-full shadow-lg">
                              <BsLightningFill className="w-2.5 h-2.5" />
                              Popular
                            </span>
                          </div>
                        )}
                        {isBestValue && !isPopularPlan && (
                          <div className="absolute -top-2.5 -right-2.5">
                            <span className="text-[10px] font-bold bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-2.5 py-0.5 rounded-full shadow-lg">
                              Best Value
                            </span>
                          </div>
                        )}
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center shadow-md flex-shrink-0 ${isSelected ? 'scale-110' : ''} transition-transform`}>
                            <PlanIcon className="text-white text-sm" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`font-semibold capitalize text-base ${
                                isSelected ? 'text-blue-700' : 'text-slate-800'
                              }`}>
                                {plan.name || key}
                              </span>
                              {planSavings > 0 && (
                                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                                  Save ₹{planSavings}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className={`text-2xl font-bold ${
                                isSelected ? 'text-blue-700' : 'text-slate-900'
                              }`}>
                                ₹{plan.finalPrice || plan.price}
                              </span>
                              {plan.discount > 0 && (
                                <span className="text-sm text-slate-400 line-through">
                                  ₹{plan.price}
                                </span>
                              )}
                              <span className="text-xs text-slate-400">/ one-time</span>
                            </div>
                            {plan.features && plan.features.length > 0 && (
                              <div className="mt-1.5 flex flex-wrap gap-1">
                                {plan.features.slice(0, 3).map((feature, idx) => (
                                  <span key={idx} className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                                    {feature.length > 20 ? feature.slice(0, 20) + '...' : feature}
                                  </span>
                                ))}
                                {plan.features.length > 3 && (
                                  <span className="text-xs text-blue-500 font-medium">+{plan.features.length - 3} more</span>
                                )}
                              </div>
                            )}
                          </div>
                          {isSelected && (
                            <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 mt-1">
                              <FiCheck className="text-white w-4 h-4" />
                            </div>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Customer Details */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                  <FiUser className="w-4 h-4 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-800">Customer Details</h3>
                <span className="text-xs text-slate-400 ml-auto">We'll use this for order confirmation</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-slate-50/50 hover:bg-white"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-slate-50/50 hover:bg-white"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone Number
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-slate-50/50 hover:bg-white"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Security Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 p-3 bg-white rounded-2xl shadow-sm border border-slate-200/80">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <FiLock className="text-emerald-500 w-3.5 h-3.5" />
                <span>256-bit SSL Encryption</span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <FiShield className="text-blue-500 w-3.5 h-3.5" />
                <span>PCI DSS Compliant</span>
              </div>
              <div className="w-px h-4 bg-slate-200" />
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <FiCreditCard className="text-purple-500 w-3.5 h-3.5" />
                <span>Secure Gateway</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - 4/12 */}
          <div className="lg:col-span-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:sticky lg:top-6"
            >
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                      <FiShoppingBag className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base">Order Summary</h3>
                      <p className="text-blue-200 text-xs">Review your order details</p>
                    </div>
                  </div>
                </div>

                {/* Order Details */}
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-slate-500">Service</span>
                    <span className="text-sm font-medium text-slate-800 text-right max-w-[55%]">
                      {service.name}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Plan</span>
                    <span className="text-sm font-medium text-slate-800 capitalize flex items-center gap-1.5">
                      {selectedPlan}
                      {isPopular && (
                        <span className="text-[9px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">
                          Popular
                        </span>
                      )}
                    </span>
                  </div>

                  <div className="border-t border-slate-100 pt-3 space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Subtotal</span>
                      <span className="text-slate-800 font-medium">
                        ₹{selectedPlanData?.price || selectedPlanData?.finalPrice || 0}
                      </span>
                    </div>
                    {savings > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-emerald-600">Discount</span>
                        <span className="text-emerald-600 font-medium">- ₹{savings}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Tax</span>
                      <span className="text-slate-500">Included</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-bold text-slate-800">Total</span>
                      <span className="text-2xl font-bold text-blue-600">
                        ₹{selectedPlanData?.finalPrice || selectedPlanData?.price || 0}
                      </span>
                    </div>
                  </div>

                  {/* Features Preview */}
                  {selectedPlanData?.features && selectedPlanData.features.length > 0 && (
                    <div className="border-t border-slate-100 pt-3">
                      <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wider mb-1.5">
                        What's Included
                      </p>
                      <div className="space-y-1">
                        {selectedPlanData.features.slice(0, 3).map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-600">
                            <FiCheck className="w-3 h-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="line-clamp-1">{feature}</span>
                          </div>
                        ))}
                        {selectedPlanData.features.length > 3 && (
                          <p className="text-[10px] text-blue-500 font-medium">
                            +{selectedPlanData.features.length - 3} more features
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Pay Button */}
                <div className="p-5 bg-gradient-to-r from-slate-50 to-white border-t border-slate-200">
                  <button
                    onClick={handlePayment}
                    disabled={processing || loading || !serviceId}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-600/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {processing ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <BsLightningFill className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        Pay Now
                        <FiArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>

                  {!serviceId && (
                    <p className="text-center text-xs text-red-500 mt-2 flex items-center justify-center gap-1">
                      <FiAlertCircle className="w-3 h-3" />
                      Service ID missing. Please refresh and try again.
                    </p>
                  )}

                  <p className="text-center text-xs text-slate-400 mt-2.5 flex items-center justify-center gap-1">
                    <FiLock className="w-3 h-3 text-emerald-500" />
                    Secure payment via <SiRazorpay className="text-sm text-indigo-600 font-bold" /> Razorpay
                  </p>

                  <div className="flex justify-center gap-2 mt-3">
                    <span className="text-[10px] text-slate-400">We accept:</span>
                    <div className="flex gap-1.5">
                      <span className="flex items-center gap-1 text-[10px] bg-white px-2 py-0.5 rounded border border-slate-200 font-medium text-slate-600">
                        <MdQrCodeScanner className="text-sm text-indigo-600" />
                        UPI
                      </span>
                      <span className="flex items-center gap-1 text-[10px] bg-white px-2 py-0.5 rounded border border-slate-200 font-medium text-slate-600">
                        <FaRegCreditCard className="text-sm text-emerald-600" />
                        Card
                      </span>
                      <span className="flex items-center gap-1 text-[10px] bg-white px-2 py-0.5 rounded border border-slate-200 font-medium text-slate-600">
                        <LuLandmark className="text-sm text-amber-600" />
                        Net Banking
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="mt-3 text-center">
                <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                  <FiShield className="w-3 h-3" />
                  Your payment is secure and encrypted
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ==========================================================
          PROCESSING OVERLAY
      ========================================================== */}
      <AnimatePresence>
        {processing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 text-center max-w-sm mx-4 shadow-2xl"
            >
              <div className="w-20 h-20 mx-auto mb-5">
                <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-1">Processing Payment</h3>
              <p className="text-slate-500 text-sm">Please don't close this window</p>
              <div className="mt-4 flex justify-center gap-1">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;