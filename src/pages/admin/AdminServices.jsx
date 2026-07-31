// src/pages/admin/AdminServices.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiEdit, 
  FiTrash2, 
  FiEye, 
  FiRefreshCw,
  FiCheck,
  FiPlus, 
  FiSearch,
  FiStar,
  FiTrendingUp,
  FiAward,
  FiLink,
  FiCalendar,
  FiUsers,
  FiCheckCircle,
  FiXCircle,
  FiCopy,
  FiEyeOff,
  FiGrid,
  FiList,
  FiFilter,
  FiChevronDown,
  FiChevronUp,
  FiMoreVertical,
  FiClock,
  FiDollarSign,
  FiBookOpen,
  FiFolder,
  FiTag,
  FiMessageSquare,
  FiHeart,
  FiZap,
  FiFile,
  FiSave,
  FiX,
  FiPlusCircle,
  FiMinusCircle,
  FiAlertCircle,
  FiInfo,
  FiClipboard,
  FiFileText,
  FiUser,
  FiMapPin,
  FiBriefcase,
  FiShield,
  FiCamera,
  FiDollarSign as FiDollarIcon,
  FiTrendingUp as FiTrendIcon,
  FiUsers as FiUsersIcon,
  FiSettings,
  FiToggleLeft,
  FiToggleRight,
  FiArrowUp,
  FiArrowDown,
} from 'react-icons/fi';

import { LuBuilding, LuMenu } from 'react-icons/lu';

import { Link } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import DeleteModal from '../../components/admin/DeleteModal';
import { adminApi } from '../../api/adminApi';
import { serviceApi } from '../../api/serviceApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// DOCUMENT TYPE CONFIGURATION (Base Config)
// ==========================================================

