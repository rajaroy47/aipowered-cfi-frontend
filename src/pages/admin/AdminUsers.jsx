// src/pages/admin/AdminUsers.jsx

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiEdit, 
  FiTrash2, 
  FiRefreshCw, 
  FiPlus, 
  FiSearch,
  FiCheckCircle,
  FiXCircle,
  FiUserCheck,
  FiUserX,
  FiMail,
  FiPhone,
  FiSettings,
  FiCalendar,
  FiAward,
  FiShield,
  FiUser,
  FiUsers,
  FiArrowLeft,
  FiSave,
  FiX,
  FiStar,
  FiClock,
  FiMapPin,
  FiBriefcase,
  FiCreditCard,
  FiGlobe,
  FiDollarSign,
  FiFilter,
  FiChevronDown,
  FiMoreVertical,
  FiLock,
  FiUnlock,
  FiAlertCircle,
  FiInfo,
  FiTrendingUp,
  FiUserPlus
} from 'react-icons/fi';
import { BsShieldCheck, BsShieldSlash } from 'react-icons/bs';
import AdminLayout from './AdminLayout';
import DeleteModal from '../../components/admin/DeleteModal';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';
import { useAuth } from '../../context/AuthContext';

// ==========================================================
// STAT CARD COMPONENT
// ==========================================================

