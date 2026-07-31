// src/components/FeaturesTable.jsx

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiCheck, 
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiGrid,
  FiList,
  FiCornerDownRight,
  FiZap,
  FiStar,
  FiHeart,
  FiAward,
  FiShield,
  FiBriefcase,
  FiTrendingUp,
  FiUsers,
  FiHeadphones,
  FiClock,
  FiFilter,
  FiSearch,
  FiEye,
  FiEyeOff,
  FiMaximize2,
  FiMinimize2,
  FiFileText,
  FiBookOpen
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi";
import { BsLightningFill } from "react-icons/bs";
import { FaCrown } from "react-icons/fa";

// ==========================================================
// CATEGORY CONFIGURATION
// ==========================================================

const CATEGORY_RULES = [
  { keywords: ["registration", "filing", "application"], label: "Registration & Filing", icon: FiFileText },
  { keywords: ["support", "consultation", "assistance"], label: "Support & Assistance", icon: FiHeadphones },
  { keywords: ["document", "preparation", "proof"], label: "Documentation", icon: FiBookOpen },
  { keywords: ["tracking", "status", "update"], label: "Tracking & Updates", icon: FiClock },
  { keywords: ["legal", "notice", "objection"], label: "Legal Services", icon: FiShield },
  { keywords: ["search", "check"], label: "Search & Verification", icon: FiSearch },
  { keywords: ["custom", "dedicated"], label: "Custom Services", icon: FiBriefcase },
  { keywords: ["analytics", "report", "insight"], label: "Analytics & Reports", icon: FiTrendingUp },
  { keywords: ["team", "collaboration", "multi-user"], label: "Team & Collaboration", icon: FiUsers },
];

const getCategory = (feature) => {
  const f = feature.toLowerCase();
  const matched = CATEGORY_RULES.find(rule => rule.keywords.some(kw => f.includes(kw)));
  return matched || { label: "Additional Features", icon: FiZap };
};

// ==========================================================
// PLAN ICON & COLOR HELPERS
// ==========================================================

const getPlanIcon = (key) => {
  const icons = {
    basic: FiStar,
    standard: FiHeart,
    premium: FaCrown,
    enterprise: FiAward,
    starter: FiZap,
    pro: FiShield,
    business: FiBriefcase,
  };
  return icons[key?.toLowerCase()] || FiStar;
};

const getPlanColor = (key, isPopular = false) => {
  if (isPopular) return "from-amber-500 to-orange-500";
  const colors = {
    basic: "from-slate-400 to-slate-500",
    standard: "from-blue-500 to-blue-600",
    premium: "from-amber-500 to-orange-500",
    enterprise: "from-purple-500 to-indigo-600",
    starter: "from-emerald-400 to-teal-500",
    pro: "from-cyan-500 to-blue-600",
    business: "from-violet-500 to-purple-600",
  };
  return colors[key?.toLowerCase()] || "from-slate-400 to-slate-500";
};