export const DOC_TYPE_CONFIG = {
  aadhar_card: {
    label: 'Aadhar Card',
    icon: FiUser,
    description: 'Clear copy of Aadhar card (front & back)',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name', 'email', 'phone', 'role', 'dateOfBirth'],
  },
  pan_card: {
    label: 'PAN Card',
    icon: FiFileText,
    description: 'Clear copy of PAN card',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name', 'pan'],
  },
  passport: {
    label: 'Passport',
    icon: FiUser,
    description: 'Copy of passport (first and last page)',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name', 'passportNumber'],
  },
  voter_id: {
    label: 'Voter ID',
    icon: FiUser,
    description: 'Clear copy of Voter ID card',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name', 'voterId'],
  },
  driving_license: {
    label: 'Driving License',
    icon: FiUser,
    description: 'Clear copy of Driving License',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name', 'licenseNumber'],
  },
  national_id: {
    label: 'National ID',
    icon: FiUser,
    description: 'National identity card',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name', 'nationalId'],
  },
  address_proof: {
    label: 'Address Proof',
    icon: FiMapPin,
    description: 'Utility bill, rental agreement, or bank statement',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Address Proof',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  utility_bill: {
    label: 'Utility Bill',
    icon: FiFileText,
    description: 'Electricity, water, or gas bill (not older than 3 months)',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Address Proof',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  bank_statement: {
    label: 'Bank Statement',
    icon: FiFileText,
    description: 'Bank statement with address (not older than 3 months)',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Financial',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  rental_agreement: {
    label: 'Rental Agreement',
    icon: FiFileText,
    description: 'Registered rental agreement',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Legal',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  business_license: {
    label: 'Business License',
    icon: FiBriefcase,
    description: 'Business/Trade license certificate',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Business',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  gst_certificate: {
    label: 'GST Certificate',
    icon: FiShield,
    description: 'GST registration certificate',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Tax',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  company_registration: {
    label: 'Company Registration',
    icon: LuBuilding,
    description: 'Company registration certificate',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Business',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  incorporation_certificate: {
    label: 'Incorporation Certificate',
    icon: FiAward,
    description: 'Certificate of Incorporation',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Business',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  memorandum_of_association: {
    label: 'Memorandum of Association',
    icon: FiFile,
    description: 'MOA document',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Legal',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  articles_of_association: {
    label: 'Articles of Association',
    icon: FiFile,
    description: 'AOA document',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Legal',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  partnership_deed: {
    label: 'Partnership Deed',
    icon: FiFile,
    description: 'Partnership deed document',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Legal',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'partner',
    personFields: ['name', 'email', 'phone', 'role'],
  },
  income_tax_return: {
    label: 'Income Tax Return',
    icon: FiDollarIcon,
    description: 'Latest ITR filed',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Tax',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  financial_statement: {
    label: 'Financial Statement',
    icon: FiTrendIcon,
    description: 'Audited financial statements',
    acceptedFormats: ['.pdf', '.xls', '.xlsx'],
    maxSize: 10,
    category: 'Financial',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  audit_report: {
    label: 'Audit Report',
    icon: FiFile,
    description: 'Audit report document',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Financial',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  offer_letter: {
    label: 'Offer Letter',
    icon: FiFile,
    description: 'Employment offer letter',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Employment',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  employment_contract: {
    label: 'Employment Contract',
    icon: FiFile,
    description: 'Employment contract/agreement',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Employment',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  salary_slip: {
    label: 'Salary Slip',
    icon: FiDollarIcon,
    description: 'Latest salary slip',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Employment',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  experience_certificate: {
    label: 'Experience Certificate',
    icon: FiAward,
    description: 'Work experience certificate',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Employment',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  degree_certificate: {
    label: 'Degree Certificate',
    icon: FiAward,
    description: 'Educational degree certificate',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Education',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  transcript: {
    label: 'Transcript',
    icon: FiFile,
    description: 'Academic transcripts/marksheets',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Education',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  professional_certification: {
    label: 'Professional Certification',
    icon: FiAward,
    description: 'Professional certification document',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Education',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  service_application: {
    label: 'Service Application',
    icon: FiFile,
    description: 'Service application form',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Application',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  project_proposal: {
    label: 'Project Proposal',
    icon: FiFile,
    description: 'Project proposal document',
    acceptedFormats: ['.pdf'],
    maxSize: 10,
    category: 'Project',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  requirement_document: {
    label: 'Requirement Document',
    icon: FiFile,
    description: 'Detailed requirement document',
    acceptedFormats: ['.pdf'],
    maxSize: 10,
    category: 'Project',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  testimonial: {
    label: 'Testimonial',
    icon: FiFile,
    description: 'Client testimonial/reference',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Reference',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  consent_form: {
    label: 'Consent Form',
    icon: FiFile,
    description: 'Signed consent form',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Legal',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  passport_photo: {
    label: 'Passport Size Photo',
    icon: FiCamera,
    description: 'Recent passport size photo (2x2 inch)',
    acceptedFormats: ['.jpg', '.jpeg', '.png'],
    maxSize: 2,
    category: 'Identity Proof',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  profile_photo: {
    label: 'Profile Photo',
    icon: FiUser,
    description: 'Recent profile photo',
    acceptedFormats: ['.jpg', '.jpeg', '.png'],
    maxSize: 2,
    category: 'Identity Proof',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  identity_proof: {
    label: 'Identity Proof',
    icon: FiUser,
    description: 'Any valid government ID proof',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    category: 'Identity Proof',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
  family_declaration: {
    label: 'Family Declaration',
    icon: FiUsersIcon,
    description: 'Family member declaration form',
    acceptedFormats: ['.pdf'],
    maxSize: 5,
    category: 'Personal',
    isMultiInstance: true,
    defaultCount: 1,
    maxCount: 10,
    minCount: 1,
    instanceNaming: 'family',
    personFields: ['name', 'relationship', 'age', 'occupation'],
  },
  other: {
    label: 'Other Document',
    icon: FiFile,
    description: 'Any other supporting document',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
    maxSize: 10,
    category: 'Other',
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
  },
};

// Get unique categories from DOC_TYPE_CONFIG
const getDocCategories = () => {
  const categories = new Set();
  Object.values(DOC_TYPE_CONFIG).forEach(doc => {
    if (doc.category) categories.add(doc.category);
  });
  return ['all', ...Array.from(categories)];
};

// ==========================================================
// ✅ FIXED HELPERS
// ==========================================================

const getDocInfo = (docKey) => {
  // Case 1: docKey is a saved/customized document object
  if (docKey && typeof docKey === 'object') {
    const docType = docKey.docType || docKey.documentKey || docKey.key;
    const baseConfig = docType ? DOC_TYPE_CONFIG[docType] : null;

    const fallbackLabel = docType
      ? docType.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
      : 'Custom Document';

    return {
      label: docKey.label ?? baseConfig?.label ?? fallbackLabel,
      icon: baseConfig?.icon || FiFile,
      description: docKey.description ?? baseConfig?.description ?? 'Custom document',
      category: docKey.category ?? baseConfig?.category ?? 'Other',
      acceptedFormats: docKey.acceptedFormats ?? baseConfig?.acceptedFormats ?? ['.pdf', '.jpg', '.jpeg', '.png'],
      maxSize: docKey.maxSize ?? baseConfig?.maxSize ?? 5,
      isMultiInstance: typeof docKey.isMultiInstance === 'boolean'
        ? docKey.isMultiInstance
        : (baseConfig?.isMultiInstance || false),
      defaultCount: docKey.defaultCount ?? baseConfig?.defaultCount ?? 1,
      maxCount: docKey.maxCount ?? baseConfig?.maxCount ?? 1,
      minCount: docKey.minCount ?? baseConfig?.minCount ?? 1,
      instanceNaming: docKey.instanceNaming ?? baseConfig?.instanceNaming ?? 'director',
      personFields: docKey.personFields ?? baseConfig?.personFields ?? ['name'],
    };
  }

  // Case 2: docKey is a plain string
  if (typeof docKey === 'string') {
    return DOC_TYPE_CONFIG[docKey] || {
      label: docKey.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' '),
      icon: FiFile,
      description: 'Custom document',
      category: 'Other',
      acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
      maxSize: 5,
      isMultiInstance: false,
      defaultCount: 1,
      maxCount: 1,
      minCount: 1,
      instanceNaming: 'director',
      personFields: ['name'],
    };
  }

  // Fallback
  return {
    label: 'Unknown Document',
    icon: FiFile,
    description: 'Unknown document',
    category: 'Other',
    acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: 5,
    isMultiInstance: false,
    defaultCount: 1,
    maxCount: 1,
    minCount: 1,
    instanceNaming: 'director',
    personFields: ['name'],
  };
};

const getDocKey = (doc) => {
  if (typeof doc === 'string') return doc;
  if (doc && typeof doc === 'object') {
    return doc.docType || doc.documentKey || doc.key || null;
  }
  return null;
};

const isMultiInstanceDoc = (doc) => {
  return getDocInfo(doc).isMultiInstance || false;
};

const getInstanceLabel = (doc, index) => {
  const config = getDocInfo(doc);
  if (!config || !config.isMultiInstance) return null;

  const roleMap = {
    director: 'Director',
    proprietor: 'Proprietor',
    partner: 'Partner',
    member: 'Member',
    family: 'Family Member',
    custom: 'Person',
  };
  const role = roleMap[config.instanceNaming] || 'Person';
  return `${role} ${index} ${config.label}`;
};

// ==========================================================
// STATUS CONFIG
// ==========================================================

const STATUS_CONFIG = {
  active: {
    label: 'Active',
    icon: FiCheckCircle,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200'
  },
  inactive: {
    label: 'Inactive',
    icon: FiXCircle,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200'
  },
  deleted: {
    label: 'Deleted',
    icon: FiEyeOff,
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-200'
  }
};

// ==========================================================
// INSTANCE NAMING OPTIONS
// ==========================================================

const INSTANCE_NAMING_OPTIONS = [
  { value: 'director', label: 'Director' },
  { value: 'proprietor', label: 'Proprietor' },
  { value: 'partner', label: 'Partner' },
  { value: 'member', label: 'Member' },
  { value: 'family', label: 'Family Member' },
  { value: 'custom', label: 'Custom' },
];

const PERSON_FIELDS_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'role', label: 'Role' },
  { value: 'dateOfBirth', label: 'Date of Birth' },
  { value: 'pan', label: 'PAN Number' },
  { value: 'aadhar', label: 'Aadhar Number' },
  { value: 'passportNumber', label: 'Passport Number' },
  { value: 'voterId', label: 'Voter ID' },
  { value: 'licenseNumber', label: 'License Number' },
  { value: 'nationalId', label: 'National ID' },
  { value: 'relationship', label: 'Relationship' },
  { value: 'age', label: 'Age' },
  { value: 'occupation', label: 'Occupation' },
  { value: 'address', label: 'Address' },
  { value: 'accountNumber', label: 'Account Number' },
  { value: 'financialYear', label: 'Financial Year' },
];

// ==========================================================
// DOCUMENT CONFIG EDITOR MODAL
// ==========================================================

const DocumentConfigEditor = ({
  docKey,
  docConfig,
  onSave,
  onClose,
  onDelete,
}) => {
  const [config, setConfig] = useState({
    label: docConfig?.label || '',
    description: docConfig?.description || '',
    isMultiInstance: docConfig?.isMultiInstance || false,
    defaultCount: docConfig?.defaultCount || 1,
    maxCount: docConfig?.maxCount || 10,
    minCount: docConfig?.minCount || 1,
    instanceNaming: docConfig?.instanceNaming || 'director',
    personFields: docConfig?.personFields || ['name', 'role'],
    acceptedFormats: docConfig?.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
    maxSize: docConfig?.maxSize || 5,
    category: docConfig?.category || 'Other',
    instanceLabelTemplate: docConfig?.instanceLabelTemplate || "{{role}} {{index}} {{docLabel}}",
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleToggleMultiInstance = () => {
    const newValue = !config.isMultiInstance;
    setConfig(prev => ({
      ...prev,
      isMultiInstance: newValue,
      ...(newValue === false && {
        defaultCount: 1,
        maxCount: 1,
        minCount: 1,
        instanceNaming: 'director',
        personFields: ['name', 'role'],
        instanceLabelTemplate: "{{role}} {{index}} {{docLabel}}",
      }),
      ...(newValue === true && {
        defaultCount: 1,
        maxCount: 10,
        minCount: 1,
        instanceNaming: 'director',
        personFields: ['name', 'role', 'email', 'phone'],
        instanceLabelTemplate: "{{role}} {{index}} {{docLabel}}",
      }),
    }));
  };

  const handleFieldToggle = (field) => {
    setConfig(prev => ({
      ...prev,
      personFields: prev.personFields.includes(field)
        ? prev.personFields.filter(f => f !== field)
        : [...prev.personFields, field],
    }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await onSave(docKey, config);
      showToast.success('Document configuration updated successfully');
      onClose();
    } catch (error) {
      console.error('Error saving config:', error);
      showToast.error('Failed to update document configuration');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <FiSettings className="text-white text-lg" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Configure Document: {config.label || docKey}
              </h2>
              <p className="text-sm text-slate-500">
                Customize document settings and multi-instance configuration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Document Label
                </label>
                <input
                  type="text"
                  value={config.label}
                  onChange={(e) => setConfig(prev => ({ ...prev, label: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Category
                </label>
                <input
                  type="text"
                  value={config.category}
                  onChange={(e) => setConfig(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">
                Description
              </label>
              <input
                type="text"
                value={config.description}
                onChange={(e) => setConfig(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Brief description of this document"
              />
            </div>

            {/* File Settings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Accepted Formats
                </label>
                <input
                  type="text"
                  value={config.acceptedFormats.join(', ')}
                  onChange={(e) => setConfig(prev => ({
                    ...prev,
                    acceptedFormats: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                  }))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder=".pdf, .jpg, .png"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Max File Size (MB)
                </label>
                <input
                  type="number"
                  value={config.maxSize}
                  onChange={(e) => setConfig(prev => ({ ...prev, maxSize: parseInt(e.target.value) || 5 }))}
                  min={0.5}
                  max={50}
                  step={0.5}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Multi-Instance Toggle */}
            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FiUsers className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700">Multi-Instance Support</h4>
                    <p className="text-xs text-slate-500">
                      Allow multiple instances of this document (e.g., Director 1, Director 2)
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleToggleMultiInstance}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all"
                >
                  {config.isMultiInstance ? (
                    <FiToggleRight className="w-8 h-8 text-blue-600" />
                  ) : (
                    <FiToggleLeft className="w-8 h-8 text-slate-400" />
                  )}
                  <span className="text-xs font-medium text-slate-600">
                    {config.isMultiInstance ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>

              {config.isMultiInstance && (
                <div className="mt-4 space-y-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Default Count
                      </label>
                      <input
                        type="number"
                        value={config.defaultCount}
                        onChange={(e) => setConfig(prev => ({ ...prev, defaultCount: parseInt(e.target.value) || 1 }))}
                        min={config.minCount || 1}
                        max={config.maxCount || 10}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Min Count
                      </label>
                      <input
                        type="number"
                        value={config.minCount}
                        onChange={(e) => setConfig(prev => ({ ...prev, minCount: parseInt(e.target.value) || 1 }))}
                        min={0}
                        max={config.maxCount || 10}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Max Count
                      </label>
                      <input
                        type="number"
                        value={config.maxCount}
                        onChange={(e) => setConfig(prev => ({ ...prev, maxCount: parseInt(e.target.value) || 10 }))}
                        min={config.minCount || 1}
                        max={100}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Instance Naming
                      </label>
                      <select
                        value={config.instanceNaming}
                        onChange={(e) => setConfig(prev => ({ ...prev, instanceNaming: e.target.value }))}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {INSTANCE_NAMING_OPTIONS.map(opt => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1">
                        Instance Label Template
                      </label>
                      <input
                        type="text"
                        value={config.instanceLabelTemplate || "{{role}} {{index}} {{docLabel}}"}
                        onChange={(e) => setConfig(prev => ({ ...prev, instanceLabelTemplate: e.target.value }))}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="{{role}} {{index}} {{docLabel}}"
                      />
                      <p className="text-[10px] text-slate-400 mt-1">
                        Available: {'{{role}}'}, {'{{index}}'}, {'{{docLabel}}'}
                      </p>
                    </div>
                  </div>

                  {/* Person Fields */}
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-2">
                      Person Fields (select fields to collect per instance)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {PERSON_FIELDS_OPTIONS.map(opt => (
                        <button
                          key={opt.value}
                          onClick={() => handleFieldToggle(opt.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            config.personFields.includes(opt.value)
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {config.personFields.includes(opt.value) && (
                            <FiCheck className="inline w-3 h-3 mr-1" />
                          )}
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    {config.personFields.length === 0 && (
                      <p className="text-xs text-amber-600 mt-2">
                        ⚠️ No fields selected. Users won't be asked for any person details.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {!config.isMultiInstance && (
                <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500 flex items-center gap-2">
                    <FiInfo className="w-4 h-4 text-slate-400" />
                    This document is configured as a <strong>single instance</strong> document. 
                    Users will upload only one file.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-slate-200 bg-slate-50">
          <button
            onClick={onDelete}
            className="px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg text-sm font-medium transition-all"
          >
            <FiTrash2 className="inline w-4 h-4 mr-2" />
            Remove Document
          </button>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              {isSaving ? (
                <FiRefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <FiSave className="w-4 h-4" />
                  Save Configuration
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// ==========================================================
// DOCUMENT MODAL CONTENT
// ==========================================================

const DocumentModalContent = ({
  serviceDocs,
  docLoading,
  docSaving,
  selectedDoc,
  customDocLabel,
  docSearchTerm,
  docCategoryFilter,
  docFormatFilter,
  docCategories,
  availableDocs,
  onRemoveDocument,
  onAddDocument,
  onSelectDoc,
  onCustomDocChange,
  onSearchChange,
  onCategoryChange,
  onFormatChange,
  onSaveAll,
  onClose,
  onEditConfig,
}) => {
  return (
    <div
      className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]"
      style={{ fontFamily: 'inherit' }}
    >
      {docLoading ? (
        <div className="flex items-center justify-center py-12">
          <FiRefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
        </div>
      ) : (
        <div className="space-y-6" style={{ fontFamily: 'inherit' }}>
          {/* Current Documents */}
          <div style={{ fontFamily: 'inherit' }}>
            <h3 
              className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"
              style={{ fontFamily: 'inherit' }}
            >
              <FiFileText className="text-blue-500" />
              Required Documents ({serviceDocs.length})
            </h3>
            {serviceDocs.length === 0 ? (
              <div 
                className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200"
                style={{ fontFamily: 'inherit' }}
              >
                <FiFile className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-400" style={{ fontFamily: 'inherit' }}>No documents added yet</p>
                <p className="text-xs text-slate-400" style={{ fontFamily: 'inherit' }}>Add documents from the list below</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {serviceDocs.map((doc, index) => {
                  const docKey = getDocKey(doc);
                  const docInfo = getDocInfo(doc);
                  const Icon = docInfo.icon;
                  const isMulti = docInfo.isMultiInstance;
                  
                  return (
                    <motion.div
                      key={docKey || index}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center justify-between p-3 bg-gradient-to-r from-emerald-50/50 to-teal-50/50 border border-emerald-200/50 rounded-xl group hover:shadow-sm transition-shadow"
                      style={{ fontFamily: 'inherit' }}
                    >
                      <div className="flex items-center gap-3 min-w-0" style={{ fontFamily: 'inherit' }}>
                        <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-emerald-600" />
                        </div>
                        <div className="min-w-0" style={{ fontFamily: 'inherit' }}>
                          <div className="flex items-center gap-2" style={{ fontFamily: 'inherit' }}>
                            <p 
                              className="text-sm font-medium text-slate-700 truncate"
                              style={{ fontFamily: 'inherit' }}
                            >
                              {docInfo.label}
                            </p>
                            {isMulti && (
                              <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full flex-shrink-0">
                                Multi
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2" style={{ fontFamily: 'inherit' }}>
                            <p 
                              className="text-[10px] text-slate-400 truncate"
                              style={{ fontFamily: 'inherit' }}
                            >
                              {docInfo.category || 'Other'}
                            </p>
                            <span className="text-[10px] text-slate-300">•</span>
                            <p 
                              className="text-[10px] text-slate-400 truncate"
                              style={{ fontFamily: 'inherit' }}
                            >
                              {docInfo.acceptedFormats?.join(', ') || 'Any format'}
                            </p>
                          </div>
                          {isMulti && (
                            <p className="text-[10px] text-emerald-500 font-medium">
                              {docInfo.defaultCount} default • Max: {docInfo.maxCount} {docInfo.instanceNaming}s
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => onEditConfig(docKey, docInfo)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                          title="Configure Document"
                        >
                          <FiSettings className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onRemoveDocument(docKey)}
                          disabled={docSaving}
                          className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50"
                          title="Remove document"
                        >
                          <FiMinusCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Add Document */}
          <div className="pt-4 border-t border-slate-200" style={{ fontFamily: 'inherit' }}>
            <h3 
              className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"
              style={{ fontFamily: 'inherit' }}
            >
              <FiPlusCircle className="text-emerald-500" />
              Add Document
            </h3>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4" style={{ fontFamily: 'inherit' }}>
              <div className="relative flex-1" style={{ fontFamily: 'inherit' }}>
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  value={docSearchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  style={{ fontFamily: 'inherit' }}
                />
              </div>
              <select
                value={docCategoryFilter}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: 'inherit' }}
              >
                {docCategories.map((cat) => (
                  <option key={cat} value={cat} style={{ fontFamily: 'inherit' }}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
              <select
                value={docFormatFilter}
                onChange={(e) => onFormatChange(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                style={{ fontFamily: 'inherit' }}
              >
                <option value="all" style={{ fontFamily: 'inherit' }}>All Formats</option>
                <option value="pdf" style={{ fontFamily: 'inherit' }}>PDF</option>
                <option value="jpg" style={{ fontFamily: 'inherit' }}>JPG/JPEG</option>
                <option value="png" style={{ fontFamily: 'inherit' }}>PNG</option>
                <option value="doc" style={{ fontFamily: 'inherit' }}>DOC/DOCX</option>
                <option value="xls" style={{ fontFamily: 'inherit' }}>XLS/XLSX</option>
              </select>
            </div>

            <div 
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto p-1"
              style={{ fontFamily: 'inherit' }}
            >
              {availableDocs.length === 0 ? (
                <div 
                  className="col-span-2 text-center py-4 text-sm text-slate-400"
                  style={{ fontFamily: 'inherit' }}
                >
                  No available documents to add
                </div>
              ) : (
                availableDocs.map((docKey) => {
                  const docInfo = getDocInfo(docKey);
                  const Icon = docInfo.icon;
                  const isMulti = docInfo.isMultiInstance;
                  
                  return (
                    <button
                      key={docKey}
                      onClick={() => onSelectDoc(docKey)}
                      className={`flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                        selectedDoc === docKey
                          ? 'border-blue-500 bg-blue-50 shadow-sm'
                          : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
                      }`}
                      style={{ fontFamily: 'inherit' }}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        selectedDoc === docKey
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1" style={{ fontFamily: 'inherit' }}>
                        <p 
                          className="text-sm font-medium text-slate-700 truncate"
                          style={{ fontFamily: 'inherit' }}
                        >
                          {docInfo.label}
                          {isMulti && (
                            <span className="ml-1.5 text-[9px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                              Multi
                            </span>
                          )}
                        </p>
                        <p 
                          className="text-[10px] text-slate-400 truncate"
                          style={{ fontFamily: 'inherit' }}
                        >
                          {docInfo.category} • {docInfo.acceptedFormats?.join(', ') || 'Any'}
                          {isMulti && ` • ${docInfo.defaultCount} default`}
                        </p>
                      </div>
                      {selectedDoc === docKey && (
                        <FiCheckCircle className="w-4 h-4 text-blue-500 ml-auto flex-shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Custom Document Input */}
            <div className="mt-4" style={{ fontFamily: 'inherit' }}>
              <div className="flex gap-3" style={{ fontFamily: 'inherit' }}>
                <div className="flex-1" style={{ fontFamily: 'inherit' }}>
                  <input
                    type="text"
                    placeholder="Or enter custom document name..."
                    value={customDocLabel}
                    onChange={(e) => onCustomDocChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    style={{ fontFamily: 'inherit' }}
                  />
                </div>
                <button
                  onClick={onAddDocument}
                  disabled={docSaving || (!selectedDoc && !customDocLabel)}
                  className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-emerald-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  style={{ fontFamily: 'inherit' }}
                >
                  {docSaving ? (
                    <FiRefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <FiPlus className="w-4 h-4" />
                      Add
                    </>
                  )}
                </button>
              </div>
              {selectedDoc && (
                <p 
                  className="text-xs text-emerald-600 mt-1.5 flex items-center gap-1"
                  style={{ fontFamily: 'inherit' }}
                >
                  <FiCheck className="w-3 h-3" />
                  Selected: {getDocInfo(selectedDoc).label}
                  {getDocInfo(selectedDoc).isMultiInstance && (
                    <span className="text-emerald-500 font-medium">
                      (Multi-instance)
                    </span>
                  )}
                </p>
              )}
              {customDocLabel && !selectedDoc && (
                <p 
                  className="text-xs text-blue-600 mt-1.5 flex items-center gap-1"
                  style={{ fontFamily: 'inherit' }}
                >
                  <FiInfo className="w-3 h-3" />
                  Custom document: {customDocLabel}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [categoriesWithOrder, setCategoriesWithOrder] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ status: '', category: '' });
  const [selectedService, setSelectedService] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [showPermanentDeleteModal, setShowPermanentDeleteModal] = useState(false);
  const [showDocModal, setShowDocModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedIds, setSelectedIds] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
  
  // Document management state
  const [serviceDocs, setServiceDocs] = useState([]);
  const [docLoading, setDocLoading] = useState(false);
  const [docSaving, setDocSaving] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState('');
  const [customDocLabel, setCustomDocLabel] = useState('');
  const [docSearchTerm, setDocSearchTerm] = useState('');
  const [docCategoryFilter, setDocCategoryFilter] = useState('all');
  const [docFormatFilter, setDocFormatFilter] = useState('all');

  // Config Editor State
  const [showConfigEditor, setShowConfigEditor] = useState(false);
  const [editingDocKey, setEditingDocKey] = useState(null);
  const [editingDocConfig, setEditingDocConfig] = useState(null);

  useEffect(() => {
    fetchServices();
    fetchCategories();
    fetchCategoriesWithOrder();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getServices({ limit: 100 });
      
      let servicesData = [];
      if (response?.data?.data) {
        servicesData = response.data.data;
      } else if (response?.data) {
        servicesData = response.data;
      } else if (Array.isArray(response)) {
        servicesData = response;
      }
      
      setServices(servicesData || []);
      setSelectedIds([]);
    } catch (error) {
      console.error('Error fetching services:', error);
      showToast.error('Failed to fetch services');
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await adminApi.getServiceCategories();
      
      let categoriesData = [];
      if (response?.data?.data) {
        categoriesData = response.data.data;
      } else if (response?.data) {
        categoriesData = response.data;
      } else if (Array.isArray(response)) {
        categoriesData = response;
      }
      
      setCategories(categoriesData || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([]);
    }
  };

  const fetchCategoriesWithOrder = async () => {
    try {
      const response = await serviceApi.getCategoriesWithOrder();
      if (response?.data?.success) {
        setCategoriesWithOrder(response.data.data || []);
      }
    } catch (error) {
      console.error('Error fetching categories with order:', error);
    }
  };

  // ==========================================================
  // ORDER MANAGEMENT FUNCTIONS (FULLY WORKING)
  // ==========================================================

  const openOrderModal = () => {
    setShowOrderModal(true);
  };

  const handleReorderCategories = async (newOrder) => {
    try {
      setOrderLoading(true);
      const categories = newOrder.map((cat, index) => ({
        category: cat._id,
        order: index + 1,
      }));
      
      await serviceApi.updateCategoryOrder(categories);
      showToast.success('Category order updated successfully');
      await fetchCategoriesWithOrder();
      await fetchServices();
    } catch (error) {
      console.error('Error updating category order:', error);
      showToast.error('Failed to update category order');
    } finally {
      setOrderLoading(false);
    }
  };

  const handleReorderServicesInCategory = async (category, serviceOrders) => {
    try {
      setOrderLoading(true);
      await serviceApi.reorderServicesInCategory(category, serviceOrders);
      showToast.success('Service order updated successfully');
      await fetchServices();
      await fetchCategoriesWithOrder();
    } catch (error) {
      console.error('Error updating service order:', error);
      showToast.error('Failed to update service order');
    } finally {
      setOrderLoading(false);
    }
  };

  // Move a category up (-1) or down (+1) in the local list
  const moveCategory = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= categoriesWithOrder.length) return;

    setCategoriesWithOrder((prev) => {
      const items = Array.from(prev);
      const [moved] = items.splice(index, 1);
      items.splice(newIndex, 0, moved);
      return items;
    });
  };

  // Move a service up (-1) or down (+1) within its category
  const moveServiceInCategory = (categoryId, index, direction) => {
    setCategoriesWithOrder((prev) =>
      prev.map((c) => {
        if (c._id !== categoryId) return c;

        const services = Array.from(c.services || []);
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= services.length) return c;

        const [moved] = services.splice(index, 1);
        services.splice(newIndex, 0, moved);

        return { ...c, services };
      })
    );
  };

  // Save all changes (categories + services) - THIS IS THE KEY FUNCTION
  const saveAllOrders = async () => {
    try {
      setOrderLoading(true);
      
      // 1. Save category orders
      const categoryOrders = categoriesWithOrder.map((cat, idx) => ({
        category: cat._id,
        order: idx + 1,
      }));
      await serviceApi.updateCategoryOrder(categoryOrders);
      
      // 2. Save service orders for each category
      const savePromises = categoriesWithOrder.map(async (category) => {
        const serviceOrders = (category.services || []).map((service, index) => ({
          _id: service._id,
          order: index + 1,
        }));
        
        if (serviceOrders.length > 0) {
          await serviceApi.reorderServicesInCategory(category._id, serviceOrders);
          return { category: category._id, success: true, count: serviceOrders.length };
        }
        return { category: category._id, success: true, count: 0 };
      });
      
      const results = await Promise.all(savePromises);
      const totalServicesUpdated = results.reduce((acc, r) => acc + r.count, 0);
      
      showToast.success(`Orders saved: ${categoriesWithOrder.length} categories, ${totalServicesUpdated} services`);
      await fetchServices();
      await fetchCategoriesWithOrder();
      setShowOrderModal(false);
    } catch (error) {
      console.error('Error saving all orders:', error);
      showToast.error('Failed to save all orders');
    } finally {
      setOrderLoading(false);
    }
  };

  // ==========================================================
  // DOCUMENT MANAGEMENT FUNCTIONS
  // ==========================================================

  const fetchServiceDocs = async (serviceId) => {
    try {
      setDocLoading(true);
      const response = await serviceApi.getRequiredDocs(serviceId);
      
      if (response.data.success) {
        const docs = response.data.data.requiredDocs || [];
        setServiceDocs(docs);
        setSelectedDoc('');
        setCustomDocLabel('');
        setDocSearchTerm('');
        setDocCategoryFilter('all');
        setDocFormatFilter('all');
      } else {
        setServiceDocs([]);
        showToast.error(response.data.message || 'Failed to fetch documents');
      }
    } catch (error) {
      console.error('Error fetching documents:', error);
      if (error.response?.status === 401) {
        showToast.error('Session expired. Please login again.');
      } else {
        showToast.error('Failed to fetch documents');
      }
      setServiceDocs([]);
    } finally {
      setDocLoading(false);
    }
  };

  const openDocModal = async (service) => {
    setSelectedService(service);
    setShowDocModal(true);
    await fetchServiceDocs(service._id);
  };

  const handleAddDocument = async () => {
    const docKey = selectedDoc || customDocLabel.toLowerCase().replace(/[^a-z0-9]/g, '_');
    
    if (!docKey) {
      showToast.error('Please select or enter a document name');
      return;
    }

    const exists = serviceDocs.some(doc => {
      const existingKey = getDocKey(doc);
      return existingKey === docKey;
    });

    if (exists) {
      showToast.error('Document already added');
      return;
    }

    try {
      setDocSaving(true);
      
      const docInfo = getDocInfo(docKey);
      let payload = docKey;
      
      if (docInfo.isMultiInstance) {
        payload = {
          docType: docKey,
          label: docInfo.label,
          description: docInfo.description,
          isMultiInstance: true,
          defaultCount: docInfo.defaultCount || 1,
          maxCount: docInfo.maxCount || 10,
          minCount: docInfo.minCount || 1,
          instanceNaming: docInfo.instanceNaming || 'director',
          personFields: docInfo.personFields || ['name', 'role'],
          acceptedFormats: docInfo.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
          maxSize: docInfo.maxSize || 5,
          displayConfig: {
            icon: docInfo.icon?.name || 'FiFile',
            color: 'blue',
            showInChecklist: true,
          },
        };
      }
      
      const response = await serviceApi.addRequiredDoc(selectedService._id, payload);
      
      if (response.data.success) {
        showToast.success('Document added successfully');
        setServiceDocs(response.data.data.requiredDocs || []);
        setSelectedDoc('');
        setCustomDocLabel('');
        updateServiceDocCount(selectedService._id, response.data.data.count);
      } else {
        showToast.error(response.data.message || 'Failed to add document');
      }
    } catch (error) {
      console.error('Error adding document:', error);
      showToast.error('Failed to add document');
    } finally {
      setDocSaving(false);
    }
  };

  const handleRemoveDocument = async (docKey) => {
    try {
      setDocSaving(true);
      const response = await serviceApi.removeRequiredDoc(selectedService._id, docKey);
      
      if (response.data.success) {
        showToast.success('Document removed successfully');
        setServiceDocs(response.data.data.requiredDocs || []);
        updateServiceDocCount(selectedService._id, response.data.data.count);
      } else {
        showToast.error(response.data.message || 'Failed to remove document');
      }
    } catch (error) {
      console.error('Error removing document:', error);
      showToast.error('Failed to remove document');
    } finally {
      setDocSaving(false);
    }
  };

  const handleEditConfig = (docKey, docConfig) => {
    setEditingDocKey(docKey);
    setEditingDocConfig(docConfig);
    setShowConfigEditor(true);
  };

  const handleSaveConfig = async (docKey, config) => {
    try {
      const response = await serviceApi.updateRequiredDoc(selectedService._id, docKey, {
        label: config.label,
        description: config.description,
        isMultiInstance: config.isMultiInstance,
        defaultCount: config.defaultCount,
        maxCount: config.maxCount,
        minCount: config.minCount,
        instanceNaming: config.instanceNaming,
        personFields: config.personFields,
        acceptedFormats: config.acceptedFormats,
        maxSize: config.maxSize,
        category: config.category,
      });
      
      if (response.data.success) {
        await fetchServiceDocs(selectedService._id);
        showToast.success('Document configuration updated successfully');
      } else {
        throw new Error(response.data.message || 'Failed to update document');
      }
    } catch (error) {
      console.error('Error updating document config:', error);
      throw error;
    }
  };

  const handleDeleteFromConfig = async (docKey) => {
    setShowConfigEditor(false);
    await handleRemoveDocument(docKey);
  };

  const handleSaveAllDocs = async () => {
    try {
      setDocSaving(true);
      
      const payload = serviceDocs.map(doc => {
        const docKey = getDocKey(doc);
        const docInfo = getDocInfo(doc);
        
        if (docInfo.isMultiInstance) {
          return {
            docType: docKey,
            label: docInfo.label,
            description: docInfo.description,
            isMultiInstance: true,
            defaultCount: docInfo.defaultCount || 1,
            maxCount: docInfo.maxCount || 10,
            minCount: docInfo.minCount || 1,
            instanceNaming: docInfo.instanceNaming || 'director',
            personFields: docInfo.personFields || ['name', 'role'],
            acceptedFormats: docInfo.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
            maxSize: docInfo.maxSize || 5,
            displayConfig: {
              icon: docInfo.icon?.name || 'FiFile',
              color: 'blue',
              showInChecklist: true,
            },
          };
        }
        return docKey;
      });
      
      const response = await serviceApi.updateRequiredDocs(selectedService._id, payload);
      
      if (response.data.success) {
        showToast.success('Documents updated successfully');
        updateServiceDocCount(selectedService._id, response.data.data.count);
      } else {
        showToast.error(response.data.message || 'Failed to update documents');
      }
    } catch (error) {
      console.error('Error saving documents:', error);
      if (error.response?.status === 401) {
        showToast.error('Session expired. Please login again.');
      } else {
        showToast.error('Failed to save documents');
      }
    } finally {
      setDocSaving(false);
    }
  };

  const updateServiceDocCount = (serviceId, count) => {
    setServices(prev => 
      prev.map(s => 
        s._id === serviceId 
          ? { ...s, requiredDocs: Array(count).fill('placeholder') }
          : s
      )
    );
  };

  // Get available docs
  const getAvailableDocs = () => {
    const allDocKeys = Object.keys(DOC_TYPE_CONFIG);
    const addedKeys = serviceDocs.map(doc => getDocKey(doc)).filter(Boolean);
    return allDocKeys.filter(key => !addedKeys.includes(key));
  };

  const getFilteredAvailableDocs = () => {
    const available = getAvailableDocs();
    return available.filter(key => {
      const doc = getDocInfo(key);
      const matchesSearch = doc.label.toLowerCase().includes(docSearchTerm.toLowerCase()) ||
                           doc.description.toLowerCase().includes(docSearchTerm.toLowerCase());
      const matchesCategory = docCategoryFilter === 'all' || doc.category === docCategoryFilter;
      const matchesFormat = docFormatFilter === 'all' || 
                           doc.acceptedFormats?.some(f => f.toLowerCase().includes(docFormatFilter.toLowerCase()));
      return matchesSearch && matchesCategory && matchesFormat;
    });
  };

  // ==========================================================
  // CRUD FUNCTIONS
  // ==========================================================

  const handleDelete = async () => {
    try {
      await adminApi.deleteService(selectedService._id);
      showToast.success('Service soft deleted successfully');
      fetchServices();
      setShowDeleteModal(false);
    } catch (error) {
      showToast.error('Failed to delete service');
    }
  };

  const handleRestore = async () => {
    try {
      await adminApi.restoreService(selectedService._id);
      showToast.success('Service restored successfully');
      fetchServices();
      setShowRestoreModal(false);
    } catch (error) {
      showToast.error('Failed to restore service');
    }
  };

  const handlePermanentDelete = async () => {
    try {
      await adminApi.permanentlyDeleteService(selectedService._id);
      showToast.success('Service permanently deleted');
      fetchServices();
      setShowPermanentDeleteModal(false);
    } catch (error) {
      showToast.error('Failed to permanently delete service');
    }
  };

  const handleDuplicate = async (service) => {
    try {
      await adminApi.duplicateService(service._id);
      showToast.success('Service duplicated successfully');
      fetchServices();
    } catch (error) {
      showToast.error('Failed to duplicate service');
    }
  };

  const handleToggleSelect = (serviceId) => {
    setSelectedIds(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleSelectAll = () => {
    const visibleIds = filteredServices.map(s => s._id);
    if (selectedIds.length === visibleIds.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleIds);
    }
  };

  const handleBulkAction = async (action) => {
    if (selectedIds.length === 0) {
      showToast.error('Please select at least one service');
      return;
    }

    try {
      if (action === 'delete') {
        await adminApi.bulkDeleteServices(selectedIds);
        showToast.success('Services deleted successfully');
      } else if (action === 'activate') {
        await adminApi.bulkUpdateServiceStatus(selectedIds, true);
        showToast.success('Services activated successfully');
      } else if (action === 'deactivate') {
        await adminApi.bulkUpdateServiceStatus(selectedIds, false);
        showToast.success('Services deactivated successfully');
      }
      fetchServices();
    } catch (error) {
      showToast.error('Failed to perform bulk action');
    }
  };

  const filteredServices = (services || []).filter(service => {
    const matchesSearch = service.name?.toLowerCase().includes(search.toLowerCase()) ||
                         service.category?.toLowerCase().includes(search.toLowerCase()) ||
                         service.shortDescription?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !filter.status || 
      (filter.status === 'active' ? !service.isDeleted : service.isDeleted);
    const matchesCategory = !filter.category || service.category === filter.category;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatus = (service) => {
    if (service.isDeleted) return 'deleted';
    return service.flags?.isActive !== false ? 'active' : 'inactive';
  };

  const stats = {
    total: services.length,
    active: services.filter(s => !s.isDeleted && s.flags?.isActive !== false).length,
    inactive: services.filter(s => !s.isDeleted && s.flags?.isActive === false).length,
    deleted: services.filter(s => s.isDeleted).length
  };

  const docCategories = getDocCategories();
  const availableDocs = getFilteredAvailableDocs();

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* ==========================================================
            HEADER
        ========================================================== */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiGrid className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Services</h1>
                <p className="text-sm text-slate-500">
                  Manage all services • {filteredServices.length} services
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={openOrderModal}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-600/20 transition-all"
            >
              <LuMenu className="w-4 h-4" />
              Manage Order
            </button>
            <Link
              to="/admin/services/create"
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all"
            >
              <FiPlus className="w-4 h-4" />
              Add New Service
            </Link>
            <button
              onClick={fetchServices}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow"
            >
              <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* ==========================================================
            STATS CARDS
        ========================================================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard
            label="Total"
            value={stats.total}
            icon={FiGrid}
            color="blue"
          />
          <StatCard
            label="Active"
            value={stats.active}
            icon={FiCheckCircle}
            color="emerald"
          />
          <StatCard
            label="Inactive"
            value={stats.inactive}
            icon={FiXCircle}
            color="red"
          />
          <StatCard
            label="Deleted"
            value={stats.deleted}
            icon={FiEyeOff}
            color="slate"
          />
        </div>

        {/* ==========================================================
            FILTERS & ACTIONS
        ========================================================== */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search by name, category or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all ${
                  showFilters 
                    ? 'bg-blue-50 border-blue-200 text-blue-700' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <FiFilter className="w-4 h-4" />
                Filters
                <FiChevronDown className={`w-3 h-3 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>
              <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200/50">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                  title="Grid View"
                >
                  <FiGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'list' 
                      ? 'bg-white text-slate-900 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                  title="List View"
                >
                  <FiList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Advanced Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Status</label>
                    <select
                      value={filter.status}
                      onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    >
                      <option value="">All Status</option>
                      <option value="active">Active</option>
                      <option value="deleted">Deleted</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Category</label>
                    <select
                      value={filter.category}
                      onChange={(e) => setFilter({ ...filter, category: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    >
                      <option value="">All Categories</option>
                      {categories.map((cat) => (
                        <option key={cat.name || cat} value={cat.name || cat}>
                          {cat.name || cat} ({cat.count || 0})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ==========================================================
            BULK ACTIONS BAR
        ========================================================== */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-3 flex items-center justify-between flex-wrap gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-blue-700">
                  {selectedIds.length} service{selectedIds.length > 1 ? 's' : ''} selected
                </span>
                <button
                  onClick={() => setSelectedIds([])}
                  className="text-xs text-blue-500 hover:text-blue-700 font-medium"
                >
                  Clear
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleBulkAction('activate')}
                  className="px-3 py-1.5 bg-emerald-600 text-white text-xs font-medium rounded-lg hover:bg-emerald-700 transition-all"
                >
                  Activate
                </button>
                <button
                  onClick={() => handleBulkAction('deactivate')}
                  className="px-3 py-1.5 bg-amber-600 text-white text-xs font-medium rounded-lg hover:bg-amber-700 transition-all"
                >
                  Deactivate
                </button>
                <button
                  onClick={() => handleBulkAction('delete')}
                  className="px-3 py-1.5 bg-red-600 text-white text-xs font-medium rounded-lg hover:bg-red-700 transition-all"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==========================================================
            SERVICES GRID/LIST
        ========================================================== */}
        {loading ? (
          <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-slate-500 font-medium">Loading Services…</p>
              <p className="text-xs text-slate-400 mt-1">Please wait while fetching services</p>
            </div>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <FiGrid className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">No services found</h3>
            <p className="text-slate-500 mt-1">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearch('');
                setFilter({ status: '', category: '' });
              }}
              className="mt-4 px-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                isSelected={selectedIds.includes(service._id)}
                onToggleSelect={() => handleToggleSelect(service._id)}
                onDelete={() => {
                  setSelectedService(service);
                  setShowDeleteModal(true);
                }}
                onRestore={() => {
                  setSelectedService(service);
                  setShowRestoreModal(true);
                }}
                onDuplicate={() => handleDuplicate(service)}
                onPermanentDelete={() => {
                  setSelectedService(service);
                  setShowPermanentDeleteModal(true);
                }}
                onManageDocs={() => openDocModal(service)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-4 py-3 w-10">
                      <input
                        type="checkbox"
                        checked={selectedIds.length === filteredServices.length && filteredServices.length > 0}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Service</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Documents</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Order</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Created</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredServices.map((service) => (
                    <ServiceRow
                      key={service._id}
                      service={service}
                      isSelected={selectedIds.includes(service._id)}
                      onToggleSelect={() => handleToggleSelect(service._id)}
                      onDelete={() => {
                        setSelectedService(service);
                        setShowDeleteModal(true);
                      }}
                      onRestore={() => {
                        setSelectedService(service);
                        setShowRestoreModal(true);
                      }}
                      onDuplicate={() => handleDuplicate(service)}
                      onPermanentDelete={() => {
                        setSelectedService(service);
                        setShowPermanentDeleteModal(true);
                      }}
                      onManageDocs={() => openDocModal(service)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==========================================================
            ORDER MANAGEMENT MODAL (FULLY WORKING)
        ========================================================== */}
        <AnimatePresence>
          {showOrderModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowOrderModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-purple-50 to-indigo-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-600/20">
                      <LuMenu className="text-white text-lg" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-800">Manage Order</h2>
                      <p className="text-sm text-slate-500">
                        Use the arrow buttons to reorder categories and services
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowOrderModal(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                  {orderLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <FiRefreshCw className="w-8 h-8 text-purple-500 animate-spin" />
                    </div>
                  ) : categoriesWithOrder.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                        <FiFolder className="w-8 h-8 text-slate-300" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-800">No categories found</h3>
                      <p className="text-slate-500 mt-1">Create some services to start organizing</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {categoriesWithOrder.map((category, index) => (
                        <div
                          key={category._id}
                          className="bg-white rounded-xl border border-slate-200 transition-all"
                        >
                          {/* Category Header */}
                          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-slate-50 to-white rounded-t-xl">
                            {/* Up/Down controls for category ordering */}
                            <div className="flex flex-col gap-0.5">
                              <button
                                onClick={() => moveCategory(index, -1)}
                                disabled={index === 0}
                                className="p-1 rounded-md text-slate-400 hover:text-purple-600 hover:bg-purple-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-all"
                                title="Move category up"
                              >
                                <FiArrowUp className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => moveCategory(index, 1)}
                                disabled={index === categoriesWithOrder.length - 1}
                                className="p-1 rounded-md text-slate-400 hover:text-purple-600 hover:bg-purple-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-all"
                                title="Move category down"
                              >
                                <FiArrowDown className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-slate-800">
                                {category._id}
                              </h3>
                              <p className="text-xs text-slate-400">
                                {category.services?.length || 0} services • Order: {index + 1}
                              </p>
                            </div>
                            <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                              {index + 1}
                            </span>
                          </div>

                          {/* Services within Category */}
                          <div className="p-4 pt-2 border-t border-slate-100">
                            <div className="space-y-2">
                              {(category.services || []).length === 0 ? (
                                <p className="text-xs text-slate-400 text-center py-2">
                                  No services in this category
                                </p>
                              ) : (
                                (category.services || []).map((service, idx) => (
                                  <div
                                    key={service._id}
                                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all"
                                  >
                                    {/* Up/Down controls for service ordering */}
                                    <div className="flex flex-col gap-0.5">
                                      <button
                                        onClick={() => moveServiceInCategory(category._id, idx, -1)}
                                        disabled={idx === 0}
                                        className="p-0.5 rounded text-slate-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-all"
                                        title="Move service up"
                                      >
                                        <FiArrowUp className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => moveServiceInCategory(category._id, idx, 1)}
                                        disabled={idx === (category.services || []).length - 1}
                                        className="p-0.5 rounded text-slate-400 hover:text-blue-600 hover:bg-blue-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400 transition-all"
                                        title="Move service down"
                                      >
                                        <FiArrowDown className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                    <img
                                      src={service.thumbnailImage || 'https://placehold.co/40x40?text=No+Image'}
                                      alt={service.name}
                                      className="w-8 h-8 rounded-lg object-cover"
                                      onError={(e) => {
                                        e.target.src = 'https://placehold.co/40x40?text=No+Image';
                                      }}
                                    />
                                    <div className="flex-1">
                                      <p className="text-sm font-medium text-slate-700">
                                        {service.name}
                                      </p>
                                      <p className="text-xs text-slate-400">
                                        Order: {idx + 1}
                                      </p>
                                    </div>
                                    {service.flags?.isPopular && (
                                      <span className="text-[10px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full">
                                        Popular
                                      </span>
                                    )}
                                    {service.flags?.isFeatured && (
                                      <span className="text-[10px] font-medium text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-full">
                                        Featured
                                      </span>
                                    )}
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex items-center justify-between p-6 border-t border-slate-200 bg-slate-50">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <FiInfo className="w-3.5 h-3.5" />
                    <span>Use the up/down arrows to reorder categories and services within a category</span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowOrderModal(false)}
                      className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 font-medium"
                    >
                      Close
                    </button>
                    <button
                      onClick={saveAllOrders}
                      disabled={orderLoading}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-purple-600/20 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {orderLoading ? (
                        <FiRefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <FiSave className="w-4 h-4" />
                          Save All Orders
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==========================================================
            DOCUMENT MANAGEMENT MODAL
        ========================================================== */}
        <AnimatePresence>
          {showDocModal && selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowDocModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
                onClick={(e) => e.stopPropagation()}
                style={{ fontFamily: 'inherit' }}
              >
                {/* Modal Header */}
                <div 
                  className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50"
                  style={{ fontFamily: 'inherit' }}
                >
                  <div className="flex items-center gap-3" style={{ fontFamily: 'inherit' }}>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                      <FiClipboard className="text-white text-lg" />
                    </div>
                    <div style={{ fontFamily: 'inherit' }}>
                      <h2 className="text-lg font-bold text-slate-800" style={{ fontFamily: 'inherit' }}>
                        Manage Documents
                      </h2>
                      <p className="text-sm text-slate-500" style={{ fontFamily: 'inherit' }}>
                        {selectedService.name} • {serviceDocs.length} documents
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowDocModal(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <DocumentModalContent
                  serviceDocs={serviceDocs}
                  docLoading={docLoading}
                  docSaving={docSaving}
                  selectedDoc={selectedDoc}
                  customDocLabel={customDocLabel}
                  docSearchTerm={docSearchTerm}
                  docCategoryFilter={docCategoryFilter}
                  docFormatFilter={docFormatFilter}
                  docCategories={docCategories}
                  availableDocs={availableDocs}
                  onRemoveDocument={handleRemoveDocument}
                  onAddDocument={handleAddDocument}
                  onSelectDoc={(doc) => {
                    setSelectedDoc(doc);
                    setCustomDocLabel('');
                  }}
                  onCustomDocChange={(value) => {
                    setCustomDocLabel(value);
                    if (value) setSelectedDoc('');
                  }}
                  onSearchChange={setDocSearchTerm}
                  onCategoryChange={setDocCategoryFilter}
                  onFormatChange={setDocFormatFilter}
                  onSaveAll={handleSaveAllDocs}
                  onClose={() => setShowDocModal(false)}
                  onEditConfig={handleEditConfig}
                />

                {/* Modal Footer */}
                <div 
                  className="flex items-center justify-between p-6 border-t border-slate-200 bg-slate-50"
                  style={{ fontFamily: 'inherit' }}
                >
                  <div className="flex items-center gap-4" style={{ fontFamily: 'inherit' }}>
                    <p className="text-xs text-slate-400" style={{ fontFamily: 'inherit' }}>
                      {serviceDocs.length} document{serviceDocs.length !== 1 ? 's' : ''} required
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-400" style={{ fontFamily: 'inherit' }}>
                      <FiInfo className="w-3 h-3" />
                      <span style={{ fontFamily: 'inherit' }}>Max size: 10MB</span>
                    </div>
                  </div>
                  <div className="flex gap-3" style={{ fontFamily: 'inherit' }}>
                    <button
                      onClick={() => setShowDocModal(false)}
                      className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 font-medium"
                      style={{ fontFamily: 'inherit' }}
                    >
                      Close
                    </button>
                    <button
                      onClick={handleSaveAllDocs}
                      disabled={docSaving}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      style={{ fontFamily: 'inherit' }}
                    >
                      {docSaving ? (
                        <FiRefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          <FiSave className="w-4 h-4" />
                          Save Changes
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==========================================================
            DOCUMENT CONFIG EDITOR MODAL
        ========================================================== */}
        <AnimatePresence>
          {showConfigEditor && editingDocKey && (
            <DocumentConfigEditor
              docKey={editingDocKey}
              docConfig={editingDocConfig}
              onSave={handleSaveConfig}
              onClose={() => setShowConfigEditor(false)}
              onDelete={() => handleDeleteFromConfig(editingDocKey)}
            />
          )}
        </AnimatePresence>

        {/* ==========================================================
            MODALS
        ========================================================== */}
        <DeleteModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
          title="Soft Delete Service"
          message={`Are you sure you want to soft delete "${selectedService?.name}"? It can be restored later.`}
        />

        <DeleteModal
          isOpen={showRestoreModal}
          onClose={() => setShowRestoreModal(false)}
          onConfirm={handleRestore}
          title="Restore Service"
          message={`Are you sure you want to restore "${selectedService?.name}"?`}
          confirmText="Restore"
          confirmColor="emerald"
        />

        <DeleteModal
          isOpen={showPermanentDeleteModal}
          onClose={() => setShowPermanentDeleteModal(false)}
          onConfirm={handlePermanentDelete}
          title="Permanently Delete Service"
          message={
            <div className="space-y-2">
              <p className="text-slate-700">
                Are you sure you want to permanently delete <strong className="text-red-600">{selectedService?.name}</strong>?
              </p>
              <p className="text-sm text-red-600 font-medium">
                ⚠️ This action cannot be undone. All associated data will be permanently removed.
              </p>
            </div>
          }
          confirmText="Permanently Delete"
          confirmColor="red"
        />
      </div>
    </AdminLayout>
  );
};

// ==========================================================
// STAT CARD COMPONENT
// ==========================================================

const StatCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    slate: 'bg-slate-50 text-slate-600 border-slate-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors[color]} border rounded-xl p-3 text-center transition-all hover:shadow-sm`}
    >
      <div className="flex items-center justify-center gap-1.5">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="text-lg font-bold mt-0.5">{value}</p>
    </motion.div>
  );
};

// ==========================================================
// SERVICE SKELETON
// ==========================================================

const ServiceSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200 p-4 animate-pulse">
    <div className="h-48 bg-slate-200 rounded-xl"></div>
    <div className="mt-4 space-y-3">
      <div className="h-5 bg-slate-200 rounded w-3/4"></div>
      <div className="h-4 bg-slate-200 rounded w-1/2"></div>
      <div className="h-4 bg-slate-200 rounded w-2/3"></div>
      <div className="flex gap-2">
        <div className="h-6 bg-slate-200 rounded w-16"></div>
        <div className="h-6 bg-slate-200 rounded w-16"></div>
      </div>
    </div>
  </div>
);

// ==========================================================
// SERVICE CARD
// ==========================================================

const ServiceCard = ({ 
  service, 
  isSelected, 
  onToggleSelect, 
  onDelete, 
  onRestore, 
  onDuplicate,
  onPermanentDelete,
  onManageDocs
}) => {
  const status = service.isDeleted ? 'deleted' : (service.flags?.isActive !== false ? 'active' : 'inactive');
  const statusConfig = STATUS_CONFIG[status];
  const StatusIcon = statusConfig.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={`bg-white rounded-2xl border transition-all hover:shadow-lg ${
        service.isDeleted ? 'border-red-200 bg-red-50/30' : 'border-slate-200'
      } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
    >
      <div className="relative h-48 rounded-t-2xl overflow-hidden bg-slate-100">
        <img
          src={service.serviceImage || service.thumbnailImage || 'https://placehold.co/400x300?text=No+Image'}
          alt={service.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://placehold.co/400x300?text=No+Image';
          }}
        />
        {service.isDeleted && (
          <div className="absolute inset-0 bg-red-500/20 flex items-center justify-center">
            <span className="px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full">
              Deleted
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 bg-white/90 backdrop-blur-sm"
          />
        </div>
        <div className="absolute top-3 right-3 flex gap-1.5">
          {service.flags?.isPopular && (
            <span className="px-2 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <FiStar className="w-3 h-3" />
              Popular
            </span>
          )}
          {service.flags?.isFeatured && (
            <span className="px-2 py-1 bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <FiTrendingUp className="w-3 h-3" />
              Featured
            </span>
          )}
          {service.flags?.isNew && (
            <span className="px-2 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <FiZap className="w-3 h-3" />
              New
            </span>
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className="inline-block text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full mb-2">
              {service.category || 'Uncategorized'}
            </span>
            <h3 className="text-base font-bold text-slate-800 truncate">
              {service.name}
            </h3>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <FiStar className="text-yellow-400 w-3.5 h-3.5 fill-current" />
            <span className="text-sm font-semibold text-slate-700">
              {service.metrics?.rating || 5}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mt-1.5">
          {service.shortDescription || 'No description available'}
        </p>

        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100">
          <span className={`flex items-center gap-1 text-xs ${statusConfig.color}`}>
            <StatusIcon className="w-3 h-3" />
            {statusConfig.label}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <FiCalendar className="w-3 h-3" />
            {new Date(service.createdAt).toLocaleDateString()}
          </span>
          <span className="flex items-center gap-1 text-xs text-slate-400">
            <FiClipboard className="w-3 h-3" />
            {service.requiredDocs?.length || 0} docs
          </span>
        </div>

        <div className="flex justify-end gap-1 mt-3 pt-3 border-t border-slate-100">
          <button
            onClick={onManageDocs}
            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
            title="Manage Documents"
          >
            <FiClipboard className="w-4 h-4" />
          </button>
          <Link
            to={`/service/${service.slug}`}
            target="_blank"
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="View"
          >
            <FiEye className="w-4 h-4" />
          </Link>
          <Link
            to={`/admin/services/edit/${service._id}`}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Edit"
          >
            <FiEdit className="w-4 h-4" />
          </Link>
          <button
            onClick={onDuplicate}
            className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
            title="Duplicate"
          >
            <FiCopy className="w-4 h-4" />
          </button>
          {service.isDeleted ? (
            <>
              <button
                onClick={onRestore}
                className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                title="Restore"
              >
                <FiRefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={onPermanentDelete}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Permanently Delete"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={onDelete}
              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Delete"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================================
// SERVICE ROW
// ==========================================================

const ServiceRow = ({ 
  service, 
  isSelected, 
  onToggleSelect, 
  onDelete, 
  onRestore, 
  onDuplicate,
  onPermanentDelete,
  onManageDocs
}) => {
  const status = service.isDeleted ? 'deleted' : (service.flags?.isActive !== false ? 'active' : 'inactive');
  const statusConfig = STATUS_CONFIG[status];
  const StatusIcon = statusConfig.icon;

  return (
    <tr className="hover:bg-slate-50 transition-colors">
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggleSelect}
          className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden flex-shrink-0">
            <img
              src={service.thumbnailImage || 'https://placehold.co/40x40?text=No+Image'}
              alt={service.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://placehold.co/40x40?text=No+Image';
              }}
            />
          </div>
          <div>
            <p className="font-medium text-slate-800 text-sm">{service.name}</p>
            <p className="text-xs text-slate-400 line-clamp-1">{service.shortDescription}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-slate-600">{service.category || 'Uncategorized'}</span>
      </td>
      <td className="px-4 py-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color} border ${statusConfig.border}`}>
          <StatusIcon className="w-3 h-3" />
          {statusConfig.label}
        </span>
      </td>
      <td className="px-4 py-3">
        <button
          onClick={onManageDocs}
          className="inline-flex items-center gap-1.5 text-xs text-emerald-600 hover:text-emerald-700 font-medium hover:bg-emerald-50 px-2.5 py-1 rounded-lg transition-all"
        >
          <FiClipboard className="w-3.5 h-3.5" />
          {service.requiredDocs?.length || 0} docs
        </button>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-slate-600">{service.order || 0}</span>
      </td>
      <td className="px-4 py-3 text-sm text-slate-500">
        {new Date(service.createdAt).toLocaleDateString()}
      </td>
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={onManageDocs}
            className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
            title="Manage Documents"
          >
            <FiClipboard className="w-4 h-4" />
          </button>
          <Link
            to={`/service/${service.slug}`}
            target="_blank"
            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="View"
          >
            <FiEye className="w-4 h-4" />
          </Link>
          <Link
            to={`/admin/services/edit/${service._id}`}
            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            title="Edit"
          >
            <FiEdit className="w-4 h-4" />
          </Link>
          <button
            onClick={onDuplicate}
            className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
            title="Duplicate"
          >
            <FiCopy className="w-4 h-4" />
          </button>
          {service.isDeleted ? (
            <>
              <button
                onClick={onRestore}
                className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                title="Restore"
              >
                <FiRefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={onPermanentDelete}
                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                title="Permanently Delete"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={onDelete}
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              title="Delete"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default AdminServices;