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
    FiUserPlus,
    FiUserMinus,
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
    other: 'Other Document',
};

// ==========================================================
// PER-PERSON DOCUMENT CONFIG
// ==========================================================

const DOC_TYPE_CONFIG = {
    aadhar_card: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 10,
    },
    pan_card: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 10,
    },
    passport: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 10,
    },
    voter_id: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 10,
    },
    driving_license: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 10,
    },
    address_proof: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    utility_bill: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    bank_statement: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    rental_agreement: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    business_license: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    gst_certificate: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    company_registration: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    incorporation_certificate: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    passport_photo: {
        acceptedFormats: ['.jpg', '.jpeg', '.png'],
        maxSize: 2,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    profile_photo: {
        acceptedFormats: ['.jpg', '.jpeg', '.png'],
        maxSize: 2,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    identity_proof: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    income_tax_return: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    financial_statement: {
        acceptedFormats: ['.pdf', '.xls', '.xlsx'],
        maxSize: 10,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    audit_report: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    offer_letter: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    employment_contract: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    salary_slip: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    experience_certificate: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    degree_certificate: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    transcript: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    professional_certification: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    service_application: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    project_proposal: {
        acceptedFormats: ['.pdf'],
        maxSize: 10,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    requirement_document: {
        acceptedFormats: ['.pdf'],
        maxSize: 10,
        personType: 'Business',
        defaultPersons: 1,
        maxPersons: 5,
    },
    testimonial: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    consent_form: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
    other: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
        maxSize: 10,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 5,
    },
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
// HELPER: Format file size
// ==========================================================

const formatFileSize = (sizeInMB) => {
    if (sizeInMB >= 1024) {
        return `${(sizeInMB / 1024).toFixed(1)} GB`;
    }
    return `${sizeInMB} MB`;
};

// ==========================================================
// SUB-COMPONENT: PersonDocumentUpload
// ==========================================================

const PersonDocumentUpload = ({
    docKey,
    personNumber,
    personLabel,
    document,
    onUpload,
    onDelete,
    onView,
    onDownload,
    uploading,
    acceptedFormats,
    maxSize,
}) => {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const isUploaded = !!(document && document.fileUrl && document._id);
    const status = document?.status || 'pending';
    const canUpload = !isUploaded || ['pending', 'rejected', 'resubmit'].includes(status);

    const acceptString = acceptedFormats?.join(',') || '.pdf,.jpg,.jpeg,.png';
    const formatExtensions = acceptedFormats?.join(', ') || '.pdf, .jpg, .jpeg, .png';

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const fileSizeMB = file.size / (1024 * 1024);
            if (fileSizeMB > maxSize) {
                showToast.error(`File size exceeds ${maxSize}MB limit.`);
                e.target.value = '';
                return;
            }
            const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
            if (!acceptedFormats.includes(fileExtension)) {
                showToast.error(`Invalid format. Accepted: ${formatExtensions}`);
                e.target.value = '';
                return;
            }
            onUpload(docKey, personNumber, file);
        }
        e.target.value = '';
    };

    return (
        <div className="flex items-center gap-3 p-3 bg-slate-50/80 rounded-lg border border-slate-100 hover:border-slate-200 transition-all group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center flex-shrink-0">
                <FiUser className="text-blue-600 text-sm" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700">
                    {personLabel}
                </p>
                <p className="text-xs text-slate-400">
                    {isUploaded ? `Uploaded: ${document.fileName}` : 'No file uploaded yet'}
                </p>
            </div>
            <div className="flex items-center gap-1.5 flex-shrink-0">
                {isUploaded ? (
                    <>
                        <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                            <FiCheck className="w-3.5 h-3.5" />
                            Done
                        </span>
                        <button
                            onClick={() => onView(document._id)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-all"
                            title="View"
                        >
                            <FiEye className="w-3.5 h-3.5" />
                        </button>
                        <button
                            onClick={() => onDownload(document._id)}
                            className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded transition-all"
                            title="Download"
                        >
                            <FiDownload className="w-3.5 h-3.5" />
                        </button>
                        {(status === 'pending' || status === 'rejected') && (
                            <button
                                onClick={() => setShowDeleteModal(true)}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-all"
                                title="Delete"
                            >
                                <FiTrash2 className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </>
                ) : canUpload ? (
                    <label className="cursor-pointer">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200 transition-all group-hover:shadow-sm">
                            {uploading ? (
                                <FiLoader className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                                <FiUpload className="w-3.5 h-3.5" />
                            )}
                            Upload
                        </div>
                        <input
                            type="file"
                            className="hidden"
                            accept={acceptString}
                            onChange={handleFileChange}
                            disabled={uploading}
                        />
                    </label>
                ) : (
                    <span className="text-xs text-slate-400 italic">Pending</span>
                )}
            </div>

            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={async () => {
                    await onDelete(document._id);
                    setShowDeleteModal(false);
                }}
                title="Delete Document"
                message={`Are you sure you want to delete "${personLabel}"'s document?`}
                confirmText="Delete"
                confirmColor="red"
            />
        </div>
    );
};

// ==========================================================
// SUB-COMPONENT: DocumentUploadItem
// ==========================================================

const DocumentUploadItem = ({
    requirement,
    documents = [],
    onUpload,
    onDelete,
    onView,
    onDownload,
    uploading,
}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [showFormatInfo, setShowFormatInfo] = useState(false);

    const docType = requirement.docKey || requirement.docType;
    const Icon = DOC_TYPE_ICONS[docType] || FiFile;
    const label = requirement.docLabel || DOC_TYPE_LABELS[docType] || docType;
    const numberOfPersons = requirement.numberOfPersons || 1;
    const personType = requirement.personType || 'Individual';
    const personLabelTemplate = requirement.personLabelTemplate || 'Person {number}';

    const docConfig = DOC_TYPE_CONFIG[docType] || {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
        personType: 'Individual',
        defaultPersons: 1,
        maxPersons: 10,
    };
    const acceptedFormats = requirement.acceptedFormats || docConfig.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'];
    const maxSize = requirement.maxSize || docConfig.maxSize || 5;
    const formatExtensions = acceptedFormats.join(', ');
    const maxSizeDisplay = formatFileSize(maxSize);

    // Count uploaded documents
    const uploadedCount = documents.filter(d => d && d.fileUrl).length;
    const isFullyUploaded = uploadedCount >= numberOfPersons;
    const isApproved = documents.every(d => d?.status === 'approved');

    // Get person labels
    const getPersonLabel = (index) => {
        return personLabelTemplate.replace(/\{number\}/g, index + 1);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white border rounded-lg overflow-hidden transition-all duration-200 ${
                isApproved
                    ? 'border-emerald-200 bg-emerald-50/30'
                    : isFullyUploaded
                    ? 'border-blue-200 bg-blue-50/30'
                    : 'border-slate-200 hover:border-slate-300'
            }`}
        >
            {/* Header */}
            <div className="p-4">
                <div className="flex items-start gap-4">
                    <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isApproved
                                ? 'bg-emerald-100 text-emerald-600'
                                : isFullyUploaded
                                ? 'bg-blue-100 text-blue-600'
                                : 'bg-slate-100 text-slate-500'
                        }`}
                    >
                        <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                                <h4 className="font-medium text-slate-900 text-sm flex items-center gap-2">
                                    {label}
                                    {numberOfPersons > 1 && (
                                        <span className="text-[10px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                                            <FiUsers className="w-3 h-3" />
                                            {numberOfPersons} {personType}s
                                        </span>
                                    )}
                                </h4>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    {requirement.docDescription || `Upload your ${label}`}
                                </p>

                                {/* File requirements */}
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                                        <span className="font-medium">Accepted:</span> {formatExtensions}
                                    </span>
                                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                                        <span className="font-medium">Max:</span> {maxSizeDisplay}
                                    </span>
                                    <button
                                        onClick={() => setShowFormatInfo(!showFormatInfo)}
                                        className="text-slate-400 hover:text-slate-600 transition-colors"
                                        title="File requirements"
                                    >
                                        <FiInfoIcon className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="ml-auto text-xs text-slate-400">
                                        {uploadedCount}/{numberOfPersons} uploaded
                                    </span>
                                </div>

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
                                                    <li>• <span className="font-medium">Required:</span> {numberOfPersons} {personType}{numberOfPersons > 1 ? 's' : ''}</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                                <button
                                    onClick={() => setIsExpanded(!isExpanded)}
                                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-700 transition-colors"
                                >
                                    {isExpanded ? 'Hide Persons' : 'View Persons'}
                                    <FiChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                </button>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-2">
                            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                        isApproved ? 'bg-emerald-500' : isFullyUploaded ? 'bg-blue-500' : 'bg-slate-400'
                                    }`}
                                    style={{ width: `${(uploadedCount / numberOfPersons) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Person Uploads */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="px-4 pb-4 pt-1 border-t border-slate-100 space-y-2">
                            {Array.from({ length: numberOfPersons }).map((_, index) => {
                                const personNumber = index + 1;
                                const personLabel = getPersonLabel(index);
                                const doc = documents.find(d => d.personNumber === personNumber);

                                return (
                                    <PersonDocumentUpload
                                        key={personNumber}
                                        docKey={docType}
                                        personNumber={personNumber}
                                        personLabel={personLabel}
                                        document={doc}
                                        onUpload={onUpload}
                                        onDelete={onDelete}
                                        onView={onView}
                                        onDownload={onDownload}
                                        uploading={uploading}
                                        acceptedFormats={acceptedFormats}
                                        maxSize={maxSize}
                                    />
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
// MAIN COMPONENT: UserDocsUpload
// ==========================================================

const UserDocsUpload = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();
    
    // ✅ State for service validation
    const [serviceValid, setServiceValid] = useState(null);
    const [serviceData, setServiceData] = useState(null);
    const [serviceName, setServiceName] = useState('');
    const [serviceSlug, setServiceSlug] = useState('');
    const [servicePlanName, setServicePlanName] = useState('');
    
    // ✅ State for documents
    const [requirements, setRequirements] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [overallStatus, setOverallStatus] = useState(null);
    
    // ✅ State for purchase check
    const [isPurchased, setIsPurchased] = useState(false);
    const [purchaseCheckLoading, setPurchaseCheckLoading] = useState(true);
    
    // ✅ UI states
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // ==========================================================
    // STEP 1: Validate Service (ID or Slug)
    // ==========================================================
    
    const validateService = useCallback(async () => {
        try {
            console.log('🔍 Validating service:', serviceId);
            
            const response = await serviceApi.getService(serviceId);
            
            if (response?.data?.data) {
                const service = response.data.data;
                console.log('✅ Service found:', service.name);
                
                setServiceValid(true);
                setServiceData(service);
                setServiceName(service.name);
                setServiceSlug(service.slug);
                
                // ✅ Get required docs from service
                try {
                    const reqResponse = await serviceApi.getRequiredDocs(service._id);
                    if (reqResponse?.data?.data) {
                        const reqData = reqResponse.data.data;
                        const requiredDocs = reqData.requiredDocs || [];
                        
                        const requirementsList = requiredDocs.map(doc => {
                            const docKey = doc.docKey || doc;
                            const config = DOC_TYPE_CONFIG[docKey] || { 
                                acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], 
                                maxSize: 5,
                                personType: 'Individual',
                                defaultPersons: 1,
                                maxPersons: 10,
                            };
                            return {
                                docKey: docKey,
                                docLabel: doc.title || DOC_TYPE_LABELS[docKey] || docKey,
                                docDescription: doc.description || `Upload your ${DOC_TYPE_LABELS[docKey] || docKey}`,
                                acceptedFormats: doc.acceptedFormats || config.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
                                maxSize: doc.maxSize || config.maxSize || 5,
                                isRequired: doc.mandatory !== false,
                                numberOfPersons: doc.numberOfPersons || config.defaultPersons || 1,
                                minPersons: doc.minPersons || 1,
                                maxPersons: doc.maxPersons || config.maxPersons || 10,
                                personType: doc.personType || config.personType || 'Individual',
                                personLabelTemplate: doc.personLabelTemplate || 'Person {number}',
                            };
                        });
                        setRequirements(requirementsList);
                    }
                } catch (docError) {
                    console.error('❌ Error fetching required docs:', docError);
                }
                
                return service;
            } else {
                console.log('❌ Service not found');
                setServiceValid(false);
                return null;
            }
        } catch (error) {
            console.error('❌ Error validating service:', error);
            
            if (error.response?.status === 404) {
                setServiceValid(false);
            } else {
                setServiceValid(false);
                showToast.error(error.response?.data?.message || 'Failed to load service details');
            }
            return null;
        }
    }, [serviceId]);

    // ==========================================================
    // STEP 2: Check Purchase Status
    // ==========================================================
    
    const checkPurchaseStatus = useCallback(async (validServiceId) => {
        try {
            setPurchaseCheckLoading(true);
            
            const response = await paymentApi.getMyPayments();
            
            if (response?.data?.data) {
                const payments = response.data.data;

                console.log("Payments Data", payments);
                console.log("serviceIdOrSlug - ", serviceId);

                // ✅ Find the service plan name
                payments.forEach((plan) => {
                    if (plan.service?._id === serviceId || plan.service?.slug === serviceId) {
                        console.log("Service Plan Name: ", plan.plan);
                        setServicePlanName(plan.plan);
                    }
                });
                
                // ✅ Extract service IDs from successful payments
                const purchasedIds = payments
                    .filter(payment => 
                        payment.paymentStatus === 'completed' || 
                        payment.paymentStatus === 'successful' ||
                        payment.paymentStatus === 'paid'
                    )
                    .map(payment => payment.service?._id || payment.serviceId)
                    .filter(Boolean);
                
                const uniquePurchasedIds = [...new Set(purchasedIds)];
                console.log('📋 Purchased services:', uniquePurchasedIds);
                
                const hasPurchased = uniquePurchasedIds.includes(validServiceId);
                setIsPurchased(hasPurchased);
                
                if (!hasPurchased) {
                    console.log('❌ Service not purchased');
                } else {
                    console.log('✅ Service is purchased');
                }
            } else {
                setIsPurchased(false);
            }
        } catch (error) {
            console.error('❌ Error checking purchase status:', error);
            setIsPurchased(false);
        } finally {
            setPurchaseCheckLoading(false);
        }
    }, [serviceId]);

    // ==========================================================
    // STEP 3: Fetch User Documents (if purchased)
    // ==========================================================
    
    const fetchUserDocuments = useCallback(async (validServiceId) => {
        try {
            setLoading(true);
            
            const docResponse = await documentApi.getUserServiceDocs(validServiceId);
            if (docResponse?.data?.data) {
                const docData = docResponse.data.data;
                
                // Extract all person documents
                const allDocs = [];
                docData.requirements?.forEach(req => {
                    if (req.personDocuments) {
                        req.personDocuments.forEach(personDoc => {
                            if (personDoc.document) {
                                allDocs.push({
                                    ...personDoc.document,
                                    docType: req.docKey,
                                    personNumber: personDoc.personNumber,
                                    personLabel: personDoc.personLabel,
                                });
                            }
                        });
                    }
                });
                
                setDocuments(allDocs);
                setOverallStatus(docData.overall);
            }
        } catch (error) {
            console.error('❌ Error fetching user documents:', error);
            showToast.error(error.response?.data?.message || 'Failed to load document data');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // ==========================================================
    // MAIN EFFECT
    // ==========================================================
    
    useEffect(() => {
        const init = async () => {
            const service = await validateService();
            
            if (service) {
                await checkPurchaseStatus(service._id);
            }
        };
        
        init();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [serviceId]);

    // ==========================================================
    // Fetch documents when isPurchased becomes true
    // ==========================================================
    
    useEffect(() => {
        if (isPurchased && serviceData?._id) {
            fetchUserDocuments(serviceData._id);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

    const handleUpload = async (docType, personNumber, file) => {
        if (!serviceData?._id) return;
        
        try {
            setUploading(true);
            const response = await documentApi.uploadPersonDocument(
                serviceData._id,
                docType,
                personNumber,
                file
            );
            
            if (response?.data?.success) {
                const personLabel = requirements
                    .find(r => r.docKey === docType)
                    ?.personLabelTemplate?.replace(/\{number\}/g, personNumber) || `Person ${personNumber}`;
                showToast.success(`Document uploaded for ${personLabel}`);
                await fetchUserDocuments(serviceData._id);
            }
        } catch (error) {
            console.error('❌ Upload error:', error);
            showToast.error(error.response?.data?.message || 'Failed to upload document');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (docId) => {
        try {
            await documentApi.deleteDocument(docId);
            showToast.success('Document deleted successfully');
            if (serviceData?._id) {
                await fetchUserDocuments(serviceData._id);
            }
        } catch (error) {
            console.error('❌ Delete error:', error);
            showToast.error(error.response?.data?.message || 'Failed to delete document');
        }
    };

    const handleView = (docId) => {
        window.open(`/api/documents/view/${docId}`, '_blank');
    };

    const handleDownload = async (docId) => {
        try {
            const response = await documentApi.getDocument(docId);
            if (response?.data?.data?.fileUrl) {
                window.open(response.data.data.fileUrl, '_blank');
            }
        } catch (error) {
            console.error('❌ Download error:', error);
            showToast.error('Failed to download document');
        }
    };

    // ==========================================================
    // RENDER STATES
    // ==========================================================
    
    // ✅ Loading service validation
    if (serviceValid === null) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading service details..." />
            </div>
        );
    }

    // ✅ Invalid Service - Show 404-like page
    if (serviceValid === false) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-50 flex items-center justify-center">
                        <FiAlertTriangle className="w-10 h-10 text-amber-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Service Not Found</h2>
                    <p className="text-slate-600 text-sm mb-4">
                        The service you're looking for doesn't exist or may have been removed.
                    </p>
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => navigate('/services')}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                        >
                            <FiPackage className="w-4 h-4" />
                            Browse Services
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // ✅ Loading purchase check
    if (purchaseCheckLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Verifying your purchase..." />
            </div>
        );
    }

    // ✅ Not Purchased - Show Purchase Required
    if (!isPurchased) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
                        <FiLock className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Purchase Required</h2>
                    <p className="text-slate-600 text-sm mb-2">
                        You need to purchase this service before you can upload documents.
                    </p>
                    <p className="text-slate-500 text-xs mb-6">
                        Service: <span className="font-medium">{serviceName || 'This service'}</span>
                    </p>
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => navigate(`/services/${serviceSlug || ''}`)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                        >
                            <FiShoppingBag className="w-4 h-4" />
                            Purchase Now
                        </button>
                        <button
                            onClick={() => navigate('/services')}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all"
                        >
                            Browse All Services
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-all"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // ✅ Loading documents
    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading document requirements..." />
            </div>
        );
    }

    // ==========================================================
    // MAIN RENDER - Purchased & Documents Loaded
    // ==========================================================
    
    const allSubmitted = overallStatus?.allSubmitted || false;
    const allApproved = overallStatus?.allApproved || false;
    const hasRejected = overallStatus?.hasRejected || false;
    const hasResubmit = overallStatus?.hasResubmit || false;
    const totalRequired = overallStatus?.totalRequired || 0;
    const totalUploaded = overallStatus?.totalUploaded || 0;
    const percentage = overallStatus?.percentage || 0;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm mb-2 transition-colors"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Back
                    </button>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Document Upload
                    </h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        {serviceName} • {requirements.length} required document{requirements.length !== 1 ? 's' : ''}
                    </p>

                    <div className="flex items-center gap-2 mt-1">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                            <FiCheck className="w-3 h-3" />
                            Purchased {servicePlanName && `- Plan ${servicePlanName}`}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                            <FiUsers className="w-3 h-3" />
                            {totalRequired} total uploads
                        </span>
                    </div>
                </div>
                <button
                    onClick={handleRefresh}
                    disabled={refreshing}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50"
                >
                    <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                    {refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
            </div>

            {/* Overall Status Banner */}
            <div className="mb-6">
                <div
                    className={`rounded-lg p-4 border ${
                        allApproved
                            ? 'bg-emerald-50 border-emerald-200'
                            : hasRejected
                            ? 'bg-red-50 border-red-200'
                            : hasResubmit
                            ? 'bg-orange-50 border-orange-200'
                            : allSubmitted
                            ? 'bg-blue-50 border-blue-200'
                            : 'bg-slate-50 border-slate-200'
                    }`}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                                allApproved
                                    ? 'bg-emerald-100 text-emerald-600'
                                    : hasRejected
                                    ? 'bg-red-100 text-red-600'
                                    : hasResubmit
                                    ? 'bg-orange-100 text-orange-600'
                                    : allSubmitted
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-slate-100 text-slate-600'
                            }`}>
                                {allApproved ? (
                                    <FiCheckCircle className="w-5 h-5" />
                                ) : hasRejected ? (
                                    <FiXCircle className="w-5 h-5" />
                                ) : hasResubmit ? (
                                    <FiRefreshCw className="w-5 h-5" />
                                ) : allSubmitted ? (
                                    <FiCheck className="w-5 h-5" />
                                ) : (
                                    <FiClock className="w-5 h-5" />
                                )}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-800">
                                    {allApproved
                                        ? 'All Documents Approved!'
                                        : hasRejected
                                        ? 'Some Documents Rejected'
                                        : hasResubmit
                                        ? 'Resubmission Required'
                                        : allSubmitted
                                        ? 'All Documents Submitted'
                                        : 'Document Submission'}
                                </p>
                                <p className="text-xs text-slate-600 mt-0.5">
                                    {allApproved
                                        ? 'All required documents have been approved. Your application is complete!'
                                        : hasRejected
                                        ? 'Some documents were rejected. Please resubmit with corrections.'
                                        : hasResubmit
                                        ? 'Please resubmit the documents that need revision.'
                                        : allSubmitted
                                        ? 'All documents submitted. Waiting for admin review.'
                                        : `${totalUploaded} of ${totalRequired} person uploads completed`}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-sm font-medium text-slate-700">
                                {totalUploaded}/{totalRequired}
                            </span>
                            <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                        allApproved
                                            ? 'bg-emerald-500'
                                            : hasRejected
                                            ? 'bg-red-500'
                                            : hasResubmit
                                            ? 'bg-orange-500'
                                            : allSubmitted
                                            ? 'bg-blue-500'
                                            : 'bg-slate-400'
                                    }`}
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Documents List */}
            <div className="space-y-4">
                {requirements.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-100 flex items-center justify-center">
                            <FiFile className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800">No Documents Required</h3>
                        <p className="text-sm text-slate-500 mt-1">
                            This service does not require any document uploads.
                        </p>
                    </div>
                ) : (
                    requirements.map((req) => {
                        const docDocuments = documents.filter(d => d.docType === req.docKey);
                        return (
                            <DocumentUploadItem
                                key={req.docKey}
                                requirement={req}
                                documents={docDocuments}
                                onUpload={handleUpload}
                                onDelete={handleDelete}
                                onView={handleView}
                                onDownload={handleDownload}
                                uploading={uploading}
                            />
                        );
                    })
                )}
            </div>

            {/* All Submitted Success Message */}
            {allSubmitted && !allApproved && !hasRejected && !hasResubmit && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center"
                >
                    <FiCheckCircle className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <h3 className="font-semibold text-blue-700">All Documents Submitted!</h3>
                    <p className="text-sm text-blue-600 mt-1">
                        All person documents have been submitted. They are now under review.
                    </p>
                </motion.div>
            )}

            {/* All Approved Success Message */}
            {allApproved && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center"
                >
                    <FiCheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <h3 className="font-semibold text-emerald-700">🎉 All Documents Approved!</h3>
                    <p className="text-sm text-emerald-600 mt-1">
                        All person documents have been verified. Your application is now being processed.
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default UserDocsUpload;











// old code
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
    other: 'Other Document',
};

const DOC_TYPE_CONFIG = {
    aadhar_card: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    pan_card: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    passport: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    voter_id: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    driving_license: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    address_proof: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    utility_bill: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    bank_statement: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    rental_agreement: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    business_license: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    gst_certificate: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    company_registration: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    incorporation_certificate: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    passport_photo: {
        acceptedFormats: ['.jpg', '.jpeg', '.png'],
        maxSize: 2,
    },
    profile_photo: {
        acceptedFormats: ['.jpg', '.jpeg', '.png'],
        maxSize: 2,
    },
    identity_proof: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    income_tax_return: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    financial_statement: {
        acceptedFormats: ['.pdf', '.xls', '.xlsx'],
        maxSize: 10,
    },
    audit_report: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    offer_letter: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    employment_contract: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    salary_slip: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    experience_certificate: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    degree_certificate: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    transcript: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    professional_certification: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    service_application: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    project_proposal: {
        acceptedFormats: ['.pdf'],
        maxSize: 10,
    },
    requirement_document: {
        acceptedFormats: ['.pdf'],
        maxSize: 10,
    },
    testimonial: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'],
        maxSize: 5,
    },
    consent_form: {
        acceptedFormats: ['.pdf'],
        maxSize: 5,
    },
    other: {
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'],
        maxSize: 10,
    },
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
// HELPER: Format file size
// ==========================================================

const formatFileSize = (sizeInMB) => {
    if (sizeInMB >= 1024) {
        return `${(sizeInMB / 1024).toFixed(1)} GB`;
    }
    return `${sizeInMB} MB`;
};

// ==========================================================
// SUB-COMPONENT: DocumentUploadItem
// ==========================================================

const DocumentUploadItem = ({
    requirement,
    document,
    onUpload,
    onDelete,
    onView,
    onDownload,
    uploading,
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showFormatInfo, setShowFormatInfo] = useState(false);

    const docType = requirement.docType;
    const Icon = DOC_TYPE_ICONS[docType] || FiFile;
    const label = requirement.docLabel || DOC_TYPE_LABELS[docType] || docType;
    const status = document?.status || 'pending';
    const statusConfig = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
    const StatusIcon = statusConfig.icon;
    
    // ✅ Check if document is actually uploaded
    const isUploaded = !!(document && document.fileUrl && document._id);
    const canUpload = !isUploaded || ['pending', 'rejected', 'resubmit'].includes(status);
    const isRejected = status === 'rejected';
    const isResubmit = status === 'resubmit';
    const isApproved = status === 'approved';
    const isUnderReview = status === 'under_review' || status === 'uploaded';

    const docConfig = DOC_TYPE_CONFIG[docType] || { 
        acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], 
        maxSize: 5 
    };
    const acceptString = docConfig.acceptedFormats?.join(',') || '.pdf,.jpg,.jpeg,.png';
    const maxSize = docConfig.maxSize || 5;
    
    // ✅ Format accepted extensions for display
    const formatExtensions = docConfig.acceptedFormats?.join(', ') || '.pdf, .jpg, .jpeg, .png';
    const maxSizeDisplay = formatFileSize(maxSize);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // ✅ Validate file size
            const fileSizeMB = file.size / (1024 * 1024);
            if (fileSizeMB > maxSize) {
                showToast.error(`File size exceeds ${maxSize}MB limit. Please upload a smaller file.`);
                e.target.value = '';
                return;
            }
            
            // ✅ Validate file extension
            const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
            if (!docConfig.acceptedFormats.includes(fileExtension)) {
                showToast.error(`Invalid file format. Accepted formats: ${formatExtensions}`);
                e.target.value = '';
                return;
            }
            
            onUpload(docType, file);
        }
        e.target.value = '';
    };

    const handleDelete = async () => {
        await onDelete(document._id);
        setShowDeleteModal(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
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
                <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        isApproved
                            ? 'bg-emerald-100 text-emerald-600'
                            : isRejected
                            ? 'bg-red-100 text-red-600'
                            : isResubmit
                            ? 'bg-orange-100 text-orange-600'
                            : isUploaded
                            ? 'bg-blue-100 text-blue-600'
                            : 'bg-slate-100 text-slate-500'
                    }`}
                >
                    <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                            <h4 className="font-medium text-slate-900 text-sm">{label}</h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {requirement.docDescription || `Upload your ${label}`}
                            </p>
                            
                            {/* ✅ Show accepted formats and max size */}
                            {!isUploaded && (
                                <div className="flex items-center gap-1 mt-1">
                                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                                        <span className="font-medium">Accepted:</span> {formatExtensions}
                                    </span>
                                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                                        <span className="font-medium">Max:</span> {maxSizeDisplay}
                                    </span>
                                    <button
                                        onClick={() => setShowFormatInfo(!showFormatInfo)}
                                        className="text-slate-400 hover:text-slate-600 transition-colors"
                                        title="File requirements"
                                    >
                                        <FiInfoIcon className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            )}

                            {/* ✅ Detailed format info tooltip */}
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
                                                <li>• <span className="font-medium">Required:</span> {requirement.isRequired ? 'Yes' : 'No'}</li>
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
                            {isResubmit && document?.review?.feedback && (
                                <p className="text-xs text-orange-600 mt-1 flex items-start gap-1">
                                    <FiInfo className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                    <span>Feedback: {document.review.feedback}</span>
                                </p>
                            )}
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <span
                                className={`inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full font-medium border ${statusConfig.color}`}
                            >
                                <StatusIcon className="w-3 h-3" />
                                {statusConfig.label}
                            </span>
                        </div>
                    </div>

                    {/* ✅ Show file info only if uploaded */}
                    {isUploaded && (
                        <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                            <span className="truncate">{document.fileName}</span>
                            <span>•</span>
                            <span>{(document.fileSize / 1024).toFixed(1)} KB</span>
                        </div>
                    )}

                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                        {/* ✅ Upload Button - Always show if can upload */}
                        {canUpload && (
                            <label
                                className={`cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                                    uploading
                                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                        : isResubmit
                                        ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                                        : isRejected
                                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                }`}
                            >
                                {uploading ? (
                                    <>
                                        <FiLoader className="w-3.5 h-3.5 animate-spin" />
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <FiUpload className="w-3.5 h-3.5" />
                                        {isResubmit ? 'Resubmit' : isRejected ? 'Resubmit' : 'Upload'}
                                    </>
                                )}
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={handleFileChange}
                                    accept={acceptString}
                                    disabled={uploading}
                                />
                            </label>
                        )}

                        {/* ✅ Upload button hint text */}
                        {canUpload && !uploading && (
                            <span className="text-[10px] text-slate-400">
                                ({formatExtensions})
                            </span>
                        )}

                        {/* ✅ View Button - Show only if document is uploaded */}
                        {isUploaded && (
                            <button
                                onClick={() => onView(document._id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all"
                            >
                                <FiEye className="w-3.5 h-3.5" />
                                View
                            </button>
                        )}

                        {/* ✅ Download Button - Show only if document is uploaded */}
                        {isUploaded && (
                            <button
                                onClick={() => onDownload(document._id)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-all"
                            >
                                <FiDownload className="w-3.5 h-3.5" />
                                Download
                            </button>
                        )}

                        {/* ✅ Delete Button - Show only if document is uploaded AND in pending/rejected state */}
                        {isUploaded && (status === 'pending' || status === 'rejected') && (
                            <button
                                onClick={() => setShowDeleteModal(true)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-all"
                            >
                                <FiTrash2 className="w-3.5 h-3.5" />
                                Delete
                            </button>
                        )}

                        {/* ✅ Show "No document uploaded" message */}
                        {!isUploaded && !canUpload && (
                            <span className="text-xs text-slate-400 italic">
                                No document uploaded yet
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
                title="Delete Document"
                message={`Are you sure you want to delete "${label}"? This action cannot be undone.`}
                confirmText="Delete"
                confirmColor="red"
            />
        </motion.div>
    );
};

// ==========================================================
// MAIN COMPONENT: UserDocsUpload
// ==========================================================

const UserDocsUpload = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();
    
    // ✅ State for service validation
    const [serviceValid, setServiceValid] = useState(null);
    const [serviceData, setServiceData] = useState(null);
    const [serviceName, setServiceName] = useState('');
    const [serviceSlug, setServiceSlug] = useState('');
    const [servicePlanName, setServicePlanName] = useState('');
    
    // ✅ State for documents
    const [requirements, setRequirements] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [overallStatus, setOverallStatus] = useState(null);
    
    // ✅ State for purchase check
    const [isPurchased, setIsPurchased] = useState(false);
    const [purchaseCheckLoading, setPurchaseCheckLoading] = useState(true);
    
    // ✅ UI states
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    // ==========================================================
    // STEP 1: Validate Service (ID or Slug)
    // ==========================================================
    
    const validateService = useCallback(async () => {
        try {
            console.log('🔍 Validating service:', serviceId);
            
            const response = await serviceApi.getService(serviceId);
            
            if (response?.data?.data) {
                const service = response.data.data;
                console.log('✅ Service found:', service.name);
                
                setServiceValid(true);
                setServiceData(service);
                setServiceName(service.name);
                setServiceSlug(service.slug);
                
                // ✅ Get required docs from service
                try {
                    const reqResponse = await serviceApi.getRequiredDocs(service._id);
                    if (reqResponse?.data?.data) {
                        const reqData = reqResponse.data.data;
                        const requiredDocs = reqData.requiredDocs || [];
                        
                        const requirementsList = requiredDocs.map(docType => {
                            const config = DOC_TYPE_CONFIG[docType] || { 
                                acceptedFormats: ['.pdf', '.jpg', '.jpeg', '.png'], 
                                maxSize: 5 
                            };
                            return {
                                docType: docType,
                                docLabel: DOC_TYPE_LABELS[docType] || docType,
                                docDescription: `Upload your ${DOC_TYPE_LABELS[docType] || docType}`,
                                acceptedFormats: config.acceptedFormats || ['.pdf', '.jpg', '.jpeg', '.png'],
                                maxSize: config.maxSize || 5,
                                isRequired: true,
                            };
                        });
                        setRequirements(requirementsList);
                    }
                } catch (docError) {
                    console.error('❌ Error fetching required docs:', docError);
                }
                
                return service;
            } else {
                console.log('❌ Service not found');
                setServiceValid(false);
                return null;
            }
        } catch (error) {
            console.error('❌ Error validating service:', error);
            
            if (error.response?.status === 404) {
                setServiceValid(false);
            } else {
                setServiceValid(false);
                showToast.error(error.response?.data?.message || 'Failed to load service details');
            }
            return null;
        }
    }, [serviceId]);

    // ==========================================================
    // STEP 2: Check Purchase Status
    // ==========================================================
    
    const checkPurchaseStatus = useCallback(async (validServiceId) => {
        try {
            setPurchaseCheckLoading(true);
            
            const response = await paymentApi.getMyPayments();
            
            if (response?.data?.data) {
                const payments = response.data.data;

                console.log("Payments Data", payments);
                console.log("serviceIdOrSlug - ", serviceId);

                // ✅ Find the service plan name
                payments.forEach((plan) => {
                    if (plan.service?._id === serviceId || plan.service?.slug === serviceId) {
                        console.log("Service Plan Name: ", plan.plan);
                        setServicePlanName(plan.plan);
                    }
                });
                
                // ✅ Extract service IDs from successful payments
                const purchasedIds = payments
                    .filter(payment => 
                        payment.paymentStatus === 'completed' || 
                        payment.paymentStatus === 'successful' ||
                        payment.paymentStatus === 'paid'
                    )
                    .map(payment => payment.service?._id || payment.serviceId)
                    .filter(Boolean);
                
                const uniquePurchasedIds = [...new Set(purchasedIds)];
                console.log('📋 Purchased services:', uniquePurchasedIds);
                
                const hasPurchased = uniquePurchasedIds.includes(validServiceId);
                setIsPurchased(hasPurchased);
                
                if (!hasPurchased) {
                    console.log('❌ Service not purchased');
                } else {
                    console.log('✅ Service is purchased');
                }
            } else {
                setIsPurchased(false);
            }
        } catch (error) {
            console.error('❌ Error checking purchase status:', error);
            setIsPurchased(false);
        } finally {
            setPurchaseCheckLoading(false);
        }
    }, [serviceId]);

    // ==========================================================
    // STEP 3: Fetch User Documents (if purchased)
    // ==========================================================
    
    const fetchUserDocuments = useCallback(async (validServiceId) => {
        try {
            setLoading(true);
            
            const docResponse = await documentApi.getUserServiceDocs(validServiceId);
            if (docResponse?.data?.data) {
                const docData = docResponse.data.data;
                setDocuments(docData.requirements?.map(r => r.document).filter(Boolean) || []);
                setOverallStatus(docData.overall);
            }
        } catch (error) {
            console.error('❌ Error fetching user documents:', error);
            showToast.error(error.response?.data?.message || 'Failed to load document data');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // ==========================================================
    // MAIN EFFECT
    // ==========================================================
    
    useEffect(() => {
        const init = async () => {
            const service = await validateService();
            
            if (service) {
                await checkPurchaseStatus(service._id);
            }
        };
        
        init();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [serviceId]);

    // ==========================================================
    // Fetch documents when isPurchased becomes true
    // ==========================================================
    
    useEffect(() => {
        if (isPurchased && serviceData?._id) {
            fetchUserDocuments(serviceData._id);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

    const handleUpload = async (docType, file) => {
        if (!serviceData?._id) return;
        
        try {
            setUploading(true);
            const response = await documentApi.uploadDocument(serviceData._id, docType, file);
            
            if (response?.data?.success) {
                showToast.success(`${DOC_TYPE_LABELS[docType] || docType} uploaded successfully!`);
                await fetchUserDocuments(serviceData._id);
            }
        } catch (error) {
            console.error('❌ Upload error:', error);
            showToast.error(error.response?.data?.message || 'Failed to upload document');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (docId) => {
        try {
            await documentApi.deleteDocument(docId);
            showToast.success('Document deleted successfully');
            if (serviceData?._id) {
                await fetchUserDocuments(serviceData._id);
            }
        } catch (error) {
            console.error('❌ Delete error:', error);
            showToast.error(error.response?.data?.message || 'Failed to delete document');
        }
    };

    const handleView = (docId) => {
        window.open(`/api/documents/${docId}`, '_blank');
    };

    const handleDownload = async (docId) => {
        try {
            const response = await documentApi.getDocument(docId);
            if (response?.data?.data?.fileUrl) {
                window.open(response.data.data.fileUrl, '_blank');
            }
        } catch (error) {
            console.error('❌ Download error:', error);
            showToast.error('Failed to download document');
        }
    };

    // ==========================================================
    // RENDER STATES
    // ==========================================================
    
    // ✅ Loading service validation
    if (serviceValid === null) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading service details..." />
            </div>
        );
    }

    // ✅ Invalid Service - Show 404-like page
    if (serviceValid === false) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-amber-50 flex items-center justify-center">
                        <FiAlertTriangle className="w-10 h-10 text-amber-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Service Not Found</h2>
                    <p className="text-slate-600 text-sm mb-4">
                        The service you're looking for doesn't exist or may have been removed.
                    </p>
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => navigate('/services')}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                        >
                            <FiPackage className="w-4 h-4" />
                            Browse Services
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // ✅ Loading purchase check
    if (purchaseCheckLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Verifying your purchase..." />
            </div>
        );
    }

    // ✅ Not Purchased - Show Purchase Required
    if (!isPurchased) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4">
                <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-50 flex items-center justify-center">
                        <FiLock className="w-10 h-10 text-red-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Purchase Required</h2>
                    <p className="text-slate-600 text-sm mb-2">
                        You need to purchase this service before you can upload documents.
                    </p>
                    <p className="text-slate-500 text-xs mb-6">
                        Service: <span className="font-medium">{serviceName || 'This service'}</span>
                    </p>
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={() => navigate(`/services/${serviceSlug || ''}`)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                        >
                            <FiShoppingBag className="w-4 h-4" />
                            Purchase Now
                        </button>
                        <button
                            onClick={() => navigate('/services')}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all"
                        >
                            Browse All Services
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition-all"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // ✅ Loading documents
    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <LoadingSpinner size="lg" text="Loading document requirements..." />
            </div>
        );
    }

    // ==========================================================
    // MAIN RENDER - Purchased & Documents Loaded
    // ==========================================================
    
    const allSubmitted = overallStatus?.allSubmitted || false;
    const allApproved = overallStatus?.allApproved || false;
    const hasRejected = overallStatus?.hasRejected || false;
    const hasResubmit = overallStatus?.hasResubmit || false;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm mb-2 transition-colors"
                    >
                        <FiArrowLeft className="w-4 h-4" />
                        Back
                    </button>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Document Upload
                    </h1>
                    <p className="text-sm text-slate-500 mt-0.5">
                        {serviceName} • {requirements.length} required document{requirements.length !== 1 ? 's' : ''}
                    </p>

                    <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                        <FiCheck className="w-3 h-3" />
                        Purchased {servicePlanName && `- Plan ${servicePlanName}`}
                    </span>
                    
                </div>
                <button
                    onClick={handleRefresh}
                    disabled={refreshing}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50"
                >
                    <FiRefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                    {refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
            </div>

            {/* Overall Status Banner */}
            <div className="mb-6">
                <div
                    className={`rounded-lg p-4 border ${
                        allApproved
                            ? 'bg-emerald-50 border-emerald-200'
                            : hasRejected
                            ? 'bg-red-50 border-red-200'
                            : hasResubmit
                            ? 'bg-orange-50 border-orange-200'
                            : allSubmitted
                            ? 'bg-blue-50 border-blue-200'
                            : 'bg-slate-50 border-slate-200'
                    }`}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                                allApproved
                                    ? 'bg-emerald-100 text-emerald-600'
                                    : hasRejected
                                    ? 'bg-red-100 text-red-600'
                                    : hasResubmit
                                    ? 'bg-orange-100 text-orange-600'
                                    : allSubmitted
                                    ? 'bg-blue-100 text-blue-600'
                                    : 'bg-slate-100 text-slate-600'
                            }`}>
                                {allApproved ? (
                                    <FiCheckCircle className="w-5 h-5" />
                                ) : hasRejected ? (
                                    <FiXCircle className="w-5 h-5" />
                                ) : hasResubmit ? (
                                    <FiRefreshCw className="w-5 h-5" />
                                ) : allSubmitted ? (
                                    <FiCheck className="w-5 h-5" />
                                ) : (
                                    <FiClock className="w-5 h-5" />
                                )}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-800">
                                    {allApproved
                                        ? 'All Documents Approved!'
                                        : hasRejected
                                        ? 'Some Documents Rejected'
                                        : hasResubmit
                                        ? 'Resubmission Required'
                                        : allSubmitted
                                        ? 'All Documents Submitted'
                                        : 'Document Submission'}
                                </p>
                                <p className="text-xs text-slate-600 mt-0.5">
                                    {allApproved
                                        ? 'All required documents have been approved. Your application is complete!'
                                        : hasRejected
                                        ? 'Some documents were rejected. Please resubmit with corrections.'
                                        : hasResubmit
                                        ? 'Please resubmit the documents that need revision.'
                                        : allSubmitted
                                        ? 'All documents submitted. Waiting for admin review.'
                                        : `${overallStatus?.submittedCount || 0} of ${overallStatus?.totalRequired || 0} documents submitted`}
                                </p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-sm font-medium text-slate-700">
                                {overallStatus?.submittedCount || 0}/{overallStatus?.totalRequired || 0}
                            </span>
                            <div className="w-24 h-1.5 bg-slate-200 rounded-full mt-1 overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-500 ${
                                        allApproved
                                            ? 'bg-emerald-500'
                                            : hasRejected
                                            ? 'bg-red-500'
                                            : hasResubmit
                                            ? 'bg-orange-500'
                                            : 'bg-blue-500'
                                    }`}
                                    style={{
                                        width: `${Math.min(
                                            ((overallStatus?.submittedCount || 0) / (overallStatus?.totalRequired || 1)) * 100,
                                            100
                                        )}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Documents List */}
            <div className="space-y-3">
                {requirements.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-100 flex items-center justify-center">
                            <FiFile className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-800">No Documents Required</h3>
                        <p className="text-sm text-slate-500 mt-1">
                            This service does not require any document uploads.
                        </p>
                    </div>
                ) : (
                    requirements.map((req) => {
                        const doc = documents.find((d) => d.docType === req.docType);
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
                    })
                )}
            </div>

            {/* All Submitted Success Message */}
            {allSubmitted && !allApproved && !hasRejected && !hasResubmit && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center"
                >
                    <FiCheckCircle className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <h3 className="font-semibold text-blue-700">All Documents Submitted!</h3>
                    <p className="text-sm text-blue-600 mt-1">
                        Your documents are under review. You will be notified once they are approved.
                    </p>
                </motion.div>
            )}

            {/* All Approved Success Message */}
            {allApproved && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4 text-center"
                >
                    <FiCheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                    <h3 className="font-semibold text-emerald-700">🎉 All Documents Approved!</h3>
                    <p className="text-sm text-emerald-600 mt-1">
                        Your document verification is complete. Your application is now being processed.
                    </p>
                </motion.div>
            )}
        </div>
    );
};

export default UserDocsUpload;