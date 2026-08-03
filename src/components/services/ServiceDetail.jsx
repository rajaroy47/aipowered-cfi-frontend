// src/pages/ServiceDetails.jsx

import { useEffect, useState, useRef, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { serviceApi } from "../../api/serviceApi";
import { useAuth } from "../../context/AuthContext";

// Icons
import {
  FiCheckCircle,
  FiClock,
  FiArrowRight,
  FiFileText,
  FiShoppingCart,
  FiInfo,
  FiTrendingUp,
  FiShield,
  FiMessageCircle,
  FiStar,
  FiUsers,
  FiHelpCircle,
  FiHeadphones,
  FiGrid,
  FiChevronRight,
  FiCalendar,
  FiDollarSign,
  FiTable,
  FiCheckSquare,
  FiGlobe,
  FiBarChart2,
  FiPlayCircle,
  FiMinus,
  FiPlus,
  FiTarget,
  FiCheck,
  FiChevronDown,
  FiFile,
  FiClipboard,
  FiLink,
  FiSearch,
  FiExternalLink,
  FiList,
  FiBook,
  FiMenu,
  FiFolder,
  FiFileText as FiFileTextIcon,
  FiUser,
  FiCreditCard,
  FiHome,
  FiMapPin,
  FiMail,
  FiPhone,
  FiBriefcase,
} from "react-icons/fi";
import {
  LuQuote,
  LuRocket,
  LuCrown,
  LuCheck,
  LuClock,
  LuLock,
  LuSparkles,
  LuBadgeCheck,
  LuFileCheck,
  LuFile,
} from "react-icons/lu";
import { FaLinkedin, FaTwitter, FaWhatsapp, FaFacebook } from "react-icons/fa";

// Components
import PlanCard from "../../components/PlanCard";
import FeaturesTable from "../../components/FeaturesTable";

/* ============================================================
   MODULE-LEVEL HELPERS & LOOKUP TABLES
============================================================ */

const ICON_MAP = {
  calendar: FiCalendar,
  clock: FiClock,
  "rupee-sign": FiDollarSign,
  "chart-line": FiTrendingUp,
  grid: FiGrid,
  "shield-alt": FiShield,
  users: FiUsers,
  "check-circle": FiCheckCircle,
  clipboard: FiClipboard,
  globe: FiGlobe,
  search: FiSearch,
  book: FiBook,
  "file-alt": FiFile,
  link: FiLink,
  star: FiStar,
  folder: FiFolder,
  file: FiFile,
  "file-text": FiFileTextIcon,
  user: FiUser,
  "credit-card": FiCreditCard,
  home: FiHome,
  "map-pin": FiMapPin,
  mail: FiMail,
  phone: FiPhone,
  briefcase: FiBriefcase,
};

// ✅ FIXED: Document map with proper structure
const DOCUMENT_MAP = {
  aadhar_card: {
    label: "Aadhar Card",
    icon: FiCreditCard,
    description: "Government issued identity proof",
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
  },
  pan_card: {
    label: "PAN Card",
    icon: FiFileTextIcon,
    description: "Permanent Account Number",
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
  },
  passport_photo: {
    label: "Passport Size Photo",
    icon: FiUser,
    description: "Recent photograph (2x2 inches)",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  gst_certificate: {
    label: "GST Certificate",
    icon: FiFileText,
    description: "Goods and Services Tax registration",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  address_proof: {
    label: "Address Proof",
    icon: FiHome,
    description: "Utility bill, rent agreement, etc.",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  bank_details: {
    label: "Bank Account Details",
    icon: FiCreditCard,
    description: "Cancelled cheque or bank statement",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  digital_signature: {
    label: "Digital Signature Certificate",
    icon: FiShield,
    description: "Class 2 or Class 3 DSC",
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
  },
  incorporation_certificate: {
    label: "Incorporation Certificate",
    icon: FiBriefcase,
    description: "Company registration certificate",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  moa_aoa: {
    label: "MOA & AOA",
    icon: FiFileText,
    description: "Memorandum & Articles of Association",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  board_resolution: {
    label: "Board Resolution",
    icon: FiFileText,
    description: "Company board resolution",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  identity_proof: {
    label: "Identity Proof",
    icon: FiUser,
    description: "Voter ID, Driving License, etc.",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  },
  family_declaration: {
    label: "Family Declaration",
    icon: FiUsers,
    description: "Family member declaration form",
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
  },
};

// ✅ FIXED: getDocumentDetails handles both string and object
const getDocumentDetails = (doc) => {
  // If doc is a string, use it as the key
  if (typeof doc === 'string') {
    return DOCUMENT_MAP[doc] || {
      label: doc.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
      icon: FiFile,
      description: "Required document",
      isMultiInstance: false,
      defaultCount: 1,
      maxCount: 1,
    };
  }
  
  // If doc is an object, extract docType
  if (doc && typeof doc === 'object') {
    const docType = doc.docType || doc.documentKey || doc.key;
    const baseInfo = DOCUMENT_MAP[docType] || {
      label: docType?.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') || 'Document',
      icon: FiFile,
      description: "Required document",
      isMultiInstance: false,
      defaultCount: 1,
      maxCount: 1,
    };
    
    // Merge with doc data (override with actual values)
    return {
      ...baseInfo,
      label: doc.label || baseInfo.label,
      description: doc.description || baseInfo.description,
      isMultiInstance: doc.isMultiInstance !== undefined ? doc.isMultiInstance : baseInfo.isMultiInstance,
      defaultCount: doc.defaultCount || baseInfo.defaultCount || 1,
      maxCount: doc.maxCount || baseInfo.maxCount || 1,
      minCount: doc.minCount || 1,
      instanceNaming: doc.instanceNaming || 'director',
      personFields: doc.personFields || ['name', 'role'],
      instances: doc.instances || [],
      totalInstances: doc.totalInstances || doc.defaultCount || 1,
    };
  }
  
  // Fallback
  return {
    label: 'Document',
    icon: FiFile,
    description: "Required document",
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
  };
};

// ✅ Helper to check if document is multi-instance
const isMultiInstanceDoc = (doc) => {
  if (typeof doc === 'string') {
    return DOCUMENT_MAP[doc]?.isMultiInstance || false;
  }
  return doc?.isMultiInstance || false;
};

// ✅ Helper to get instance count
const getInstanceCount = (doc) => {
  if (typeof doc === 'string') {
    return 1;
  }
  return doc?.defaultCount || doc?.totalInstances || 1;
};


// ✅ Helper to generate instance label
const generateInstanceLabel = (doc, index) => {
  const info = getDocumentDetails(doc);
  const roleMap = {
    director: 'Director',
    proprietor: 'Proprietor',
    partner: 'Partner',
    member: 'Member',
    family: 'Family Member',
    custom: 'Person',
  };
  const role = roleMap[doc?.instanceNaming || 'director'] || 'Person';
  return `${role} ${index} ${info.label}`;
};

// ✅ Helper to render document instances
const renderDocumentInstances = (doc) => {
  const info = getDocumentDetails(doc);
  const count = getInstanceCount(doc);
  
  if (!info.isMultiInstance || count <= 1) {
    return null;
  }
  
  const instances = [];
  for (let i = 1; i <= count; i++) {
    instances.push({
      index: i,
      label: generateInstanceLabel(doc, i),
      required: i <= (doc?.minCount || 1),
      fields: doc?.personFields || ['name', 'role'],
    });
  }
  
  return instances;
};

const getIcon = (name) => ICON_MAP[name] || FiTarget;

const slugify = (str = "") =>
  str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const SECTION_THEME = {
  table: { grad: "from-purple-600 to-pink-600", shadowColor: "shadow-purple-600/20", Icon: FiTable },
  checklist: { grad: "from-emerald-600 to-teal-600", shadowColor: "shadow-emerald-600/20", Icon: FiCheckSquare },
  accordion: { grad: "from-indigo-600 to-purple-600", shadowColor: "shadow-indigo-600/20", Icon: FiHelpCircle },
  faq: { grad: "from-indigo-600 to-purple-600", shadowColor: "shadow-indigo-600/20", Icon: FiHelpCircle },
  grid: { grad: "from-blue-600 to-cyan-600", shadowColor: "shadow-blue-600/20", Icon: FiGrid },
  testimonial: { grad: "from-pink-600 to-rose-600", shadowColor: "shadow-pink-600/20", Icon: FiStar },
  timeline: { grad: "from-orange-600 to-red-600", shadowColor: "shadow-orange-600/20", Icon: FiClock },
  statistics: { grad: "from-amber-600 to-orange-600", shadowColor: "shadow-amber-600/20", Icon: FiBarChart2 },
  video: { grad: "from-rose-600 to-pink-600", shadowColor: "shadow-rose-600/20", Icon: FiPlayCircle },
  list: { grad: "from-slate-600 to-indigo-600", shadowColor: "shadow-slate-600/20", Icon: FiList },
  documents: { grad: "from-emerald-600 to-teal-600", shadowColor: "shadow-emerald-600/20", Icon: FiFolder },
  default: { grad: "from-slate-600 to-gray-600", shadowColor: "shadow-slate-600/20", Icon: FiFileText },
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

// ==========================================================
// CONTENT RENDERER COMPONENT
// ==========================================================

const ContentRenderer = ({ content, fontFamily = 'inherit', textColor, bgColor }) => (
  <div 
    className="
      max-w-none text-slate-600
      [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h1]:mt-6 [&_h1]:mb-4
      [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-5 [&_h2]:mb-3
      [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-4 [&_h3]:mb-2
      [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-slate-900 [&_h4]:mt-3 [&_h4]:mb-2
      [&_p]:mb-3 [&_p]:leading-relaxed
      [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-3 [&_ul]:space-y-1
      [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-3 [&_ol]:space-y-1
      [&_li]:text-slate-600
      [&_ul_li::marker]:text-blue-500
      [&_ol_li::marker]:text-blue-500
      [&_a]:text-blue-600 [&_a]:underline [&_a:hover]:text-blue-800
      [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:pl-4 [&_blockquote]:py-2 [&_blockquote]:my-3 [&_blockquote]:bg-slate-50 [&_blockquote]:rounded-r-lg [&_blockquote]:text-slate-700
      [&_code]:font-mono [&_code]:text-sm [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded
      [&_pre]:font-mono [&_pre]:text-sm [&_pre]:bg-slate-100 [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:my-3
      [&_pre_code]:bg-transparent [&_pre_code]:p-0
      [&_table]:w-full [&_table]:border-collapse [&_table]:my-3
      [&_th]:border [&_th]:border-slate-300 [&_th]:px-3 [&_th]:py-2 [&_th]:bg-slate-100 [&_th]:font-semibold [&_th]:text-left
      [&_td]:border [&_td]:border-slate-300 [&_td]:px-3 [&_td]:py-2 [&_td]:text-left
      [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-lg [&_img]:my-3 [&_img]:shadow-md
      [&_hr]:my-6 [&_hr]:border-t [&_hr]:border-slate-200
      [&_strong]:font-bold [&_strong]:text-slate-800
      [&_em]:italic
      [&_u]:underline
      [&_s]:line-through
    "
    style={{ 
      fontFamily: fontFamily || 'inherit',
      ...(textColor && { color: textColor }),
      ...(bgColor && { backgroundColor: bgColor })
    }}
    dangerouslySetInnerHTML={{ __html: content || "" }}
  />
);

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const ServiceDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [service, setService] = useState(null);
  const [plansData, setPlansData] = useState(null);
  const [requiredDocs, setRequiredDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [showComparison, setShowComparison] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const [isSidebarSticky, setIsSidebarSticky] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionsRef = useRef({});
  const heroRef = useRef(null);
  const scrollTimeoutRef = useRef(null);

  useEffect(() => {
    fetchServiceData();
    
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom;
        setIsSidebarSticky(heroBottom < 0);
      }

      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollableHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100)) : 0,
      );

      if (!isScrolling) {
        updateActiveSection();
      }
    };

    const updateActiveSection = () => {
      const sectionIds = [
        "overview",
        "documents-required",
        ...getSectionsFromModel().map((s) => s.id),
        "pricing",
      ];

      let found = false;
      for (const id of sectionIds) {
        const el = sectionsRef.current[id];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(id);
            found = true;
            break;
          }
        }
      }
      if (!found && sectionIds.length > 0) {
        setActiveSection("overview");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [service, isScrolling]);

  const fetchServiceData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await serviceApi.getBySlug(slug);
      const serviceData = response.data?.data || response.data;
      setService(serviceData);

      const serviceId = serviceData?._id;

      if (serviceId) {
        try {
          // ✅ Use serviceApi to fetch required docs
          const docsResponse = await serviceApi.getRequiredDocs(serviceId);
          const docsData = docsResponse?.data?.data || docsResponse?.data || {};
          
          // ✅ Handle both array and object responses
          let docs = docsData.requiredDocs || docsData.requirements || [];
          
          // If docs is an object with keys, convert to array
          if (docs && typeof docs === 'object' && !Array.isArray(docs)) {
            docs = Object.values(docs);
          }
          
          // Ensure docs is an array
          if (!Array.isArray(docs)) {
            docs = [];
          }
          
          setRequiredDocs(docs);
        } catch (docsError) {
          console.error("Error fetching required documents:", docsError);
          setRequiredDocs([]);
        }
      }

      if (serviceId) {
        const plansResponse = await serviceApi.getPlans(serviceId);
        const plansData =
          plansResponse?.data?.data?.plans ||
          plansResponse?.data?.plans ||
          plansResponse?.plans ||
          {};
        setPlansData(plansData);
        const planKeys = Object.keys(plansData);
        if (planKeys.length > 0) {
          const recommended = planKeys.find(
            (key) => plansData[key].isRecommended,
          );
          setSelectedPlan(recommended || planKeys[0]);
        }
      }
    } catch (error) {
      console.error("Error loading service:", error);
      setError(
        error.response?.data?.message || "Failed to load service details",
      );
    } finally {
      setLoading(false);
    }
  };

  const scrollToPlans = () => {
    sectionsRef.current["pricing"]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToSection = (sectionId) => {
    setIsScrolling(true);
    setActiveSection(sectionId);

    sectionsRef.current[sectionId]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 800);
  };

  const handlePurchase = async (planName, planData) => {
    if (!user) {
      sessionStorage.setItem(
        "intendedPurchase",
        JSON.stringify({
          serviceId: service._id,
          planName,
          serviceName: service.name,
        }),
      );
      navigate("/login", { state: { from: `/service/${slug}` } });
      return;
    }

    setIsProcessing(true);
    setSelectedPlan(planName);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      navigate(`/checkout/${slug}`, {
        state: {
          serviceName: service.name,
          planName: planName,
          amount: planData.finalPrice || planData.price,
        },
      });
    } catch (error) {
      console.error("Payment processing failed:", error);
      alert("Payment processing failed. Please try again.");
    } finally {
      setIsProcessing(false);
      setSelectedPlan(null);
    }
  };

  const plans = plansData;
  const planKeys = plans ? Object.keys(plans) : [];

  const getSectionsFromModel = () => {
    if (!service?.sections || service.sections.length === 0) return [];
    return service.sections.filter((section) => section.visible !== false);
  };

  const getOtherSidebarCards = () => {
    if (!service?.sidebarCards) return [];
    return service.sidebarCards
      .filter((card) => card.visible !== false && card.type !== "document-checklist")
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  };

// ✅ FIXED: renderDocumentsSection with multi-instance support
const renderDocumentsSection = () => {
  if (!requiredDocs || requiredDocs.length === 0) return null;

  const theme = {
    grad: "from-emerald-600 to-teal-600",
    shadowColor: "shadow-emerald-600/20",
    rowBg: "from-emerald-50/50 to-teal-50/50",
    rowBorder: "border-emerald-100/50 hover:border-emerald-200/80",
    tick: "text-emerald-500",
  };

  return (
    <div
      ref={(el) => (sectionsRef.current["documents-required"] = el)}
      className="scroll-mt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.04)] border border-slate-200/60 hover:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.06)] transition-shadow duration-400"
      >
        <div className="flex items-start gap-3.5 mb-6 pb-4 border-b border-slate-100/80">
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${theme.grad} flex items-center justify-center shadow-md ${theme.shadowColor}`}
          >
            <FiFolder className="text-white text-base" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">
              Documents Required
            </h2>
            <p className="text-[11px] text-slate-400 font-medium">
              Essential documents for {service?.name  || "registration"}
            </p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
            <FiFile className="text-[11px]" />
            {requiredDocs.length} document{requiredDocs.length > 1 ? 's' : ''} required
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {requiredDocs.map((doc, idx) => {
            const info = getDocumentDetails(doc);
            const Icon = info.icon;
            const isMulti = info.isMultiInstance;
            
            // ✅ Generate description for multi-instance
            let displayDescription = info.description;
            if (isMulti) {
              const roleMap = {
                director: 'directors',
                proprietor: 'proprietors',
                partner: 'partners',
                member: 'members',
                family: 'family members',
                custom: 'persons',
              };
              const role = roleMap[doc?.instanceNaming || 'director'] || 'persons';
              displayDescription = `${info.label} of all ${role}`;
            }

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.05, 0.4) }}
                className={`flex items-start gap-4 p-4 bg-gradient-to-r ${theme.rowBg} rounded-xl border ${theme.rowBorder} transition-all duration-300 hover:shadow-sm group`}
              >
                <div className="w-10 h-10 rounded-lg bg-white/80 border border-slate-200/50 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform group-hover:shadow-md">
                  <Icon className="text-emerald-600 text-base" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-800">
                      {info.label}
                    </span>
                    <LuCheck className={`${theme.tick} text-sm flex-shrink-0 ml-auto`} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                   {/* {displayDescription} old code */} 
                   {/* {docsDesc[idx]} */}
                   {info.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100/80">
          <div className="flex items-start gap-3 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
            <div className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <FiInfo className="text-blue-600 text-sm" />
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-slate-700">Note:</span> All documents should be clear and legible. 
              We recommend having scanned copies ready for upload. Our team will guide you through the submission process.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

  const renderSectionByType = (section) => {
    switch (section.type) {
      case "richtext":
        return (
          <ContentRenderer 
            content={section.richTextContent}
            fontFamily={section.fontFamily}
            textColor={section.textColor}
            bgColor={section.bgColor}
          />
        );

      case "grid":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.items?.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 20px 40px -12px rgba(0,0,0,0.12)",
                  borderColor: "rgba(99, 102, 241, 0.3)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: idx * 0.05,
                }}
                viewport={{ once: true, margin: "-20px" }}
                className="group relative flex flex-col justify-between bg-white rounded-2xl p-7 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)] border border-slate-200/60 hover:border-indigo-200/60 transition-all duration-400"
              >
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4.5">
                    {item.icon && (
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/50 border border-indigo-100/50 flex items-center justify-center text-indigo-600 shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-300">
                        <i
                          className={`text-base leading-none fa-solid fa-${item.icon}`}
                        ></i>
                      </div>
                    )}

                    {item.badge && (
                      <span className="inline-flex items-center text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50/80 border border-indigo-100/50 px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-base text-slate-900 tracking-tight mb-1 group-hover:text-indigo-600 transition-colors duration-200">
                    {item.title}
                  </h3>

                  {item.subtitle && (
                    <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                      {item.subtitle}
                    </p>
                  )}

                  <p className="text-slate-500 text-sm leading-relaxed tracking-tight flex-1">
                    {item.description}
                  </p>
                </div>

                {item.link?.url && (
                  <div className="mt-5 pt-3.5 border-t border-slate-50 group-hover:border-slate-100 transition-colors duration-300">
                    <a
                      href={item.link.url}
                      className={`inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-xs font-bold tracking-wider uppercase transition-colors group/link rounded ${FOCUS_RING}`}
                    >
                      <span>{item.link.label || "Learn More"}</span>
                      <FiArrowRight className="text-sm transition-transform duration-200 group-hover/link:translate-x-1" />
                    </a>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        );

      case "list":
        return (
          <div className="space-y-3">
            {section.items?.map((item, idx) => {
              const Icon = getIcon(item.icon);
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ delay: Math.min(idx * 0.05, 0.3) }}
                  className="group flex items-start gap-4 p-5 bg-white rounded-xl border border-slate-200/70 hover:border-indigo-200/60 hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.08)] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/60 border border-indigo-100/60 flex items-center justify-center text-indigo-600 flex-shrink-0">
                    <Icon className="text-base" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <h3 className="font-semibold text-sm text-slate-800">{item.title}</h3>
                      {item.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <p className="text-[11px] text-slate-400 font-medium mt-0.5">{item.subtitle}</p>
                    )}
                    {item.description && (
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.description}</p>
                    )}
                    {item.link?.url && (
                      <a
                        href={item.link.url}
                        className={`inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-indigo-600 hover:text-indigo-700 rounded ${FOCUS_RING}`}
                      >
                        {item.link.label || "Learn more"}
                        <FiArrowRight className="text-[11px]" />
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        );

      case "table":
        if (!section.tableData) return null;
        return (
          <div className="w-full overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)]">
            {section.tableData.caption && (
              <div className="px-6 py-4 bg-gradient-to-r from-slate-50/50 to-white border-b border-slate-100 flex flex-col gap-0.5">
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  {section.tableData.caption}
                </h4>
                <p className="text-[11px] font-medium text-slate-400">
                  Comprehensive information at a glance
                </p>
              </div>
            )}

            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200/60">
                    {section.tableData.headers?.map((header, idx) => (
                      <th
                        key={idx}
                        className="px-6 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider select-none whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 bg-white">
                  {section.tableData.rows?.map((row, rowIdx) => (
                    <tr
                      key={rowIdx}
                      className="odd:bg-white even:bg-slate-50/20 hover:bg-slate-50/60 transition-colors duration-200"
                    >
                      {row.cells?.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className={`px-6 py-3.5 text-sm tracking-tight transition-colors ${
                            cellIdx === 0
                              ? "font-semibold text-slate-900 whitespace-nowrap"
                              : "font-medium text-slate-600 max-w-[280px] break-words"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "checklist":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.checklistItems?.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  borderColor: "rgba(16, 185, 129, 0.5)",
                  y: -3,
                  boxShadow: "0 8px 24px -8px rgba(16, 185, 129, 0.12)",
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: Math.min(idx * 0.04, 0.24),
                }}
                viewport={{ once: true, margin: "-20px" }}
                className="
                  group flex items-start gap-4 p-4.5 bg-white rounded-xl 
                  border border-slate-200/80 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.02)] 
                  transition-all duration-300 ease-out 
                  hover:border-emerald-200/60
                "
              >
                <div
                  className="
                    w-5.5 h-5.5 rounded-lg bg-emerald-50/80 border border-emerald-200/50 flex items-center justify-center flex-shrink-0 mt-0.5 
                    transition-all duration-300 group-hover:bg-emerald-50 group-hover:scale-105 group-hover:border-emerald-300
                  "
                >
                  <LuCheck className="text-emerald-600 text-[12px] stroke-[3.5] transition-transform duration-300 group-hover:scale-110" />
                </div>

                <div className="flex flex-col gap-1 flex-1">
                  <span className="text-[14px] font-semibold text-slate-800 tracking-tight leading-6">
                    {item.text || item}
                  </span>
                  {item.description && (
                    <p className="text-[12px] text-slate-500 font-normal leading-relaxed tracking-normal">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        );

      case "accordion":
      case "faq":
        return (
          <div className="space-y-3">
            {section.accordionItems?.map((item, idx) => {
              const isOpen = expandedFaq === `${section.id}-${idx}`;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-xl border border-slate-200/70 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <button
                    onClick={() =>
                      setExpandedFaq(isOpen ? null : `${section.id}-${idx}`)
                    }
                    className={`w-full px-5 py-4 flex items-center justify-between hover:bg-slate-50/70 transition-colors text-left group ${FOCUS_RING}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                          isOpen 
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-600/20" 
                            : "bg-slate-100"
                        }`}
                      >
                        {isOpen ? (
                          <FiMinus className="w-3.5 h-3.5 text-white" />
                        ) : (
                          <FiPlus className="w-3.5 h-3.5 text-slate-500" />
                        )}
                      </div>
                      <span
                        className={`text-sm font-medium transition-colors ${
                          isOpen ? "text-blue-600" : "text-slate-800"
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>
                    {item.badge && (
                      <span className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 pt-2 border-t border-slate-100">
                          <div className="flex items-start gap-3">
                            <div className="w-1 h-full min-h-[24px] bg-gradient-to-b from-blue-500 to-indigo-500 rounded-full"></div>
                            <p className="text-slate-600 text-sm leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        );

      case "timeline":
        return (
          <div className="w-full">
            <div className="space-y-5">
              {section.items?.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 18,
                    delay: Math.min(idx * 0.06, 0.3),
                  }}
                  viewport={{ once: true, margin: "-20px" }}
                  className="group relative flex items-center gap-5"
                >
                  <div
                    className="
                      w-10 h-10 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100/80 border border-slate-200/60 
                      flex items-center justify-center flex-shrink-0 
                      transition-all duration-300 group-hover:from-blue-50 group-hover:to-indigo-50 group-hover:border-blue-200/60
                      shadow-sm group-hover:shadow-md
                    "
                  >
                    <span className="text-slate-600 font-bold text-xs transition-colors duration-300 group-hover:text-blue-600">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div
                    className="
                      flex-1 bg-white rounded-xl p-4.5 
                      border border-slate-200/60 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.02)] 
                      transition-all duration-300 ease-out 
                      hover:border-slate-200 hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.06)] hover:-translate-y-0.5
                    "
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <h3 className="font-semibold text-[14px] text-slate-800 tracking-tight leading-snug">
                        {item.title}
                      </h3>

                      {item.badge && (
                        <span
                          className="
                            self-start sm:self-auto inline-flex items-center gap-1.5 
                            px-2.5 py-0.5 rounded-md bg-blue-50/80 border border-blue-100/50
                            text-[11px] font-medium text-blue-600 tracking-tight
                          "
                        >
                          <LuClock className="text-[12px] stroke-[2.5]" />
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-slate-500 text-[12px] mt-1.5 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case "testimonial":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {section.items?.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  type: "spring",
                  stiffness: 300,
                  damping: 22,
                  delay: idx * 0.08 
                }}
                viewport={{ once: true }}
                className="relative overflow-hidden bg-white rounded-xl p-5.5 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300"
              >
                <LuQuote className="absolute top-4 right-4 text-4xl text-slate-50" />
                <div className="relative flex items-start gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-base flex-shrink-0 shadow-md">
                    {item.title?.charAt(0) || "U"}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500">{item.subtitle}</p>
                    <div className="flex items-center gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          className="text-yellow-400 text-[11px] fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="relative text-slate-600 text-sm italic leading-relaxed">
                  "{item.description}"
                </p>
                {item.badge && (
                  <span className="relative inline-block text-[10px] text-blue-500 font-medium mt-3">
                    {item.badge}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        );

      case "statistics":
        return (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {section.items?.map((item, idx) => {
              const Icon = getIcon(item.icon);
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    type: "spring",
                    stiffness: 250,
                    damping: 20,
                    delay: idx * 0.06 
                  }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 12px 28px -12px rgba(0,0,0,0.08)",
                  }}
                  className="rounded-2xl border border-slate-200/70 bg-white p-5 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 mb-3">
                    <Icon className="text-sm" />
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {item.subtitle}
                  </p>

                  <div className="mt-3.5 pt-3.5 border-t border-slate-100">
                    <p className="text-[11px] leading-relaxed text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        );

      case "video":
        return (
          <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)]">
            <div className="aspect-video">
              <iframe
                src={section.videoUrl}
                title={section.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {section.richTextContent && (
              <ContentRenderer 
                content={section.richTextContent}
                fontFamily={section.fontFamily}
                textColor={section.textColor}
                bgColor={section.bgColor}
              />
            )}
          </div>
        );

      case "cta-block":
        return (
          <div className="rounded-2xl border border-slate-200/70 bg-gradient-to-br from-slate-50 to-white p-8 md:p-10 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.04)]">
            <div className="max-w-2xl mx-auto text-center">
              <span className="inline-flex items-center rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1 text-xs font-medium text-slate-600 shadow-sm">
                Professional Assistance
              </span>

              <div className="mt-5">
                <ContentRenderer 
                  content={section.richTextContent}
                  fontFamily={section.fontFamily}
                  textColor={section.textColor}
                  bgColor={section.bgColor}
                />
              </div>

              {section.button?.url && (
                <motion.a
                  href={section.button.url}
                  whileHover={{ y: -2, boxShadow: "0 12px 28px -8px rgba(0,0,0,0.2)" }}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center gap-2.5 mt-6
                    rounded-xl
                    border border-slate-900
                    bg-slate-900
                    px-6 py-3
                    text-sm font-medium text-white
                    transition-all duration-300
                    hover:bg-slate-800 hover:border-slate-800
                    shadow-lg ${FOCUS_RING}`}
                >
                  {section.button.label || "Get Started"}

                  <FiArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.a>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderCTASidebarCard = (card) => {
    const Icon = getIcon(card.icon);
    return (
      <motion.div
        key={card.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-50/80 to-indigo-50/60 rounded-2xl p-5 border border-blue-100/60 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)]"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-600/20">
            <Icon className="text-white text-sm" />
          </div>
          <h3 className="font-semibold text-sm text-slate-800">{card.title}</h3>
        </div>
        {card.description && (
          <p className="text-xs text-slate-600 mb-3.5 leading-relaxed">{card.description}</p>
        )}
        {card.buttonText && (
          <a
            href={card.buttonLink || "#"}
            className={`flex items-center justify-center gap-2 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl text-xs font-medium hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 group ${FOCUS_RING}`}
          >
            {card.buttonText}
            <FiArrowRight className="text-xs group-hover:translate-x-0.5 transition-transform" />
          </a>
        )}
      </motion.div>
    );
  };

  const renderCalloutCard = (card) => {
    const Icon = getIcon(card.icon);
    const points = (card.description || "")
      .split("\n")
      .map((line) => line.replace(/^[\s✅]+/, "").trim())
      .filter(Boolean);
    return (
      <motion.div
        key={card.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)]"
      >
        <div className="flex items-center gap-2.5 mb-3.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center shadow-md shadow-emerald-600/20">
            <Icon className="text-white text-sm" />
          </div>
          <h3 className="font-semibold text-sm text-slate-800">{card.title}</h3>
        </div>
        <ul className="space-y-2">
          {points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
              <LuCheck className="text-emerald-500 text-sm mt-0.5 flex-shrink-0" />
              {point}
            </li>
          ))}
        </ul>
      </motion.div>
    );
  };

  const renderLinksCard = (card) => {
    return (
      <motion.div
        key={card.title}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)]"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-md shadow-slate-700/20">
            <FiLink className="text-white text-sm" />
          </div>
          <h3 className="font-semibold text-sm text-slate-800">{card.title}</h3>
        </div>
        <div className="space-y-1">
          {card.items?.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-200"
            >
              <span>{item}</span>
              <FiExternalLink className="text-slate-300 text-[11px] flex-shrink-0" />
            </div>
          ))}
        </div>
      </motion.div>
    );
  };

  const renderOtherSidebarCard = (card) => {
    switch (card.type) {
      case "callout":
        return renderCalloutCard(card);
      case "links":
        return renderLinksCard(card);
      case "cta-form":
      default:
        return renderCTASidebarCard(card);
    }
  };

  const getNavigationItems = () => {
    const modelSections = getSectionsFromModel();

    const items = [
      { id: "overview", label: "Overview", icon: FiInfo },
    ];

    if (requiredDocs && requiredDocs.length > 0) {
      items.push({
        id: "documents-required",
        label: "Documents Required",
        icon: FiFolder,
      });
    }

    modelSections.forEach((section) => {
      items.push({
        id: section.id,
        label: section.title.length > 30 ? section.title.substring(0, 30) + '...' : section.title,
        icon: (SECTION_THEME[section.type] || SECTION_THEME.default).Icon,
      });
    });

    if (plans && Object.keys(plans).length > 0) {
      items.push({
        id: "pricing",
        label: "Pricing Plans",
        icon: FiDollarSign,
      });
    }

    return items;
  };

  const navigationItems = getNavigationItems();
  const hasPlans = plans && Object.keys(plans).length > 0;
  const modelSections = getSectionsFromModel();
  const otherSidebarCards = getOtherSidebarCards();

  const allFeatures =
    planKeys.length > 0
      ? [...new Set(planKeys.flatMap((key) => plans[key]?.features || []))]
      : [];

  const stats = [
    {
      value: service?.metrics?.totalUsersServed || "5,000+",
      label: "Happy Customers",
      icon: FiUsers,
      color: "from-blue-500 to-indigo-500",
    },
    {
      value: service?.metrics?.rating || "4.9",
      label: "Customer Rating",
      icon: FiStar,
      color: "from-amber-500 to-orange-500",
    },
    { value: "95%", label: "Success Rate", icon: FiTrendingUp, color: "from-emerald-500 to-teal-500" },
    { value: "24/7", label: "Expert Support", icon: FiHeadphones, color: "from-purple-500 to-pink-500" },
  ];

  const readingTime = useMemo(() => {
    const text = `${service?.longDescription || ""} ${service?.shortDescription || ""}`;
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }, [service]);

  const getBackgroundImage = () => {
    const imageUrl =
      service?.hero?.backgroundImage ||
      service?.serviceImage ||
      service?.thumbnailImage ||
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80";
    return imageUrl;
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
  //       <div className="animate-pulse">
  //         <div className="h-[400px] bg-gradient-to-r from-slate-200 to-slate-100"></div>
  //         <div className="mx-auto w-[90%] max-w-7xl py-12">
  //           <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
  //             <div className="lg:col-span-2 space-y-6">
  //               {[1, 2, 3].map((i) => (
  //                 <div key={i} className="h-56 bg-slate-200 rounded-xl"></div>
  //               ))}
  //             </div>
  //             <div className="space-y-6">
  //               {[1, 2, 3].map((i) => (
  //                 <div key={i} className="h-40 bg-slate-200 rounded-xl"></div>
  //               ))}
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }


  if (loading) return (
    <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Service…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching service</p>
      </div>
    </div>
  );

  if (error || !service) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 bg-gradient-to-b from-slate-50 to-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-red-100 flex items-center justify-center">
            <FiInfo className="text-3xl text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            Service Not Found
          </h2>
          <p className="text-slate-500 text-sm mb-6">
            {error ||
              "The service you're looking for doesn't exist or has been moved."}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate("/services")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all ${FOCUS_RING}`}
            >
              Browse Services
              <FiArrowRight className="text-sm" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50/30">
      {/* Reading progress indicator */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
          style={{ width: `${scrollProgress}%`, transition: "width 150ms ease-out" }}
        />
      </div>

      {/* Hero Section */}
      <div
        ref={heroRef}
        className="relative overflow-hidden min-h-[90vh] flex items-center justify-center"
      >
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${getBackgroundImage()})`,
            backgroundSize: "cover",
            backgroundPosition: "center center",
            backgroundRepeat: "no-repeat",
            transform: "scale(1.05)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {!prefersReducedMotion && (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-128 h-128 bg-indigo-500/10 rounded-full blur-3xl" />
          </div>
        )}

        <div className="relative z-10 mx-auto w-[90%] max-w-5xl px-4 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-xl px-4 py-1.5 text-xs font-semibold text-white border border-white/20 shadow-xl">
                <LuSparkles className="text-yellow-300 text-xs" />
                {service.category || "Service"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.1] max-w-4xl"
            >
              {service.hero?.title || service.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-base md:text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed font-light"
            >
              {service.hero?.tagline || service.shortDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="flex flex-wrap justify-center gap-4 mb-6"
            >
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px -12px rgba(59, 130, 246, 0.4)"
                }}
                whileTap={{ scale: 0.97 }}
                className={`group relative inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/30 hover:shadow-2xl transition-all duration-300 overflow-hidden ${FOCUS_RING}`}
                onClick={scrollToPlans}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
                <span className="relative flex items-center gap-2.5">
                  <FiShoppingCart className="text-base" />
                  {service.hero?.primaryCTA?.label || "Get Started Now"}
                  <FiArrowRight className="text-base group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </motion.button>

              {service.hero?.secondaryCTA?.url && (
                <motion.a
                  href={service.hero.secondaryCTA.url}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`inline-flex items-center gap-2.5 rounded-xl bg-white/15 backdrop-blur-xl px-6 py-3.5 text-sm font-medium text-white border border-white/25 hover:bg-white/25 transition-all duration-300 shadow-lg ${FOCUS_RING}`}
                >
                  {service.hero.secondaryCTA.label || "Learn More"}
                </motion.a>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-10"
            >
              {[
                { Icon: LuBadgeCheck, label: "Govt. Authorized Process" },
                { Icon: LuLock, label: "Secure Payments" },
                { Icon: LuFileCheck, label: "Free Document Review" },
                { Icon: LuRocket, label: "7–15 Day Processing" },
              ].map(({ Icon, label }, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80">
                  <Icon className="text-sm text-blue-300" />
                  {label}
                </span>
              ))}
            </motion.div>

            {service.hero?.quickFacts && service.hero.quickFacts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.7 }}
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 w-full max-w-4xl"
              >
                {service.hero.quickFacts.slice(0, 6).map((fact, idx) => {
                  const FactIcon = getIcon(fact.icon);
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.55 + idx * 0.04, duration: 0.4 }}
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: "rgba(255,255,255,0.15)"
                      }}
                      className="bg-white/10 backdrop-blur-xl rounded-xl px-4 py-3 border border-white/20 hover:bg-white/20 transition-all duration-300 shadow-lg"
                    >
                      <div className="text-center flex flex-col items-center gap-1">
                        <FactIcon className="text-blue-300 text-sm" />
                        <p className="text-[9px] text-blue-200/70 uppercase tracking-wider font-medium">
                          {fact.label}
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {fact.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating trust stats bridge */}
      <div className="relative z-10 -mt-10">
        <div className="mx-auto w-[90%] max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-200 rounded-2xl shadow-[0_12px_40px_-12px_rgba(15,23,42,0.12)] p-5 md:p-6"
          >
            {stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white flex-shrink-0 shadow-md`}
                  >
                    <StatIcon className="text-base" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-slate-900 leading-tight">{stat.value}</p>
                    <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wide">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto w-[90%] max-w-7xl py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* LEFT COLUMN - 8/12 */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* 1. OVERVIEW SECTION */}
            <div
              ref={(el) => (sectionsRef.current["overview"] = el)}
              className="scroll-mt-24"
            >
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.04)] border border-slate-200/60 hover:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.06)] transition-shadow duration-400"
              >
                <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-slate-100/80">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-600/20">
                    <FiInfo className="text-white text-base" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                      Overview
                    </h2>
                    <p className="text-[11px] text-slate-400 font-medium">
                      Everything you need to know
                    </p>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                    <FiClock className="text-[11px]" />
                    {readingTime} min read
                  </span>
                </div>

                <div className="prose prose-sm prose-slate max-w-none prose-p:text-slate-600 prose-p:leading-relaxed prose-p:text-sm">
                  <div className="text-sm leading-relaxed whitespace-pre-line">
                    {service.longDescription || service.shortDescription}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 2. DOCUMENTS REQUIRED SECTION - Fetched from API */}
            {renderDocumentsSection()}

            {/* 3. DYNAMIC SECTIONS (everything else from CMS) */}
            {modelSections.map((section, idx) => {
              const theme = SECTION_THEME[section.type] || SECTION_THEME.default;
              return (
                <div
                  key={section.id}
                  ref={(el) => (sectionsRef.current[section.id] = el)}
                  className="scroll-mt-24"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.04)] border border-slate-200/60 hover:shadow-[0_8px_32px_-12px_rgba(0,0,0,0.06)] transition-shadow duration-400"
                  >
                    <div className="flex items-start gap-3.5 mb-6 pb-4 border-b border-slate-100/80">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md bg-gradient-to-br ${theme.grad} ${theme.shadowColor}`}
                      >
                        <theme.Icon className="text-white text-base" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                          {section.title}
                        </h2>
                        {section.subtitle && (
                          <p className="text-[11px] text-slate-400 font-medium">
                            {section.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    {renderSectionByType(section)}

                    {section.button?.url && section.type !== "cta-block" && (
                      <div className="mt-6 text-center">
                        <a
                          href={section.button.url}
                          className={`inline-flex items-center gap-2.5 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 hover:-translate-y-0.5 ${FOCUS_RING}`}
                        >
                          {section.button.label || "Learn More"}
                          <FiArrowRight className="text-sm" />
                        </a>
                      </div>
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN - 4/12 Sticky Sidebar */}
          <div
            className={`lg:col-span-4 space-y-6 transition-all duration-300 ${isSidebarSticky ? "lg:sticky lg:top-24 lg:self-start" : ""}`}
          >
            {/* Section Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-white p-5 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.04)] border border-slate-200/60"
            >
              <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-600/20">
                  <FiMenu className="text-white text-sm" />
                </div>
                <h3 className="font-semibold text-sm text-slate-800">Jump to Section</h3>
              </div>
              
              <nav className="space-y-1.5">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-300 flex items-center gap-2.5 group ${FOCUS_RING} ${
                        isActive
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon
                        className={`text-sm flex-shrink-0 ${
                          isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"
                        }`}
                      />
                      <span className="text-left leading-tight">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-indicator"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </motion.div>

            {/* Pricing Preview */}
            {hasPlans && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-6 text-white shadow-xl shadow-blue-600/20 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>
                <div className="relative z-10 text-center mb-5">
                  <p className="text-xs text-blue-200 font-medium tracking-wider uppercase">Starting from</p>
                  <p className="text-4xl font-bold mt-1">
                    ₹{plans?.basic?.finalPrice || plans?.basic?.price || 499}
                  </p>
                  <p className="text-[10px] text-blue-200/80 mt-0.5 font-medium">
                    + taxes as applicable
                  </p>
                </div>
                <button
                  onClick={scrollToPlans}
                  className={`relative z-10 w-full bg-white text-blue-600 py-3 rounded-xl text-sm font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2.5 group shadow-lg ${FOCUS_RING}`}
                >
                  View All Plans
                  <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </motion.div>
            )}

            {/* Other sidebar cards */}
            {otherSidebarCards.map((card) => renderOtherSidebarCard(card))}

            {/* Support */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="rounded-2xl bg-gradient-to-br from-blue-50/80 to-indigo-50/60 border border-blue-100/60 p-5.5 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)]"
            >
              <div className="flex items-center gap-2.5 mb-3.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-md shadow-blue-600/20">
                  <FiMessageCircle className="text-white text-sm" />
                </div>
                <h3 className="font-semibold text-sm text-slate-800">
                  Need Help?
                </h3>
              </div>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                Talk to our experts for free consultation
              </p>
              <a
                href="/contact"
                className={`flex items-center justify-center gap-2.5 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2.5 rounded-xl text-xs font-medium hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 group hover:-translate-y-0.5 ${FOCUS_RING}`}
              >
                <FiHeadphones className="text-sm" />
                Schedule a Call
                <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </motion.div>

            {/* Share */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="rounded-2xl bg-white border border-slate-200/60 p-5 text-center shadow-[0_2px_12px_-4px_rgba(0,0,0,0.02)]"
            >
              <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase mb-3.5">
                Share this service
              </p>
              <div className="flex justify-center gap-3">
                {[
                  { Icon: FaLinkedin, color: "hover:text-blue-700 hover:bg-blue-50" },
                  { Icon: FaTwitter, color: "hover:text-sky-500 hover:bg-sky-50" },
                  { Icon: FaWhatsapp, color: "hover:text-emerald-500 hover:bg-emerald-50" },
                  { Icon: FaFacebook, color: "hover:text-blue-600 hover:bg-blue-50" },
                ].map(({ Icon, color }, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-slate-500 transition-all duration-300 ${color} ${FOCUS_RING}`}
                  >
                    <Icon className="text-sm" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Pricing Plans Section */}
      {hasPlans && (
        <div
          ref={(el) => (sectionsRef.current["pricing"] = el)}
          className="bg-gradient-to-br from-slate-50 via-white to-slate-50/70 py-16 md:py-20 scroll-mt-24 border-t border-slate-100/80"
        >
          <div className="mx-auto w-[90%] max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-10"
            >
              {planKeys.some((k) => plans[k]?.isRecommended) && (
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full mb-3">
                  <LuCrown className="text-xs" />
                  Most businesses choose our recommended plan
                </div>
              )}
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3 tracking-tight">
                Simple, Transparent Pricing
              </h2>
              <p className="text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
                Select the perfect plan for your business. All plans include expert support.
              </p>
            </motion.div>

            <div className="flex items-center justify-center gap-3 mb-10">
              <span className={`text-sm font-medium transition-colors ${!isAnnual ? "text-slate-900" : "text-slate-400"}`}>
                Monthly
              </span>
              <button
                type="button"
                onClick={() => setIsAnnual((v) => !v)}
                role="switch"
                aria-checked={isAnnual}
                aria-label="Toggle annual pricing"
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${FOCUS_RING} ${
                  isAnnual ? "bg-indigo-600" : "bg-slate-200"
                }`}
              >
                <motion.span
                  className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md"
                  animate={{ x: isAnnual ? 24 : 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              </button>
              <span className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${isAnnual ? "text-slate-900" : "text-slate-400"}`}>
                Annual
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                  Save 20%
                </span>
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-6 ${
                planKeys.length === 1
                  ? "md:grid-cols-1 max-w-sm mx-auto"
                  : planKeys.length === 2
                    ? "md:grid-cols-2 max-w-3xl mx-auto"
                    : planKeys.length === 3
                      ? "md:grid-cols-3"
                      : "md:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {planKeys.map((key, index) => {
                const plan = plans[key];
                const isPopular = plan.isRecommended || plan.isPopular;
                const monthlyPrice = plan.finalPrice || plan.price;
                const annualPrice = Math.round(monthlyPrice * 12 * 0.8);
                const displayPrice = isAnnual ? annualPrice : monthlyPrice;
                const priceLabel = isAnnual ? "/year" : "/month";
                const isSelected = selectedPlan === key;

                return (
                  <PlanCard
                    key={key}
                    title={key}
                    plan={{
                      ...plan,
                      displayPrice,
                      priceLabel,
                      isSelected,
                      isAnnual,
                    }}
                    onPurchase={() => handlePurchase(key, plan)}
                    isProcessing={isProcessing && selectedPlan === key}
                    isPopular={isPopular}
                    index={index}
                  />
                );
              })}
            </div>

            {allFeatures.length > 0 && (
              <div className="mt-12">
                <div className="flex justify-center mb-6">
                  <button
                    onClick={() => setShowComparison(!showComparison)}
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium text-indigo-600 bg-indigo-50/80 rounded-xl hover:bg-indigo-100/80 transition-all duration-300 group border border-indigo-100/60 hover:border-indigo-200/80 ${FOCUS_RING}`}
                  >
                    {showComparison ? "Hide Comparison" : "Compare All Features"}
                    <FiChevronDown
                      className={`text-sm transition-transform duration-300 ${showComparison ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {showComparison && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <FeaturesTable plans={plans} planKeys={planKeys} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      )}

{/* */}
      {/* CTA Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 py-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3')] bg-cover bg-center opacity-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"></div>

        <div className="relative mx-auto w-[90%] max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
              Ready to Get Started?
            </h2>
            <p className="text-base text-blue-200/80 mb-8 font-light">
              Join {service?.metrics?.totalUsersServed || "5,000+"} businesses that trust us
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                onClick={scrollToPlans}
                whileHover={{ y: -3, boxShadow: "0 20px 40px -12px rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-50 transition-all duration-300 shadow-xl group ${FOCUS_RING}`}
              >
                <FiShoppingCart className="text-sm" />
                View Plans
                <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
              </motion.button>
              <motion.a
                href="/contact"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2.5 px-7 py-3.5 bg-white/10 text-white rounded-xl text-sm font-medium border border-white/25 hover:bg-white/20 transition-all duration-300 group backdrop-blur-sm ${FOCUS_RING}`}
              >
                <FiMessageCircle className="text-sm" />
                Talk to Expert
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile sticky purchase bar */}
      <AnimatePresence>
        {isSidebarSticky && hasPlans && !isProcessing && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-[0_-8px_30px_-8px_rgba(0,0,0,0.08)] px-4 py-3 flex items-center justify-between gap-3"
            style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom, 0px))" }}
          >
            <div>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">Starting from</p>
              <p className="text-base font-bold text-slate-900">
                ₹{plans?.basic?.finalPrice || plans?.basic?.price || 499}
                <span className="text-[11px] font-medium text-slate-400">/mo</span>
              </p>
            </div>
            <button
              onClick={scrollToPlans}
              className={`inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-blue-600/20 ${FOCUS_RING}`}
            >
              Get Started
              <FiArrowRight className="text-sm" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Processing Overlay */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl p-8 text-center max-w-sm mx-4 shadow-2xl"
            >
              <div className="w-20 h-20 mx-auto mb-5 relative">
                <div className="w-20 h-20 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <FiShoppingCart className="text-blue-600 text-2xl" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1.5">
                Processing Payment
              </h3>
              <p className="text-sm text-slate-500">
                Please don't close this window
              </p>
              <div className="mt-4 flex justify-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse delay-150" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse delay-300" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceDetails;