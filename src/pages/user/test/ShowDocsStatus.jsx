// src/components/user/ShowDocsStatus.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiCheckCircle,
    FiXCircle,
    FiClock,
    FiAlertCircle,
    FiRefreshCw,
    FiFile,
    FiEye,
    FiDownload,
    FiUser,
    FiFileText,
    FiCamera,
    FiMapPin,
    FiBriefcase,
    FiShield,
    FiAward,
    FiLoader,
    FiArrowLeft,
    FiHome,
    FiInfo,
    FiPaperclip,
    FiUsers,
    FiUserPlus,
    FiUserMinus,
    FiChevronDown,
    FiChevronUp,
} from 'react-icons/fi';
import { documentApi } from '../../api/documentApi';

// ==========================================================
// CONFIGURATION
// ==========================================================

const DOC_TYPE_ICONS = {
    aadhar_card: FiUser,
    pan_card: FiFileText,
    passport: FiUser,
    voter_id: FiUser,
    driving_license: FiUser,
    address_proof: FiMapPin,
    utility_bill: FiFileText,
    bank_statement: FiFileText,
    rental_agreement: FiFileText,
    business_license: FiBriefcase,
    gst_certificate: FiShield,
    company_registration: FiBriefcase,
    incorporation_certificate: FiAward,
    passport_photo: FiCamera,
    profile_photo: FiCamera,
    identity_proof: FiUser,
    other: FiFile,
};

const STATUS_CONFIG = {
    pending: {
        label: 'Pending Upload',
        color: 'bg-slate-100 text-slate-600',
        icon: FiClock,
        borderColor: 'border-slate-200',
        bgColor: 'bg-slate-50',
        badgeColor: 'bg-slate-100 text-slate-600',
    },
    uploaded: {
        label: 'Awaiting Review',
        color: 'bg-blue-100 text-blue-700',
        icon: FiClock,
        borderColor: 'border-blue-200',
        bgColor: 'bg-blue-50',
        badgeColor: 'bg-blue-100 text-blue-600',
    },
    under_review: {
        label: 'Under Review',
        color: 'bg-purple-100 text-purple-700',
        icon: FiAlertCircle,
        borderColor: 'border-purple-200',
        bgColor: 'bg-purple-50',
        badgeColor: 'bg-purple-100 text-purple-600',
    },
    approved: {
        label: 'Approved',
        color: 'bg-emerald-100 text-emerald-700',
        icon: FiCheckCircle,
        borderColor: 'border-emerald-200',
        bgColor: 'bg-emerald-50',
        badgeColor: 'bg-emerald-100 text-emerald-600',
    },
    rejected: {
        label: 'Rejected',
        color: 'bg-red-100 text-red-700',
        icon: FiXCircle,
        borderColor: 'border-red-200',
        bgColor: 'bg-red-50',
        badgeColor: 'bg-red-100 text-red-600',
    },
    resubmit: {
        label: 'Resubmit Required',
        color: 'bg-orange-100 text-orange-700',
        icon: FiRefreshCw,
        borderColor: 'border-orange-200',
        bgColor: 'bg-orange-50',
        badgeColor: 'bg-orange-100 text-orange-600',
    },
};

// ==========================================================
// SUB-COMPONENT: PersonDocumentItem
// ==========================================================

const PersonDocumentItem = ({ person, docKey, onView, onDownload }) => {
    const statusConfig = STATUS_CONFIG[person.status] || STATUS_CONFIG.pending;
    const StatusIcon = statusConfig.icon;
    const isUploaded = !!person.document;
    const doc = person.document;

    return (
        <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center gap-3 p-2.5 rounded-lg border ${statusConfig.borderColor} ${statusConfig.bgColor} transition-all hover:shadow-sm`}
        >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center flex-shrink-0">
                <FiUser className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-slate-700 truncate">
                        {person.personLabel || `Person ${person.personNumber}`}
                    </span>
                    <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${statusConfig.badgeColor} border ${statusConfig.borderColor}`}>
                        <StatusIcon className="w-2.5 h-2.5" />
                        {statusConfig.label}
                    </span>
                </div>
                {isUploaded && doc && (
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-500 truncate max-w-[120px]">
                            {doc.fileName || 'Document'}
                        </span>
                        {doc.fileSize && (
                            <>
                                <span className="text-[10px] text-slate-300">•</span>
                                <span className="text-[10px] text-slate-400">
                                    {(doc.fileSize / 1024).toFixed(1)} KB
                                </span>
                            </>
                        )}
                    </div>
                )}
            </div>
            {isUploaded && doc?._id && (
                <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                        onClick={() => onView(doc._id)}
                        className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                        title="View Document"
                    >
                        <FiEye className="w-3.5 h-3.5" />
                    </button>
                    <button
                        onClick={() => onDownload(doc._id)}
                        className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-all"
                        title="Download Document"
                    >
                        <FiDownload className="w-3.5 h-3.5" />
                    </button>
                </div>
            )}
        </motion.div>
    );
};

