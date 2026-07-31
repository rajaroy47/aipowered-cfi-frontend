// src/components/PlanCard.jsx
import React, { useState } from "react";
import { 
  FiClock, 
  FiZap, 
  FiStar, 
  FiTrendingUp,
  FiShield,
  FiAward,
  FiCreditCard,
  FiArrowRight,
  FiCheckCircle,
  FiGrid,
} from "react-icons/fi";

import { LuCrown, LuRocket } from "react-icons/lu";
import { HiOutlineSparkles } from "react-icons/hi";
import { motion } from "framer-motion";

const PlanCard = ({ 
  title, 
  plan, 
  onPurchase, 
  index = 0, 
  isProcessing = false,
  isSelected = false,
  isPopular = false,
  colorScheme = 'blue'
}) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const {
    price,
    discount = 0,
    isAllIncluded = false,
    validTill,
    name,
    finalPrice,
    features = [],
    description = '',
    badge = ''
  } = plan || {};

  const hasDiscount = discount > 0 && price > discount;
  const savingsPercentage = hasDiscount ? Math.round((discount / price) * 100) : 0;
  const displayPrice = finalPrice || (hasDiscount ? price - discount : price);

  // Color schemes for different plans
  const colorSchemes = {
    basic: {
      gradient: 'from-slate-500 to-slate-600',
      border: 'border-slate-200',
      borderHover: 'hover:border-slate-300',
      shadow: 'shadow-slate-500/10',
      button: 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:shadow-sm',
      icon: 'text-slate-500',
      badge: 'bg-slate-100 text-slate-600',
      selected: 'border-2 border-slate-600',
    },
    standard: {
      gradient: 'from-blue-500 to-blue-600',
      border: 'border-blue-200',
      borderHover: 'hover:border-blue-300',
      shadow: 'shadow-blue-500/20',
      button: 'border-blue-200 bg-white text-blue-700 hover:border-blue-300 hover:shadow-sm',
      icon: 'text-blue-500',
      badge: 'bg-blue-100 text-blue-600',
      selected: 'border-2 border-blue-600',
    },
    premium: {
      gradient: 'from-amber-500 to-orange-500',
      border: 'border-amber-200',
      borderHover: 'hover:border-amber-300',
      shadow: 'shadow-amber-500/20',
      button: 'border-amber-200 bg-white text-amber-700 hover:border-amber-300 hover:shadow-sm',
      icon: 'text-amber-500',
      badge: 'bg-amber-100 text-amber-600',
      selected: 'border-2 border-amber-500',
    },
    enterprise: {
      gradient: 'from-purple-500 to-indigo-500',
      border: 'border-purple-200',
      borderHover: 'hover:border-purple-300',
      shadow: 'shadow-purple-500/20',
      button: 'border-purple-200 bg-white text-purple-700 hover:border-purple-300 hover:shadow-sm',
      icon: 'text-purple-500',
      badge: 'bg-purple-100 text-purple-600',
      selected: 'border-2 border-purple-500',
    }
  };

  // Get plan icon based on title
  const getPlanIcon = (planTitle) => {
    const icons = {
      basic: FiGrid,
      standard: LuRocket,
      premium: LuCrown,
      enterprise: FiShield
    };
    return icons[planTitle?.toLowerCase()] || FiGrid;
  };

  const colors = colorSchemes[title?.toLowerCase()] || colorSchemes.standard;
  const IconComponent = getPlanIcon(title);
  const isPopularPlan = isPopular || plan?.isRecommended || plan?.isPopular;

  if (!price && !displayPrice) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`relative h-full flex flex-col rounded-2xl bg-white transition-all duration-300 ${
        isSelected 
          ? `ring-2 ring-offset-2 ring-${colors.gradient.split(' ')[1] || 'blue-600'} shadow-xl`
          : isPopularPlan
            ? `border-2 border-amber-400 shadow-lg shadow-amber-500/20 hover:shadow-2xl !bg-amber-50`
            : `border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300`
      }`}
    >
      {/* Popular Badge */}
      {isPopularPlan && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-full px-4 py-1.5 shadow-lg flex items-center gap-1.5">
            <HiOutlineSparkles className="text-white text-[11px]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-white">Most Popular</span>
          </div>
        </div>
      )}

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute -top-2 -right-2 z-20">
          <div className={`bg-gradient-to-r ${colors.gradient} text-white rounded-full p-1.5 shadow-lg`}>
            <FiCheckCircle className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Custom Badge */}
      {badge && !isPopularPlan && (
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-20">
          <div className={`${colors.badge} rounded-full px-3 py-0.5 shadow-md px-4 py-1.5 shadow-lg flex items-center gap-1.5`}>
            <span className="text-[10px] font-bold uppercase tracking-wider">{badge}</span>
          </div>
        </div>
      )}

      {/* Card Content - Flex Column for Equal Height */}
      <div className="flex flex-col h-full px-6 pt-10 pb-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center shadow-md flex-shrink-0`}>
              <IconComponent className="text-white text-lg" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 capitalize leading-tight">
                {name || title}
              </h3>
              {description && (
                <p className="text-xs text-slate-400 mt-0.5">{description}</p>
              )}
            </div>
          </div>
          
          {hasDiscount && (
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-full px-2.5 py-1 flex items-center justify-center shadow-md flex-shrink-0">
              <span className="text-[10px] font-bold text-white">-{savingsPercentage}%</span>
            </div>
          )}
        </div>

        {/* Price Section */}
        <div className="mb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-slate-400">₹</span>
            <span className="text-4xl font-extrabold text-slate-900">
              {displayPrice?.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-slate-400 ml-1">/mo</span>
          </div>
          {hasDiscount && (
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm text-slate-400 line-through">
                ₹{price?.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                Save ₹{discount}
              </span>
            </div>
          )}
        </div>

        {/* Features List - Flexible height */}
        <div className="flex-1 space-y-2 mb-5">
          {features?.slice(0, 5).map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-sm">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <FiCheckCircle className="text-emerald-500 text-xs" />
              </div>
              <span className="text-slate-600 line-clamp-1">{feature}</span>
            </div>
          ))}
          {features?.length > 5 && (
            <p className="text-xs text-blue-500 font-medium pl-7">
              +{features.length - 5} more features
            </p>
          )}
        </div>

        {/* Valid Till */}
        {validTill && (
          <div className="mb-4">
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-medium text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg">
              <FiClock className="text-amber-500 text-[10px]" />
              <span>Valid till {new Date(validTill).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
          </div>
        )}

        {/* CTA Button */}
        <motion.button
          onClick={onPurchase}
          disabled={isProcessing}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full rounded-xl py-3 text-center font-semibold text-sm transition-all mt-auto ${
            isProcessing ? 'opacity-70 cursor-not-allowed' : ''
          } ${
            isSelected || isPopularPlan
              ? `bg-gradient-to-r ${colors.gradient} text-white shadow-md hover:shadow-lg`
              : `border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:shadow-sm`
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span className="text-xs">Processing...</span>
            </div>
          ) : (
            <span className="flex items-center justify-center gap-2">
              {isHovered ? (
                <>
                  <FiCreditCard className="text-sm" />
                  <span>Choose Plan</span>
                  <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </>
              ) : (
                <>
                  <FiZap className="text-sm" />
                  <span>Get Started</span>
                </>
              )}
            </span>
          )}
        </motion.button>

        {/* Trust Badge */}
        <div className="mt-3 text-center">
          <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1.5">
            <FiShield className="text-[10px] text-emerald-500" />
            {/* <span>30-day money-back guarantee</span> */}
            {/* <span className="text-slate-300">•</span> */}
            <span>Secure payment</span>
          </p>
        </div>
      </div>

      {/* Hover Accent Line */}
      <div className={`h-1 bg-gradient-to-r ${colors.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-2xl`}></div>
    </motion.div>
  );
};

