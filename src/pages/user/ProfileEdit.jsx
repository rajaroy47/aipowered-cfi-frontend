// src/pages/ProfileEdit.jsx

import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUser, 
  FiMail, 
  FiPhone, 
  FiMapPin, 
  FiEdit2,
  FiMoon,
  FiSave,
  FiX,
  FiArrowLeft,
  FiCamera,
  FiTrash2,
  FiLinkedin,
  FiTwitter,
  FiFacebook,
  FiInstagram,
  FiGlobe,
  FiBriefcase,
  FiCheck,
  FiAlertCircle,
  FiShield,
  FiSettings,
  FiSmartphone,
  FiHash,
  FiCreditCard,
  FiFileText
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/userApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// TAB CONFIGURATION
// ==========================================================

const TABS = [
  { id: 'basic', label: 'Basic Info', icon: FiUser },
  { id: 'address', label: 'Address', icon: FiMapPin },
  { id: 'identity', label: 'Identity', icon: FiShield },
  { id: 'company', label: 'Company', icon: FiBriefcase },
  { id: 'social', label: 'Social', icon: FiGlobe },
  { id: 'preferences', label: 'Preferences', icon: FiSettings }
];

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const ProfileEdit = () => {
  const { user, loadUser } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    bio: '',
    address: {
      streetAddress: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India'
    },
    identity: {
      panCard: '',
      aadhaarCard: '',
      gstNumber: ''
    },
    company: {
      name: '',
      designation: '',
      industry: '',
      website: ''
    },
    social: {
      linkedin: '',
      twitter: '',
      facebook: '',
      instagram: ''
    },
    preferences: {
      language: 'en',
      notifications: true,
      emailUpdates: true,
      darkMode: false
    }
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        phone: user.phone || '',
        bio: user.bio || '',
        address: user.userDetails?.address || {
          streetAddress: '',
          city: '',
          state: '',
          postalCode: '',
          country: 'India'
        },
        identity: user.userDetails?.identity || {
          panCard: '',
          aadhaarCard: '',
          gstNumber: ''
        },
        company: user.userDetails?.company || {
          name: '',
          designation: '',
          industry: '',
          website: ''
        },
        social: user.userDetails?.social || {
          linkedin: '',
          twitter: '',
          facebook: '',
          instagram: ''
        },
        preferences: user.userDetails?.preferences || {
          language: 'en',
          notifications: true,
          emailUpdates: true,
          darkMode: false
        }
      });
      setAvatarPreview(user.avatar || null);
      setLoading(false);
    }
  }, [user]);

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        showToast.error('Image size should be less than 2MB');
        return;
      }
      if (!file.type.startsWith('image/')) {
        showToast.error('Please upload an image file');
        return;
      }
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setAvatarFile(null);
    setAvatarPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const updateField = (section, field, value) => {
    if (section) {
      setFormData({
        ...formData,
        [section]: {
          ...formData[section],
          [field]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [field]: value
      });
    }
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  // ==========================================================
  // FIX: Submit with DOT NOTATION for nested fields
  // ==========================================================

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const formDataToSend = new FormData();
      
      // Basic fields
      formDataToSend.append('fullName', formData.fullName);
      formDataToSend.append('phone', formData.phone || '');
      formDataToSend.append('bio', formData.bio || '');
      
      // Address - DOT NOTATION
      formDataToSend.append('address.streetAddress', formData.address.streetAddress);
      formDataToSend.append('address.city', formData.address.city);
      formDataToSend.append('address.state', formData.address.state);
      formDataToSend.append('address.postalCode', formData.address.postalCode);
      formDataToSend.append('address.country', formData.address.country);
      
      // Identity - DOT NOTATION
      formDataToSend.append('identity.panCard', formData.identity.panCard);
      formDataToSend.append('identity.aadhaarCard', formData.identity.aadhaarCard);
      formDataToSend.append('identity.gstNumber', formData.identity.gstNumber);
      
      // Company - DOT NOTATION
      formDataToSend.append('company.name', formData.company.name);
      formDataToSend.append('company.designation', formData.company.designation);
      formDataToSend.append('company.industry', formData.company.industry);
      formDataToSend.append('company.website', formData.company.website);
      
      // Social - DOT NOTATION
      formDataToSend.append('social.linkedin', formData.social.linkedin);
      formDataToSend.append('social.twitter', formData.social.twitter);
      formDataToSend.append('social.facebook', formData.social.facebook);
      formDataToSend.append('social.instagram', formData.social.instagram);
      
      // Preferences - DOT NOTATION
      formDataToSend.append('preferences.language', formData.preferences.language);
      formDataToSend.append('preferences.notifications', formData.preferences.notifications);
      formDataToSend.append('preferences.emailUpdates', formData.preferences.emailUpdates);
      formDataToSend.append('preferences.darkMode', formData.preferences.darkMode);
      
      if (avatarFile) {
        formDataToSend.append('avatar', avatarFile);
      }

      // Log for debugging
      console.log('Sending FormData with dot notation:');
      for (let pair of formDataToSend.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
      }

      await userApi.updateProfile(formDataToSend);
      showToast.success('Profile updated successfully!');
      
      // Reload user data
      await loadUser();
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
      
    } catch (error) {
      console.error('Update failed:', error);
      const errorMsg = error.response?.data?.message || 'Failed to update profile';
      showToast.error(errorMsg);
    } finally {
      setSaving(false);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic':
        return renderBasicInfo();
      case 'address':
        return renderAddress();
      case 'identity':
        return renderIdentity();
      case 'company':
        return renderCompany();
      case 'social':
        return renderSocial();
      case 'preferences':
        return renderPreferences();
      default:
        return null;
    }
  };

  const renderBasicInfo = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => updateField(null, 'fullName', e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed"
            />
          </div>
          <p className="text-xs text-slate-400 mt-1">Email cannot be changed</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Phone Number
        </label>
        <div className="relative">
          <FiSmartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => updateField(null, 'phone', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Bio
        </label>
        <textarea
          value={formData.bio}
          onChange={(e) => updateField(null, 'bio', e.target.value)}
          rows={4}
          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
          placeholder="Tell us about yourself..."
          maxLength={500}
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>Share a brief description about yourself</span>
          <span>{formData.bio?.length || 0}/500</span>
        </div>
      </div>
    </motion.div>
  );

  const renderAddress = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Street Address
        </label>
        <input
          type="text"
          value={formData.address.streetAddress}
          onChange={(e) => updateField('address', 'streetAddress', e.target.value)}
          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="123 Main Street"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            City
          </label>
          <input
            type="text"
            value={formData.address.city}
            onChange={(e) => updateField('address', 'city', e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="Mumbai"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            State
          </label>
          <input
            type="text"
            value={formData.address.state}
            onChange={(e) => updateField('address', 'state', e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="Maharashtra"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Postal Code
          </label>
          <input
            type="text"
            value={formData.address.postalCode}
            onChange={(e) => updateField('address', 'postalCode', e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="400001"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Country
          </label>
          <input
            type="text"
            value={formData.address.country}
            onChange={(e) => updateField('address', 'country', e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="India"
          />
        </div>
      </div>
    </motion.div>
  );

  const renderIdentity = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">
        <FiShield className="text-blue-500 text-lg mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-800">Identity Verification</p>
          <p className="text-sm text-blue-600">Your identity documents are securely stored and encrypted.</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          PAN Card Number
        </label>
        <div className="relative">
          <FiHash className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={formData.identity.panCard}
            onChange={(e) => updateField('identity', 'panCard', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all uppercase"
            placeholder="ABCDE1234F"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">Format: 5 letters, 4 numbers, 1 letter</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Aadhaar Card Number
        </label>
        <div className="relative">
          <FiCreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={formData.identity.aadhaarCard}
            onChange={(e) => updateField('identity', 'aadhaarCard', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="1234 5678 9012"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">12-digit Aadhaar number</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          GST Number
        </label>
        <div className="relative">
          <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={formData.identity.gstNumber}
            onChange={(e) => updateField('identity', 'gstNumber', e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all uppercase"
            placeholder="22AAAAA0000A1Z5"
          />
        </div>
        <p className="text-xs text-slate-400 mt-1">15-character GSTIN</p>
      </div>
    </motion.div>
  );

  const renderCompany = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex items-start gap-3">
        <FiBriefcase className="text-purple-500 text-lg mt-0.5" />
        <div>
          <p className="text-sm font-medium text-purple-800">Professional Information</p>
          <p className="text-sm text-purple-600">Share your professional background and company details.</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Company Name
        </label>
        <input
          type="text"
          value={formData.company.name}
          onChange={(e) => updateField('company', 'name', e.target.value)}
          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="Acme Corp"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Designation
        </label>
        <input
          type="text"
          value={formData.company.designation}
          onChange={(e) => updateField('company', 'designation', e.target.value)}
          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          placeholder="CEO / Founder"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Industry
          </label>
          <input
            type="text"
            value={formData.company.industry}
            onChange={(e) => updateField('company', 'industry', e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="Technology, Finance, Healthcare"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Website
          </label>
          <input
            type="text"
            value={formData.company.website}
            onChange={(e) => updateField('company', 'website', e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder="https://example.com"
          />
        </div>
      </div>
    </motion.div>
  );

  const renderSocial = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-5"
    >
      <div className="bg-pink-50 border border-pink-200 rounded-xl p-4 flex items-start gap-3">
        <FiGlobe className="text-pink-500 text-lg mt-0.5" />
        <div>
          <p className="text-sm font-medium text-pink-800">Social Media Profiles</p>
          <p className="text-sm text-pink-600">Connect your social media accounts for better networking.</p>
        </div>
      </div>

      {[
        { field: 'linkedin', icon: FiLinkedin, color: 'text-blue-600', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
        { field: 'twitter', icon: FiTwitter, color: 'text-sky-500', label: 'Twitter / X', placeholder: 'https://twitter.com/username' },
        { field: 'facebook', icon: FiFacebook, color: 'text-blue-700', label: 'Facebook', placeholder: 'https://facebook.com/username' },
        { field: 'instagram', icon: FiInstagram, color: 'text-pink-600', label: 'Instagram', placeholder: 'https://instagram.com/username' }
      ].map((social) => {
        const Icon = social.icon;
        return (
          <div key={social.field}>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              {social.label}
            </label>
            <div className="relative">
              <Icon className={`absolute left-3 top-1/2 -translate-y-1/2 ${social.color}`} />
              <input
                type="text"
                value={formData.social[social.field]}
                onChange={(e) => updateField('social', social.field, e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder={social.placeholder}
              />
            </div>
          </div>
        );
      })}
    </motion.div>
  );

  const renderPreferences = () => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          Language
        </label>
        <select
          value={formData.preferences.language}
          onChange={(e) => updateField('preferences', 'language', e.target.value)}
          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="bn">Bengali</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
          <option value="mr">Marathi</option>
          <option value="gu">Gujarati</option>
          <option value="kn">Kannada</option>
        </select>
      </div>

      <div className="space-y-3 p-5 bg-slate-50 rounded-xl border border-slate-200">
        <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
          Notification Preferences
        </h4>
        <p className="text-xs text-slate-400">Choose how you want to receive notifications</p>
        
        <div className="space-y-3 mt-3">
          <label className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition-all">
            <div className="flex items-center gap-3">
              <FiCheck className="text-slate-400" />
              <span className="text-sm text-slate-700">Enable Notifications</span>
            </div>
            <input
              type="checkbox"
              checked={formData.preferences.notifications}
              onChange={(e) => updateField('preferences', 'notifications', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition-all">
            <div className="flex items-center gap-3">
              <FiMail className="text-slate-400" />
              <span className="text-sm text-slate-700">Receive Email Updates</span>
            </div>
            <input
              type="checkbox"
              checked={formData.preferences.emailUpdates}
              onChange={(e) => updateField('preferences', 'emailUpdates', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-50 transition-all">
            <div className="flex items-center gap-3">
              <FiMoon className="text-slate-400" />
              <span className="text-sm text-slate-700">Dark Mode</span>
            </div>
            <input
              type="checkbox"
              checked={formData.preferences.darkMode}
              onChange={(e) => updateField('preferences', 'darkMode', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
          </label>
        </div>
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Profile…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching profile</p>
      </div>
    </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <FiAlertCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">User Not Found</h2>
          <p className="text-slate-500">Please login again to access your profile.</p>
          <Link to="/login" className="mt-4 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-6 md:py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all group"
            >
              <FiArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Edit Profile</h1>
              <p className="text-sm text-slate-500">Update your personal information and preferences</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              to="/dashboard"
              className="px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-medium text-slate-600 hover:text-slate-800"
            >
              Cancel
            </Link>
            <button
              onClick={handleSubmit}
              disabled={saving}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50 flex items-center gap-2 font-medium"
            >
              {saving ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <FiSave className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          
          {/* Avatar Section */}
          <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg overflow-hidden">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    formData.fullName?.charAt(0) || 'U'
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all"
                >
                  <FiCamera className="w-4 h-4" />
                </button>
                {avatarPreview && (
                  <button
                    onClick={handleRemoveAvatar}
                    className="absolute -top-1 -right-1 p-1 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  Profile Photo
                  <span className="text-xs font-normal text-slate-400">(Optional)</span>
                </h3>
                <p className="text-sm text-slate-500">Upload a new profile picture</p>
                <p className="text-xs text-slate-400">JPG, PNG or GIF • Max 2MB</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="px-6 border-b border-slate-200 overflow-x-auto">
            <div className="flex gap-1 min-w-max">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 whitespace-nowrap ${
                      isActive
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden">{tab.label.slice(0, 4)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6">
            {renderTabContent()}

            {/* Footer Actions */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-xs text-slate-400">
                <FiShield className="inline w-3 h-3 mr-1" />
                Your information is secure and encrypted
              </p>
              <div className="flex gap-3 w-full sm:w-auto">
                <Link
                  to="/dashboard"
                  className="flex-1 sm:flex-none px-6 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-medium text-slate-600 text-center"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 sm:flex-none px-8 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50 flex items-center justify-center gap-2 font-medium"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiSave className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;