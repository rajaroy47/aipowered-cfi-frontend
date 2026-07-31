// src/components/admin/AdminDocsManagement.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiSearch,
    FiFilter,
    FiChevronDown,
    FiChevronUp,
    FiEye,
    FiDownload,
    FiCheckCircle,
    FiXCircle,
    FiRefreshCw,
    FiClock,
    FiAlertCircle,
    FiUser,
    FiFileText,
    FiPackage,
    FiCalendar,
    FiMail,
    FiPhone,
    FiMapPin,
    FiChevronRight,
    FiChevronLeft,
    FiFile,
    FiInfo,
    FiSend,
    FiCheck,
    FiX,
    FiUsers,
    FiBarChart2,
    FiActivity,
    FiImage,
    FiUserCheck,
    FiUserX,
    FiLoader,
    FiExternalLink,
    FiFolder,
    FiGrid,
    FiList,
    FiCheckSquare,
    FiSquare,
    FiMinusCircle,
    FiPlusCircle,
    FiZap,
} from 'react-icons/fi';
import { documentApi } from '../../api/documentApi';
import { serviceApi } from '../../api/serviceApi';
import showToast from '../../components/common/Toast';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmModal from '../../components/common/ConfirmModal';

// ==========================================================
// CONFIGURATION
// ==========================================================

const STATUS_CONFIG = {
    pending: {
        label: 'Pending',
        color: 'bg-slate-100 text-slate-600',
        icon: FiClock,
        borderColor: 'border-slate-200',
    },
    uploaded: {
        label: 'Uploaded',
        color: 'bg-blue-100 text-blue-700',
        icon: FiClock,
        borderColor: 'border-blue-200',
    },
    under_review: {
        label: 'Under Review',
        color: 'bg-purple-100 text-purple-700',
        icon: FiAlertCircle,
        borderColor: 'border-purple-200',
    },
    approved: {
        label: 'Approved',
        color: 'bg-emerald-100 text-emerald-700',
        icon: FiCheckCircle,
        borderColor: 'border-emerald-200',
    },
    rejected: {
        label: 'Rejected',
        color: 'bg-red-100 text-red-700',
        icon: FiXCircle,
        borderColor: 'border-red-200',
    },
    resubmit: {
        label: 'Resubmit Required',
        color: 'bg-orange-100 text-orange-700',
        icon: FiRefreshCw,
        borderColor: 'border-orange-200',
    },
};

// ==========================================================
// DOCUMENT TYPE LABELS
// ==========================================================

const DOC_TYPE_LABELS = {
    aadhar_card: 'Aadhar Card',
    pan_card: 'PAN Card',
    passport: 'Passport',
    voter_id: 'Voter ID',
    driving_license: 'Driving License',
    address_proof: 'Address Proof',
    utility_bill: 'Utility Bill',
    bank_statement: 'Bank Statement',
    rental_agreement: 'Rental Agreement',
    business_license: 'Business License',
    gst_certificate: 'GST Certificate',
    company_registration: 'Company Registration',
    incorporation_certificate: 'Incorporation Certificate',
    passport_photo: 'Passport Size Photo',
    profile_photo: 'Profile Photo',
    identity_proof: 'Identity Proof',
    income_tax_return: 'Income Tax Return',
    financial_statement: 'Financial Statement',
    audit_report: 'Audit Report',
    offer_letter: 'Offer Letter',
    employment_contract: 'Employment Contract',
    salary_slip: 'Salary Slip',
    experience_certificate: 'Experience Certificate',
    degree_certificate: 'Degree Certificate',
    transcript: 'Transcript',
    professional_certification: 'Professional Certification',
    service_application: 'Service Application',
    project_proposal: 'Project Proposal',
    requirement_document: 'Requirement Document',
    testimonial: 'Testimonial',
    consent_form: 'Consent Form',
    other: 'Other Document',
};

// ==========================================================
// STATS CARD COMPONENT
// ==========================================================

const StatsCard = ({ label, value, icon: Icon, color, subtitle }) => {
    const colors = {
        blue: 'bg-blue-50 text-blue-600 border-blue-200',
        amber: 'bg-amber-50 text-amber-600 border-amber-200',
        emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
        red: 'bg-red-50 text-red-600 border-red-200',
        purple: 'bg-purple-50 text-purple-600 border-purple-200',
        indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
        slate: 'bg-slate-50 text-slate-600 border-slate-200',
    };

    return (
        <div className={`${colors[color]} border rounded-xl px-4 py-3 transition-all hover:shadow-sm`}>
            <div className="flex items-center gap-2">
                <Icon className="w-4 h-4" />
                <span className="text-xs font-medium">{label}</span>
            </div>
            <p className="text-2xl font-bold mt-1">{value}</p>
            {subtitle && <p className="text-[10px] text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
    );
};

// ==========================================================
// SERVICE PROGRESS COMPONENT
// ==========================================================

// ==========================================================
// SERVICE PROGRESS COMPONENT (FIXED)
// ==========================================================

const ServiceProgress = ({ serviceId, documents }) => {
    const [requiredDocs, setRequiredDocs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        if (serviceId) {
            fetchRequiredDocs();
        }
    }, [serviceId]);

    const fetchRequiredDocs = async () => {
        try {
            setLoading(true);
            const response = await serviceApi.getRequiredDocs(serviceId);
            
            if (response?.data?.success && response.data.data) {
                const requiredDocsList = response.data.data.requiredDocs || [];
                
                const formattedDocs = requiredDocsList.map(doc => {
                    const docType = typeof doc === 'string' ? doc : doc.docType || doc;
                    return {
                        docType: docType,
                        docLabel: doc.label || DOC_TYPE_LABELS[docType] || docType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                        isMultiInstance: doc.isMultiInstance || false,
                        defaultCount: doc.defaultCount || 1,
                        maxCount: doc.maxCount || 10,
                        instanceNaming: doc.instanceNaming || 'director',
                    };
                });
                
                setRequiredDocs(formattedDocs);
            }
        } catch (error) {
            console.error('❌ Error fetching required docs:', error);
        } finally {
            setLoading(false);
        }
    };

    // ✅ FIXED: Get all document instances for a specific docType
    const getDocumentInstances = (docType) => {
        return documents.filter(d => d.docType === docType);
    };

    // ✅ FIXED: Check if all instances for a docType are approved
    const areAllInstancesApproved = (docType) => {
        const instances = getDocumentInstances(docType);
        if (instances.length === 0) return false;
        return instances.every(d => d.status === 'approved');
    };

    // ✅ FIXED: Check if any instance is rejected
    const hasRejectedInstance = (docType) => {
        const instances = getDocumentInstances(docType);
        return instances.some(d => d.status === 'rejected');
    };

    // ✅ FIXED: Check if any instance is in progress (uploaded/under_review)
    const hasInProgressInstance = (docType) => {
        const instances = getDocumentInstances(docType);
        return instances.some(d => ['uploaded', 'under_review', 'pending'].includes(d.status));
    };

    // ✅ FIXED: Get the best status for a docType based on all instances
    const getDocTypeStatus = (docType) => {
        const instances = getDocumentInstances(docType);
        
        if (instances.length === 0) return 'pending';
        
        // If all instances are approved
        if (instances.every(d => d.status === 'approved')) {
            return 'approved';
        }
        
        // If any instance is rejected
        if (instances.some(d => d.status === 'rejected')) {
            return 'rejected';
        }
        
        // If any instance requires resubmission
        if (instances.some(d => d.status === 'resubmit')) {
            return 'resubmit';
        }
        
        // If any instance is in progress
        if (instances.some(d => ['uploaded', 'under_review', 'pending'].includes(d.status))) {
            return 'under_review';
        }
        
        return 'pending';
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'approved':
                return <FiCheckCircle className="w-3.5 h-3.5 text-emerald-500" />;
            case 'uploaded':
            case 'under_review':
                return <FiClock className="w-3.5 h-3.5 text-blue-500" />;
            case 'rejected':
                return <FiXCircle className="w-3.5 h-3.5 text-red-500" />;
            case 'resubmit':
                return <FiRefreshCw className="w-3.5 h-3.5 text-orange-500" />;
            default:
                return <FiSquare className="w-3.5 h-3.5 text-slate-300" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'approved':
                return 'bg-emerald-50 border-emerald-200';
            case 'uploaded':
            case 'under_review':
                return 'bg-blue-50 border-blue-200';
            case 'rejected':
                return 'bg-red-50 border-red-200';
            case 'resubmit':
                return 'bg-orange-50 border-orange-200';
            default:
                return 'bg-slate-50 border-slate-200';
        }
    };

    const getStatusLabel = (status) => {
        return STATUS_CONFIG[status]?.label || status || 'Pending';
    };

    // ✅ FIXED: Calculate total required documents considering multi-instance
    const calculateTotalRequired = () => {
        let total = 0;
        requiredDocs.forEach(doc => {
            if (doc.isMultiInstance) {
                total += doc.defaultCount || 1;
            } else {
                total += 1;
            }
        });
        return total;
    };

    // ✅ FIXED: Count uploaded documents (all instances)
    const countUploadedDocs = () => {
        return documents.length;
    };

    // ✅ FIXED: Count approved documents (all instances)
    const countApprovedDocs = () => {
        return documents.filter(d => d.status === 'approved').length;
    };

    // ✅ FIXED: Count rejected documents (all instances)
    const countRejectedDocs = () => {
        return documents.filter(d => d.status === 'rejected').length;
    };

    // ✅ FIXED: Check if all required documents are uploaded (including multi-instance)
    const allRequiredUploaded = () => {
        const totalRequired = calculateTotalRequired();
        const uploaded = countUploadedDocs();
        return uploaded >= totalRequired;
    };

    // ✅ FIXED: Check if all required documents are approved
    const allApproved = () => {
        const totalRequired = calculateTotalRequired();
        const approved = countApprovedDocs();
        return approved >= totalRequired && totalRequired > 0;
    };

    const totalRequired = calculateTotalRequired();
    const uploadedCount = countUploadedDocs();
    const approvedCount = countApprovedDocs();
    const rejectedCount = countRejectedDocs();
    const hasRejected = rejectedCount > 0;
    const allSubmitted = allRequiredUploaded();
    const allComplete = allApproved();

    // ✅ FIXED: Progress calculation based on approved documents
    const progress = totalRequired > 0 ? Math.min(100, Math.round((approvedCount / totalRequired) * 100)) : 0;

    if (loading) {
        return (
            <div className="flex items-center gap-2 text-xs text-slate-400 py-1">
                <FiLoader className="w-3 h-3 animate-spin" />
                Loading requirements...
            </div>
        );
    }

    if (totalRequired === 0) {
        return (
            <div className="flex items-center gap-2 text-xs text-slate-400 py-1">
                <FiInfo className="w-3 h-3" />
                No documents required
            </div>
        );
    }

    return (
        <div className="mt-2 border-t border-slate-100 pt-2">
            <div 
                className="flex items-center justify-between cursor-pointer hover:bg-slate-50/50 rounded-lg px-2 py-1 transition-colors"
                onClick={() => setExpanded(!expanded)}
            >
                <div className="flex items-center gap-3 flex-1">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-medium text-slate-700">
                                Document Progress
                            </span>
                            <span className="text-[10px] text-slate-500">
                                ({uploadedCount}/{totalRequired} uploaded, {approvedCount} approved)
                            </span>
                            {hasRejected && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-100 text-red-700 font-medium">
                                    {rejectedCount} Rejected
                                </span>
                            )}
                            {allSubmitted && !allComplete && !hasRejected && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                                    All Submitted
                                </span>
                            )}
                            {allComplete && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                                    ✅ Complete
                                </span>
                            )}
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1">
                            <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                    allComplete ? 'bg-emerald-500' :
                                    hasRejected ? 'bg-red-500' :
                                    allSubmitted ? 'bg-blue-500' :
                                    'bg-amber-500'
                                }`}
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                    {expanded ? (
                        <FiChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    ) : (
                        <FiChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    )}
                </div>
            </div>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-2 space-y-1.5">
                            {requiredDocs.map((req) => {
                                const status = getDocTypeStatus(req.docType);
                                const instances = getDocumentInstances(req.docType);
                                const hasMultiple = req.isMultiInstance && req.defaultCount > 1;
                                
                                return (
                                    <div 
                                        key={req.docType}
                                        className={`flex items-center justify-between px-3 py-2 rounded-lg border ${getStatusColor(status)}`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            {getStatusIcon(status)}
                                            <span className="text-xs font-medium text-slate-700">
                                                {req.docLabel}
                                            </span>
                                            {req.isMultiInstance && (
                                                <span className="text-[10px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                                                    {req.defaultCount || 1} required
                                                </span>
                                            )}
                                            {hasMultiple && instances.length > 0 && (
                                                <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full">
                                                    {instances.length} uploaded
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {/* Show instance count for multi-instance docs */}
                                            {hasMultiple && instances.length > 0 && (
                                                <div className="flex gap-1">
                                                    {instances.map((instance, idx) => (
                                                        <div 
                                                            key={instance._id || idx}
                                                            className={`w-2.5 h-2.5 rounded-full ${
                                                                instance.status === 'approved' ? 'bg-emerald-500' :
                                                                instance.status === 'rejected' ? 'bg-red-500' :
                                                                instance.status === 'resubmit' ? 'bg-orange-500' :
                                                                'bg-blue-400'
                                                            }`}
                                                            title={`${req.docLabel} ${idx + 1}: ${instance.status}`}
                                                        />
                                                    ))}
                                                </div>
                                            )}
                                            
                                            {/* Show uploaded documents */}
                                            {instances.map((doc) => (
                                                <div key={doc._id} className="flex items-center gap-2">
                                                    <span className="text-[10px] text-slate-500 max-w-[120px] truncate">
                                                        {doc.fileName || 'Uploaded'}
                                                    </span>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            const token = localStorage.getItem('accessToken');
                                                            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
                                                            window.open(`${API_URL}/api/documents/view/${doc._id}?token=${token}`, '_blank');
                                                        }}
                                                        className="text-slate-400 hover:text-blue-600 transition-colors"
                                                        title="View Document"
                                                    >
                                                        <FiEye className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            const token = localStorage.getItem('accessToken');
                                                            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
                                                            window.open(`${API_URL}/api/documents/download/${doc._id}?token=${token}`, '_blank');
                                                        }}
                                                        className="text-slate-400 hover:text-emerald-600 transition-colors"
                                                        title="Download Document"
                                                    >
                                                        <FiDownload className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            ))}
                                            
                                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                                status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                                                status === 'uploaded' || status === 'under_review' ? 'bg-blue-100 text-blue-700' :
                                                status === 'rejected' ? 'bg-red-100 text-red-700' :
                                                status === 'resubmit' ? 'bg-orange-100 text-orange-700' :
                                                'bg-slate-100 text-slate-500'
                                            }`}>
                                                {getStatusLabel(status)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                            
                            {/* Summary */}
                            <div className="mt-2 px-3 py-2 bg-slate-50 rounded-lg border border-slate-200">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-slate-600">
                                        <span className="font-medium">{uploadedCount}</span> of {totalRequired} uploaded
                                    </span>
                                    <span className="text-slate-600">
                                        <span className="font-medium">{approvedCount}</span> approved
                                    </span>
                                    {rejectedCount > 0 && (
                                        <span className="text-red-600">
                                            <span className="font-medium">{rejectedCount}</span> rejected
                                        </span>
                                    )}
                                    {allComplete && (
                                        <span className="text-emerald-600 font-medium">✅ All Complete</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// ==========================================================
// GROUPED DOCUMENT CARD COMPONENT
// ==========================================================

const GroupedDocumentCard = ({ user, services, onApprove, onReject, onResubmit, onView, onDownload }) => {
    const [expandedUsers, setExpandedUsers] = useState({});
    const [expandedServices, setExpandedServices] = useState({});

    const toggleUser = (userId) => {
        setExpandedUsers(prev => ({ ...prev, [userId]: !prev[userId] }));
    };

    const toggleService = (serviceId) => {
        setExpandedServices(prev => ({ ...prev, [serviceId]: !prev[serviceId] }));
    };

    const userName = user.userName || (user.user ? `${user.user.firstName || ''} ${user.user.lastName || ''}`.trim() : 'Unknown User');
    const userEmail = user.userEmail || user.user?.email || '';
    const userAvatar = user.userAvatar || user.user?.avatar || null;
    const userId = user._id || user.userId || 'unknown';

    const totalDocs = services.reduce((acc, service) => acc + service.documents.length, 0);

    const allStatuses = services.flatMap(s => s.documents.map(d => d.status));
    const hasPending = allStatuses.some(s => ['uploaded', 'under_review', 'pending'].includes(s));
    const allApproved = allStatuses.every(s => s === 'approved');
    const hasRejected = allStatuses.some(s => s === 'rejected');
    const hasResubmit = allStatuses.some(s => s === 'resubmit');

    let overallStatus = 'pending';
    if (allApproved && totalDocs > 0) overallStatus = 'approved';
    else if (hasRejected) overallStatus = 'rejected';
    else if (hasResubmit) overallStatus = 'resubmit';
    else if (hasPending) overallStatus = 'in_progress';

    const statusConfig = {
        approved: { label: 'All Approved', color: 'bg-emerald-100 text-emerald-700', icon: FiCheckCircle },
        rejected: { label: 'Has Rejected', color: 'bg-red-100 text-red-700', icon: FiXCircle },
        resubmit: { label: 'Resubmit Required', color: 'bg-orange-100 text-orange-700', icon: FiRefreshCw },
        in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-700', icon: FiClock },
        pending: { label: 'Pending', color: 'bg-slate-100 text-slate-700', icon: FiClock },
    }[overallStatus] || statusConfig.pending;

    const StatusIcon = statusConfig.icon;

    const isExpanded = expandedUsers[userId] !== false;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
        >
            {/* User Header */}
            <div
                className="px-5 py-4 bg-gradient-to-r from-slate-50 to-white border-b border-slate-200 cursor-pointer hover:bg-slate-50/80 transition-colors"
                onClick={() => toggleUser(userId)}
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-lg shadow-blue-500/20 flex-shrink-0 overflow-hidden">
                            {userAvatar ? (
                                <img 
                                    src={userAvatar} 
                                    alt={userName}
                                    className="w-full h-full rounded-full object-cover"
                                />
                            ) : (
                                userName.charAt(0).toUpperCase() || 'U'
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-3 flex-wrap">
                                <h4 className="font-semibold text-slate-800">
                                    {userName}
                                </h4>
                                <span className={`inline-flex items-center gap-1.5 text-[10px] px-2.5 py-0.5 rounded-full font-medium border ${statusConfig.color}`}>
                                    <StatusIcon className="w-3 h-3" />
                                    {statusConfig.label}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5 flex-wrap">
                                <span className="flex items-center gap-1">
                                    <FiMail className="w-3 h-3" />
                                    {userEmail}
                                </span>
                                <span className="flex items-center gap-1">
                                    <FiFolder className="w-3 h-3" />
                                    {services.length} service{services.length !== 1 ? 's' : ''}
                                </span>
                                <span className="flex items-center gap-1">
                                    <FiFile className="w-3 h-3" />
                                    {totalDocs} document{totalDocs !== 1 ? 's' : ''}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        {isExpanded ? (
                            <FiChevronUp className="w-5 h-5 text-slate-400" />
                        ) : (
                            <FiChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                    </div>
                </div>
            </div>

            {/* Services Group */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 space-y-4">
                            {services.map((service) => {
                                const serviceId = service._id || service.serviceId || 'unknown';
                                const isServiceExpanded = expandedServices[serviceId] !== false;
                                const serviceDocs = service.documents || [];
                                const serviceStatuses = serviceDocs.map(d => d.status);
                                const hasPendingDocs = serviceStatuses.some(s => ['uploaded', 'under_review', 'pending'].includes(s));
                                const allApprovedDocs = serviceStatuses.every(s => s === 'approved');
                                const hasRejectedDocs = serviceStatuses.some(s => s === 'rejected');
                                
                                let serviceStatus = 'pending';
                                if (allApprovedDocs && serviceDocs.length > 0) serviceStatus = 'approved';
                                else if (hasRejectedDocs) serviceStatus = 'rejected';
                                else if (hasPendingDocs) serviceStatus = 'in_progress';

                                const serviceStatusConfig = {
                                    approved: { label: 'All Approved', color: 'bg-emerald-100 text-emerald-700', icon: FiCheckCircle },
                                    rejected: { label: 'Has Rejected', color: 'bg-red-100 text-red-700', icon: FiXCircle },
                                    in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-700', icon: FiClock },
                                    pending: { label: 'Pending', color: 'bg-slate-100 text-slate-700', icon: FiClock },
                                }[serviceStatus] || { label: 'Pending', color: 'bg-slate-100 text-slate-700', icon: FiClock };

                                const ServiceStatusIcon = serviceStatusConfig.icon;

                                return (
                                    <div key={serviceId} className="border border-slate-200 rounded-lg overflow-hidden">
                                        {/* Service Header */}
                                        <div
                                            className="px-4 py-3 bg-slate-50/50 border-b border-slate-200 cursor-pointer hover:bg-slate-50 transition-colors"
                                            onClick={() => toggleService(serviceId)}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                                                        <FiPackage className="w-4 h-4" />
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-medium text-sm text-slate-800">
                                                                {service.serviceName || service.name || 'Unknown Service'}
                                                            </span>
                                                            <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium border ${serviceStatusConfig.color}`}>
                                                                <ServiceStatusIcon className="w-3 h-3" />
                                                                {serviceStatusConfig.label}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                                            <span>{serviceDocs.length} document{serviceDocs.length !== 1 ? 's' : ''}</span>
                                                            {service.category && (
                                                                <>
                                                                    <span>•</span>
                                                                    <span>{service.category}</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                {isServiceExpanded ? (
                                                    <FiChevronUp className="w-4 h-4 text-slate-400" />
                                                ) : (
                                                    <FiChevronDown className="w-4 h-4 text-slate-400" />
                                                )}
                                            </div>

                                            {/* Service Progress */}
                                            <ServiceProgress 
                                                serviceId={serviceId} 
                                                documents={serviceDocs}
                                            />
                                        </div>

                                        {/* Documents List */}
                                        <AnimatePresence>
                                            {isServiceExpanded && (
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={{ height: 'auto' }}
                                                    exit={{ height: 0 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-3 space-y-3">
                                                        {serviceDocs.map((doc) => (
                                                            <DocumentCard
                                                                key={doc._id || doc.id}
                                                                document={doc}
                                                                onApprove={onApprove}
                                                                onReject={onReject}
                                                                onResubmit={onResubmit}
                                                                onView={onView}
                                                                onDownload={onDownload}
                                                                showUserInfo={false}
                                                            />
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// ==========================================================
// DOCUMENT CARD COMPONENT (Individual)
// ==========================================================

const DocumentCard = ({ document, onApprove, onReject, onResubmit, onView, onDownload, showUserInfo = true }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [showResubmitModal, setShowResubmitModal] = useState(false);
    const [showApproveModal, setShowApproveModal] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [resubmitFeedback, setResubmitFeedback] = useState('');
    const [approveComments, setApproveComments] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [aiResult, setAiResult] = useState(document.aiVerification || null);
    const [isAiChecking, setIsAiChecking] = useState(false);

    const status = document.status || 'pending';
    const statusConfig = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
    const StatusIcon = statusConfig.icon;
    const docLabel = document.docLabel || DOC_TYPE_LABELS[document.docType] || document.docType || 'Unknown';

    const userName = document.userName || (document.user ? `${document.user.firstName || ''} ${document.user.lastName || ''}`.trim() : 'Unknown User');
    const userEmail = document.userEmail || document.user?.email || '';
    const userPhone = document.userPhone || document.user?.phone || '';
    const userAvatar = document.userAvatar || document.user?.avatar || null;
    const serviceName = document.serviceName || document.service?.name || 'Unknown Service';

    const submittedAt = document.formattedSubmittedAt || (document.submittedAt ? new Date(document.submittedAt).toLocaleString() : 'N/A');
    const reviewedAt = document.reviewedAt ? new Date(document.reviewedAt).toLocaleString() : null;

    const isActionable = ['uploaded', 'under_review', 'pending'].includes(status);

    // ✅ Get document ID (handles both _id and id)
    const docId = document._id || document.id || 'unknown';

    // ✅ FIXED: Pass comments as string, NOT object
    const handleApprove = async () => {
        setIsProcessing(true);
        await onApprove(docId, approveComments); // ✅ Pass string directly
        setApproveComments('');
        setShowApproveModal(false);
        setIsProcessing(false);
    };

    // ✅ FIXED: Pass reason as string, NOT object
    const handleReject = async () => {
        if (!rejectReason.trim()) {
            showToast.error('Please provide a rejection reason');
            return;
        }
        setIsProcessing(true);
        await onReject(docId, rejectReason); // ✅ Pass string directly
        setRejectReason('');
        setShowRejectModal(false);
        setIsProcessing(false);
    };

    // ✅ Run Google Gemini AI verification
    const handleAiVerify = async () => {
        setIsAiChecking(true);
        try {
            const res = await documentApi.verifyDocumentAI(docId);
            setAiResult(res.data.data);
        } catch (err) {
            showToast.error(err.response?.data?.message || 'AI verification failed');
        } finally {
            setIsAiChecking(false);
        }
    };

    // ✅ FIXED: Pass feedback as string, NOT object
    const handleResubmit = async () => {
        if (!resubmitFeedback.trim()) {
            showToast.error('Please provide feedback for resubmission');
            return;
        }
        setIsProcessing(true);
        await onResubmit(docId, resubmitFeedback); // ✅ Pass string directly
        setResubmitFeedback('');
        setShowResubmitModal(false);
        setIsProcessing(false);
    };

    return (
        <>
            <div
                className={`bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-sm transition-shadow ${isActionable ? 'border-l-4 border-l-blue-500' : ''}`}
            >
                {/* Document Header */}
                <div
                    className="px-4 py-2.5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 transition-colors"
                    onClick={() => setIsExpanded(!isExpanded)}
                >
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            <FiFileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-medium text-sm text-slate-800 truncate">
                                    {docLabel}
                                </span>
                                <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium border ${statusConfig.color} ${statusConfig.borderColor}`}>
                                    <StatusIcon className="w-3 h-3" />
                                    {statusConfig.label}
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5 flex-wrap">
                                <span className="truncate max-w-[100px]">{document.fileName || 'Unknown'}</span>
                                <span>•</span>
                                <span>{document.fileSize ? formatFileSize(document.fileSize) : 'N/A'}</span>
                                <span>•</span>
                                <span className="text-slate-400">{submittedAt}</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        {isActionable && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                                Action Required
                            </span>
                        )}
                        {isExpanded ? (
                            <FiChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                            <FiChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                    </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                        >
                            <div className="px-4 py-3 border-t border-slate-200 bg-slate-50/30">
                                {/* File Preview */}
                                <div className="bg-white rounded-lg p-3 border border-slate-200 mb-3">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                                                <FiFileText className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-slate-800 truncate max-w-[200px]">
                                                    {document.fileName || 'Unknown File'}
                                                </p>
                                                <p className="text-xs text-slate-500">
                                                    {document.fileSize ? formatFileSize(document.fileSize) : 'N/A'} • {document.fileType || 'Unknown'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => onView(docId)}
                                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                title="View Document"
                                            >
                                                <FiEye className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => onDownload(docId)}
                                                className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                                                title="Download Document"
                                            >
                                                <FiDownload className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Review Info */}
                                {document.isReviewed && (
                                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-200 mb-3">
                                        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                                            Review Information
                                        </p>
                                        <p className="text-sm text-slate-700">
                                            Reviewed by: {document.review.reviewedBy.fullName || 'Unknown'}
                                        </p>
                                        {reviewedAt && (
                                            <p className="text-xs text-slate-500">
                                                Reviewed at: {reviewedAt}
                                            </p>
                                        )}
                                        {document.comments && (
                                            <p className="text-sm text-slate-600 mt-1">
                                                <span className="font-medium">Comments:</span> {document.comments}
                                            </p>
                                        )}
                                        {document.rejectionReason && (
                                            <p className="text-sm text-red-600 mt-1">
                                                <span className="font-medium">Rejection Reason:</span> {document.rejectionReason}
                                            </p>
                                        )}
                                        {document.feedback && (
                                            <p className="text-sm text-orange-600 mt-1">
                                                <span className="font-medium">Feedback:</span> {document.feedback}
                                            </p>
                                        )}
                                    </div>
                                )}

                                {/* AI Verification */}
                                {isActionable && (
                                    <div className="bg-white rounded-lg p-3 border border-slate-200 mb-3">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                                                <FiZap className="w-3.5 h-3.5 text-violet-500" />
                                                AI Verification
                                            </span>
                                            <button
                                                onClick={handleAiVerify}
                                                disabled={isAiChecking}
                                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-violet-100 text-violet-700 hover:bg-violet-200 rounded-lg text-xs font-medium transition-all disabled:opacity-50"
                                            >
                                                {isAiChecking ? (
                                                    <FiLoader className="w-3.5 h-3.5 animate-spin" />
                                                ) : (
                                                    <FiZap className="w-3.5 h-3.5" />
                                                )}
                                                {aiResult && aiResult.status === 'completed' ? 'Re-run AI Check' : 'Run AI Check'}
                                            </button>
                                        </div>

                                        {aiResult && aiResult.status === 'completed' && (
                                            <div className="space-y-2">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                                        aiResult.recommendation === 'approve' ? 'bg-emerald-100 text-emerald-700' :
                                                        aiResult.recommendation === 'reject' ? 'bg-red-100 text-red-700' :
                                                        'bg-amber-100 text-amber-700'
                                                    }`}>
                                                        {aiResult.recommendation === 'approve' && <FiCheckCircle className="w-3 h-3" />}
                                                        {aiResult.recommendation === 'reject' && <FiXCircle className="w-3 h-3" />}
                                                        {aiResult.recommendation === 'review' && <FiAlertCircle className="w-3 h-3" />}
                                                        AI suggests: {aiResult.recommendation}
                                                    </span>
                                                    {typeof aiResult.confidenceScore === 'number' && (
                                                        <span className="text-[10px] text-slate-400">
                                                            {Math.round(aiResult.confidenceScore * 100)}% confidence
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="text-xs text-slate-600">{aiResult.summary}</p>

                                                {aiResult.nameMatchesUser && aiResult.nameMatchesUser !== 'not_applicable' && (
                                                    <p className={`text-xs ${aiResult.nameMatchesUser === 'match' ? 'text-emerald-600' : 'text-red-600'}`}>
                                                        Name check: {aiResult.nameMatchesUser.replace('_', ' ')}
                                                    </p>
                                                )}

                                                {aiResult.concerns?.length > 0 && (
                                                    <ul className="text-xs text-amber-700 list-disc list-inside">
                                                        {aiResult.concerns.map((c, i) => <li key={i}>{c}</li>)}
                                                    </ul>
                                                )}

                                                {aiResult.extractedFields?.length > 0 && (
                                                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 pt-1 border-t border-slate-100">
                                                        {aiResult.extractedFields.map((f, i) => (
                                                            <p key={i} className="text-[11px] text-slate-500">
                                                                <span className="font-medium text-slate-600">{f.label}:</span> {f.value}
                                                            </p>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {aiResult && aiResult.status === 'failed' && (
                                            <p className="text-xs text-red-500">AI check failed: {aiResult.error || 'Unknown error'}</p>
                                        )}
                                    </div>
                                )}

                                {/* Action Buttons */}
                                {isActionable && (
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            onClick={() => setShowApproveModal(true)}
                                            disabled={isProcessing}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
                                        >
                                            <FiCheck className="w-4 h-4" />
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => setShowRejectModal(true)}
                                            disabled={isProcessing}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
                                        >
                                            <FiX className="w-4 h-4" />
                                            Reject
                                        </button>
                                        <button
                                            onClick={() => setShowResubmitModal(true)}
                                            disabled={isProcessing}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-100 text-orange-700 hover:bg-orange-200 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
                                        >
                                            <FiRefreshCw className="w-4 h-4" />
                                            Request Resubmission
                                        </button>
                                    </div>
                                )}

                                {/* Already Reviewed Status */}
                                {!isActionable && status !== 'pending' && (
                                    <div className={`rounded-lg p-2 text-center text-sm ${
                                        status === 'approved' ? 'bg-emerald-50 text-emerald-600' :
                                        status === 'rejected' ? 'bg-red-50 text-red-600' :
                                        'bg-orange-50 text-orange-600'
                                    }`}>
                                        <span className="flex items-center justify-center gap-2">
                                            {status === 'approved' && <FiCheckCircle className="w-4 h-4" />}
                                            {status === 'rejected' && <FiXCircle className="w-4 h-4" />}
                                            {status === 'resubmit' && <FiRefreshCw className="w-4 h-4" />}
                                            {status === 'approved' && 'This document has been approved'}
                                            {status === 'rejected' && 'This document has been rejected'}
                                            {status === 'resubmit' && 'Resubmission has been requested'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Confirmation Modals */}
            <ConfirmModal
                isOpen={showApproveModal}
                onClose={() => setShowApproveModal(false)}
                onConfirm={handleApprove}
                title="Approve Document"
                message={`Are you sure you want to approve "${docLabel}"?`}
                confirmText="Approve"
                cancelText="Cancel"
                type="success"
                isLoading={isProcessing}
                inputPlaceholder="Add optional comments..."
                inputValue={approveComments}
                onInputChange={setApproveComments}
                requireInput={false}
            />

            <ConfirmModal
                isOpen={showRejectModal}
                onClose={() => setShowRejectModal(false)}
                onConfirm={handleReject}
                title="Reject Document"
                message={`Please provide a reason for rejecting "${docLabel}".`}
                confirmText="Reject Document"
                cancelText="Cancel"
                type="danger"
                isLoading={isProcessing}
                inputPlaceholder="Enter rejection reason..."
                inputValue={rejectReason}
                onInputChange={setRejectReason}
                requireInput={true}
            />

            <ConfirmModal
                isOpen={showResubmitModal}
                onClose={() => setShowResubmitModal(false)}
                onConfirm={handleResubmit}
                title="Request Resubmission"
                message={`Provide feedback for "${docLabel}".`}
                confirmText="Request Resubmission"
                cancelText="Cancel"
                type="warning"
                isLoading={isProcessing}
                inputPlaceholder="Enter feedback for resubmission..."
                inputValue={resubmitFeedback}
                onInputChange={setResubmitFeedback}
                requireInput={true}
            />
        </>
    );
};

// ==========================================================
// HELPER: Format File Size
// ==========================================================

const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// ==========================================================
// MAIN COMPONENT: AdminDocsManagement
// ==========================================================

const AdminDocsManagement = () => {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [documents, setDocuments] = useState([]);
    const [groupedData, setGroupedData] = useState([]);
    const [stats, setStats] = useState(null);
    const [pagination, setPagination] = useState({
        total: 0,
        limit: 20,
        skip: 0,
        pages: 1,
        currentPage: 1,
    });

    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [serviceFilter, setServiceFilter] = useState('all');
    const [docTypeFilter, setDocTypeFilter] = useState('all');
    const [sortBy, setSortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState('desc');

    const [filterOptions, setFilterOptions] = useState({
        services: [],
        users: [],
        statuses: [],
        docTypes: [],
    });

    const fetchDocuments = useCallback(async () => {
        try {
            setLoading(true);
            
            const params = {
                limit: pagination.limit,
                skip: pagination.skip,
                sortBy,
                sortOrder,
            };

            if (statusFilter !== 'all') params.status = statusFilter;
            if (serviceFilter !== 'all') params.serviceId = serviceFilter;
            if (docTypeFilter !== 'all') params.docType = docTypeFilter;
            if (searchQuery.trim()) params.search = searchQuery.trim();

            console.log('🔍 [AdminDocs] Fetching with params:', params);

            const response = await documentApi.getAllDocumentsWithDetails(params);
            
            console.log('📄 [AdminDocs] Response:', response.data);

            if (response?.data?.success && response.data.data) {
                const data = response.data.data;
                const docs = data.documents || [];
                setDocuments(docs);
                setStats(data.stats || null);
                setPagination(data.pagination || {
                    total: 0,
                    limit: 20,
                    skip: 0,
                    pages: 1,
                    currentPage: 1,
                });
                setFilterOptions(data.filters || {
                    services: [],
                    users: [],
                    statuses: [],
                    docTypes: [],
                });

                // ✅ Group documents by user and service
                const grouped = groupDocumentsByUserAndService(docs);
                setGroupedData(grouped);
            }

        } catch (error) {
            console.error('❌ [AdminDocs] Error fetching documents:', error);
            showToast.error(error.response?.data?.message || 'Failed to load documents');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [pagination.limit, pagination.skip, statusFilter, serviceFilter, docTypeFilter, searchQuery, sortBy, sortOrder]);

    // ✅ Group documents by user and service
    const groupDocumentsByUserAndService = (docs) => {
        const userMap = {};

        docs.forEach(doc => {
            const userId = doc.user?._id || doc.userId || 'unknown';
            
            if (!userMap[userId]) {
                userMap[userId] = {
                    _id: userId,
                    user: doc.user,
                    userName: doc.userName || (doc.user ? `${doc.user.fullName || ''}`.trim() : 'Unknown User'),
                    userEmail: doc.userEmail || doc.user?.email || '',
                    userAvatar: doc.userAvatar || doc.user?.avatar || null,
                    services: {},
                };
            }

            const serviceId = doc.service?._id || doc.serviceId || 'unknown';
            
            if (!userMap[userId].services[serviceId]) {
                userMap[userId].services[serviceId] = {
                    _id: serviceId,
                    serviceName: doc.serviceName || doc.service?.name || 'Unknown Service',
                    category: doc.serviceCategory || doc.service?.category || '',
                    documents: [],
                };
            }

            userMap[userId].services[serviceId].documents.push(doc);
        });

        // Convert to array format
        const result = Object.values(userMap).map(user => ({
            ...user,
            services: Object.values(user.services),
        }));

        return result;
    };

    useEffect(() => {
        fetchDocuments();
    }, [fetchDocuments]);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchDocuments();
    };

    const handlePageChange = (newSkip) => {
        setPagination(prev => ({ ...prev, skip: newSkip }));
    };

    // ✅ FIXED: Pass comments as string, NOT object
    const handleApprove = async (docId, comments) => {
        try {
            await documentApi.approveDocument(docId, comments || ''); // ✅ Pass string directly
            showToast.success('Document approved successfully');
            fetchDocuments();
        } catch (error) {
            console.error('❌ Approve error:', error);
            showToast.error(error.response?.data?.message || 'Failed to approve document');
        }
    };

    // ✅ FIXED: Pass reason as string, NOT object
    const handleReject = async (docId, reason) => {
        try {
            await documentApi.rejectDocument(docId, reason || ''); // ✅ Pass string directly
            showToast.success('Document rejected');
            fetchDocuments();
        } catch (error) {
            console.error('❌ Reject error:', error);
            showToast.error(error.response?.data?.message || 'Failed to reject document');
        }
    };

    // ✅ FIXED: Pass feedback as string, NOT object
    const handleResubmit = async (docId, feedback) => {
        try {
            await documentApi.requestResubmit(docId, feedback || ''); // ✅ Pass string directly
            showToast.success('Resubmission requested');
            fetchDocuments();
        } catch (error) {
            console.error('❌ Resubmit error:', error);
            showToast.error(error.response?.data?.message || 'Failed to request resubmission');
        }
    };

    const handleView = (docId) => {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
        window.open(`${API_URL}/api/documents/view/${docId}?token=${token}`, '_blank');
    };

    const handleDownload = (docId) => {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
        window.open(`${API_URL}/api/documents/download/${docId}?token=${token}`, '_blank');
    };

    const handleClearFilters = () => {
        setSearchQuery('');
        setStatusFilter('all');
        setServiceFilter('all');
        setDocTypeFilter('all');
        setSortBy('createdAt');
        setSortOrder('desc');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-slate-500 font-medium">Loading Documents…</p>
                    <p className="text-xs text-slate-400 mt-1">Please wait while fetching documents</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Document Management</h1>
                    <p className="text-sm text-slate-500">
                        Review and manage all user documents
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleRefresh}
                        disabled={refreshing}
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50"
                    >
                        <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                        {refreshing ? 'Refreshing...' : 'Refresh'}
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            {stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
                    <StatsCard 
                        label="Total" 
                        value={stats.total || 0} 
                        icon={FiFile} 
                        color="blue" 
                    />
                    <StatsCard 
                        label="Pending" 
                        value={(stats.pending || 0) + (stats.uploaded || 0)} 
                        icon={FiClock} 
                        color="amber" 
                        subtitle="Awaiting review"
                    />
                    <StatsCard 
                        label="Under Review" 
                        value={stats.under_review || 0} 
                        icon={FiAlertCircle} 
                        color="purple" 
                    />
                    <StatsCard 
                        label="Approved" 
                        value={stats.approved || 0} 
                        icon={FiCheckCircle} 
                        color="emerald" 
                    />
                    <StatsCard 
                        label="Rejected" 
                        value={stats.rejected || 0} 
                        icon={FiXCircle} 
                        color="red" 
                    />
                    <StatsCard 
                        label="Resubmit" 
                        value={stats.resubmit || 0} 
                        icon={FiRefreshCw} 
                        color="orange" 
                    />
                    <StatsCard 
                        label="Users" 
                        value={filterOptions.users?.length || 0} 
                        icon={FiUsers} 
                        color="indigo" 
                    />
                </div>
            )}

            {/* Filters */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-sm">
                <div className="flex flex-col gap-3">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1 relative">
                            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search by user, email, document type, service..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                        </div>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-w-[140px]"
                        >
                            <option value="all">All Statuses</option>
                            {filterOptions.statuses?.map((status) => (
                                <option key={status.value} value={status.value}>
                                    {status.label}
                                </option>
                            ))}
                        </select>
                        <select
                            value={serviceFilter}
                            onChange={(e) => setServiceFilter(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-w-[140px]"
                        >
                            <option value="all">All Services</option>
                            {filterOptions.services?.map((service) => (
                                <option key={service._id} value={service._id}>
                                    {service.name}
                                </option>
                            ))}
                        </select>
                        <select
                            value={docTypeFilter}
                            onChange={(e) => setDocTypeFilter(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-w-[140px]"
                        >
                            <option value="all">All Document Types</option>
                            {filterOptions.docTypes?.map((docType) => (
                                <option key={docType.value} value={docType.value}>
                                    {docType.label}
                                </option>
                            ))}
                        </select>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-w-[120px]"
                        >
                            <option value="createdAt">Date Created</option>
                            <option value="updatedAt">Date Updated</option>
                            <option value="status">Status</option>
                            <option value="docType">Document Type</option>
                        </select>
                        <button
                            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                            className="px-3 py-2.5 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all text-sm"
                        >
                            {sortOrder === 'desc' ? '↓ Desc' : '↑ Asc'}
                        </button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span>
                                Showing <span className="font-medium text-slate-700">{documents.length}</span> documents
                            </span>
                            {(searchQuery || statusFilter !== 'all' || serviceFilter !== 'all' || docTypeFilter !== 'all') && (
                                <button
                                    onClick={handleClearFilters}
                                    className="text-blue-600 hover:text-blue-700 font-medium"
                                >
                                    Clear filters
                                </button>
                            )}
                        </div>
                        {pagination.total > 0 && (
                            <span className="text-xs text-slate-500">
                                Page {pagination.currentPage} of {pagination.pages}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Grouped Document List */}
            {groupedData.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                        <FiFile className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">No Documents Found</h3>
                    <p className="text-sm text-slate-500 mt-1">
                        {searchQuery || statusFilter !== 'all' || serviceFilter !== 'all' || docTypeFilter !== 'all'
                            ? 'No documents match your current filters. Try adjusting your search criteria.'
                            : 'No documents have been uploaded yet.'}
                    </p>
                    {(searchQuery || statusFilter !== 'all' || serviceFilter !== 'all' || docTypeFilter !== 'all') && (
                        <button
                            onClick={handleClearFilters}
                            className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>
            ) : (
                <div className="space-y-4">
                    {groupedData.map((userGroup) => (
                        <GroupedDocumentCard
                            key={userGroup._id}
                            user={userGroup}
                            services={userGroup.services}
                            onApprove={handleApprove}
                            onReject={handleReject}
                            onResubmit={handleResubmit}
                            onView={handleView}
                            onDownload={handleDownload}
                        />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {pagination.total > pagination.limit && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
                    <button
                        onClick={() => handlePageChange(Math.max(0, pagination.skip - pagination.limit))}
                        disabled={pagination.skip === 0}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <FiChevronLeft className="w-4 h-4" />
                        Previous
                    </button>
                    <span className="text-sm text-slate-500">
                        Page {pagination.currentPage} of {pagination.pages}
                    </span>
                    <button
                        onClick={() => handlePageChange(Math.min(pagination.total - pagination.limit, pagination.skip + pagination.limit))}
                        disabled={pagination.skip + pagination.limit >= pagination.total}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Next
                        <FiChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default AdminDocsManagement;