const StatCard = ({ label, value, icon: Icon, color, change }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    red: 'bg-red-50 text-red-600 border-red-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    amber: 'bg-amber-50 text-amber-600 border-amber-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors[color]} border rounded-xl p-4 transition-all hover:shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4" />
          <span className="text-xs font-medium">{label}</span>
        </div>
        {change && (
          <span className={`text-xs font-medium ${change > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold mt-1">{value}</p>
    </motion.div>
  );
};

// ==========================================================
// MAIN COMPONENT
// ==========================================================

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ role: '', status: '', isVerified: '' });
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    verified: 0,
    admins: 0
  });

  // Form state for create/edit
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: 'user',
    isActive: true,
    isVerified: false,
    password: '',
    confirmPassword: '',
    userDetails: {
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
    }
  });

  useEffect(() => {
    fetchUsers();
    fetchUserStats();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getUsers({ limit: 100 });
      
      let usersData = [];
      if (response?.data?.data) {
        usersData = response.data.data;
      } else if (response?.data) {
        usersData = response.data;
      } else if (Array.isArray(response)) {
        usersData = response;
      }
      
      setUsers(usersData || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      showToast.error('Failed to fetch users');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStats = async () => {
    try {
      const response = await adminApi.getUserStats();
      
      const data = response?.data?.data || response?.data || {};
      setStats({
        total: data.totalUsers || 0,
        active: data.activeUsers || 0,
        inactive: (data.totalUsers || 0) - (data.activeUsers || 0),
        verified: data.verifiedUsers || 0,
        admins: data.adminUsers || 0
      });
    } catch (error) {
      console.error('Error fetching user stats:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await adminApi.deleteUser(selectedUser._id);
      showToast.success('User deleted successfully');
      fetchUsers();
      fetchUserStats();
      setShowDeleteModal(false);
    } catch (error) {
      showToast.error('Failed to delete user');
    }
  };

  const handleRestore = async () => {
    try {
      await adminApi.restoreUser(selectedUser._id);
      showToast.success('User restored successfully');
      fetchUsers();
      fetchUserStats();
      setShowRestoreModal(false);
    } catch (error) {
      showToast.error('Failed to restore user');
    }
  };

  const handleSaveUser = async () => {
    try {
      setSaving(true);

      if (!formData.fullName || !formData.email) {
        showToast.error('Name and email are required');
        return;
      }

      if (isCreating) {
        if (!formData.password || formData.password.length < 6) {
          showToast.error('Password must be at least 6 characters');
          return;
        }
        if (formData.password !== formData.confirmPassword) {
          showToast.error('Passwords do not match');
          return;
        }
      }

      const data = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone || '',
        role: formData.role,
        isActive: formData.isActive,
        isVerified: formData.isVerified,
        userDetails: formData.userDetails
      };

      if (isCreating) {
        data.password = formData.password;
      }

      if (editingUser) {
        await adminApi.updateUser(editingUser._id, data);
        showToast.success('User updated successfully');
      } else {
        await adminApi.createUser(data);
        showToast.success('User created successfully');
      }
      
      setEditingUser(null);
      setIsCreating(false);
      resetForm();
      fetchUsers();
      fetchUserStats();
    } catch (error) {
      console.error('Save error:', error);
      showToast.error(error.response?.data?.message || 'Failed to save user');
    } finally {
      setSaving(false);
    }
  };

  const handleEditUser = (user) => {
    // Check if trying to edit own profile
    if (currentUser?._id === user._id) {
      showToast.error('You cannot edit your own profile from here. Please use Settings.');
      return;
    }
    
    setEditingUser(user);
    setIsCreating(false);
    setFormData({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
      role: user.role || 'user',
      isActive: user.isActive !== false,
      isVerified: user.isVerified || false,
      password: '',
      confirmPassword: '',
      userDetails: {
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
      }
    });
    setActiveTab('profile');
  };

  const handleCreateUser = () => {
    setEditingUser(null);
    setIsCreating(true);
    resetForm();
    setActiveTab('profile');
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      role: 'user',
      isActive: true,
      isVerified: false,
      password: '',
      confirmPassword: '',
      userDetails: {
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
      }
    });
  };

  const updateFormField = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const updateUserDetails = (section, field, value) => {
    setFormData({
      ...formData,
      userDetails: {
        ...formData.userDetails,
        [section]: {
          ...formData.userDetails[section],
          [field]: value
        }
      }
    });
  };

  const filteredUsers = (users || []).filter(user => {
    const matchesSearch = user.fullName?.toLowerCase().includes(search.toLowerCase()) ||
                         user.email?.toLowerCase().includes(search.toLowerCase());
    const matchesRole = !filter.role || user.role === filter.role;
    const matchesStatus = !filter.status || 
      (filter.status === 'active' ? user.isActive : !user.isActive);
    const matchesVerified = !filter.isVerified ||
      (filter.isVerified === 'verified' ? user.isVerified : !user.isVerified);
    return matchesSearch && matchesRole && matchesStatus && matchesVerified;
  });

  // ==========================================================
  // USER EDITOR VIEW
  // ==========================================================
  if (isCreating || editingUser) {
    return (
      <AdminLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingUser(null);
                  resetForm();
                }}
                className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-2 transition-colors group"
              >
                <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                Back to Users
              </button>
              <h1 className="text-2xl font-bold text-slate-900">
                {editingUser ? 'Edit User' : 'Create New User'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {editingUser ? 'Update user details and permissions' : 'Add a new user to the system'}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsCreating(false);
                  setEditingUser(null);
                  resetForm();
                }}
                className="px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveUser}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all disabled:opacity-50"
              >
                <FiSave className="w-4 h-4" />
                {saving ? 'Saving...' : (editingUser ? 'Update User' : 'Create User')}
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-slate-200">
            <div className="flex gap-1 overflow-x-auto">
              {[
                { id: 'profile', label: 'Profile', icon: FiUser },
                { id: 'identity', label: 'Identity', icon: FiShield },
                { id: 'company', label: 'Company', icon: FiBriefcase },
                { id: 'preferences', label: 'Preferences', icon: FiSettings },
                { id: 'security', label: 'Security', icon: FiLock }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 text-sm font-medium transition-all border-b-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => updateFormField('fullName', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateFormField('email', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => updateFormField('phone', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Role
                    </label>
                    <select
                      value={formData.role}
                      onChange={(e) => updateFormField('role', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="user">User</option>
                      <option value="editor">Editor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-xl">
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => updateFormField('isActive', e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    Account Active
                  </label>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.isVerified}
                      onChange={(e) => updateFormField('isVerified', e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    Email Verified
                  </label>
                </div>

                {/* Address */}
                <div className="border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <FiMapPin className="w-4 h-4 text-blue-600" />
                    Address Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.address.streetAddress}
                        onChange={(e) => updateUserDetails('address', 'streetAddress', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="123 Main Street"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.address.city}
                        onChange={(e) => updateUserDetails('address', 'city', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Mumbai"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.address.state}
                        onChange={(e) => updateUserDetails('address', 'state', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Maharashtra"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.address.postalCode}
                        onChange={(e) => updateUserDetails('address', 'postalCode', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="400001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.address.country}
                        onChange={(e) => updateUserDetails('address', 'country', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="India"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'identity' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      PAN Card Number
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.identity.panCard}
                      onChange={(e) => updateUserDetails('identity', 'panCard', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                      placeholder="ABCDE1234F"
                    />
                    <p className="text-xs text-slate-400 mt-1">Format: 5 letters, 4 numbers, 1 letter</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Aadhaar Card Number
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.identity.aadhaarCard}
                      onChange={(e) => updateUserDetails('identity', 'aadhaarCard', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="1234 5678 9012"
                    />
                    <p className="text-xs text-slate-400 mt-1">12-digit Aadhaar number</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      GST Number
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.identity.gstNumber}
                      onChange={(e) => updateUserDetails('identity', 'gstNumber', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                      placeholder="22AAAAA0000A1Z5"
                    />
                    <p className="text-xs text-slate-400 mt-1">15-character GSTIN</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'company' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.company.name}
                      onChange={(e) => updateUserDetails('company', 'name', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Acme Corp"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Designation
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.company.designation}
                      onChange={(e) => updateUserDetails('company', 'designation', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="CEO / Founder"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Industry
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.company.industry}
                      onChange={(e) => updateUserDetails('company', 'industry', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Technology, Finance, Healthcare"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Website
                    </label>
                    <input
                      type="text"
                      value={formData.userDetails.company.website}
                      onChange={(e) => updateUserDetails('company', 'website', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://example.com"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-semibold text-slate-800 mb-4 flex items-center gap-2">
                    <FiGlobe className="w-4 h-4 text-blue-600" />
                    Social Links
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        LinkedIn
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.social.linkedin}
                        onChange={(e) => updateUserDetails('social', 'linkedin', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://linkedin.com/in/username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Twitter / X
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.social.twitter}
                        onChange={(e) => updateUserDetails('social', 'twitter', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://twitter.com/username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Facebook
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.social.facebook}
                        onChange={(e) => updateUserDetails('social', 'facebook', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://facebook.com/username"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Instagram
                      </label>
                      <input
                        type="text"
                        value={formData.userDetails.social.instagram}
                        onChange={(e) => updateUserDetails('social', 'instagram', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://instagram.com/username"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Language
                    </label>
                    <select
                      value={formData.userDetails.preferences.language}
                      onChange={(e) => updateUserDetails('preferences', 'language', e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="en">English</option>
                      <option value="hi">Hindi</option>
                      <option value="bn">Bengali</option>
                      <option value="ta">Tamil</option>
                      <option value="te">Telugu</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-3 p-4 bg-slate-50 rounded-xl">
                  <h4 className="text-sm font-medium text-slate-700">Notification Preferences</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={formData.userDetails.preferences.notifications}
                        onChange={(e) => updateUserDetails('preferences', 'notifications', e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      Enable Notifications
                    </label>
                    <label className="flex items-center gap-3 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={formData.userDetails.preferences.emailUpdates}
                        onChange={(e) => updateUserDetails('preferences', 'emailUpdates', e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      Receive Email Updates
                    </label>
                    <label className="flex items-center gap-3 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        checked={formData.userDetails.preferences.darkMode}
                        onChange={(e) => updateUserDetails('preferences', 'darkMode', e.target.checked)}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      Dark Mode
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                {isCreating ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Password *
                      </label>
                      <input
                        type="password"
                        value={formData.password}
                        onChange={(e) => updateFormField('password', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Min 6 characters"
                        minLength={6}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Confirm Password *
                      </label>
                      <input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => updateFormField('confirmPassword', e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Confirm password"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                      <FiShield className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-800">Password Management</h3>
                    <p className="text-slate-500 mt-2 max-w-md mx-auto">
                      Password cannot be changed here. Users can reset their password via the "Forgot Password" feature.
                    </p>
                    <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-200 max-w-md mx-auto">
                      <p className="text-sm text-amber-700 flex items-start gap-2">
                        <FiInfo className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>To reset a user's password, use the "Forgot Password" option on the login page.</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </AdminLayout>
    );
  }

  // ==========================================================
  // LIST VIEW
  // ==========================================================
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <FiUsers className="text-white text-xl" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Users</h1>
                <p className="text-sm text-slate-500">
                  Manage all registered users • {filteredUsers.length} users
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleCreateUser}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-600/20 transition-all"
            >
              <FiUserPlus className="w-4 h-4" />
              Add User
            </button>
            <button
              onClick={() => {
                fetchUsers();
                fetchUserStats();
              }}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm hover:shadow"
            >
              <FiRefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <StatCard label="Total Users" value={stats.total} icon={FiUsers} color="blue" />
          <StatCard label="Active" value={stats.active} icon={FiUserCheck} color="emerald" />
          <StatCard label="Inactive" value={stats.inactive} icon={FiUserX} color="red" />
          <StatCard label="Verified" value={stats.verified} icon={FiCheckCircle} color="purple" />
          <StatCard label="Admins" value={stats.admins} icon={FiShield} color="amber" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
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
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={filter.role}
                  onChange={(e) => setFilter({ ...filter, role: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">All Roles</option>
                  <option value="user">User</option>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                </select>
                <select
                  value={filter.status}
                  onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                <select
                  value={filter.isVerified}
                  onChange={(e) => setFilter({ ...filter, isVerified: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="">All Verification</option>
                  <option value="verified">Verified</option>
                  <option value="unverified">Unverified</option>
                </select>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Users Grid */}
        {loading ? (
          <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm text-slate-500 font-medium">Loading Users…</p>
              <p className="text-xs text-slate-400 mt-1">Please wait while fetching users</p>
            </div>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <FiUsers className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">No users found</h3>
            <p className="text-slate-500 mt-1">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearch('');
                setFilter({ role: '', status: '', isVerified: '' });
              }}
              className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => {
              const isCurrentUser = currentUser?._id === user._id;
              const canEdit = !isCurrentUser;

              return (
                <motion.div
                  key={user._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-white rounded-2xl border overflow-hidden transition-all hover:shadow-md ${
                    isCurrentUser ? 'border-blue-300 ring-1 ring-blue-200' : 'border-slate-200'
                  }`}
                >
                  {/* Current User Badge */}
                  {isCurrentUser && (
                    <div className="bg-blue-50 px-4 py-1.5 border-b border-blue-100 flex items-center gap-2">
                      <FiUser className="w-3.5 h-3.5 text-blue-600" />
                      <span className="text-xs font-medium text-blue-700">You (Current User)</span>
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0 ${
                          user.role === 'admin' 
                            ? 'bg-gradient-to-r from-purple-500 to-indigo-600' 
                            : 'bg-gradient-to-r from-blue-500 to-indigo-600'
                        }`}>
                          {user.fullName?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-slate-800">{user.fullName || 'Unknown'}</h3>
                            {user.role === 'admin' && (
                              <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-semibold rounded">
                                <FiShield className="w-3 h-3" />
                                Admin
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-500 flex items-center gap-1">
                            <FiMail className="w-3 h-3" />
                            {user.email}
                          </p>
                          {user.phone && (
                            <p className="text-sm text-slate-500 flex items-center gap-1">
                              <FiPhone className="w-3 h-3" />
                              {user.phone}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {canEdit && (
                          <>
                            <button
                              onClick={() => handleEditUser(user)}
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                              title="Edit User"
                            >
                              <FiEdit className="w-4 h-4" />
                            </button>
                            {user.isDeleted ? (
                              <button
                                onClick={() => {
                                  setSelectedUser(user);
                                  setShowRestoreModal(true);
                                }}
                                className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                                title="Restore"
                              >
                                <FiRefreshCw className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setSelectedUser(user);
                                  setShowDeleteModal(true);
                                }}
                                className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                title="Delete"
                              >
                                <FiTrash2 className="w-4 h-4" />
                              </button>
                            )}
                          </>
                        )}
                        {isCurrentUser && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-[10px] font-medium rounded-full">
                            You
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="flex items-center gap-1.5">
                          {user.isVerified ? (
                            <span className="flex items-center gap-1 text-xs text-emerald-600">
                              <FiCheckCircle className="w-3 h-3" />
                              Verified
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-slate-400">
                              <FiXCircle className="w-3 h-3" />
                              Unverified
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {user.isActive ? (
                            <span className="flex items-center gap-1 text-xs text-emerald-600">
                              <FiUserCheck className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-red-600">
                              <FiUserX className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500">
                          <FiCalendar className="w-3 h-3" />
                          {new Date(user.createdAt).toLocaleDateString()}
                        </div>
                        {user.lastLogin && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <FiClock className="w-3 h-3" />
                            {new Date(user.lastLogin).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Delete Modal */}
        <DeleteModal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
          title="Delete User"
          message={`Are you sure you want to delete user "${selectedUser?.fullName}"? This action can be undone.`}
        />

        {/* Restore Modal */}
        <DeleteModal
          isOpen={showRestoreModal}
          onClose={() => setShowRestoreModal(false)}
          onConfirm={handleRestore}
          title="Restore User"
          message={`Are you sure you want to restore user "${selectedUser?.fullName}"?`}
          confirmText="Restore"
          confirmColor="emerald"
        />
      </div>
    </AdminLayout>
  );
};

// ==========================================================
// USER SKELETON
// ==========================================================

const UserSkeleton = () => (
  <div className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse">
    <div className="flex items-start gap-4">
      <div className="w-14 h-14 bg-slate-200 rounded-full"></div>
      <div className="flex-1">
        <div className="h-5 bg-slate-200 rounded w-3/4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/2 mt-2"></div>
        <div className="h-3 bg-slate-200 rounded w-1/3 mt-1"></div>
      </div>
    </div>
    <div className="mt-4 pt-4 border-t border-slate-200">
      <div className="grid grid-cols-4 gap-2">
        {[...Array(4)].map((_, j) => (
          <div key={j} className="h-6 bg-slate-200 rounded"></div>
        ))}
      </div>
    </div>
  </div>
);

export default AdminUsers;