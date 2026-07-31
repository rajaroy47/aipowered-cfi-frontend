// src/components/services/ServiceList.jsx

import { useState, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { serviceApi } from '../../api/serviceApi';
import { ServiceCard } from './ServiceCard';
import { 
  FiSearch, 
  FiGrid, 
  FiList, 
  FiFilter, 
  FiX, 
  FiChevronDown,
  FiStar,
  FiTrendingUp,
  FiZap,
  FiPackage,
  FiBriefcase,
  FiFileText,
  FiShield,
  FiBookOpen,
  FiDollarSign,
  FiServer,
  FiUser,
  FiLayers,
  FiClock,
  FiCheckCircle
} from 'react-icons/fi';
import { BsLightningFill } from 'react-icons/bs';

// ==========================================================
// CATEGORY ICON MAPPING
// ==========================================================

const getCategoryIcon = (category) => {
  const name = category?.toLowerCase() || '';
  if (name.includes('business') || name.includes('registration') || name.includes('company')) return FiBriefcase;
  if (name.includes('tax') || name.includes('gst') || name.includes('income')) return FiDollarSign;
  if (name.includes('compliance') || name.includes('roc') || name.includes('filing')) return FiShield;
  if (name.includes('intellectual') || name.includes('trademark') || name.includes('patent') || name.includes('copyright')) return FiBookOpen;
  if (name.includes('legal') || name.includes('law') || name.includes('contract')) return FiFileText;
  if (name.includes('finance') || name.includes('account') || name.includes('audit')) return FiDollarSign;
  if (name.includes('digital') || name.includes('it') || name.includes('tech')) return FiServer;
  if (name.includes('hr') || name.includes('human') || name.includes('resource')) return FiUser;
  return FiPackage;
};

const getCategoryColor = (category) => {
  const name = category?.toLowerCase() || '';
  if (name.includes('business') || name.includes('registration') || name.includes('company')) return 'blue';
  if (name.includes('tax') || name.includes('gst') || name.includes('income')) return 'green';
  if (name.includes('compliance') || name.includes('roc') || name.includes('filing')) return 'purple';
  if (name.includes('intellectual') || name.includes('trademark') || name.includes('patent') || name.includes('copyright')) return 'pink';
  if (name.includes('legal') || name.includes('law') || name.includes('contract')) return 'indigo';
  if (name.includes('finance') || name.includes('account') || name.includes('audit')) return 'emerald';
  if (name.includes('digital') || name.includes('it') || name.includes('tech')) return 'cyan';
  if (name.includes('hr') || name.includes('human') || name.includes('resource')) return 'orange';
  return 'slate';
};

// ==========================================================
// SORT OPTIONS - Only 3
// ==========================================================

const SORT_OPTIONS = [
  { 
    value: 'popular', 
    label: 'Most Popular',
    icon: FiStar,
    description: 'Highest rated services'
  },
  { 
    value: 'newest', 
    label: 'Newest First',
    icon: FiClock,
    description: 'Recently added services'
  },
  { 
    value: 'oldest', 
    label: 'Oldest First',
    icon: FiClock,
    description: 'Earlier added services'
  }
];

// ==========================================================
// CUSTOM DROPDOWN COMPONENT
// ==========================================================

const CustomDropdown = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl hover:border-slate-300 transition-all duration-200 min-w-[160px] group"
      >
        <div className="flex items-center gap-2 flex-1">
          {selectedOption && (
            <>
              <selectedOption.icon className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-slate-700">{selectedOption.label}</span>
            </>
          )}
        </div>
        <FiChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-slate-200 py-1.5 z-50 overflow-hidden"
          >
            <div className="px-3 py-2 border-b border-slate-100">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Sort By</p>
            </div>
            {options.map((option) => {
              const Icon = option.icon;
              const isSelected = option.value === value;
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all duration-150 ${
                    isSelected
                      ? 'bg-blue-50 text-blue-700'
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${
                    isSelected ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-medium ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                      {option.label}
                    </p>
                    <p className="text-xs text-slate-400">{option.description}</p>
                  </div>
                  {isSelected && (
                    <FiCheckCircle className="w-4 h-4 text-blue-600" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================================
// STATS CARD COMPONENT
// ==========================================================

const StatsCard = ({ label, value, icon: Icon, color }) => {
  const colors = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${colors[color]} border rounded-xl p-4 text-center transition-all hover:shadow-sm`}
    >
      <div className="flex items-center justify-center gap-2">
        <Icon className="w-4 h-4" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className="text-xl font-bold mt-0.5">{value}</p>
    </motion.div>
  );
};

// ==========================================================
// CATEGORY FILTER COMPONENT
// ==========================================================

const CategoryFilter = ({ categories, selected, onSelect }) => {
  if (categories.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('all')}
        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
          selected === 'all'
            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
            : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
        }`}
      >
        All Services
      </button>
      {categories.map((category) => {
        const Icon = getCategoryIcon(category);
        const color = getCategoryColor(category);
        const isSelected = selected === category;
        
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
              isSelected
                ? `bg-${color}-600 text-white shadow-md shadow-${color}-600/20`
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Icon className={`text-xs ${isSelected ? 'text-white' : `text-${color}-500`}`} />
            {category}
          </button>
        );
      })}
    </div>
  );
};

// ==========================================================
// MAIN SERVICE LIST COMPONENT
// ==========================================================

export const ServiceList = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await serviceApi.getAll({ limit: 100 });
      const data = response.data?.data || response.data || [];
      const servicesArray = Array.isArray(data) ? data : [];
      setServices(servicesArray);
      
      const cats = [...new Set(servicesArray.map(s => s.category).filter(Boolean))];
      setCategories(cats);
    } catch (error) {
      console.error('Error fetching services:', error);
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // FILTER AND SORT SERVICES
  // ==========================================================

  const filteredServices = useMemo(() => {
    let result = services;

    if (search) {
      result = result.filter(service =>
        service.name?.toLowerCase().includes(search.toLowerCase()) ||
        service.category?.toLowerCase().includes(search.toLowerCase()) ||
        service.shortDescription?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(service => service.category === selectedCategory);
    }

    switch (sortBy) {
      case 'popular':
        result = result.sort((a, b) => (b.flags?.isPopular ? 1 : 0) - (a.flags?.isPopular ? 1 : 0));
        break;
      case 'newest':
        result = result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        result = result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      default:
        break;
    }

    return result;
  }, [services, search, selectedCategory, sortBy]);

  const stats = {
    total: services.length,
    categories: categories.length,
    popular: services.filter(s => s.flags?.isPopular).length,
    featured: services.filter(s => s.flags?.isFeatured).length,
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50/80 flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-slate-500 font-medium">Loading Services…</p>
        <p className="text-xs text-slate-400 mt-1">Please wait while fetching services</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ==========================================================
            HEADER
        ========================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full mb-4">
            <BsLightningFill className="text-blue-600 text-xs" />
            <span className="text-xs font-medium text-blue-600">Explore Our Services</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Find the Perfect Service for Your Business
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Discover our comprehensive range of professional services designed to help your business grow and succeed.
          </p>
        </motion.div>

        {/* ==========================================================
            STATS
        ========================================================== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatsCard label="Total Services" value={stats.total} icon={FiPackage} color="blue" />
          <StatsCard label="Categories" value={stats.categories} icon={FiLayers} color="purple" />
          <StatsCard label="Popular" value={stats.popular} icon={FiStar} color="orange" />
          <StatsCard label="Featured" value={stats.featured} icon={FiTrendingUp} color="green" />
        </div>

        {/* ==========================================================
            SEARCH & FILTERS
        ========================================================== */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 md:p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search services by name, category, or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50/50 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <FiX className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filters Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all ${
                showFilters
                  ? 'bg-blue-50 border-blue-200 text-blue-600'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <FiFilter className="w-4 h-4" />
              Filters
              <FiChevronDown className={`w-3 h-3 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Custom Sort Dropdown - Only 3 options */}
            <CustomDropdown
              options={SORT_OPTIONS}
              value={sortBy}
              onChange={setSortBy}
            />

            {/* View Toggle */}
            <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200/50">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${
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
                className={`p-2 rounded-lg transition-all ${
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

          {/* Category Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-4 border-t border-slate-200"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-medium text-slate-500">Categories:</span>
                  <CategoryFilter
                    categories={categories}
                    selected={selectedCategory}
                    onSelect={setSelectedCategory}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ==========================================================
            RESULTS COUNT
        ========================================================== */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-700">{filteredServices.length}</span> services
            {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            {search && ` matching "${search}"`}
          </p>
          {filteredServices.length > 0 && viewMode === 'grid' && (
            <p className="text-xs text-slate-400">
              {Math.ceil(filteredServices.length / 3)} pages
            </p>
          )}
        </div>

        {/* ==========================================================
            SERVICES GRID / LIST
        ========================================================== */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <FiPackage className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800">No services found</h3>
            <p className="text-slate-500 mt-1">
              {search || selectedCategory !== 'all' 
                ? 'Try adjusting your search or filters'
                : 'No services available at the moment'}
            </p>
            {(search || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('all');
                }}
                className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear all filters
              </button>
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`grid ${
              viewMode === 'grid'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'grid-cols-1 gap-4'
            }`}
          >
            <AnimatePresence>
              {filteredServices.map((service, index) => (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  layout
                >
                  <ServiceCard 
                    service={service} 
                    viewMode={viewMode}
                    categoryColor={getCategoryColor(service.category)}
                    categoryIcon={getCategoryIcon(service.category)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ==========================================================
            LOAD MORE / PAGINATION
        ========================================================== */}
        {filteredServices.length > 0 && filteredServices.length >= 12 && (
          <div className="text-center mt-10">
            <button className="px-6 py-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all font-medium text-slate-700 shadow-sm hover:shadow">
              Load More Services
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceList;