// src/pages/admin/AdminSettings.jsx

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSettings,
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiShield,
  FiBell,
  FiGlobe,
  FiMonitor,
  FiMoon,
  FiSun,
  FiSave,
  FiRefreshCw,
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiEye,
  FiEyeOff,
  FiUserCheck,
  FiUserX,
  FiFileText,
  FiImage,
  FiUpload,
  FiTrash2,
  FiEdit2,
  FiPlus,
  FiMinus,
  FiChevronRight,
  FiChevronDown,
  FiChevronUp,
  FiToggleLeft,
  FiToggleRight,
  FiClock,
  FiCalendar,
  FiCopy,
  FiMapPin,
  FiGlobe as FiGlobeIcon,
  FiLink,
  FiCode,
  FiDatabase,
  FiServer,
  FiCloud,
  FiMail as FiMailIcon,
  FiSend,
  FiMessageCircle,
  FiHelpCircle,
  FiLifeBuoy,
  FiBookOpen,
  FiBarChart2
} from 'react-icons/fi';
import { FaGoogle, FaFacebook, FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa';
import AdminLayout from './AdminLayout';
import showToast from '../../components/common/Toast';

// ==========================================================
// SETTINGS SECTIONS CONFIG
// ==========================================================

const SETTINGS_SECTIONS = [
  {
    id: 'profile',
    label: 'Profile',
    icon: FiUser,
    description: 'Manage your personal information'
  },
  {
    id: 'security',
    label: 'Security',
    icon: FiShield,
    description: 'Password and security settings'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: FiBell,
    description: 'Email and push notification preferences'
  },
  {
    id: 'appearance',
    label: 'Appearance',
    icon: FiMonitor,
    description: 'Theme and display preferences'
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: FiLink,
    description: 'Third-party integrations'
  },
  {
    id: 'api',
    label: 'API & Webhooks',
    icon: FiCode,
    description: 'API keys and webhook configurations'
  },
  {
    id: 'email',
    label: 'Email Settings',
    icon: FiMailIcon,
    description: 'SMTP and email configuration'
  },
  {
    id: 'advanced',
    label: 'Advanced',
    icon: FiSettings,
    description: 'Advanced system settings'
  }
];

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminSettings = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const fileInputRef = useRef(null);

  // ==========================================================
  // FORM STATES
  // ==========================================================

  const [profile, setProfile] = useState({
    fullName: 'Admin User',
    email: 'admin@example.com',
    phone: '+91 98765 43210',
    bio: 'System administrator with 5+ years of experience in web development and cloud infrastructure.',
    location: 'Mumbai, India',
    website: 'https://example.com',
    socialLinks: {
      twitter: '',
      linkedin: '',
      github: '',
      facebook: ''
    }
  });

  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: false,
    sessionTimeout: '30',
    maxLoginAttempts: '5'
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    orderUpdates: true,
    paymentAlerts: true,
    userActivity: false,
    systemAlerts: true,
    marketingEmails: false,
    newsletter: false
  });

  const [appearance, setAppearance] = useState({
    theme: 'light',
    accentColor: 'blue',
    compactMode: false,
    showSidebarLabels: true,
    fontSize: 'medium'
  });

  const [integrations, setIntegrations] = useState({
    google: false,
    facebook: false,
    twitter: false,
    github: false,
    linkedin: false
  });

  const [apiSettings, setApiSettings] = useState({
    apiKeys: [
      { name: 'Production API Key', key: 'pk_live_xxxxxxxxxxxxx', createdAt: '2024-01-15' },
      { name: 'Test API Key', key: 'pk_test_xxxxxxxxxxxxx', createdAt: '2024-01-15' }
    ],
    webhooks: [
      { url: 'https://api.example.com/webhook/orders', events: ['order.created', 'order.updated'], active: true },
      { url: 'https://api.example.com/webhook/payments', events: ['payment.success', 'payment.failed'], active: true }
    ]
  });

  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: 'noreply@example.com',
    smtpPassword: '',
    fromEmail: 'noreply@example.com',
    fromName: 'CFI V2.0',
    encryption: 'tls',
    emailTemplates: {
      welcome: true,
      orderConfirmation: true,
      passwordReset: true,
      paymentReceipt: true,
      newsletter: false
    }
  });

  const [advanced, setAdvanced] = useState({
    debugMode: false,
    maintenanceMode: false,
    cacheEnabled: true,
    logLevel: 'info',
    sessionLifetime: '60',
    maxFileSize: '10',
    allowedFileTypes: ['jpg', 'png', 'pdf', 'doc', 'docx'],
    backupSchedule: 'daily'
  });

  // ==========================================================
  // HANDLERS
  // ==========================================================

  const handleProfileUpdate = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      showToast.success('Profile updated successfully');
    } catch (error) {
      showToast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordUpdate = async () => {
    if (security.newPassword !== security.confirmPassword) {
      showToast.error('Passwords do not match');
      return;
    }
    if (security.newPassword.length < 8) {
      showToast.error('Password must be at least 8 characters');
      return;
    }
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      showToast.success('Password updated successfully');
      setSecurity({
        ...security,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      showToast.error('Failed to update password');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result);
        showToast.success('Avatar uploaded successfully');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      showToast.success('Settings saved successfully');
    } catch (error) {
      showToast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const renderSettingsContent = () => {
    switch (activeSection) {
      case 'profile':
        return renderProfileSection();
      case 'security':
        return renderSecuritySection();
      case 'notifications':
        return renderNotificationsSection();
      case 'appearance':
        return renderAppearanceSection();
      case 'integrations':
        return renderIntegrationsSection();
      case 'api':
        return renderAPISection();
      case 'email':
        return renderEmailSection();
      case 'advanced':
        return renderAdvancedSection();
      default:
        return null;
    }
  };

  // ==========================================================
  // RENDER SECTIONS
  // ==========================================================

  const renderProfileSection = () => (
    <div className="space-y-6">
      {/* Avatar */}
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              profile.fullName.split(' ').map(n => n[0]).join('').toUpperCase()
            )}
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-slate-200 hover:bg-slate-50 transition-all"
          >
            <FiEdit2 className="w-4 h-4 text-slate-600" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarUpload}
            className="hidden"
          />
        </div>
        <div>
          <p className="font-medium text-slate-800">Profile Photo</p>
          <p className="text-sm text-slate-500">Upload a new avatar (JPG, PNG, GIF)</p>
          <p className="text-xs text-slate-400 mt-1">Max file size: 2MB</p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
          <div className="relative">
            <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
          <div className="relative">
            <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
          <textarea
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            rows={3}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Tell us about yourself..."
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">Social Links</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative">
              <FaTwitter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={profile.socialLinks.twitter}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, twitter: e.target.value }
                })}
                placeholder="Twitter URL"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="relative">
              <FaLinkedin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={profile.socialLinks.linkedin}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, linkedin: e.target.value }
                })}
                placeholder="LinkedIn URL"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="relative">
              <FaGithub className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={profile.socialLinks.github}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, github: e.target.value }
                })}
                placeholder="GitHub URL"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="relative">
              <FaFacebook className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={profile.socialLinks.facebook}
                onChange={(e) => setProfile({
                  ...profile,
                  socialLinks: { ...profile.socialLinks, facebook: e.target.value }
                })}
                placeholder="Facebook URL"
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-slate-200">
        <button
          onClick={handleProfileUpdate}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow disabled:opacity-50"
        >
          <FiSave className="w-4 h-4" />
          {saving ? 'Saving...' : 'Update Profile'}
        </button>
      </div>
    </div>
  );

  const renderSecuritySection = () => (
    <div className="space-y-6">
      {/* Change Password */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Change Password</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={security.currentPassword}
                onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })}
                className="w-full pl-10 pr-12 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter current password"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showNewPassword ? 'text' : 'password'}
                value={security.newPassword}
                onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })}
                className="w-full pl-10 pr-12 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter new password"
              />
              <button
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showNewPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">Password must be at least 8 characters</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={security.confirmPassword}
                onChange={(e) => setSecurity({ ...security, confirmPassword: e.target.value })}
                className="w-full pl-10 pr-12 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Confirm new password"
              />
              <button
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showConfirmPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
        <button
          onClick={handlePasswordUpdate}
          disabled={saving}
          className="mt-4 flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow disabled:opacity-50"
        >
          <FiSave className="w-4 h-4" />
          {saving ? 'Updating...' : 'Update Password'}
        </button>
      </div>

      {/* Two-Factor Authentication */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
              <FiShield className="text-purple-600 text-lg" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Two-Factor Authentication</h3>
              <p className="text-sm text-slate-500">Add an extra layer of security to your account</p>
            </div>
          </div>
          <button
            onClick={() => setSecurity({ ...security, twoFactorEnabled: !security.twoFactorEnabled })}
            className={`relative w-12 h-6 rounded-full transition-all ${
              security.twoFactorEnabled ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
              security.twoFactorEnabled ? 'right-0.5' : 'left-0.5'
            }`} />
          </button>
        </div>
        {security.twoFactorEnabled && (
          <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
            <p className="text-sm text-emerald-700 flex items-center gap-2">
              <FiCheckCircle className="w-4 h-4" />
              2FA is enabled. Your account is more secure.
            </p>
          </div>
        )}
      </div>

      {/* Session Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Session Timeout (minutes)</label>
          <select
            value={security.sessionTimeout}
            onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
            <option value="120">2 hours</option>
            <option value="240">4 hours</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Max Login Attempts</label>
          <select
            value={security.maxLoginAttempts}
            onChange={(e) => setSecurity({ ...security, maxLoginAttempts: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="3">3 attempts</option>
            <option value="5">5 attempts</option>
            <option value="10">10 attempts</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderNotificationsSection = () => (
    <div className="space-y-4">
      {Object.entries(notifications).map(([key, value]) => {
        const labels = {
          emailNotifications: 'Email Notifications',
          pushNotifications: 'Push Notifications',
          orderUpdates: 'Order Updates',
          paymentAlerts: 'Payment Alerts',
          userActivity: 'User Activity',
          systemAlerts: 'System Alerts',
          marketingEmails: 'Marketing Emails',
          newsletter: 'Newsletter'
        };
        const descriptions = {
          emailNotifications: 'Receive email notifications for important events',
          pushNotifications: 'Receive push notifications in your browser',
          orderUpdates: 'Get notified about order status changes',
          paymentAlerts: 'Get notified about payment activities',
          userActivity: 'Get notified about user activities',
          systemAlerts: 'Get notified about system issues',
          marketingEmails: 'Receive marketing and promotional emails',
          newsletter: 'Subscribe to our monthly newsletter'
        };

        return (
          <div key={key} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-all">
            <div>
              <p className="font-medium text-slate-800">{labels[key]}</p>
              <p className="text-sm text-slate-500">{descriptions[key]}</p>
            </div>
            <button
              onClick={() => setNotifications({ ...notifications, [key]: !value })}
              className={`relative w-12 h-6 rounded-full transition-all ${
                value ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
                value ? 'right-0.5' : 'left-0.5'
              }`} />
            </button>
          </div>
        );
      })}
    </div>
  );

  const renderAppearanceSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Theme</label>
          <div className="flex gap-2">
            {['light', 'dark', 'system'].map((theme) => (
              <button
                key={theme}
                onClick={() => setAppearance({ ...appearance, theme })}
                className={`px-4 py-2.5 rounded-xl border-2 transition-all ${
                  appearance.theme === theme
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {theme === 'light' && <FiSun className="inline mr-2" />}
                {theme === 'dark' && <FiMoon className="inline mr-2" />}
                {theme === 'system' && <FiMonitor className="inline mr-2" />}
                {theme.charAt(0).toUpperCase() + theme.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Accent Color</label>
          <div className="flex gap-2">
            {['blue', 'purple', 'green', 'orange', 'pink'].map((color) => (
              <button
                key={color}
                onClick={() => setAppearance({ ...appearance, accentColor: color })}
                className={`w-8 h-8 rounded-full transition-all ${
                  appearance.accentColor === color
                    ? 'ring-2 ring-offset-2 ring-slate-400'
                    : ''
                }`}
                style={{ backgroundColor: color === 'blue' ? '#3b82f6' : 
                                  color === 'purple' ? '#8b5cf6' :
                                  color === 'green' ? '#22c55e' :
                                  color === 'orange' ? '#f59e0b' :
                                  '#ec4899' }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
          <div>
            <p className="font-medium text-slate-800">Compact Mode</p>
            <p className="text-sm text-slate-500">Reduce spacing and padding</p>
          </div>
          <button
            onClick={() => setAppearance({ ...appearance, compactMode: !appearance.compactMode })}
            className={`relative w-12 h-6 rounded-full transition-all ${
              appearance.compactMode ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
              appearance.compactMode ? 'right-0.5' : 'left-0.5'
            }`} />
          </button>
        </div>
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
          <div>
            <p className="font-medium text-slate-800">Show Sidebar Labels</p>
            <p className="text-sm text-slate-500">Display text labels in sidebar</p>
          </div>
          <button
            onClick={() => setAppearance({ ...appearance, showSidebarLabels: !appearance.showSidebarLabels })}
            className={`relative w-12 h-6 rounded-full transition-all ${
              appearance.showSidebarLabels ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
              appearance.showSidebarLabels ? 'right-0.5' : 'left-0.5'
            }`} />
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Font Size</label>
        <div className="flex gap-2">
          {['small', 'medium', 'large'].map((size) => (
            <button
              key={size}
              onClick={() => setAppearance({ ...appearance, fontSize: size })}
              className={`px-4 py-2.5 rounded-xl border-2 transition-all ${
                appearance.fontSize === size
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {size.charAt(0).toUpperCase() + size.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderIntegrationsSection = () => (
    <div className="space-y-4">
      {[
        { key: 'google', icon: FaGoogle, label: 'Google Analytics', description: 'Track website analytics and user behavior' },
        { key: 'facebook', icon: FaFacebook, label: 'Facebook Pixel', description: 'Track conversions and retargeting' },
        { key: 'twitter', icon: FaTwitter, label: 'Twitter Analytics', description: 'Monitor social media performance' },
        { key: 'github', icon: FaGithub, label: 'GitHub', description: 'Connect your GitHub repositories' },
        { key: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', description: 'Track LinkedIn engagement' }
      ].map(({ key, icon: Icon, label, description }) => (
        <div key={key} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-all">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <Icon className="text-slate-600 text-lg" />
            </div>
            <div>
              <p className="font-medium text-slate-800">{label}</p>
              <p className="text-sm text-slate-500">{description}</p>
            </div>
          </div>
          <button
            onClick={() => setIntegrations({ ...integrations, [key]: !integrations[key] })}
            className={`px-4 py-2 rounded-lg transition-all ${
              integrations[key]
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {integrations[key] ? 'Connected' : 'Connect'}
          </button>
        </div>
      ))}
    </div>
  );

  const renderAPISection = () => (
    <div className="space-y-6">
      {/* API Keys */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">API Keys</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-all">
            <FiPlus className="w-4 h-4" />
            Generate New Key
          </button>
        </div>
        <div className="space-y-3">
          {apiSettings.apiKeys.map((key, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
              <div>
                <p className="font-medium text-slate-800">{key.name}</p>
                <p className="font-mono text-sm text-slate-500">{key.key}</p>
                <p className="text-xs text-slate-400">Created: {key.createdAt}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                  <FiCopy className="w-4 h-4" />
                </button>
                <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Webhooks */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">Webhooks</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-all">
            <FiPlus className="w-4 h-4" />
            Add Webhook
          </button>
        </div>
        <div className="space-y-3">
          {apiSettings.webhooks.map((webhook, idx) => (
            <div key={idx} className="p-4 bg-white rounded-xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${webhook.active ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  <span className="font-mono text-sm text-slate-600">{webhook.url}</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 rounded-lg transition-all">
                    <FiEdit2 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition-all">
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {webhook.events.map((event, eIdx) => (
                  <span key={eIdx} className="px-2 py-0.5 bg-slate-100 text-xs text-slate-600 rounded-full">
                    {event}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEmailSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">SMTP Host</label>
          <input
            type="text"
            value={emailSettings.smtpHost}
            onChange={(e) => setEmailSettings({ ...emailSettings, smtpHost: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">SMTP Port</label>
          <input
            type="text"
            value={emailSettings.smtpPort}
            onChange={(e) => setEmailSettings({ ...emailSettings, smtpPort: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">SMTP Username</label>
          <input
            type="text"
            value={emailSettings.smtpUser}
            onChange={(e) => setEmailSettings({ ...emailSettings, smtpUser: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">SMTP Password</label>
          <input
            type="password"
            value={emailSettings.smtpPassword}
            onChange={(e) => setEmailSettings({ ...emailSettings, smtpPassword: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter SMTP password"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">From Email</label>
          <input
            type="email"
            value={emailSettings.fromEmail}
            onChange={(e) => setEmailSettings({ ...emailSettings, fromEmail: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">From Name</label>
          <input
            type="text"
            value={emailSettings.fromName}
            onChange={(e) => setEmailSettings({ ...emailSettings, fromName: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Encryption</label>
          <select
            value={emailSettings.encryption}
            onChange={(e) => setEmailSettings({ ...emailSettings, encryption: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="none">None</option>
            <option value="tls">TLS</option>
            <option value="ssl">SSL</option>
          </select>
        </div>
      </div>

      {/* Email Templates */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
        <h3 className="font-semibold text-slate-800 mb-4">Email Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {Object.entries(emailSettings.emailTemplates).map(([key, value]) => {
            const labels = {
              welcome: 'Welcome Email',
              orderConfirmation: 'Order Confirmation',
              passwordReset: 'Password Reset',
              paymentReceipt: 'Payment Receipt',
              newsletter: 'Newsletter'
            };
            return (
              <div key={key} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
                <span className="text-sm font-medium text-slate-700">{labels[key]}</span>
                <button
                  onClick={() => setEmailSettings({
                    ...emailSettings,
                    emailTemplates: { ...emailSettings.emailTemplates, [key]: !value }
                  })}
                  className={`relative w-10 h-5 rounded-full transition-all ${
                    value ? 'bg-blue-600' : 'bg-slate-300'
                  }`}
                >
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${
                    value ? 'right-0.5' : 'left-0.5'
                  }`} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderAdvancedSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { key: 'debugMode', label: 'Debug Mode', desc: 'Enable debug logging and error details' },
          { key: 'maintenanceMode', label: 'Maintenance Mode', desc: 'Put the site in maintenance mode' },
          { key: 'cacheEnabled', label: 'Cache Enabled', desc: 'Enable system caching for better performance' }
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-200">
            <div>
              <p className="font-medium text-slate-800">{label}</p>
              <p className="text-sm text-slate-500">{desc}</p>
            </div>
            <button
              onClick={() => setAdvanced({ ...advanced, [key]: !advanced[key] })}
              className={`relative w-12 h-6 rounded-full transition-all ${
                advanced[key] ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
                advanced[key] ? 'right-0.5' : 'left-0.5'
              }`} />
            </button>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Log Level</label>
          <select
            value={advanced.logLevel}
            onChange={(e) => setAdvanced({ ...advanced, logLevel: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="debug">Debug</option>
            <option value="info">Info</option>
            <option value="warn">Warn</option>
            <option value="error">Error</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Session Lifetime (minutes)</label>
          <input
            type="number"
            value={advanced.sessionLifetime}
            onChange={(e) => setAdvanced({ ...advanced, sessionLifetime: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Max File Size (MB)</label>
          <input
            type="number"
            value={advanced.maxFileSize}
            onChange={(e) => setAdvanced({ ...advanced, maxFileSize: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Backup Schedule</label>
          <select
            value={advanced.backupSchedule}
            onChange={(e) => setAdvanced({ ...advanced, backupSchedule: e.target.value })}
            className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <FiAlertCircle className="text-amber-500 text-lg mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800">Advanced Settings Warning</p>
          <p className="text-sm text-amber-700">
            Modifying these settings can affect system performance. Please be careful.
          </p>
        </div>
      </div>
    </div>
  );

  // ==========================================================
  // MAIN RENDER
  // ==========================================================

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-slate-700 flex items-center justify-center shadow-lg shadow-slate-500/20">
                <FiSettings className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
                <p className="text-sm text-slate-500">
                  Manage your application settings and preferences
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-all shadow-sm hover:shadow disabled:opacity-50"
          >
            <FiSave className="w-4 h-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        {/* Settings Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden sticky top-20">
              <div className="p-3 border-b border-slate-100">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Settings</p>
              </div>
              <div className="p-2">
                {SETTINGS_SECTIONS.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon className={`text-sm ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium">{section.label}</p>
                        <p className="text-xs text-slate-400 truncate">{section.description}</p>
                      </div>
                      {isActive && <FiChevronRight className="text-blue-600 text-sm" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderSettingsContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;