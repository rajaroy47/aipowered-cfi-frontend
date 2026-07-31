// src/pages/user/UserDocsUpload.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiUpload,
    FiFile,
    FiCheckCircle,
    FiXCircle,
    FiClock,
    FiAlertCircle,
    FiRefreshCw,
    FiEye,
    FiDownload,
    FiTrash2,
    FiInfo,
    FiCheck,
    FiLoader,
    FiCamera,
    FiUser,
    FiFileText,
    FiMapPin,
    FiBriefcase,
    FiShield,
    FiAward,
    FiDollarSign,
    FiTrendingUp,
    FiCalendar,
    FiPackage,
    FiArrowLeft,
    FiLock,
    FiShoppingBag,
    FiCreditCard,
    FiAlertTriangle,
    FiInfo as FiInfoIcon,
    FiUsers,
    FiPlus,
    FiMinus,
    FiX,
} from 'react-icons/fi';
import { LuBuilding } from 'react-icons/lu';
import { documentApi } from '../../api/documentApi';
import { paymentApi } from '../../api/paymentApi';
import { serviceApi } from '../../api/serviceApi';
import showToast from '../../components/common/Toast';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmModal from '../../components/common/ConfirmModal';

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
    company_registration: LuBuilding,
    incorporation_certificate: FiAward,
    passport_photo: FiCamera,
    profile_photo: FiCamera,
    identity_proof: FiUser,
    income_tax_return: FiDollarSign,
    financial_statement: FiTrendingUp,
    audit_report: FiFile,
    offer_letter: FiFile,
    employment_contract: FiFile,
    salary_slip: FiDollarSign,
    experience_certificate: FiAward,
    degree_certificate: FiAward,
    transcript: FiFile,
    professional_certification: FiAward,
    service_application: FiFile,
    project_proposal: FiFile,
    requirement_document: FiFile,
    testimonial: FiFile,
    consent_form: FiFile,
    family_declaration: FiUsers,
    other: FiFile,
};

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
    family_declaration: 'Family Declaration',
    other: 'Other Document',
};

const STATUS_CONFIG = {
    pending: {
        label: 'Pending Upload',
        color: 'bg-slate-100 text-slate-700 border-slate-200',
        icon: FiClock,
    },
    uploaded: {
        label: 'Uploaded - Awaiting Review',
        color: 'bg-blue-100 text-blue-700 border-blue-200',
        icon: FiClock,
    },
    under_review: {
        label: 'Under Review',
        color: 'bg-purple-100 text-purple-700 border-purple-200',
        icon: FiLoader,
    },
    approved: {
        label: 'Approved',
        color: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        icon: FiCheckCircle,
    },
    rejected: {
        label: 'Rejected',
        color: 'bg-red-100 text-red-700 border-red-200',
        icon: FiXCircle,
    },
    resubmit: {
        label: 'Resubmission Required',
        color: 'bg-orange-100 text-orange-700 border-orange-200',
        icon: FiRefreshCw,
    },
};

// ==========================================================
// HELPER FUNCTIONS
// ==========================================================

const formatFileSize = (sizeInMB) => {
    if (sizeInMB >= 1024) return `${(sizeInMB / 1024).toFixed(1)} GB`;
    return `${sizeInMB} MB`;
};

