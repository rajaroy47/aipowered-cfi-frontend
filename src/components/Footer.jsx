// src/components/Footer.jsx

import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FiArrowRight, 
  FiMail, 
  FiSend, 
  FiMapPin, 
  FiPhone, 
  FiClock,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiYoutube,
  FiGithub,
  FiHeart,
  FiZap,
  FiShield,
  FiTrendingUp,
  FiUsers,
  FiBriefcase,
  FiFileText,
  FiBookOpen,
  FiCheckCircle,
  FiAward,
  FiHeadphones,
  FiGlobe,
  FiLock,
  FiThumbsUp,
  FiBarChart2,
  FiChevronRight,
  FiExternalLink
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck } from 'react-icons/bs';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaGithub } from 'react-icons/fa';
import showToast from './common/Toast';

// ==========================================================
// FOOTER LINKS DATA
// ==========================================================

const footerLinks = {
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Our Services', path: '/services' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Careers', path: '/careers' },
    { label: 'Blog', path: '/blog' }
  ],
  services: [
    { label: 'Business Registration', path: '/services' },
    { label: 'Tax Filing & Compliance', path: '/services' },
    { label: 'Legal & IP Protection', path: '/services' },
    { label: 'GST Registration', path: '/services' },
    { label: 'Trademark Registration', path: '/services' }
  ],
  support: [
    { label: 'Help Center', path: '/help' },
    { label: 'Privacy Policy', path: '/privacy-policy' },
    { label: 'Terms & Conditions', path: '/terms-conditions' },
    { label: 'Refund Policy', path: '/refund-policy' },
    { label: 'FAQ', path: '/faq' }
  ]
};

// ==========================================================
// SOCIAL ICONS
// ==========================================================

const socialLinks = [
  { icon: FaFacebookF, label: 'Facebook', url: '#', color: 'hover:bg-[#1877f2]' },
  { icon: FaTwitter, label: 'Twitter', url: '#', color: 'hover:bg-[#1da1f2]' },
  { icon: FaInstagram, label: 'Instagram', url: '#', color: 'hover:bg-[#e4405f]' },
  { icon: FaLinkedinIn, label: 'LinkedIn', url: '#', color: 'hover:bg-[#0a66c2]' },
  { icon: FaYoutube, label: 'YouTube', url: '#', color: 'hover:bg-[#ff0000]' },
  { icon: FaGithub, label: 'GitHub', url: '#', color: 'hover:bg-[#333]' }
];

// ==========================================================
// FOOTER COMPONENT
// ==========================================================

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) {
      showToast.error('Please enter your email address', {
        title: 'Email Required'
      });
      return;
    }

    setIsSubscribing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubscribing(false);
    setIsSubscribed(true);
    showToast.success('Successfully subscribed to our newsletter!', {
      title: 'Subscribed!'
    });
    
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 3000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/30 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        
        {/* ==========================================================
            MAIN FOOTER CONTENT
        ========================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Section - 4 columns */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                <FiZap className="text-white text-xl" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">CFI</span>
                <span className="text-xl font-bold text-blue-400"> V2.0</span>
              </div>
            </Link>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Your trusted partner for business registration, compliance, tax filing, 
              and legal services. We help businesses grow and succeed.
            </p>

            {/* Trust Badges */}
            <div className="mt-4 flex flex-wrap gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <BsShieldCheck className="text-emerald-400 text-xs" />
                <span>SSL Secure</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <FiCheckCircle className="text-emerald-400 text-xs" />
                <span>Verified</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <FiAward className="text-amber-400 text-xs" />
                <span>Trusted</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-3">Follow Us</p>
              <div className="flex gap-2">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{ y: -3, scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-2 bg-white/5 rounded-lg text-slate-400 hover:text-white transition-all duration-300 ${social.color}`}
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Links - 2 columns each */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path} 
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <FiChevronRight className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path} 
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <FiChevronRight className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path} 
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <FiChevronRight className="w-3 h-3 text-slate-600 group-hover:text-blue-400 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ==========================================================
            NEWSLETTER SECTION
        ========================================================== */}
        <div className="mt-12 pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FiMail className="text-blue-400 text-lg" />
                <h3 className="text-lg font-semibold text-white">Subscribe to Our Newsletter</h3>
              </div>
              <p className="text-slate-400 text-sm">
                Stay updated with the latest services, offers, and industry insights.
              </p>
            </div>

            <div>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-slate-500"
                    disabled={isSubscribing || isSubscribed}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubscribing || isSubscribed}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 min-w-[140px] ${
                    isSubscribed
                      ? 'bg-emerald-500 text-white'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-600/30'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSubscribing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                      Subscribing...
                    </>
                  ) : isSubscribed ? (
                    <>
                      <FiCheckCircle className="w-5 h-5" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <FiSend className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
              <p className="text-xs text-slate-500 mt-2">
                No spam, unsubscribe anytime. We respect your privacy.
              </p>
            </div>
          </div>
        </div>

        {/* ==========================================================
            FOOTER BOTTOM
        ========================================================== */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>© {currentYear} CFI V2.0. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Made with <FiHeart className="text-red-400 w-3 h-3 animate-pulse" /> in India
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <Link to="/privacy-policy" className="text-slate-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-600">|</span>
            <Link to="/terms-conditions" className="text-slate-400 hover:text-white transition-colors">
              Terms
            </Link>
            <span className="text-slate-600">|</span>
            <Link to="/refund-policy" className="text-slate-400 hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>

          {/* Live Status */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-xs text-slate-500">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;