// PlanGrid component for automatic responsive layout
export const PlanGrid = ({ plans, onPurchase, isProcessing, selectedPlan }) => {
  if (!plans || Object.keys(plans).length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">No plans available</p>
      </div>
    );
  }

  const planKeys = Object.keys(plans);
  
  // Determine grid columns based on number of plans
  const getGridCols = (count) => {
    if (count === 1) return 'grid-cols-1 max-w-md mx-auto';
    if (count === 2) return 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto';
    if (count === 3) return 'grid-cols-1 md:grid-cols-3';
    if (count >= 4) return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';
    return 'grid-cols-1 md:grid-cols-3';
  };

  // Determine which plan is popular
  const popularPlan = planKeys.find(key => plans[key]?.isRecommended || plans[key]?.isPopular);

  return (
    <div className={`grid ${getGridCols(planKeys.length)} gap-6`}>
      {planKeys.map((key, index) => {
        const plan = plans[key];
        const isPopular = key === popularPlan;
        const isSelected = selectedPlan === key;
        const colorScheme = key;
        
        return (
          <PlanCard
            key={key}
            title={key}
            plan={plan}
            onPurchase={() => onPurchase(key, plan)}
            isProcessing={isProcessing}
            isSelected={isSelected}
            isPopular={isPopular}
            colorScheme={colorScheme}
            index={index}
          />
        );
      })}
    </div>
  );
};

export default PlanCard;