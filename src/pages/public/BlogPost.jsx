// src/pages/BlogPost.jsx

import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCalendar,
  FiUser,
  FiClock,
  FiArrowLeft,
  FiHeart,
  FiBookmark,
  FiShare2,
  FiTag,
  FiMessageCircle,
  FiEye,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiLink,
  FiChevronRight,
  FiBookOpen,
  FiThumbsUp,
  FiAward,
  FiTrendingUp,
  FiZap,
  FiArrowUp,
  FiInfo,
  FiMail,
  FiGlobe,
  FiBriefcase,
  FiMapPin,
  FiX,
  FiMenu,
} from 'react-icons/fi';
import { BsLightningFill, BsStarFill } from 'react-icons/bs';
import { adminApi } from '../../api/adminApi';
import showToast from '../../components/common/Toast';

// ==========================================================
// UTILITY FUNCTIONS
// ==========================================================

const formatDate = (date) => {
  if (!date) return 'Recent';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const getCategoryColor = (category) => {
  const colors = {
    Technology: 'bg-blue-100 text-blue-700 border-blue-200',
    Business: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Health: 'bg-red-100 text-red-700 border-red-200',
    Lifestyle: 'bg-pink-100 text-pink-700 border-pink-200',
    Education: 'bg-purple-100 text-purple-700 border-purple-200',
    Finance: 'bg-amber-100 text-amber-700 border-amber-200',
    Marketing: 'bg-orange-100 text-orange-700 border-orange-200',
    Design: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    Development: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    Productivity: 'bg-teal-100 text-teal-700 border-teal-200',
    News: 'bg-slate-100 text-slate-700 border-slate-200',
    Tutorial: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Case Study': 'bg-purple-100 text-purple-700 border-purple-200',
    Interview: 'bg-blue-100 text-blue-700 border-blue-200',
    Opinion: 'bg-amber-100 text-amber-700 border-amber-200',
    Review: 'bg-pink-100 text-pink-700 border-pink-200',
    Other: 'bg-slate-100 text-slate-700 border-slate-200',
  };
  return colors[category] || colors.Other;
};

// ==========================================================
// RICH TEXT RENDERER COMPONENT
// ==========================================================

const RichTextRenderer = ({ content }) => {
  if (!content) return null;

  return (
    <div 
      className="
        max-w-none text-slate-600
        [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h1]:mt-8 [&_h1]:mb-4 [&_h1]:leading-tight
        [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:leading-tight
        [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-5 [&_h3]:mb-3 [&_h3]:leading-tight
        [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-slate-900 [&_h4]:mt-4 [&_h4]:mb-2 [&_h4]:leading-tight
        [&_h5]:text-base [&_h5]:font-bold [&_h5]:text-slate-900 [&_h5]:mt-3 [&_h5]:mb-2 [&_h5]:leading-tight
        [&_h6]:text-sm [&_h6]:font-bold [&_h6]:text-slate-900 [&_h6]:mt-3 [&_h6]:mb-2 [&_h6]:leading-tight
        [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-slate-600
        [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-4 [&_ul]:space-y-1.5
        [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-4 [&_ol]:space-y-1.5
        [&_li]:text-slate-600 [&_li]:leading-relaxed
        [&_ul_li::marker]:text-blue-500
        [&_ol_li::marker]:text-blue-500
        [&_a]:text-blue-600 [&_a]:underline [&_a:hover]:text-blue-800 [&_a]:transition-colors [&_a]:duration-200
        [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:pl-5 [&_blockquote]:py-3 [&_blockquote]:my-4 [&_blockquote]:bg-slate-50 [&_blockquote]:rounded-r-lg [&_blockquote]:text-slate-700 [&_blockquote]:italic
        [&_blockquote_p]:mb-0
        [&_code]:font-mono [&_code]:text-sm [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-blue-600
        [&_pre]:font-mono [&_pre]:text-sm [&_pre]:bg-slate-900 [&_pre]:text-slate-100 [&_pre]:p-5 [&_pre]:rounded-xl [&_pre]:overflow-x-auto [&_pre]:my-4 [&_pre]:shadow-lg
        [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-slate-100 [&_pre_code]:text-sm
        [&_table]:w-full [&_table]:border-collapse [&_table]:my-4 [&_table]:rounded-lg [&_table]:overflow-hidden [&_table]:shadow-sm
        [&_th]:border [&_th]:border-slate-300 [&_th]:px-4 [&_th]:py-2.5 [&_th]:bg-slate-100 [&_th]:font-semibold [&_th]:text-left [&_th]:text-slate-700
        [&_td]:border [&_td]:border-slate-300 [&_td]:px-4 [&_td]:py-2.5 [&_td]:text-left [&_td]:text-slate-600
        [&_tr]:even:bg-slate-50 [&_tr]:hover:bg-slate-100 [&_tr]:transition-colors
        [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_img]:my-4 [&_img]:shadow-lg [&_img]:border [&_img]:border-slate-200
        [&_hr]:my-8 [&_hr]:border-t [&_hr]:border-slate-200
        [&_strong]:font-bold [&_strong]:text-slate-800
        [&_em]:italic [&_em]:text-slate-700
        [&_u]:underline [&_u]:text-slate-700
        [&_s]:line-through [&_s]:text-slate-500
        [&_figure]:my-6 [&_figure]:text-center
        [&_figcaption]:text-sm [&_figcaption]:text-slate-500 [&_figcaption]:mt-2 [&_figcaption]:italic
        [&_iframe]:rounded-xl [&_iframe]:shadow-lg [&_iframe]:my-4 [&_iframe]:w-full [&_iframe]:aspect-video
        [&_video]:rounded-xl [&_video]:shadow-lg [&_video]:my-4 [&_video]:w-full [&_video]:aspect-video
        [&_audio]:w-full [&_audio]:my-4 [&_audio]:rounded-lg
        [&_details]:bg-slate-50 [&_details]:rounded-lg [&_details]:p-4 [&_details]:my-4 [&_details]:border [&_details]:border-slate-200
        [&_summary]:font-semibold [&_summary]:text-slate-800 [&_summary]:cursor-pointer [&_summary:hover]:text-blue-600 [&_summary]:transition-colors
        [&_sup]:text-xs [&_sup]:align-super
        [&_sub]:text-xs [&_sub]:align-sub
        [&_abbr]:cursor-help [&_abbr]:border-b [&_abbr]:border-dashed [&_abbr]:border-slate-400
        [&_kbd]:bg-slate-100 [&_kbd]:px-2 [&_kbd]:py-0.5 [&_kbd]:rounded [&_kbd]:text-xs [&_kbd]:font-mono [&_kbd]:border [&_kbd]:border-slate-200
      "
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

// ==========================================================
// TABLE OF CONTENTS COMPONENT - FIXED
// ==========================================================

const TableOfContents = ({ content, activeHeading, onHeadingClick }) => {
  const [headings, setHeadings] = useState([]);

  useEffect(() => {
    if (!content) return;
    
    // Create a temporary div to parse the content
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    
    // Find all heading elements
    const elements = tempDiv.querySelectorAll('h1, h2, h3, h4');
    
    const extractedHeadings = [];
    elements.forEach((el, index) => {
      const text = el.textContent || '';
      // Create a unique ID based on the text
      const id = `heading-${index}-${text.replace(/\s+/g, '-').toLowerCase().slice(0, 30)}`;
      el.id = id;
      extractedHeadings.push({
        id,
        text,
        level: parseInt(el.tagName.charAt(1)),
      });
    });
    
    setHeadings(extractedHeadings);
  }, [content]);

  if (headings.length < 2) return null;

  const scrollToHeading = (id) => {
    // First try to find the element with the ID
    let element = document.getElementById(id);
    
    // If not found, try to find by the heading text
    if (!element) {
      const headingText = headings.find(h => h.id === id)?.text;
      if (headingText) {
        const allHeadings = document.querySelectorAll('h1, h2, h3, h4');
        for (const el of allHeadings) {
          if (el.textContent?.trim() === headingText.trim()) {
            element = el;
            break;
          }
        }
      }
    }
    
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      if (onHeadingClick) onHeadingClick(id);
    } else {
      // Fallback: try to find by text content
      const allHeadings = document.querySelectorAll('h1, h2, h3, h4');
      for (const el of allHeadings) {
        const headingText = headings.find(h => h.id === id)?.text;
        if (el.textContent?.trim() === headingText?.trim()) {
          const offset = 80;
          const elementPosition = el.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
          if (onHeadingClick) onHeadingClick(id);
          break;
        }
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
        <FiBookOpen className="w-4 h-4 text-blue-600" />
        Table of Contents
      </h4>
      <nav className="space-y-1.5 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
        {headings.map((heading) => (
          <button
            key={heading.id}
            onClick={() => scrollToHeading(heading.id)}
            className={`w-full text-left text-sm transition-all duration-200 hover:text-blue-600 rounded-lg p-1.5 ${
              heading.level === 1 ? 'font-semibold text-slate-700' : ''
            } ${heading.level === 2 ? 'pl-4 text-slate-600' : ''} ${
              heading.level === 3 ? 'pl-8 text-slate-500 text-xs' : ''
            } ${heading.level === 4 ? 'pl-10 text-slate-400 text-xs' : ''}
            ${activeHeading === heading.id ? 'bg-blue-50 text-blue-600 font-medium' : 'hover:bg-slate-50'}`}
          >
            <span className={`${activeHeading === heading.id ? 'border-l-2 border-blue-600 pl-2' : ''}`}>
              {heading.text}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};

// ==========================================================
// MAIN BLOG POST COMPONENT
// ==========================================================

const BlogPost = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const contentRef = useRef(null);
  
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileTOC, setShowMobileTOC] = useState(false);
  const [activeHeading, setActiveHeading] = useState('');
  const [headingsList, setHeadingsList] = useState([]);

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
    fetchArticle();
    window.scrollTo(0, 0);
  }, [slug]);

  // Extract headings from content and assign IDs
  useEffect(() => {
    if (article?.content) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = article.content;
      const elements = tempDiv.querySelectorAll('h1, h2, h3, h4');
      const headings = [];
      elements.forEach((el, index) => {
        const text = el.textContent || '';
        const id = `heading-${index}-${text.replace(/\s+/g, '-').toLowerCase().slice(0, 30)}`;
        el.id = id;
        headings.push({ id, text, level: parseInt(el.tagName.charAt(1)) });
      });
      
      // Update the article content with the IDs
      const updatedContent = tempDiv.innerHTML;
      if (updatedContent !== article.content) {
        setArticle(prev => ({ ...prev, content: updatedContent }));
      }
      
      setHeadingsList(headings);
    }
  }, [article?.content]);

  // Reading progress tracking & active heading
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollTop = window.scrollY;
      const progress = (scrollTop / documentHeight) * 100;
      setReadingProgress(Math.min(progress, 100));

      // Determine active heading
      if (headingsList.length > 0) {
        let currentHeading = '';
        let minDistance = Infinity;
        
        headingsList.forEach((heading) => {
          const element = document.getElementById(heading.id);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 150 && rect.top > -100) {
              const distance = Math.abs(rect.top);
              if (distance < minDistance) {
                minDistance = distance;
                currentHeading = heading.id;
              }
            }
          }
        });
        
        if (currentHeading && currentHeading !== activeHeading) {
          setActiveHeading(currentHeading);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headingsList, activeHeading]);

  // ==========================================================
  // API CALLS
  // ==========================================================

  const fetchArticle = async () => {
    try {
      setLoading(true);
      const response = await adminApi.getArticle(slug);
      
      let articleData = response?.data?.data || response?.data || response;
      setArticle(articleData);
      
      if (articleData._id) {
        try {
          const relatedResponse = await adminApi.getRelatedArticles(articleData._id, { limit: 5 });
          let related = relatedResponse?.data?.data || relatedResponse?.data || [];
          setRelatedArticles(related);
        } catch (error) {
          console.error('Error fetching related articles:', error);
        }
      }
      
    } catch (error) {
      console.error('Error fetching article:', error);
      showToast.error('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // HANDLERS
  // ==========================================================

  const handleLike = async () => {
    try {
      await adminApi.toggleLike(article._id);
      setLiked(!liked);
      setArticle({
        ...article,
        likes: liked ? (article.likes || 1) - 1 : (article.likes || 0) + 1
      });
    } catch (error) {
      showToast.error('Please login to like');
    }
  };

  const handleBookmark = async () => {
    try {
      await adminApi.toggleBookmark(article._id);
      setBookmarked(!bookmarked);
      showToast.success(bookmarked ? 'Bookmark removed' : 'Bookmark added');
    } catch (error) {
      showToast.error('Please login to bookmark');
    }
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.excerpt || '',
          url: url,
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Share error:', error);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        showToast.success('Link copied to clipboard!');
      } catch (error) {
        showToast.error('Failed to copy link');
      }
    }
  };

  const handleHeadingClick = (id) => {
    setActiveHeading(id);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================
  // LOADING SKELETON
  // ==========================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="animate-pulse">
                <div className="h-6 bg-slate-200 rounded w-32 mb-8"></div>
                <div className="text-center mb-8">
                  <div className="h-6 bg-slate-200 rounded w-32 mx-auto mb-4"></div>
                  <div className="h-12 bg-slate-200 rounded w-3/4 mx-auto mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded w-64 mx-auto"></div>
                </div>
                <div className="h-96 bg-slate-200 rounded-2xl mb-8"></div>
                <div className="space-y-4">
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="animate-pulse space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="h-6 bg-slate-200 rounded w-32 mb-4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
            <FiBookOpen className="w-12 h-12 text-slate-300" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Article not found</h1>
          <p className="text-slate-500 mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all"
          >
            <FiArrowLeft />
            Back to Blog
          </Link>
        </motion.div>
      </div>
    );
  }

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* ==========================================================
          READING PROGRESS BAR
          ========================================================== */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"
          style={{ width: `${readingProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${readingProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* ==========================================================
          MOBILE TOC BUTTON
          ========================================================== */}
      {isMobile && (
        <button
          onClick={() => setShowMobileTOC(!showMobileTOC)}
          className="fixed bottom-6 right-6 z-40 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          <FiMenu className="w-5 h-5" />
        </button>
      )}

      {/* ==========================================================
          MOBILE TOC OVERLAY
          ========================================================== */}
      <AnimatePresence>
        {showMobileTOC && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-20 left-4 right-4 z-40 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 max-h-[60vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-slate-800">Table of Contents</h4>
              <button
                onClick={() => setShowMobileTOC(false)}
                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <FiX className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <TableOfContents 
              content={article.content} 
              activeHeading={activeHeading}
              onHeadingClick={handleHeadingClick}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==========================================================
          MAIN CONTENT
          ========================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* ==========================================================
              LEFT COLUMN - ARTICLE CONTENT
              ========================================================== */}
          <div className="lg:col-span-8">
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6"
            >
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors group text-sm"
              >
                <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                Back to Blog
              </Link>
            </motion.div>

            {/* Article Content */}
            <article ref={contentRef}>
              {/* Header */}
              <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10"
              >
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${getCategoryColor(article.category)}`}>
                    {article.category}
                  </span>
                  {article.isFeatured && (
                    <span className="px-3 py-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5 shadow-lg">
                      <BsStarFill className="w-3 h-3" />
                      Featured
                    </span>
                  )}
                  {article.isPremium && (
                    <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5 shadow-lg">
                      <BsLightningFill className="w-3 h-3" />
                      Premium
                    </span>
                  )}
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-5 leading-tight">
                  {article.title}
                </h1>

                {/* Author & Meta */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                      {article.author?.firstName?.charAt(0) || 'A'}
                    </div>
                    <div>
                      <div className="font-medium text-slate-700">
                        {article.author?.firstName || 'Anonymous'}
                      </div>
                      <div className="text-xs text-slate-400">Author</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <FiCalendar className="w-4 h-4" />
                      {formatDate(article.publishedAt || article.createdAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock className="w-4 h-4" />
                      {article.readingTime || Math.ceil((article.content?.length || 0) / 1500)} min read
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiEye className="w-4 h-4" />
                      {article.views || 0} views
                    </span>
                  </div>
                </div>
              </motion.header>

              {/* Featured Image */}
              {article.featuredImage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl overflow-hidden shadow-xl mb-10"
                >
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    className="w-full h-auto object-cover max-h-[500px]"
                    onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=630&fit=crop'}
                  />
                </motion.div>
              )}

              {/* Rich Text Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <RichTextRenderer content={article.content} />
              </motion.div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-slate-200"
                >
                  <span className="text-sm font-medium text-slate-500 mr-2 flex items-center gap-1">
                    <FiTag className="w-4 h-4" />
                    Tags:
                  </span>
                  {article.tags.map((tag, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1 * idx }}
                      className="px-3 py-1.5 bg-slate-100 text-slate-600 text-sm rounded-full hover:bg-slate-200 transition-colors cursor-default"
                    >
                      #{tag}
                    </motion.span>
                  ))}
                </motion.div>
              )}

              {/* ==========================================================
                  INTERACTION BAR
                  ========================================================== */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 mt-10 pt-6 border-t border-slate-200"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLike}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${
                    liked 
                      ? 'bg-gradient-to-r from-red-50 to-pink-50 text-red-600 border border-red-200' 
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  <FiHeart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span className="font-medium">{article.likes || 0}</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBookmark}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${
                    bookmarked 
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 border border-blue-200' 
                      : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                  }`}
                >
                  <FiBookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                  <span className="font-medium">{bookmarked ? 'Saved' : 'Save'}</span>
                </motion.button>

                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-xl transition-all"
                  >
                    <FiShare2 className="w-4 h-4" />
                    <span className="font-medium">Share</span>
                  </motion.button>

                  <AnimatePresence>
                    {showShareMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute top-full left-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl p-2 min-w-[200px] z-10"
                      >
                        <button
                          onClick={() => {
                            handleShare();
                            setShowShareMenu(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                        >
                          <FiLink className="w-4 h-4" />
                          Copy Link
                        </button>
                        <a
                          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                          onClick={() => setShowShareMenu(false)}
                        >
                          <FiTwitter className="w-4 h-4 text-blue-400" />
                          Twitter
                        </a>
                        <a
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                          onClick={() => setShowShareMenu(false)}
                        >
                          <FiFacebook className="w-4 h-4 text-blue-600" />
                          Facebook
                        </a>
                        <a
                          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
                          onClick={() => setShowShareMenu(false)}
                        >
                          <FiLinkedin className="w-4 h-4 text-blue-700" />
                          LinkedIn
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* ==========================================================
                  ARTICLE FOOTER
                  ========================================================== */}
              <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-12 pt-8 border-t border-slate-200 text-center text-sm text-slate-400"
              >
                <p>
                  Published on {formatDate(article.publishedAt || article.createdAt)}
                  {article.author?.firstName && ` by ${article.author.firstName}`}
                </p>
                <p className="mt-1">
                  {article.views || 0} views • {article.likes || 0} likes
                </p>
              </motion.footer>
            </article>
          </div>

          {/* ==========================================================
              RIGHT SIDEBAR - STICKY
              ========================================================== */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              {/* Table of Contents */}
              <TableOfContents 
                content={article.content} 
                activeHeading={activeHeading}
                onHeadingClick={handleHeadingClick}
              />
              
              {/* Back to Top Button */}
              <button
                onClick={scrollToTop}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all text-sm font-medium hover:scale-[1.02] active:scale-[0.98]"
              >
                <FiArrowUp className="w-4 h-4" />
                Back to Top
              </button>

              {/* Related Articles */}
              {relatedArticles && relatedArticles.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                  <h4 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <FiTrendingUp className="w-4 h-4 text-blue-600" />
                    You Might Also Like
                  </h4>
                  <div className="space-y-3">
                    {relatedArticles.slice(0, 4).map((related, index) => (
                      <Link
                        key={related._id}
                        to={`/blog/${related.slug}`}
                        className="group flex items-start gap-3 hover:bg-slate-50 rounded-xl p-2 transition-all"
                      >
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-slate-100">
                          <img
                            src={related.featuredImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100&h=100&fit=crop'}
                            alt={related.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100&h=100&fit=crop'}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                            {related.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                            <span>{formatDate(related.publishedAt || related.createdAt)}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <span>{related.readingTime || 1} min read</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  {relatedArticles.length > 4 && (
                    <Link 
                      to="/blog" 
                      className="mt-3 text-sm text-blue-600 font-medium hover:text-blue-700 flex items-center justify-center gap-1 pt-3 border-t border-slate-100"
                    >
                      View all related articles
                      <FiChevronRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}
            </div>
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

export default BlogPost;