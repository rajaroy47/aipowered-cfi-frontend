// src/pages/Blog.jsx

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FiSearch,
  FiCalendar,
  FiUser,
  FiTag,
  FiClock,
  FiArrowRight,
  FiGrid,
  FiList,
  FiFilter,
  FiX,
  FiBookOpen,
  FiEye,
  FiHeart,
  FiMessageCircle,
  FiShare2,
  FiChevronLeft,
  FiChevronRight,
  FiTrendingUp,
  FiStar,
  FiZap,
  FiBookmark,
  FiBook,
  FiAward,
  FiLayers,
  FiThumbsUp,
} from 'react-icons/fi';
import { BsLightningFill, BsStarFill } from 'react-icons/bs';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// CONFIGURATION
// ==========================================================

const CATEGORIES = [
  'All',
  'Technology',
  'Business',
  'Health',
  'Lifestyle',
  'Education',
  'Finance',
  'Marketing',
  'Design',
  'Development',
  'Productivity',
  'News',
  'Tutorial',
  'Case Study',
  'Interview',
  'Opinion',
  'Review',
  'Other'
];

// ==========================================================
// FEATURED BLOG CARD - LARGE HERO
// ==========================================================

const FeaturedBlogCard = ({ article }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technology: 'bg-blue-100 text-blue-700',
      Business: 'bg-emerald-100 text-emerald-700',
      Health: 'bg-red-100 text-red-700',
      Lifestyle: 'bg-pink-100 text-pink-700',
      Education: 'bg-purple-100 text-purple-700',
      Finance: 'bg-amber-100 text-amber-700',
      Marketing: 'bg-orange-100 text-orange-700',
      Design: 'bg-indigo-100 text-indigo-700',
      Development: 'bg-cyan-100 text-cyan-700',
      Productivity: 'bg-teal-100 text-teal-700',
      News: 'bg-slate-100 text-slate-700',
      Tutorial: 'bg-emerald-100 text-emerald-700',
      'Case Study': 'bg-purple-100 text-purple-700',
      Interview: 'bg-blue-100 text-blue-700',
      Opinion: 'bg-amber-100 text-amber-700',
      Review: 'bg-pink-100 text-pink-700',
      Other: 'bg-slate-100 text-slate-700',
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative group overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-[420px] md:h-[480px] lg:h-[520px] overflow-hidden">
        <img
          src={article.featuredImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=630&fit=crop'}
          alt={article.title}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=630&fit=crop'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        
        {/* Badges */}
        <div className="absolute top-6 left-6 flex gap-2 flex-wrap">
          {article.isFeatured && (
            <span className="px-4 py-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5 shadow-lg">
              <BsStarFill className="w-3 h-3" />
              Featured
            </span>
          )}
          {article.isPremium && (
            <span className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5 shadow-lg">
              <BsLightningFill className="w-3 h-3" />
              Premium
            </span>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute top-6 right-6">
          <span className={`px-4 py-1.5 text-xs font-semibold rounded-full shadow-lg bg-white/20 backdrop-blur-md text-white border border-white/20 ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm mb-3">
            <span className="flex items-center gap-1.5">
              <FiCalendar className="w-4 h-4" />
              {formatDate(article.publishedAt || article.createdAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <FiUser className="w-4 h-4" />
              {article.author?.firstName || 'Anonymous'}
            </span>
            <span className="flex items-center gap-1.5">
              <FiClock className="w-4 h-4" />
              {article.readingTime || 0} min read
            </span>
            <span className="flex items-center gap-1.5">
              <FiEye className="w-4 h-4" />
              {article.views || 0}
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 line-clamp-2 leading-tight">
            {article.title}
          </h2>
          <p className="text-white/70 text-sm md:text-base line-clamp-2 mb-5 max-w-2xl">
            {article.excerpt || article.content?.replace(/<[^>]*>/g, '').slice(0, 180) + '...'}
          </p>
          <button
            onClick={() => navigate(`/blog/${article.slug}`)}
            className="inline-flex items-center gap-2 px-6 md:px-8 py-2.5 md:py-3 bg-white text-slate-900 rounded-xl font-medium hover:bg-blue-50 transition-all shadow-lg group"
          >
            Read Article
            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================================
// BLOG CARD - GRID VIEW (Compact & Professional)
// ==========================================================

const BlogCard = ({ article, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technology: 'bg-blue-100 text-blue-700',
      Business: 'bg-emerald-100 text-emerald-700',
      Health: 'bg-red-100 text-red-700',
      Lifestyle: 'bg-pink-100 text-pink-700',
      Education: 'bg-purple-100 text-purple-700',
      Finance: 'bg-amber-100 text-amber-700',
      Marketing: 'bg-orange-100 text-orange-700',
      Design: 'bg-indigo-100 text-indigo-700',
      Development: 'bg-cyan-100 text-cyan-700',
      Productivity: 'bg-teal-100 text-teal-700',
      News: 'bg-slate-100 text-slate-700',
      Tutorial: 'bg-emerald-100 text-emerald-700',
      'Case Study': 'bg-purple-100 text-purple-700',
      Interview: 'bg-blue-100 text-blue-700',
      Opinion: 'bg-amber-100 text-amber-700',
      Review: 'bg-pink-100 text-pink-700',
      Other: 'bg-slate-100 text-slate-700',
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 border border-slate-100 hover:border-blue-200 flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image - Compact with 16:10 aspect ratio */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={article.featuredImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop'}
          alt={article.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop'}
        />
        
        {/* Badges - Compact */}
        <div className="absolute top-2.5 left-2.5 flex gap-1 flex-wrap">
          {article.isFeatured && (
            <span className="px-2 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <BsStarFill className="w-2 h-2" />
              Featured
            </span>
          )}
          {article.isPremium && (
            <span className="px-2 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <BsLightningFill className="w-2 h-2" />
              Premium
            </span>
          )}
        </div>

        {/* Category Badge - Compact */}
        <div className="absolute bottom-2.5 left-2.5">
          <span className={`px-2.5 py-0.5 text-[10px] font-semibold rounded-full shadow-lg bg-white/90 backdrop-blur-sm text-slate-700 border border-white/50 ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
        </div>

        {/* Stats Overlay - Compact */}
        <div className="absolute bottom-2.5 right-2.5 flex gap-1.5 text-white text-xs">
          <span className="flex items-center gap-0.5 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full">
            <FiEye className="w-2.5 h-2.5" />
            {article.views || 0}
          </span>
          <span className="flex items-center gap-0.5 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full">
            <FiHeart className="w-2.5 h-2.5" />
            {article.likes || 0}
          </span>
        </div>
      </div>

      {/* Content - Compact with reduced padding */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
          <span className="flex items-center gap-1">
            <FiCalendar className="w-3 h-3" />
            {formatDate(article.publishedAt || article.createdAt)}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="flex items-center gap-1">
            <FiClock className="w-3 h-3" />
            {article.readingTime || 0} min
          </span>
        </div>

        <h3 className="font-bold text-slate-800 text-base mb-1.5 line-clamp-2 group-hover:text-blue-600 transition-colors flex-1">
          {article.title}
        </h3>

        <p className="text-slate-500 text-sm line-clamp-2 mb-3">
          {article.excerpt || article.content?.replace(/<[^>]*>/g, '').slice(0, 100) + '...'}
        </p>

        <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-[10px] font-bold shadow-md flex-shrink-0">
              {article.author?.firstName?.charAt(0) || 'A'}
            </div>
            <span className="text-xs font-medium text-slate-700 truncate max-w-[80px]">
              {article.author?.firstName || 'Anonymous'}
            </span>
          </div>
          <button
            onClick={() => navigate(`/blog/${article.slug}`)}
            className="text-xs text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1 group flex-shrink-0"
          >
            Read More
            <FiArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================================
// BLOG CARD - LIST VIEW
// ==========================================================

const BlogCardList = ({ article, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Technology: 'bg-blue-100 text-blue-700',
      Business: 'bg-emerald-100 text-emerald-700',
      Health: 'bg-red-100 text-red-700',
      Lifestyle: 'bg-pink-100 text-pink-700',
      Education: 'bg-purple-100 text-purple-700',
      Finance: 'bg-amber-100 text-amber-700',
      Marketing: 'bg-orange-100 text-orange-700',
      Design: 'bg-indigo-100 text-indigo-700',
      Development: 'bg-cyan-100 text-cyan-700',
      Productivity: 'bg-teal-100 text-teal-700',
      News: 'bg-slate-100 text-slate-700',
      Tutorial: 'bg-emerald-100 text-emerald-700',
      'Case Study': 'bg-purple-100 text-purple-700',
      Interview: 'bg-blue-100 text-blue-700',
      Opinion: 'bg-amber-100 text-amber-700',
      Review: 'bg-pink-100 text-pink-700',
      Other: 'bg-slate-100 text-slate-700',
    };
    return colors[category] || 'bg-slate-100 text-slate-700';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 border border-slate-100 hover:border-blue-200 flex flex-col md:flex-row"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image - Fixed 4:3 Ratio on mobile, fixed width on desktop */}
      <div className="relative w-full md:w-72 lg:w-80 aspect-[4/3] md:aspect-auto md:h-auto flex-shrink-0 overflow-hidden bg-slate-100">
        <img
          src={article.featuredImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=300&fit=crop'}
          alt={article.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
          onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=300&fit=crop'}
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          {article.isFeatured && (
            <span className="px-2.5 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <BsStarFill className="w-2.5 h-2.5" />
              Featured
            </span>
          )}
          {article.isPremium && (
            <span className="px-2.5 py-0.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold rounded-full flex items-center gap-1 shadow-lg">
              <BsLightningFill className="w-2.5 h-2.5" />
              Premium
            </span>
          )}
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-3 left-3">
          <span className={`px-3 py-0.5 text-[10px] font-semibold rounded-full shadow-lg bg-white/90 backdrop-blur-sm text-slate-700 border border-white/50 ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 flex flex-col justify-center">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-2">
          <span className="flex items-center gap-1">
            <FiCalendar className="w-3 h-3" />
            {formatDate(article.publishedAt || article.createdAt)}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="flex items-center gap-1">
            <FiClock className="w-3 h-3" />
            {article.readingTime || 0} min read
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="flex items-center gap-1">
            <FiEye className="w-3 h-3" />
            {article.views || 0} views
          </span>
        </div>

        <h3 className="font-bold text-slate-800 text-xl mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h3>

        <p className="text-slate-500 text-sm line-clamp-2 mb-4">
          {article.excerpt || article.content?.replace(/<[^>]*>/g, '').slice(0, 200) + '...'}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-md flex-shrink-0">
              {article.author?.firstName?.charAt(0) || 'A'}
            </div>
            <span className="text-sm font-medium text-slate-700">
              {article.author?.firstName || 'Anonymous'}
            </span>
          </div>
          <button
            onClick={() => navigate(`/blog/${article.slug}`)}
            className="text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center gap-1 group flex-shrink-0"
          >
            Read More
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================================
// CATEGORY FILTER COMPONENT
// ==========================================================

const CategoryFilter = ({ categories, activeCategory, onSelect, isLoading }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          disabled={isLoading}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            activeCategory === category
              ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
          } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

// ==========================================================
// MAIN BLOG PAGE
// ==========================================================

const Blog = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalArticles, setTotalArticles] = useState(0);
  const [featuredArticle, setFeaturedArticle] = useState(null);
  const [popularArticles, setPopularArticles] = useState([]);
  const [categories, setCategories] = useState(CATEGORIES);
  const [showSidebar, setShowSidebar] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const ARTICLES_PER_PAGE = 9;

  // ==========================================================
  // EFFECTS
  // ==========================================================

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [currentPage, selectedCategory]);

  // ==========================================================
  // API CALLS
  // ==========================================================

  const fetchArticles = async () => {
    try {
      setLoading(true);
      
      const params = {
        page: currentPage,
        limit: ARTICLES_PER_PAGE,
        sortBy: 'publishedAt',
        sortOrder: 'desc',
        status: 'published',
      };

      if (selectedCategory !== 'All') {
        params.category = selectedCategory;
      }

      if (searchTerm) {
        params.search = searchTerm;
      }

      const response = await adminApi.getPublicArticles(params);
      
      let articlesData = [];
      let paginationData = { total: 0, pages: 0 };

      if (response?.data?.data?.articles) {
        articlesData = response.data.data.articles;
        paginationData = response.data.data.pagination || { total: 0, pages: 0 };
      } else if (response?.data?.data) {
        articlesData = response.data.data;
      } else if (Array.isArray(response)) {
        articlesData = response;
      }

      setArticles(articlesData || []);
      setTotalPages(paginationData.pages || Math.ceil((paginationData.total || 0) / ARTICLES_PER_PAGE) || 1);
      setTotalArticles(paginationData.total || articlesData.length || 0);
      
      const featured = articlesData.find(a => a.isFeatured) || articlesData[0];
      setFeaturedArticle(featured || null);
      
      const popular = [...articlesData]
        .sort((a, b) => (b.views || 0) - (a.views || 0))
        .slice(0, 5);
      setPopularArticles(popular);

    } catch (error) {
      console.error('Error fetching articles:', error);
      showToast.error('Failed to load articles');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // HANDLERS
  // ==========================================================

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchArticles();
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
    fetchArticles();
  };

  // ==========================================================
  // LOADING SKELETON
  // ==========================================================

  if (loading && articles.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-[520px] bg-gradient-to-r from-slate-200 to-slate-100 rounded-3xl mb-12"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-200">
                  <div className="aspect-[16/10] bg-gradient-to-r from-slate-200 to-slate-100"></div>
                  <div className="p-4 space-y-2">
                    <div className="h-3 bg-gradient-to-r from-slate-200 to-slate-100 rounded w-1/3"></div>
                    <div className="h-5 bg-gradient-to-r from-slate-200 to-slate-100 rounded w-3/4"></div>
                    <div className="h-3 bg-gradient-to-r from-slate-200 to-slate-100 rounded w-full"></div>
                    <div className="h-3 bg-gradient-to-r from-slate-200 to-slate-100 rounded w-2/3"></div>
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                      <div className="w-7 h-7 bg-gradient-to-r from-slate-200 to-slate-100 rounded-full"></div>
                      <div className="h-3 bg-gradient-to-r from-slate-200 to-slate-100 rounded w-24"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* ==========================================================
          HERO SECTION
          ========================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-16 md:py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                <FiBook className="w-4 h-4" />
                Latest Articles
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Insights & Stories
            </h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Discover the latest trends, insights, and stories from our experts
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==========================================================
          MAIN CONTENT
          ========================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ==========================================================
              LEFT SIDEBAR - STICKY
              ========================================================== */}
          <AnimatePresence>
            {showSidebar && (
              <motion.aside 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="lg:col-span-3"
              >
                <div className="sticky top-24 space-y-6">
                  {/* Categories */}
                  <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <FiLayers className="w-4 h-4 text-blue-600" />
                      Categories
                    </h3>
                    <div className="space-y-1.5 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {CATEGORIES.map((category) => (
                        <button
                          key={category}
                          onClick={() => handleCategorySelect(category)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                            selectedCategory === category
                              ? 'bg-blue-50 text-blue-600 font-medium border-r-2 border-blue-600'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Popular Articles */}
                  {popularArticles.length > 0 && (
                    <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-5">
                      <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <FiTrendingUp className="w-4 h-4 text-amber-500" />
                        Popular Now
                      </h3>
                      <div className="space-y-3">
                        {popularArticles.map((article, idx) => (
                          <Link
                            key={article._id}
                            to={`/blog/${article.slug}`}
                            className="flex items-start gap-3 group hover:bg-slate-50 rounded-lg p-2 transition-all"
                          >
                            <span className="text-xs font-bold text-slate-400 w-5 flex-shrink-0">
                              #{idx + 1}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                                {article.title}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
                                <span>{article.views || 0} views</span>
                                <span>•</span>
                                <span>{article.likes || 0} likes</span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* ==========================================================
              MAIN CONTENT AREA
              ========================================================== */}
          <div className={`${showSidebar ? 'lg:col-span-9' : 'lg:col-span-12'}`}>
            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <form onSubmit={handleSearch} className="flex-1 relative">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-lg"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                )}
              </form>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSidebar(!showSidebar)}
                  className="lg:hidden p-3 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
                >
                  <FiFilter className="w-4 h-4 text-slate-600" />
                </button>

                <div className="flex border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2.5 transition-colors ${
                      viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:text-slate-600'
                    }`}
                    title="Grid View"
                  >
                    <FiGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2.5 transition-colors ${
                      viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:text-slate-600'
                    }`}
                    title="List View"
                  >
                    <FiList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-8 overflow-x-auto pb-2">
              <CategoryFilter
                categories={CATEGORIES}
                activeCategory={selectedCategory}
                onSelect={handleCategorySelect}
                isLoading={loading}
              />
            </div>

            {/* Featured Article */}
            {featuredArticle && currentPage === 1 && !searchTerm && selectedCategory === 'All' && (
              <div className="mb-10">
                <FeaturedBlogCard article={featuredArticle} />
              </div>
            )}

            {/* Articles Grid - Compact Cards */}
            {articles.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
                  <FiBookOpen className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">No articles found</h3>
                <p className="text-slate-500 mt-1">
                  {searchTerm ? 'Try adjusting your search' : 'Check back later for new content'}
                </p>
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="mt-4 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                : 'space-y-6'
              }>
                {articles.map((article, index) => (
                  viewMode === 'grid' ? (
                    <BlogCard 
                      key={article._id || index} 
                      article={article} 
                      index={index}
                    />
                  ) : (
                    <BlogCardList 
                      key={article._id || index} 
                      article={article} 
                      index={index}
                    />
                  )
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>
                
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={i}
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                          : 'hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Results Count */}
            {articles.length > 0 && (
              <p className="text-center text-sm text-slate-400 mt-4">
                Showing {((currentPage - 1) * ARTICLES_PER_PAGE) + 1} - {Math.min(currentPage * ARTICLES_PER_PAGE, totalArticles)} of {totalArticles} articles
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default Blog;