// ==========================================================
// SUB-COMPONENT: DocumentStatusItem
// ==========================================================

const DocumentStatusItem = ({ item, index, onView, onDownload }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const Icon = DOC_TYPE_ICONS[item.docKey] || FiFile;
    const statusConfig = STATUS_CONFIG[item.status] || STATUS_CONFIG.pending;
    const StatusIcon = statusConfig.icon;
    const isSubmitted = !!item.document;
    const doc = item.document;
    const hasMultiplePersons = (item.personDocuments?.length || 0) > 1;

    // Count statuses
    const totalPersons = item.personDocuments?.length || 0;
    const uploadedPersons = item.personDocuments?.filter(p => p.isUploaded).length || 0;
    const approvedPersons = item.personDocuments?.filter(p => p.status === 'approved').length || 0;
    const rejectedPersons = item.personDocuments?.filter(p => p.status === 'rejected').length || 0;
    const resubmitPersons = item.personDocuments?.filter(p => p.status === 'resubmit').length || 0;

    // Determine overall status for the document
    let overallStatus = item.status;
    if (totalPersons > 0) {
        if (approvedPersons === totalPersons) overallStatus = 'approved';
        else if (rejectedPersons > 0) overallStatus = 'rejected';
        else if (resubmitPersons > 0) overallStatus = 'resubmit';
        else if (uploadedPersons === totalPersons) overallStatus = 'uploaded';
        else if (uploadedPersons > 0) overallStatus = 'uploaded';
        else overallStatus = 'pending';
    }

    const overallStatusConfig = STATUS_CONFIG[overallStatus] || STATUS_CONFIG.pending;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className={`border-b border-slate-100 last:border-b-0 transition-colors hover:${overallStatusConfig.bgColor}`}
        >
            <div className="px-6 py-4 flex items-start gap-4 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
                {/* Icon */}
                <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        overallStatus === 'approved'
                            ? 'bg-emerald-100 text-emerald-600'
                            : overallStatus === 'rejected'
                            ? 'bg-red-100 text-red-600'
                            : overallStatus === 'resubmit'
                            ? 'bg-orange-100 text-orange-600'
                            : isSubmitted
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-slate-100 text-slate-400'
                    }`}
                >
                    <Icon className="w-5 h-5" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div>
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-sm font-medium text-slate-800">
                                    {item.docLabel || item.docKey.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </span>
                                {item.isRequired !== false && (
                                    <span className="text-xs text-red-500">*</span>
                                )}
                                {hasMultiplePersons && (
                                    <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">
                                        <FiUsers className="w-3 h-3" />
                                        {totalPersons} persons
                                    </span>
                                )}
                            </div>
                            {item.docDescription && (
                                <p className="text-xs text-slate-500 mt-0.5">{item.docDescription}</p>
                            )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <span
                                className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium border ${overallStatusConfig.color} ${overallStatusConfig.borderColor}`}
                            >
                                <StatusIcon className="w-3.5 h-3.5" />
                                {overallStatusConfig.label}
                            </span>
                            {hasMultiplePersons && (
                                <button
                                    className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsExpanded(!isExpanded);
                                    }}
                                >
                                    {isExpanded ? (
                                        <FiChevronUp className="w-4 h-4" />
                                    ) : (
                                        <FiChevronDown className="w-4 h-4" />
                                    )}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Progress for multiple persons */}
                    {hasMultiplePersons && (
                        <div className="mt-2">
                            <div className="flex items-center gap-3 text-[10px] text-slate-500">
                                <span>{uploadedPersons}/{totalPersons} uploaded</span>
                                {approvedPersons > 0 && (
                                    <span className="text-emerald-600">✓ {approvedPersons} approved</span>
                                )}
                                {rejectedPersons > 0 && (
                                    <span className="text-red-600">✗ {rejectedPersons} rejected</span>
                                )}
                                {resubmitPersons > 0 && (
                                    <span className="text-orange-600">↻ {resubmitPersons} resubmit</span>
                                )}
                            </div>
                            <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden mt-1">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                        overallStatus === 'approved'
                                            ? 'bg-emerald-500'
                                            : overallStatus === 'rejected'
                                            ? 'bg-red-500'
                                            : overallStatus === 'resubmit'
                                            ? 'bg-orange-500'
                                            : 'bg-blue-500'
                                    }`}
                                    style={{ width: `${totalPersons > 0 ? (uploadedPersons / totalPersons) * 100 : 0}%` }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Feedback for rejected/resubmit */}
                    {(item.status === 'rejected' || item.status === 'resubmit') && item.feedback && (
                        <div className={`mt-2 text-xs px-3 py-1.5 rounded-lg inline-block ${
                            item.status === 'rejected' 
                                ? 'bg-red-50 text-red-600 border border-red-200' 
                                : 'bg-orange-50 text-orange-600 border border-orange-200'
                        }`}>
                            <span className="font-medium">Feedback:</span> {item.feedback}
                        </div>
                    )}
                </div>

                {/* Actions for single person */}
                {!hasMultiplePersons && isSubmitted && doc?._id && (
                    <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onView(doc._id);
                            }}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                            title="View Document"
                        >
                            <FiEye className="w-4 h-4" />
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onDownload(doc._id);
                            }}
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                            title="Download Document"
                        >
                            <FiDownload className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </div>

            {/* Expanded Persons List */}
            <AnimatePresence>
                {isExpanded && hasMultiplePersons && item.personDocuments && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-4 pt-1 border-t border-slate-100 space-y-2">
                            {item.personDocuments.map((person, idx) => (
                                <PersonDocumentItem
                                    key={idx}
                                    person={person}
                                    docKey={item.docKey}
                                    onView={onView}
                                    onDownload={onDownload}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

// ==========================================================
// MAIN COMPONENT: ShowDocsStatus
// ==========================================================

const ShowDocsStatus = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    // State
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [documentData, setDocumentData] = useState(null);
    const [serviceName, setServiceName] = useState('');
    const [requirements, setRequirements] = useState([]);
    const [overallStats, setOverallStats] = useState({
        totalRequired: 0,
        submittedCount: 0,
        approvedCount: 0,
        rejectedCount: 0,
        pendingCount: 0,
        totalPersons: 0,
        uploadedPersons: 0,
        approvedPersons: 0,
    });

    // Fetch data
    useEffect(() => {
        console.log('🔍 [ShowDocsStatus] Component mounted');
        console.log('🔍 [ShowDocsStatus] Service ID:', serviceId);

        if (!serviceId) {
            setError('Service ID is missing from URL');
            setLoading(false);
            return;
        }

        if (serviceId.length !== 24) {
            setError(`Invalid service ID format (expected 24 characters, got ${serviceId.length})`);
            setLoading(false);
            return;
        }

        fetchDocumentStatus();
    }, [serviceId]);

    const fetchDocumentStatus = async () => {
        try {
            setLoading(true);
            setError(null);

            console.log('📄 [ShowDocsStatus] Fetching data for service:', serviceId);

            const response = await documentApi.getUserServiceDocs(serviceId);

            console.log('📄 [ShowDocsStatus] Response:', response.data);

            const data = response.data?.data || response.data || {};

            // ✅ Extract data from response
            const service = data.service || {};
            const requirementsList = data.requirements || [];
            const overall = data.overall || {};

            console.log('📋 [ShowDocsStatus] Requirements:', requirementsList);
            console.log('📊 [ShowDocsStatus] Overall:', overall);

            // ✅ Set service name
            setServiceName(service.name || 'Service');

            // ✅ Set requirements with person documents
            setRequirements(requirementsList);

            // ✅ Calculate per-person stats
            let totalPersons = 0;
            let uploadedPersons = 0;
            let approvedPersons = 0;

            requirementsList.forEach(req => {
                if (req.personDocuments) {
                    totalPersons += req.personDocuments.length;
                    uploadedPersons += req.personDocuments.filter(p => p.isUploaded).length;
                    approvedPersons += req.personDocuments.filter(p => p.status === 'approved').length;
                }
            });

            // ✅ Set overall stats
            setOverallStats({
                totalRequired: overall.totalRequired || requirementsList.length || 0,
                submittedCount: overall.totalUploaded || 0,
                approvedCount: overall.totalApproved || 0,
                rejectedCount: overall.totalRejected || 0,
                pendingCount: overall.totalRequired - (overall.totalUploaded || 0),
                totalPersons: totalPersons,
                uploadedPersons: uploadedPersons,
                approvedPersons: approvedPersons,
            });

            setDocumentData(data);

        } catch (err) {
            console.error('❌ [ShowDocsStatus] Error:', err);
            setError(err.response?.data?.message || 'Failed to load document status');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Calculate statistics from requirements
    const getStats = () => {
        const total = requirements.length;
        let submitted = 0;
        let approved = 0;
        let rejected = 0;
        let resubmit = 0;
        let underReview = 0;
        let pending = 0;

        requirements.forEach(item => {
            // Check if any person has uploaded
            const hasUploaded = item.personDocuments?.some(p => p.isUploaded) || false;
            const allUploaded = item.personDocuments?.every(p => p.isUploaded) || false;
            const allApproved = item.personDocuments?.every(p => p.status === 'approved') || false;
            const hasRejected = item.personDocuments?.some(p => p.status === 'rejected') || false;
            const hasResubmit = item.personDocuments?.some(p => p.status === 'resubmit') || false;

            if (allApproved && item.personDocuments?.length > 0) {
                approved++;
            } else if (hasRejected) {
                rejected++;
            } else if (hasResubmit) {
                resubmit++;
            } else if (allUploaded && item.personDocuments?.length > 0) {
                underReview++;
            } else if (hasUploaded) {
                submitted++;
            } else {
                pending++;
            }
        });

        return { total, submitted, approved, rejected, resubmit, underReview, pending };
    };

    const stats = getStats();
    const progressPercent = overallStats.totalPersons > 0 
        ? Math.round((overallStats.approvedPersons / overallStats.totalPersons) * 100) 
        : 0;
    const isComplete = overallStats.approvedPersons === overallStats.totalPersons && overallStats.totalPersons > 0;
    const hasRejected = stats.rejected > 0;
    const hasResubmit = stats.resubmit > 0;

    // Handlers
    const handleViewDocument = (docId) => {
        if (docId) {
            window.open(`/api/documents/view/${docId}`, '_blank');
        }
    };

    const handleDownloadDocument = (docId) => {
        if (docId) {
            window.location.href = `/api/documents/download/${docId}`;
        }
    };

    const handleGoBack = () => navigate(-1);
    const handleGoHome = () => navigate('/dashboard');
    const handleRetry = () => fetchDocumentStatus();

    // ==========================================================
    // RENDER: LOADING STATE
    // ==========================================================
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
                            <div className="px-6 py-20 text-center">
                                <FiLoader className="w-12 h-12 mx-auto mb-4 text-blue-500 animate-spin" />
                                <p className="text-sm font-medium text-slate-700">Loading document status...</p>
                                <p className="text-xs text-slate-400 mt-1">Please wait</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================================
    // RENDER: ERROR STATE
    // ==========================================================
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-red-200 rounded-2xl overflow-hidden shadow-lg">
                            <div className="px-6 py-12 text-center">
                                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FiAlertCircle className="w-8 h-8 text-red-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-red-700 mb-2">Something went wrong</h3>
                                <p className="text-sm text-red-600 max-w-md mx-auto">{error}</p>
                                {serviceId && (
                                    <p className="text-xs text-red-500 mt-2 font-mono">
                                        Service ID: {serviceId}
                                    </p>
                                )}
                                <div className="flex items-center justify-center gap-3 mt-6">
                                    <button
                                        onClick={handleRetry}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        <FiRefreshCw className="w-4 h-4" />
                                        Retry
                                    </button>
                                    <button
                                        onClick={handleGoHome}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors text-sm font-medium"
                                    >
                                        <FiHome className="w-4 h-4" />
                                        Dashboard
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================================
    // RENDER: MAIN CONTENT
    // ==========================================================
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-6 sm:py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Navigation Bar */}
                    <div className="flex items-center justify-between mb-4 bg-white rounded-xl px-4 py-3 shadow-sm border border-slate-200">
                        <button
                            onClick={handleGoBack}
                            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            <FiArrowLeft className="w-4 h-4" />
                            <span className="hidden sm:inline">Back</span>
                        </button>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="hidden sm:inline">Service:</span>
                            <span className="font-medium text-slate-700">{serviceName}</span>
                        </div>
                        <button
                            onClick={handleGoHome}
                            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            <FiHome className="w-4 h-4" />
                            <span className="hidden sm:inline">Dashboard</span>
                        </button>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
                        {/* Header with Stats */}
                        <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Document Status</h2>
                                    <p className="text-sm text-slate-500 mt-0.5">{serviceName}</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <div className="flex items-center gap-4 text-sm">
                                        <span className="text-slate-500">
                                            <span className="font-semibold text-slate-700">{overallStats.uploadedPersons}</span> of {overallStats.totalPersons} person uploads
                                        </span>
                                        {isComplete && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                                                <FiCheckCircle className="w-3.5 h-3.5" />
                                                Complete
                                            </span>
                                        )}
                                        {hasRejected && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                                                <FiXCircle className="w-3.5 h-3.5" />
                                                {stats.rejected} Rejected
                                            </span>
                                        )}
                                        {hasResubmit && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                                                <FiRefreshCw className="w-3.5 h-3.5" />
                                                {stats.resubmit} Resubmit
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            {overallStats.totalPersons > 0 && (
                                <div className="mt-4">
                                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                                        <span>Overall Progress</span>
                                        <span className="font-medium">{progressPercent}%</span>
                                    </div>
                                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-700 ease-out ${
                                                isComplete
                                                    ? 'bg-emerald-500'
                                                    : hasRejected
                                                    ? 'bg-red-500'
                                                    : hasResubmit
                                                    ? 'bg-orange-500'
                                                    : 'bg-blue-500'
                                            }`}
                                            style={{ width: `${progressPercent}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Quick Stats */}
                            {requirements.length > 0 && (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Documents</p>
                                        <p className="text-lg font-bold text-slate-700">{requirements.length}</p>
                                    </div>
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Persons</p>
                                        <p className="text-lg font-bold text-blue-600">{overallStats.totalPersons}</p>
                                    </div>
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Uploaded</p>
                                        <p className="text-lg font-bold text-emerald-600">{overallStats.uploadedPersons}</p>
                                    </div>
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Approved</p>
                                        <p className="text-lg font-bold text-emerald-600">{overallStats.approvedPersons}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Document List */}
                        <div className="divide-y divide-slate-100">
                            {requirements.length === 0 ? (
                                <div className="px-6 py-16 text-center text-slate-500">
                                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <FiFile className="w-8 h-8 text-slate-400" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-700">No documents required</p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        This service doesn't require any document uploads
                                    </p>
                                    <button
                                        onClick={handleGoHome}
                                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        <FiHome className="w-4 h-4" />
                                        Go to Dashboard
                                    </button>
                                </div>
                            ) : (
                                requirements.map((item, index) => (
                                    <DocumentStatusItem
                                        key={item.docKey || index}
                                        item={item}
                                        index={index}
                                        onView={handleViewDocument}
                                        onDownload={handleDownloadDocument}
                                    />
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {requirements.length > 0 && (
                            <div className="px-6 py-3 border-t border-slate-200 bg-slate-50/50">
                                <div className="flex items-center justify-between text-xs text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <FiInfo className="w-3.5 h-3.5" />
                                        <span>Documents with <span className="text-red-500">*</span> are required</span>
                                    </div>
                                    <div>
                                        Last updated: {new Date().toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShowDocsStatus;















// old code 

// src/components/user/ShowDocsStatus.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FiCheckCircle,
    FiXCircle,
    FiClock,
    FiAlertCircle,
    FiRefreshCw,
    FiFile,
    FiEye,
    FiDownload,
    FiUser,
    FiFileText,
    FiCamera,
    FiMapPin,
    FiBriefcase,
    FiShield,
    FiAward,
    FiLoader,
    FiArrowLeft,
    FiHome,
    FiInfo,
    FiPaperclip,
} from 'react-icons/fi';
import { documentApi } from '../../api/documentApi';

// ==========================================================
// CONFIGURATION
// ==========================================================

const DOC_TYPE_ICONS = {
    aadhar_card: FiUser,
    pan_card: FiFileText,
    passport: FiUser,
    voter_id: FiUser,
    driving_license: FiUser,
    address_proof: FiMapPin,
    utility_bill: FiFileText,
    bank_statement: FiFileText,
    rental_agreement: FiFileText,
    business_license: FiBriefcase,
    gst_certificate: FiShield,
    company_registration: FiBriefcase,
    incorporation_certificate: FiAward,
    passport_photo: FiCamera,
    profile_photo: FiCamera,
    identity_proof: FiUser,
    other: FiFile,
};

const STATUS_CONFIG = {
    pending: {
        label: 'Pending Upload',
        color: 'bg-slate-100 text-slate-600',
        icon: FiClock,
        borderColor: 'border-slate-200',
        bgColor: 'bg-slate-50',
    },
    uploaded: {
        label: 'Awaiting Review',
        color: 'bg-blue-100 text-blue-700',
        icon: FiClock,
        borderColor: 'border-blue-200',
        bgColor: 'bg-blue-50',
    },
    under_review: {
        label: 'Under Review',
        color: 'bg-purple-100 text-purple-700',
        icon: FiAlertCircle,
        borderColor: 'border-purple-200',
        bgColor: 'bg-purple-50',
    },
    approved: {
        label: 'Approved',
        color: 'bg-emerald-100 text-emerald-700',
        icon: FiCheckCircle,
        borderColor: 'border-emerald-200',
        bgColor: 'bg-emerald-50',
    },
    rejected: {
        label: 'Rejected',
        color: 'bg-red-100 text-red-700',
        icon: FiXCircle,
        borderColor: 'border-red-200',
        bgColor: 'bg-red-50',
    },
    resubmit: {
        label: 'Resubmit Required',
        color: 'bg-orange-100 text-orange-700',
        icon: FiRefreshCw,
        borderColor: 'border-orange-200',
        bgColor: 'bg-orange-50',
    },
};

// ==========================================================
// MAIN COMPONENT: ShowDocsStatus
// ==========================================================

const ShowDocsStatus = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    // State
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [documentData, setDocumentData] = useState(null);
    const [serviceName, setServiceName] = useState('');
    const [requirements, setRequirements] = useState([]);
    const [overallStats, setOverallStats] = useState({
        totalRequired: 0,
        submittedCount: 0,
        approvedCount: 0,
        rejectedCount: 0,
        pendingCount: 0,
    });

    // Fetch data
    useEffect(() => {
        console.log('🔍 [ShowDocsStatus] Component mounted');
        console.log('🔍 [ShowDocsStatus] Service ID:', serviceId);

        if (!serviceId) {
            setError('Service ID is missing from URL');
            setLoading(false);
            return;
        }

        if (serviceId.length !== 24) {
            setError(`Invalid service ID format (expected 24 characters, got ${serviceId.length})`);
            setLoading(false);
            return;
        }

        fetchDocumentStatus();
    }, [serviceId]);

    const fetchDocumentStatus = async () => {
        try {
            setLoading(true);
            setError(null);

            console.log('📄 [ShowDocsStatus] Fetching data for service:', serviceId);

            const [docsRes] = await Promise.all([
                documentApi.getUserServiceDocs(serviceId),
            ]);

            console.log('📄 [ShowDocsStatus] Response:', docsRes.data);

            const data = docsRes.data?.data || docsRes.data || {};

            // ✅ Extract data from response
            const service = data.service || {};
            const requirementsList = data.requirements || [];
            const overall = data.overall || {};

            console.log('📋 [ShowDocsStatus] Requirements:', requirementsList);
            console.log('📊 [ShowDocsStatus] Overall:', overall);

            // ✅ Set service name
            setServiceName(service.name || 'Service');

            // ✅ Set requirements with document data
            setRequirements(requirementsList);

            // ✅ Set overall stats
            setOverallStats({
                totalRequired: overall.totalRequired || requirementsList.length || 0,
                submittedCount: overall.submittedCount || 0,
                approvedCount: overall.approvedCount || 0,
                rejectedCount: overall.rejectedCount || 0,
                pendingCount: overall.pendingCount || 0,
            });

            setDocumentData(data);

        } catch (err) {
            console.error('❌ [ShowDocsStatus] Error:', err);
            setError(err.response?.data?.message || 'Failed to load document status');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Calculate statistics from requirements
    const getStats = () => {
        const total = requirements.length;
        const submitted = requirements.filter(r => r.status !== 'pending' && r.document).length;
        const approved = requirements.filter(r => r.status === 'approved').length;
        const rejected = requirements.filter(r => r.status === 'rejected').length;
        const resubmit = requirements.filter(r => r.status === 'resubmit').length;
        const underReview = requirements.filter(r => r.status === 'under_review' || r.status === 'uploaded').length;
        const pending = requirements.filter(r => r.status === 'pending' && !r.document).length;

        return { total, submitted, approved, rejected, resubmit, underReview, pending };
    };

    const stats = getStats();
    const progressPercent = stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0;
    const isComplete = stats.approved === stats.total && stats.total > 0;
    const hasRejected = stats.rejected > 0;
    const hasResubmit = stats.resubmit > 0;

    // Handlers
    const handleViewDocument = (docId) => {
        if (docId) {
            window.open(`/api/documents/view/${docId}`, '_blank');
        }
    };

    const handleDownloadDocument = (docId) => {
        if (docId) {
            window.location.href = `/api/documents/download/${docId}`;
        }
    };

    const handleGoBack = () => navigate(-1);
    const handleGoHome = () => navigate('/dashboard');
    const handleRetry = () => fetchDocumentStatus();

    // ==========================================================
    // RENDER: LOADING STATE
    // ==========================================================
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
                            <div className="px-6 py-20 text-center">
                                <FiLoader className="w-12 h-12 mx-auto mb-4 text-blue-500 animate-spin" />
                                <p className="text-sm font-medium text-slate-700">Loading document status...</p>
                                <p className="text-xs text-slate-400 mt-1">Please wait</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================================
    // RENDER: ERROR STATE
    // ==========================================================
    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white border border-red-200 rounded-2xl overflow-hidden shadow-lg">
                            <div className="px-6 py-12 text-center">
                                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <FiAlertCircle className="w-8 h-8 text-red-500" />
                                </div>
                                <h3 className="text-lg font-semibold text-red-700 mb-2">Something went wrong</h3>
                                <p className="text-sm text-red-600 max-w-md mx-auto">{error}</p>
                                {serviceId && (
                                    <p className="text-xs text-red-500 mt-2 font-mono">
                                        Service ID: {serviceId}
                                    </p>
                                )}
                                <div className="flex items-center justify-center gap-3 mt-6">
                                    <button
                                        onClick={handleRetry}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        <FiRefreshCw className="w-4 h-4" />
                                        Retry
                                    </button>
                                    <button
                                        onClick={handleGoHome}
                                        className="inline-flex items-center gap-2 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors text-sm font-medium"
                                    >
                                        <FiHome className="w-4 h-4" />
                                        Dashboard
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================================
    // RENDER: MAIN CONTENT
    // ==========================================================
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-6 sm:py-8">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Navigation Bar */}
                    <div className="flex items-center justify-between mb-4 bg-white rounded-xl px-4 py-3 shadow-sm border border-slate-200">
                        <button
                            onClick={handleGoBack}
                            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors"
                        >
                            <FiArrowLeft className="w-4 h-4" />
                            <span className="hidden sm:inline">Back</span>
                        </button>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="hidden sm:inline">Service:</span>
                            <span className="font-medium text-slate-700">{serviceName}</span>
                        </div>
                        <button
                            onClick={handleGoHome}
                            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            <FiHome className="w-4 h-4" />
                            <span className="hidden sm:inline">Dashboard</span>
                        </button>
                    </div>

                    {/* Main Card */}
                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg">
                        {/* Header with Stats */}
                        <div className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Document Status</h2>
                                    <p className="text-sm text-slate-500 mt-0.5">{serviceName}</p>
                                </div>
                                <div className="flex flex-wrap items-center gap-3">
                                    <div className="flex items-center gap-4 text-sm">
                                        <span className="text-slate-500">
                                            <span className="font-semibold text-slate-700">{stats.submitted}</span> of {stats.total} submitted
                                        </span>
                                        {isComplete && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                                                <FiCheckCircle className="w-3.5 h-3.5" />
                                                Complete
                                            </span>
                                        )}
                                        {hasRejected && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                                                <FiXCircle className="w-3.5 h-3.5" />
                                                {stats.rejected} Rejected
                                            </span>
                                        )}
                                        {hasResubmit && (
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                                                <FiRefreshCw className="w-3.5 h-3.5" />
                                                {stats.resubmit} Resubmit
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            {stats.total > 0 && (
                                <div className="mt-4">
                                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                                        <span>Progress</span>
                                        <span className="font-medium">{progressPercent}%</span>
                                    </div>
                                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-700 ease-out ${
                                                isComplete
                                                    ? 'bg-emerald-500'
                                                    : hasRejected
                                                    ? 'bg-red-500'
                                                    : hasResubmit
                                                    ? 'bg-orange-500'
                                                    : 'bg-blue-500'
                                            }`}
                                            style={{ width: `${progressPercent}%` }}
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Quick Stats */}
                            {stats.total > 0 && (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Total</p>
                                        <p className="text-lg font-bold text-slate-700">{stats.total}</p>
                                    </div>
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Submitted</p>
                                        <p className="text-lg font-bold text-blue-600">{stats.submitted}</p>
                                    </div>
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Approved</p>
                                        <p className="text-lg font-bold text-emerald-600">{stats.approved}</p>
                                    </div>
                                    <div className="bg-white rounded-lg px-3 py-2 border border-slate-200 text-center">
                                        <p className="text-xs text-slate-500">Pending</p>
                                        <p className="text-lg font-bold text-amber-600">{stats.pending}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Document List */}
                        <div className="divide-y divide-slate-100">
                            {requirements.length === 0 ? (
                                <div className="px-6 py-16 text-center text-slate-500">
                                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <FiFile className="w-8 h-8 text-slate-400" />
                                    </div>
                                    <p className="text-sm font-medium text-slate-700">No documents required</p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        This service doesn't require any document uploads
                                    </p>
                                    <button
                                        onClick={handleGoHome}
                                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                                    >
                                        <FiHome className="w-4 h-4" />
                                        Go to Dashboard
                                    </button>
                                </div>
                            ) : (
                                requirements.map((item, index) => {
                                    const Icon = DOC_TYPE_ICONS[item.docType] || FiFile;
                                    const statusConfig = STATUS_CONFIG[item.status] || STATUS_CONFIG.pending;
                                    const StatusIcon = statusConfig.icon;
                                    const isSubmitted = !!item.document;
                                    const doc = item.document;

                                    return (
                                        <motion.div
                                            key={item.docType || index}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.06 }}
                                            className={`px-6 py-4 flex items-start gap-4 hover:${statusConfig.bgColor} transition-colors`}
                                        >
                                            {/* Icon */}
                                            <div
                                                className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                                    item.status === 'approved'
                                                        ? 'bg-emerald-100 text-emerald-600'
                                                        : item.status === 'rejected'
                                                        ? 'bg-red-100 text-red-600'
                                                        : item.status === 'resubmit'
                                                        ? 'bg-orange-100 text-orange-600'
                                                        : isSubmitted
                                                        ? 'bg-blue-100 text-blue-600'
                                                        : 'bg-slate-100 text-slate-400'
                                                }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                            </div>

                                            {/* Info */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                                    <div>
                                                        <span className="text-sm font-medium text-slate-800">
                                                            {item.docLabel || item.docType.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                                        </span>
                                                        {item.isRequired !== false && (
                                                            <span className="ml-2 text-xs text-red-500">*</span>
                                                        )}
                                                        {item.docDescription && (
                                                            <p className="text-xs text-slate-500 mt-0.5">{item.docDescription}</p>
                                                        )}
                                                    </div>
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium border ${statusConfig.color} ${statusConfig.borderColor}`}
                                                    >
                                                        <StatusIcon className="w-3.5 h-3.5" />
                                                        {statusConfig.label}
                                                    </span>
                                                </div>

                                                {/* Document details if submitted */}
                                                {isSubmitted && doc && (
                                                    <div className="flex flex-wrap items-center gap-3 mt-2 text-xs">
                                                        <span className="flex items-center gap-1 text-slate-600">
                                                            <FiPaperclip className="w-3.5 h-3.5 text-slate-400" />
                                                            <span className="truncate max-w-[150px]">{doc.fileName || 'Document'}</span>
                                                        </span>
                                                        {doc.fileSize && (
                                                            <span className="text-slate-400">•</span>
                                                        )}
                                                        {doc.fileSize && (
                                                            <span className="text-slate-500">{(doc.fileSize / 1024).toFixed(1)} KB</span>
                                                        )}
                                                        {doc.uploadedAt && (
                                                            <>
                                                                <span className="text-slate-400">•</span>
                                                                <span className="text-slate-500">
                                                                    Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                                                                </span>
                                                            </>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Feedback for rejected/resubmit */}
                                                {(item.status === 'rejected' || item.status === 'resubmit') && item.feedback && (
                                                    <div className={`mt-2 text-xs px-3 py-1.5 rounded-lg inline-block ${
                                                        item.status === 'rejected' 
                                                            ? 'bg-red-50 text-red-600 border border-red-200' 
                                                            : 'bg-orange-50 text-orange-600 border border-orange-200'
                                                    }`}>
                                                        <span className="font-medium">Feedback:</span> {item.feedback}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Actions */}
                                            <div className="flex items-center gap-1 flex-shrink-0">
                                                {isSubmitted && doc?._id ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleViewDocument(doc._id)}
                                                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                            title="View Document"
                                                        >
                                                            <FiEye className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDownloadDocument(doc._id)}
                                                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                                                            title="Download Document"
                                                        >
                                                            <FiDownload className="w-4 h-4" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <span className="text-xs text-slate-400 px-2 whitespace-nowrap">
                                                        Not uploaded
                                                    </span>
                                                )}
                                            </div>
                                        </motion.div>
                                    );
                                })
                            )}
                        </div>

                        {/* Footer */}
                        {requirements.length > 0 && (
                            <div className="px-6 py-3 border-t border-slate-200 bg-slate-50/50">
                                <div className="flex items-center justify-between text-xs text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <FiInfo className="w-3.5 h-3.5" />
                                        <span>Documents with <span className="text-red-500">*</span> are required</span>
                                    </div>
                                    <div>
                                        Last updated: {new Date().toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


export default ShowDocsStatus;