const getDocConfig = (docType) => {
    const configs = {
        aadhar_card: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: true, defaultCount: 1, maxCount: 10, minCount: 1, instanceNaming: 'director' },
        pan_card: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: true, defaultCount: 1, maxCount: 10, minCount: 1, instanceNaming: 'director' },
        passport: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: true, defaultCount: 1, maxCount: 10, minCount: 1, instanceNaming: 'director' },
        voter_id: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: true, defaultCount: 1, maxCount: 10, minCount: 1, instanceNaming: 'director' },
        driving_license: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: true, defaultCount: 1, maxCount: 10, minCount: 1, instanceNaming: 'director' },
        address_proof: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        utility_bill: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        bank_statement: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        rental_agreement: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        business_license: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        gst_certificate: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        company_registration: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        incorporation_certificate: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        passport_photo: { acceptedFormats: ['.jpg', '.jpeg', '.png'], maxSize: 2, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        profile_photo: { acceptedFormats: ['.jpg', '.jpeg', '.png'], maxSize: 2, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        identity_proof: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        income_tax_return: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        financial_statement: { acceptedFormats: ['.pdf', '.xls', '.xlsx'], maxSize: 10, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        audit_report: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        offer_letter: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        employment_contract: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        salary_slip: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        experience_certificate: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        degree_certificate: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        transcript: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        professional_certification: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        service_application: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        project_proposal: { acceptedFormats: ['.pdf'], maxSize: 10, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        requirement_document: { acceptedFormats: ['.pdf'], maxSize: 10, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        testimonial: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        consent_form: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
        family_declaration: { acceptedFormats: ['.pdf'], maxSize: 5, isMultiInstance: true, defaultCount: 1, maxCount: 10, minCount: 1, instanceNaming: 'family' },
        other: { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'], maxSize: 10, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 },
    };
    return configs[docType] || { acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], maxSize: 5, isMultiInstance: false, defaultCount: 1, maxCount: 1, minCount: 1 };
};

const getInstanceLabel = (docType, index, config) => {
    const roleMap = {
        director: 'Director',
        proprietor: 'Proprietor',
        partner: 'Partner',
        member: 'Member',
        family: 'Family Member',
        custom: 'Person',
    };
    const role = roleMap[config?.instanceNaming || 'director'] || 'Person';
    const label = DOC_TYPE_LABELS[docType] || docType;
    return `${role} ${index} ${label}`;
};

const getInstanceIndexFromLabel = (docLabel) => {
    if (!docLabel) return null;
    const match = docLabel.match(/^(?:Director|Proprietor|Partner|Member|Family)\s+(\d+)/i);
    return match ? parseInt(match[1], 10) : null;
};

const getInstanceIndex = (doc) => {
    if (!doc) return null;
    if (doc.instanceIndex !== undefined && doc.instanceIndex !== null && doc.instanceIndex !== '') {
        const n = Number(doc.instanceIndex);
        if (!Number.isNaN(n)) return n;
    }
    if (doc.formData?.instanceIndex !== undefined && doc.formData?.instanceIndex !== null && doc.formData?.instanceIndex !== '') {
        const n = Number(doc.formData.instanceIndex);
        if (!Number.isNaN(n)) return n;
    }
    return getInstanceIndexFromLabel(doc.docLabel);
};

const getDocId = (doc) => {
    if (!doc) return null;
    return doc._id || doc.id || null;
};

const isDocSubmitted = (doc) => {
    const docId = getDocId(doc);
    return !!(doc && doc.fileUrl && docId && !String(docId).startsWith('temp-'));
};

const isDocEditable = (doc) => {
    if (!doc) return true;
    if (typeof doc.canEdit === 'boolean') return doc.canEdit;
    const status = doc.status || 'pending';
    const isUploaded = isDocSubmitted(doc);
    return (status === 'pending' && !isUploaded) || status === 'resubmit';
};

// ==========================================================
// COMPONENT: DocumentUploadItem
// ==========================================================

const DocumentUploadItem = ({
    requirement,
    document,
    onUpload,
    onDelete,
    onView,
    onDownload,
    uploading,
    instanceIndex = null,
    isMultiInstance = false,
}) => {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showFormatInfo, setShowFormatInfo] = useState(false);

    const docType = requirement.docType;
    const Icon = DOC_TYPE_ICONS[docType] || FiFile;
    const config = getDocConfig(docType);
    const label = requirement.docLabel || DOC_TYPE_LABELS[docType] || docType;
    const status = document?.status || 'pending';
    const statusConfig = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
    const StatusIcon = statusConfig.icon;

    const docId = getDocId(document);
    const isUploaded = isDocSubmitted(document);
    const isEditable = isDocEditable(document);
    const isTemp = String(docId || '').startsWith('temp-');

    const hasBackendFlags = !!document && typeof document.isUploaded === 'boolean';
    const isRejected = hasBackendFlags ? document.isRejected : status === 'rejected';
    const isApproved = hasBackendFlags ? document.isApproved : status === 'approved';
    const isResubmit = hasBackendFlags ? document.isResubmit : status === 'resubmit';
    const isUnderReview = status === 'under_review' || status === 'uploaded';

    const canUpload = isEditable;
    const canDelete = isTemp || (isEditable && isResubmit);

    const formatExtensions = config.acceptedFormats?.join(', ') || '.pdf, .jpg, .jpeg, .png';
    const maxSize = config.maxSize || 5;
    const acceptString = config.acceptedFormats?.join(',') || '.pdf,.jpg,.jpeg,.png';
    const maxSizeDisplay = formatFileSize(maxSize);

    const displayLabel = instanceIndex
        ? getInstanceLabel(docType, instanceIndex, requirement)
        : label;

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const fileSizeMB = file.size / (1024 * 1024);
        if (fileSizeMB > maxSize) {
            showToast.error(`File size exceeds ${maxSize}MB limit. Please upload a smaller file.`);
            e.target.value = '';
            return;
        }

        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (!config.acceptedFormats.includes(fileExtension)) {
            showToast.error(`Invalid file format. Accepted: ${formatExtensions}`);
            e.target.value = '';
            return;
        }

        onUpload(docType, file, instanceIndex, 'upload');
        e.target.value = '';
    };

    const handleDelete = () => {
        if (isTemp) {
            onDelete(docId);
            return;
        }
        setShowDeleteModal(true);
    };

    const handleConfirmDelete = async () => {
        await onDelete(docId);
        setShowDeleteModal(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white border rounded-lg p-4 transition-all duration-200 ${
                isApproved
                    ? 'border-emerald-200 bg-emerald-50/30'
                    : isRejected
                    ? 'border-red-200 bg-red-50/30'
                    : isResubmit
                    ? 'border-orange-200 bg-orange-50/30'
                    : isUploaded
                    ? 'border-blue-200 bg-blue-50/30'
                    : 'border-slate-200 hover:border-slate-300'
            }`}
        >
            <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    isApproved ? 'bg-emerald-100 text-emerald-600'
                    : isRejected ? 'bg-red-100 text-red-600'
                    : isResubmit ? 'bg-orange-100 text-orange-600'
                    : isUploaded ? 'bg-blue-100 text-blue-600'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                    <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="font-medium text-slate-900 text-sm">{displayLabel}</h4>
                                {instanceIndex && (
                                    <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                                        #{instanceIndex}
                                    </span>
                                )}
                                {isMultiInstance && !instanceIndex && (
                                    <span className="text-[10px] font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded-full">
                                        Multi-Instance
                                    </span>
                                )}
                                {isTemp && (
                                    <span className="text-[10px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full">
                                        New
                                    </span>
                                )}
                                {isUnderReview && isUploaded && (
                                    <span className="text-[10px] font-medium text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-full">
                                        Under Review
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {requirement.docDescription || `Upload your ${label}`}
                            </p>

                            {!isUploaded && (
                                <div className="flex items-center gap-1 mt-1 flex-wrap">
                                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                                        <span className="font-medium">Accepted:</span> {formatExtensions}
                                    </span>
                                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                                        <span className="font-medium">Max:</span> {maxSizeDisplay}
                                    </span>
                                    <button
                                        onClick={() => setShowFormatInfo(!showFormatInfo)}
                                        className="text-slate-400 hover:text-slate-600 transition-colors"
                                    >
                                        <FiInfoIcon className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            )}

                            {showFormatInfo && (
                                <motion.div
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-700"
                                >
                                    <div className="flex items-start gap-2">
                                        <FiInfoIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="font-medium">File Requirements:</p>
                                            <ul className="mt-1 space-y-0.5 text-blue-600">
                                                <li>• <span className="font-medium">Formats:</span> {formatExtensions}</li>
                                                <li>• <span className="font-medium">Max Size:</span> {maxSizeDisplay}</li>
                                            </ul>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {isRejected && document?.review?.rejectionReason && (
                                <p className="text-xs text-red-600 mt-1 flex items-start gap-1">
                                    <FiAlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>Reason: {document.review.rejectionReason}</span>
                                </p>
                            )}
                            {isRejected && (
                                <p className="text-xs text-slate-500 mt-1 flex items-start gap-1">
                                    <FiInfoIcon className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>This document is locked. It will be available for resubmission once the admin marks it for resubmission.</span>
                                </p>
                            )}
                            {isResubmit && document?.review?.feedback && (
                                <p className="text-xs text-orange-600 mt-1 flex items-start gap-1">
                                    <FiInfo className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>Feedback: {document.review.feedback}</span>
                                </p>
                            )}
                            {isUnderReview && isUploaded && (
                                <p className="text-xs text-purple-500 mt-1 flex items-start gap-1">
                                    <FiClock className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>Document is under review. You will be notified once reviewed.</span>
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <span className={`inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full font-medium border ${statusConfig.color}`}>
                                <StatusIcon className="w-3 h-3" />
                                {statusConfig.label}
                            </span>
                            {canDelete && (
                                <button
                                    onClick={handleDelete}
                                    className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all flex-shrink-0"
                                    title={isTemp ? "Remove this field" : "Delete document"}
                                >
                                    <FiX className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>

                    {isUploaded && (
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                            <span className="truncate">{document.fileName}</span>
                            <span>•</span>
                            <span>{(document.fileSize / 1024).toFixed(1)} KB</span>
                        </div>
                    )}

                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                        {canUpload && (
                            <label className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                uploading
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    : isResubmit ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                                    : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                            }`}>
                                {uploading ? (
                                    <>
                                        <FiLoader className="w-3.5 h-3.5 animate-spin" />
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <FiUpload className="w-3.5 h-3.5" />
                                        {isResubmit ? 'Resubmit' : 'Upload'}
                                    </>
                                )}
                                <input type="file" className="hidden" onChange={handleFileChange} accept={acceptString} disabled={uploading} />
                            </label>
                        )}

                        {isUploaded && (
                            <>
                                <button onClick={() => onView(docId)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all">
                                    <FiEye className="w-3.5 h-3.5" /> View
                                </button>
                                <button onClick={() => onDownload(docId)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-all">
                                    <FiDownload className="w-3.5 h-3.5" /> Download
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleConfirmDelete}
                title="Delete Document"
                message={`Are you sure you want to delete "${displayLabel}"? This action cannot be undone.`}
                confirmText="Delete"
                confirmColor="red"
            />
        </motion.div>
    );
};

// ==========================================================
// COMPONENT: MultiInstanceDocumentGroup (FIXED - Adds ONLY ONE field)
// ==========================================================

const MultiInstanceDocumentGroup = ({
    requirement,
    documents,
    onUpload,
    onDelete,
    onView,
    onDownload,
    onAddInstance,
    uploading,
}) => {
    const docType = requirement.docType;
    const config = getDocConfig(docType);
    const label = DOC_TYPE_LABELS[docType] || docType;
    const defaultCount = requirement.defaultCount || config.defaultCount || 1;
    const maxCount = requirement.maxCount || config.maxCount || 10;

    // ✅ Get all existing instance indices
    const existingInstances = documents
        .map(doc => getInstanceIndex(doc))
        .filter((n) => n !== null && n !== undefined && n > 0);
    
    // ✅ Find the highest existing instance index
    const maxExisting = existingInstances.length > 0 ? Math.max(...existingInstances) : 0;
    
    // ✅ Count total documents for this docType
    const totalDocs = documents.filter(d => d.docType === docType).length;
    
    // ✅ Determine total instances to show:
    // - At least defaultCount
    // - At least maxExisting (if there are documents with higher indices)
    // - If there are more documents than current instances, use totalDocs
    let totalInstances = Math.max(defaultCount, maxExisting);
    if (totalDocs > totalInstances) {
        totalInstances = totalDocs;
    }
    totalInstances = Math.min(totalInstances, maxCount);

    // ✅ Build instance list - show all instances up to totalInstances
    const instances = [];
    for (let i = 1; i <= totalInstances; i++) {
        const doc = documents.find(d => getInstanceIndex(d) === i);
        instances.push({ index: i, document: doc || null });
    }

    // ✅ Status calculations
    const uploadedCount = instances.filter(inst => isDocSubmitted(inst.document)).length;
    const approvedCount = instances.filter(inst => inst.document?.status === 'approved').length;
    const rejectedCount = instances.filter(inst => inst.document?.status === 'rejected').length;
    const resubmitCount = instances.filter(inst => inst.document?.status === 'resubmit').length;
    const allApproved = uploadedCount >= defaultCount && instances.every(inst => inst.document?.status === 'approved');
    const allUploaded = uploadedCount >= defaultCount;
    const hasRejected = rejectedCount > 0;
    const hasResubmit = resubmitCount > 0;

    // ✅ Can add more instances?
    const canAddMore = totalInstances < maxCount && !allApproved;

    // ✅ Handle adding a new instance - adds ONLY ONE
    const handleAddInstance = () => {
        // ✅ Find the next available index (smallest missing number)
        const existingIndices = instances.map(inst => inst.index).filter(i => i > 0);
        let nextIndex = 1;
        
        // Find the smallest missing index
        for (let i = 1; i <= maxCount + 1; i++) {
            if (!existingIndices.includes(i)) {
                nextIndex = i;
                break;
            }
        }
        
        // If all indices are taken up to maxCount, don't add more
        if (nextIndex > maxCount) {
            showToast.warning('Maximum instances reached');
            return;
        }

        const tempDoc = {
            docType: docType,
            status: 'pending',
            formData: {
                instanceIndex: nextIndex,
                isDynamic: true,
                groupId: requirement.dynamicGroup || 'default',
            },
            _id: `temp-${Date.now()}-${docType}-${nextIndex}`,
            fileUrl: null,
            fileName: null,
            fileSize: null,
            review: { rejectionReason: null, feedback: null },
            canEdit: true,
            instanceIndex: nextIndex,
        };

        onAddInstance(tempDoc);

        showToast.success(`New ${getInstanceLabel(docType, nextIndex, requirement)} slot added! Please upload the document.`);
    };

    return (
        <div className="bg-gradient-to-r from-slate-50/50 to-white border border-slate-200 rounded-xl p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                        <FiUsers className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-slate-800 text-sm">{label}</h3>
                        <p className="text-xs text-slate-500">
                            {uploadedCount} of {totalInstances} instance{totalInstances > 1 ? 's' : ''} uploaded
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {allApproved && (
                        <span className="text-[10px] font-medium text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
                            ✅ All Approved
                        </span>
                    )}
                    {hasRejected && (
                        <span className="text-[10px] font-medium text-red-600 bg-red-100 px-2 py-0.5 rounded-full">
                            ⚠️ Rejected
                        </span>
                    )}
                    {hasResubmit && (
                        <span className="text-[10px] font-medium text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                            🔄 Resubmit
                        </span>
                    )}
                    {!allApproved && !hasRejected && !hasResubmit && (
                        <span className="text-[10px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                            {allUploaded ? '⏳ Under Review' : '⏳ Pending'}
                        </span>
                    )}
                    <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        Max: {maxCount}
                    </span>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${
                        allApproved ? 'bg-emerald-500' :
                        hasRejected ? 'bg-red-500' :
                        hasResubmit ? 'bg-orange-500' :
                        'bg-blue-500'
                    }`}
                    style={{ width: `${Math.min((uploadedCount / totalInstances) * 100, 100)}%` }}
                />
            </div>

            {/* Instance Items */}
            <div className="space-y-2">
                {instances.map(({ index, document: doc }) => (
                    <DocumentUploadItem
                        key={`${docType}-${index}`}
                        requirement={requirement}
                        document={doc}
                        onUpload={onUpload}
                        onDelete={onDelete}
                        onView={onView}
                        onDownload={onDownload}
                        uploading={uploading}
                        instanceIndex={index}
                        isMultiInstance={true}
                    />
                ))}
            </div>

            {/* Add Instance Button - Adds ONLY ONE field */}
            {canAddMore && (
                <button
                    onClick={handleAddInstance}
                    disabled={uploading}
                    className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-emerald-300 bg-emerald-50/50 rounded-lg text-emerald-600 text-sm font-medium hover:bg-emerald-100 hover:border-emerald-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <FiPlus className="w-4 h-4" />
                    Add {getInstanceLabel(docType, totalInstances + 1, requirement)}
                </button>
            )}

            {totalInstances >= maxCount && !allApproved && (
                <p className="text-xs text-slate-400 text-center">
                    Maximum {maxCount} instances reached
                </p>
            )}
        </div>
    );
};

// ==========================================================
// MAIN COMPONENT: UserDocsUpload
// ==========================================================

const UserDocsUpload = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    const [serviceValid, setServiceValid] = useState(null);
    const [serviceData, setServiceData] = useState(null);
    const [serviceName, setServiceName] = useState('');
    const [serviceSlug, setServiceSlug] = useState('');
    const [servicePlanName, setServicePlanName] = useState('');
    const [requirements, setRequirements] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [overallStatus, setOverallStatus] = useState(null);
    const [isPurchased, setIsPurchased] = useState(false);
    const [purchaseCheckLoading, setPurchaseCheckLoading] = useState(true);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // ==========================================================
    // DATA FETCHING
    // ==========================================================

    const validateService = useCallback(async () => {
        try {
            const response = await serviceApi.getService(serviceId);
            if (response?.data?.data) {
                const service = response.data.data;
                setServiceValid(true);
                setServiceData(service);
                setServiceName(service.name);
                setServiceSlug(service.slug);

                try {
                    const reqResponse = await serviceApi.getRequiredDocs(service._id);
                    if (reqResponse?.data?.data) {
                        const reqData = reqResponse.data.data;
                        const docs = reqData.requirements || reqData.requiredDocs || [];

                        const requirementsList = docs.map(doc => {
                            const docType = doc.docType || doc;
                            const config = getDocConfig(docType);
                            return {
                                docType: docType,
                                docLabel: doc.label || doc.docLabel || DOC_TYPE_LABELS[docType] || docType,
                                docDescription: doc.description || doc.docDescription || `Upload your ${DOC_TYPE_LABELS[docType] || docType}`,
                                isMultiInstance: doc.isMultiInstance || doc.isDynamic || config.isMultiInstance || false,
                                defaultCount: doc.defaultCount || doc.minOccurrences || config.defaultCount || 1,
                                maxCount: doc.maxCount || doc.maxOccurrences || config.maxCount || 10,
                                minCount: doc.minCount || doc.minOccurrences || config.minCount || 1,
                                instanceNaming: doc.instanceNaming || config.instanceNaming || 'director',
                                acceptedFormats: doc.acceptedFormats || config.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
                                maxSize: doc.maxSize || config.maxSize || 5,
                                dynamicGroup: doc.dynamicGroup || null,
                            };
                        });
                        setRequirements(requirementsList);
                    }
                } catch (docError) {
                    console.error('Error fetching required docs:', docError);
                }
                return service;
            } else {
                setServiceValid(false);
                return null;
            }
        } catch (error) {
            console.error('Error validating service:', error);
            setServiceValid(false);
            if (error.response?.status !== 404) {
                showToast.error(error.response?.data?.message || 'Failed to load service details');
            }
            return null;
        }
    }, [serviceId]);

    const checkPurchaseStatus = useCallback(async (validServiceId) => {
        try {
            setPurchaseCheckLoading(true);
            const response = await paymentApi.getMyPayments();
            if (response?.data?.data) {
                const payments = response.data.data;
                payments.forEach((plan) => {
                    if (plan.service?._id === serviceId || plan.service?.slug === serviceId) {
                        setServicePlanName(plan.plan);
                    }
                });
                const purchasedIds = payments
                    .filter(p => p.paymentStatus === 'completed' || p.paymentStatus === 'successful' || p.paymentStatus === 'paid')
                    .map(p => p.service?._id || p.serviceId)
                    .filter(Boolean);
                const uniquePurchasedIds = [...new Set(purchasedIds)];
                setIsPurchased(uniquePurchasedIds.includes(validServiceId));
            } else {
                setIsPurchased(false);
            }
        } catch (error) {
            console.error('Error checking purchase status:', error);
            setIsPurchased(false);
        } finally {
            setPurchaseCheckLoading(false);
        }
    }, [serviceId]);

    const fetchUserDocuments = useCallback(async (validServiceId) => {
        try {
            setLoading(true);
            const docResponse = await documentApi.getUserServiceDocs(validServiceId);
            if (docResponse?.data?.data) {
                const docData = docResponse.data.data;
                const allDocs = [];

                const normalizeDoc = (doc, docType) => ({
                    ...doc,
                    docType: doc.docType || docType,
                    _id: doc._id || doc.id,
                    canEdit: doc.canEdit !== undefined ? doc.canEdit : null,
                    isUploaded: doc.isUploaded !== undefined ? doc.isUploaded : null,
                    isApproved: doc.isApproved !== undefined ? doc.isApproved : null,
                    isRejected: doc.isRejected !== undefined ? doc.isRejected : null,
                    isResubmit: doc.isResubmit !== undefined ? doc.isResubmit : null,
                    isPending: doc.isPending !== undefined ? doc.isPending : null,
                });

                if (Array.isArray(docData.documents)) {
                    allDocs.push(...docData.documents.map((d) => normalizeDoc(d, d.docType)));
                }

                docData.requirements?.forEach((req) => {
                    if (Array.isArray(req.documents)) {
                        allDocs.push(...req.documents.map((d) => normalizeDoc(d, req.docType)));
                    } else if (req.document) {
                        allDocs.push(normalizeDoc(req.document, req.docType));
                    } else if (Array.isArray(req.instances)) {
                        allDocs.push(...req.instances.map((d) => normalizeDoc(d, req.docType)));
                    }
                });

                setDocuments(allDocs);

                if (Array.isArray(docData.requirements) && docData.requirements.length > 0) {
                    const requirementsList = docData.requirements.map((req) => ({
                        docType: req.docType,
                        docLabel: req.docLabel || DOC_TYPE_LABELS[req.docType] || req.docType,
                        docDescription: req.docDescription || `Upload your ${req.docLabel || DOC_TYPE_LABELS[req.docType] || req.docType}`,
                        isMultiInstance: !!req.isMultiInstance,
                        defaultCount: req.defaultCount || req.minCount || 1,
                        maxCount: req.maxCount || req.maxInstance || 10,
                        minCount: req.minCount || 1,
                        instanceNaming: req.instanceNaming || 'director',
                        acceptedFormats: req.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
                        maxSize: req.maxSize || 5,
                        dynamicGroup: req.dynamicGroup || null,
                    }));
                    setRequirements(requirementsList);
                }

                const rawOverall = docData.overall || {};
                const totalRequired = rawOverall.totalRequired ?? docData.requirements?.length ?? 0;
                const submittedCount = Array.isArray(docData.requirements)
                    ? docData.requirements.filter((r) => r.isFullyUploaded).length
                    : 0;

                setOverallStatus({
                    totalRequired,
                    submittedCount,
                    allSubmitted: rawOverall.allFullyUploaded ?? false,
                    allApproved: rawOverall.allFullyApproved ?? false,
                    hasRejected: rawOverall.hasAnyRejected ?? false,
                    hasResubmit: rawOverall.hasAnyResubmit ?? false,
                });
            }
        } catch (error) {
            console.error('Error fetching user documents:', error);
            showToast.error(error.response?.data?.message || 'Failed to load document data');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // ==========================================================
    // EFFECTS
    // ==========================================================

    useEffect(() => {
        const init = async () => {
            const service = await validateService();
            if (service) {
                await checkPurchaseStatus(service._id);
            }
        };
        init();
    }, [serviceId]);

    useEffect(() => {
        if (isPurchased && serviceData?._id) {
            fetchUserDocuments(serviceData._id);
        }
    }, [isPurchased, serviceData]);

    // ==========================================================
    // HANDLERS
    // ==========================================================

    const handleRefresh = () => {
        setRefreshing(true);
        if (serviceData?._id) {
            fetchUserDocuments(serviceData._id);
        }
    };

    const handleUpload = async (docType, file, instanceIndex = null, action = 'upload') => {
        if (!serviceData?._id) return;

        if (action === 'addInstance') {
            showToast.success(`New ${getInstanceLabel(docType, instanceIndex, {})} slot added! Please upload the document.`);
            if (serviceData?._id) {
                await fetchUserDocuments(serviceData._id);
            }
            return;
        }

        if (!file) {
            showToast.info(`Please select a file to upload for ${getInstanceLabel(docType, instanceIndex, {})}`);
            return;
        }

        try {
            setUploading(true);
            const options = {};
            if (instanceIndex) {
                options.instanceIndex = instanceIndex;
                const config = getDocConfig(docType);
                const roleMap = {
                    director: 'Director',
                    proprietor: 'Proprietor',
                    partner: 'Partner',
                    member: 'Member',
                    family: 'Family Member',
                    custom: 'Person',
                };
                const role = roleMap[config?.instanceNaming || 'director'] || 'Person';
                options.directorName = `${role} ${instanceIndex}`;
                options.directorRole = role;
            }

            const response = await documentApi.uploadDocument(serviceData._id, docType, file, options);
            if (response?.data?.success) {
                showToast.success(`${DOC_TYPE_LABELS[docType] || docType} uploaded successfully!`);
                await fetchUserDocuments(serviceData._id);
            }
        } catch (error) {
            console.error('Upload error:', error);
            showToast.error(error.response?.data?.message || 'Failed to upload document');
        } finally {
            setUploading(false);
        }
    };

    const handleAddInstance = (tempDoc) => {
        setDocuments(prev => {
            const exists = prev.some(doc => getDocId(doc) === getDocId(tempDoc));
            if (exists) return prev;
            return [...prev, tempDoc];
        });
    };

    const handleDelete = async (docId) => {
        if (!docId) {
            showToast.error('Invalid document ID');
            return;
        }

        if (typeof docId === 'string' && docId.startsWith('temp-')) {
            setDocuments(prev => prev.filter(doc => getDocId(doc) !== docId));
            showToast.success('Instance removed successfully');
            return;
        }

        try {
            await documentApi.deleteDocument(docId);
            showToast.success('Document deleted successfully');
            if (serviceData?._id) {
                await fetchUserDocuments(serviceData._id);
            }
        } catch (error) {
            console.error('Delete error:', error);
            if (error.response?.data?.message?.includes('Cast to ObjectId failed')) {
                showToast.error('Invalid document ID format');
            } else {
                showToast.error(error.response?.data?.message || 'Failed to delete document');
            }
        }
    };

    const handleView = (docId) => {
        if (!docId) {
            showToast.error('Invalid document ID');
            return;
        }
        window.open(`/api/documents/view/${docId}`, '_blank');
    };

    const handleDownload = async (docId) => {
        if (!docId) {
            showToast.error('Invalid document ID');
            return;
        }
        try {
            const response = await documentApi.getDocument(docId);
            if (response?.data?.data?.fileUrl) {
                window.open(response.data.data.fileUrl, '_blank');
            }
        } catch (error) {
            console.error('Download error:', error);
            showToast.error('Failed to download document');
        }
    };

    // ==========================================================
    // RENDER STATES
    // ==========================================================

    if (serviceValid === null) {
        return (
            <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-slate-500 font-medium">Loading Service Details…</p>
                    <p className="text-xs text-slate-400 mt-1">Please wait while fetching service details</p>
                </div>
            </div>
        );
    }

    if (serviceValid === false) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-50 flex items-center justify-center">
                        <FiAlertTriangle className="w-10 h-10 text-amber-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Service Not Found</h2>
                    <p className="text-slate-600 text-sm mb-4">The service you're looking for doesn't exist or may have been removed.</p>
                    <button onClick={() => navigate('/services')} className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                        <FiPackage className="w-4 h-4" /> Browse Services
                    </button>
                </div>
            </div>
        );
    }

    if (purchaseCheckLoading) {
        return (
            <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-slate-500 font-medium">Verifying Your Purchase…</p>
                    <p className="text-xs text-slate-400 mt-1">Please wait while verifying purchase</p>
                </div>
            </div>
        );
    }

    if (!isPurchased) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
                        <FiLock className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Purchase Required</h2>
                    <p className="text-slate-600 text-sm mb-2">You need to purchase this service before you can upload documents.</p>
                    <p className="text-slate-500 text-xs mb-6">Service: <span className="font-medium">{serviceName}</span></p>
                    <button onClick={() => navigate(`/services/${serviceSlug}`)} className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                        <FiShoppingBag className="w-4 h-4" /> Purchase Now
                    </button>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm text-slate-500 font-medium">Loading Required Docs…</p>
                    <p className="text-xs text-slate-400 mt-1">Please wait while fetching docs</p>
                </div>
            </div>
        );
    }

    // ==========================================================
    // MAIN RENDER
    // ==========================================================

    const allSubmitted = overallStatus?.allSubmitted || false;
    const allApproved = overallStatus?.allApproved || false;
    const hasRejected = overallStatus?.hasRejected || false;
    const hasResubmit = overallStatus?.hasResubmit || false;

    const singleInstanceReqs = requirements.filter(r => !r.isMultiInstance);
    const multiInstanceReqs = requirements.filter(r => r.isMultiInstance);

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                    <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm mb-2 transition-colors">
                        <FiArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <h1 className="text-2xl font-bold text-slate-900">Document Upload</h1>
                    <p className="text-sm text-slate-500">{serviceName} • {requirements.length} required document{requirements.length !== 1 ? 's' : ''}</p>
                    <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        <FiCheck className="w-3 h-3" /> Purchased {servicePlanName && `- Plan ${servicePlanName}`}
                    </span>
                </div>
                <button onClick={handleRefresh} disabled={refreshing} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50">
                    <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                    {refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
            </div>

            {/* Overall Status Banner */}
            <div className={`mb-6 rounded-lg p-4 border ${
                allApproved ? 'bg-emerald-50 border-emerald-200' :
                hasRejected ? 'bg-red-50 border-red-200' :
                hasResubmit ? 'bg-orange-50 border-orange-200' :
                allSubmitted ? 'bg-blue-50 border-blue-200' :
                'bg-slate-50 border-slate-200'
            }`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                            allApproved ? 'bg-emerald-100 text-emerald-600' :
                            hasRejected ? 'bg-red-100 text-red-600' :
                            hasResubmit ? 'bg-orange-100 text-orange-600' :
                            allSubmitted ? 'bg-blue-100 text-blue-600' :
                            'bg-slate-100 text-slate-600'
                        }`}>
                            {allApproved ? <FiCheckCircle className="w-5 h-5" /> :
                             hasRejected ? <FiXCircle className="w-5 h-5" /> :
                             hasResubmit ? <FiRefreshCw className="w-5 h-5" /> :
                             allSubmitted ? <FiCheck className="w-5 h-5" /> :
                             <FiClock className="w-5 h-5" />}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-800">
                                {allApproved ? 'All Documents Approved!' :
                                 hasRejected ? 'Some Documents Rejected' :
                                 hasResubmit ? 'Resubmission Required' :
                                 allSubmitted ? 'All Documents Submitted' :
                                 'Document Submission'}
                            </p>
                            <p className="text-xs text-slate-600">
                                {allApproved ? 'All required documents have been approved!' :
                                 hasRejected ? 'Please wait for the admin to review rejected documents.' :
                                 hasResubmit ? 'Please resubmit documents that need revision.' :
                                 allSubmitted ? 'Waiting for admin review.' :
                                 `${overallStatus?.submittedCount || 0} of ${overallStatus?.totalRequired || 0} documents submitted`}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-sm font-medium text-slate-700">{overallStatus?.submittedCount || 0}/{overallStatus?.totalRequired || 0}</span>
                        <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                            <div className={`h-full rounded-full transition-all duration-500 ${
                                allApproved ? 'bg-emerald-500' :
                                hasRejected ? 'bg-red-500' :
                                hasResubmit ? 'bg-orange-500' :
                                'bg-blue-500'
                            }`} style={{ width: `${Math.min(((overallStatus?.submittedCount || 0) / (overallStatus?.totalRequired || 1)) * 100, 100)}%` }} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Documents List */}
            <div className="space-y-6">
                {requirements.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-100 flex items-center justify-center">
                            <FiFile className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800">No Documents Required</h3>
                        <p className="text-sm text-slate-500">This service does not require any document uploads.</p>
                    </div>
                ) : (
                    <>
                        {/* Single Instance Documents */}
                        {singleInstanceReqs.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold text-slate-700">Required Documents</h3>
                                {singleInstanceReqs.map((req) => {
                                    const doc = documents.find(d => d.docType === req.docType);
                                    return (
                                        <DocumentUploadItem
                                            key={req.docType}
                                            requirement={req}
                                            document={doc}
                                            onUpload={handleUpload}
                                            onDelete={handleDelete}
                                            onView={handleView}
                                            onDownload={handleDownload}
                                            uploading={uploading}
                                        />
                                    );
                                })}
                            </div>
                        )}

                        {/* Multi-Instance Documents */}
                        {multiInstanceReqs.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                    <FiUsers className="w-4 h-4 text-emerald-500" />
                                    Multi-Instance Documents
                                </h3>
                                {multiInstanceReqs.map((req) => {
                                    const docs = documents.filter(d => d.docType === req.docType);
                                    return (
                                        <MultiInstanceDocumentGroup
                                            key={req.docType}
                                            requirement={req}
                                            documents={docs}
                                            onUpload={handleUpload}
                                            onDelete={handleDelete}
                                            onView={handleView}
                                            onDownload={handleDownload}
                                            onAddInstance={handleAddInstance}
                                            uploading={uploading}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Success Messages */}
            {allSubmitted && !allApproved && !hasRejected && !hasResubmit && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                    <FiCheckCircle className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <h3 className="font-semibold text-blue-700">All Documents Submitted!</h3>
                    <p className="text-sm text-blue-600">Your documents are under review. You will be notified once they are approved.</p>
                </motion.div>
            )}

            {allApproved && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center">
                    <FiCheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <h3 className="font-semibold text-emerald-700">🎉 All Documents Approved!</h3>
                    <p className="text-sm text-emerald-600">Your document verification is complete. Your application is now being processed.</p>
                </motion.div>
            )}
        </div>
    );
};

export default UserDocsUpload;