const getPlanBadge = (key) => {
  const badges = {
    basic: "Essential",
    standard: "Popular",
    premium: "Best Value",
    enterprise: "Enterprise",
    starter: "Starter",
    pro: "Professional",
    business: "Business",
  };
  return badges[key?.toLowerCase()] || key;
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const FeaturesTable = ({ plans, planKeys }) => {
  const [viewMode, setViewMode] = useState("grouped");
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [highlightedPlan, setHighlightedPlan] = useState(null);

  // Extract all features
  const allFeatures = useMemo(() => {
    const featuresSet = new Set();
    planKeys.forEach(key => {
      const features = plans[key]?.features || [];
      features.forEach(f => featuresSet.add(f));
    });
    return Array.from(featuresSet);
  }, [plans, planKeys]);

  // Group features by category
  const groupedFeatures = useMemo(() => {
    return allFeatures.reduce((acc, feature) => {
      const category = getCategory(feature);
      const label = category.label;
      if (!acc[label]) acc[label] = { features: [], icon: category.icon };
      acc[label].features.push(feature);
      return acc;
    }, {});
  }, [allFeatures]);

  // Initialize expanded categories
  useState(() => {
    const initial = {};
    Object.keys(groupedFeatures).forEach(cat => {
      initial[cat] = true;
    });
    setExpandedCategories(initial);
  }, [groupedFeatures]);

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  const toggleAllCategories = () => {
    const allExpanded = Object.keys(groupedFeatures).every(cat => expandedCategories[cat]);
    const newState = {};
    Object.keys(groupedFeatures).forEach(cat => {
      newState[cat] = !allExpanded;
    });
    setExpandedCategories(newState);
  };

  const allExpanded = Object.keys(groupedFeatures).every(cat => expandedCategories[cat]);
  const visibleFeatures = showAllFeatures ? allFeatures : allFeatures.slice(0, 8);

  if (allFeatures.length === 0) return null;

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `minmax(200px, 2.5fr) repeat(${planKeys.length}, minmax(100px, 1fr))`,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full rounded-2xl bg-white border border-slate-200/80 shadow-lg overflow-hidden"
    >
      {/* ==========================================================
          HEADER
          ========================================================== */}
      <div className="bg-gradient-to-r from-slate-50/80 to-white px-6 py-4 border-b border-slate-200/80">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
              <HiOutlineSparkles className="text-white text-lg" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base tracking-tight">
                Feature Comparison
              </h3>
              <p className="text-xs text-slate-500">
                {allFeatures.length} features • {planKeys.length} plans
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200/50">
              <button
                onClick={() => setViewMode("grouped")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  viewMode === "grouped" 
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/40" 
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <FiGrid className="text-xs" />
                <span className="hidden xs:inline">Grouped</span>
              </button>
              <button
                onClick={() => setViewMode("simple")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                  viewMode === "simple" 
                    ? "bg-white text-slate-900 shadow-sm border border-slate-200/40" 
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <FiList className="text-xs" />
                <span className="hidden xs:inline">Simple</span>
              </button>
            </div>

            {viewMode === "grouped" && Object.keys(groupedFeatures).length > 1 && (
              <button
                onClick={toggleAllCategories}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all"
              >
                {allExpanded ? <FiMinimize2 className="text-xs" /> : <FiMaximize2 className="text-xs" />}
                <span className="hidden xs:inline">{allExpanded ? "Collapse" : "Expand"}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ==========================================================
          TABLE
          ========================================================== */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[700px]">
          
          {/* Plan Headers */}
          <div style={gridStyle} className="gap-4 bg-slate-50/80 px-6 py-3 border-b border-slate-200/80 items-center">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <FiFilter className="text-xs" />
              Features
            </div>
            
            {planKeys.map((key) => {
              const plan = plans[key];
              const isPopular = plan?.isRecommended || plan?.isPopular;
              const Icon = getPlanIcon(key);
              const color = getPlanColor(key, isPopular);
              const badge = getPlanBadge(key);
              
              return (
                <div 
                  key={key} 
                  className={`text-center relative px-2 py-1 rounded-lg transition-all cursor-pointer ${
                    isPopular ? "bg-gradient-to-br from-amber-50/80 to-orange-50/80 border border-amber-200/60" : ""
                  }`}
                  onMouseEnter={() => setHighlightedPlan(key)}
                  onMouseLeave={() => setHighlightedPlan(null)}
                >
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-r ${color} text-white text-xs font-bold shadow-sm`}>
                    <Icon className="text-[10px]" />
                    <span>{badge}</span>
                  </div>
                  <div className="mt-1">
                    <div className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                      {plan?.name || key}
                    </div>
                    <div className="text-xs font-semibold text-slate-500">
                      ₹{plan?.finalPrice || plan?.price}
                      <span className="text-[10px] font-normal text-slate-400">/mo</span>
                    </div>
                  </div>
                  {isPopular && (
                    <div className="absolute -top-1 -right-1">
                      <div className="relative">
                        <BsLightningFill className="text-amber-400 text-[10px] animate-pulse" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Features Rows */}
          <div className="divide-y divide-slate-100/70">
            {viewMode === "grouped" ? (
              Object.entries(groupedFeatures).map(([category, { features, icon: CategoryIcon }]) => (
                <div key={category} className="overflow-hidden">
                  {/* Category Header */}
                  <button
                    onClick={() => toggleCategory(category)}
                    className="w-full px-6 py-3 bg-slate-50/60 hover:bg-slate-50/80 transition-colors flex items-center justify-between border-b border-slate-100/70 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                        {CategoryIcon ? <CategoryIcon className="text-indigo-500 text-xs" /> : <FiZap className="text-indigo-500 text-xs" />}
                      </div>
                      <span className="font-semibold text-slate-800 text-sm">
                        {category}
                      </span>
                      <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                        {features.length}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{expandedCategories[category] ? "Hide" : "Show"}</span>
                      {expandedCategories[category] ? (
                        <FiChevronUp className="text-sm" />
                      ) : (
                        <FiChevronDown className="text-sm" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {expandedCategories[category] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden bg-white divide-y divide-slate-100/50"
                      >
                        {features.map((feature, idx) => (
                          <FeatureRow 
                            key={idx} 
                            feature={feature} 
                            planKeys={planKeys} 
                            plans={plans} 
                            gridStyle={gridStyle}
                            highlightedPlan={highlightedPlan}
                          />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            ) : (
              visibleFeatures.map((feature, idx) => (
                <FeatureRow 
                  key={idx} 
                  feature={feature} 
                  planKeys={planKeys} 
                  plans={plans} 
                  gridStyle={gridStyle}
                  highlightedPlan={highlightedPlan}
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* ==========================================================
          FOOTER
          ========================================================== */}
      <div className="bg-slate-50/80 px-6 py-3 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        {viewMode === "simple" && allFeatures.length > 8 && (
          <button
            onClick={() => setShowAllFeatures(!showAllFeatures)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-indigo-600 bg-white border border-slate-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-200 transition-all shadow-sm"
          >
            {showAllFeatures ? (
              <>
                <FiEyeOff className="text-xs" />
                Show Less
              </>
            ) : (
              <>
                <FiEye className="text-xs" />
                Show All ({allFeatures.length})
              </>
            )}
          </button>
        )}
        
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-400">
          <span className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <FiCheck className="text-emerald-500 text-[8px]" />
            </div>
            Included
          </span>
          <span className="flex items-center gap-1.5">
            <div className="w-3.5 h-3.5 rounded-full bg-red-100 border border-red-200 flex items-center justify-center">
              <FiX className="text-red-400 text-[8px]" />
            </div>
            Not Included
          </span>
          <span className="flex items-center gap-1.5">
            <BsLightningFill className="text-amber-400 text-[10px]" />
            Popular
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================================
// FEATURE ROW COMPONENT
// ==========================================================

const FeatureRow = ({ feature, planKeys, plans, gridStyle, highlightedPlan }) => {
  return (
    <div 
      style={gridStyle} 
      className={`gap-4 px-6 py-3 transition-colors items-center ${
        highlightedPlan ? `hover:bg-${highlightedPlan}-50/20` : "hover:bg-slate-50/60"
      }`}
    >
      <div className="text-sm text-slate-700 font-medium flex items-center pr-2">
        <FiCornerDownRight className="text-slate-300 text-xs mr-2 shrink-0" />
        <span className="line-clamp-2">{feature}</span>
      </div>
      
      {planKeys.map((key) => {
        const hasFeature = plans[key]?.features?.includes(feature) || false;
        const isHighlighted = highlightedPlan === key;
        
        return (
          <div key={key} className="flex justify-center items-center">
            {hasFeature ? (
              <motion.div 
                initial={{ scale: 0.8 }}
                animate={{ scale: isHighlighted ? 1.1 : 1 }}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all bg-emerald-50 border border-emerald-200 text-emerald-600}`}
              >
                <FiCheck className={`text-xs ${isHighlighted ? "stroke-[3]" : "stroke-[2.5]"}`} />
              </motion.div>
            ) : (
              <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all bg-red-200 text-red-600}`}>
                <FiX className="text-xs" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FeaturesTable;