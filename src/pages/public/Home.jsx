// src/pages/public/Home.jsx (Updated Hero Section)

import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { 
  FiArrowRight, 
  FiZap, 
  FiShield,
  FiX,
  FiUsers, 
  FiStar,
  FiTrendingUp,
  FiBriefcase,
  FiFileText,
  FiCheckCircle,
  FiAward,
  FiHeadphones,
  FiClock,
  FiGlobe,
  FiLock,
  FiThumbsUp,
  FiBarChart2,
  FiPlay,
  FiPause,
  FiMaximize,
  FiMinimize,
  FiChevronLeft,
  FiChevronRight,
  FiEye,
  FiChevronDown
} from 'react-icons/fi';
import { BsLightningFill, BsPlayCircle, BsPauseCircle } from 'react-icons/bs';
import { LuRocket, LuCrown } from 'react-icons/lu';

// ==========================================================
// ROTATING WORDS CONFIG
// ==========================================================

const ROTATING_WORDS = [
  { text: 'Business Success', color: 'from-blue-400 via-indigo-400 to-purple-400' },
  { text: 'Growth & Scale', color: 'from-emerald-400 via-teal-400 to-cyan-400' },
  { text: 'Expert Guidance', color: 'from-amber-400 via-orange-400 to-red-400' },
  { text: 'Innovation & Trust', color: 'from-pink-400 via-rose-400 to-purple-400' },
  { text: 'Global Excellence', color: 'from-blue-400 via-cyan-400 to-emerald-400' }
];

// ==========================================================
// FEATURES DATA
// ==========================================================

const features = [
  {
    icon: FiZap,
    title: 'Fast & Reliable',
    description: 'Get your services delivered quickly with our streamlined process and dedicated support team.',
    color: 'blue',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: FiShield,
    title: '100% Secure',
    description: 'Your data and transactions are protected with enterprise-grade security and encryption.',
    color: 'emerald',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: FiUsers,
    title: 'Expert Team',
    description: 'Work with experienced professionals who understand your business needs and goals.',
    color: 'purple',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: FiTrendingUp,
    title: 'Growth Focused',
    description: 'Our services are designed to help your business scale and achieve sustainable growth.',
    color: 'orange',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

// ==========================================================
// STATS DATA WITH ANIMATION
// ==========================================================

const stats = [
  { value: 15000, label: 'Happy Clients', icon: FiUsers, suffix: '+' },
  { value: 98, label: 'Success Rate', icon: FiCheckCircle, suffix: '%' },
  { value: 4.9, label: 'Average Rating', icon: FiStar, suffix: '' },
  { value: 24, label: 'Expert Support', icon: FiHeadphones, suffix: '/7' }
];

// ==========================================================
// SERVICES PREVIEW
// ==========================================================

const servicesPreview = [
  {
    icon: FiBriefcase,
    title: 'Business Registration',
    description: 'Complete business registration services including company incorporation, GST registration, and more.',
    color: 'blue',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    icon: FiFileText,
    title: 'Tax Filing & Compliance',
    description: 'Expert tax filing services including income tax, GST, and regulatory compliance management.',
    color: 'green',
    image: 'https://images.unsplash.com/photo-1554224154-26032ffc0b07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    icon: FiShield,
    title: 'Legal & IP Protection',
    description: 'Comprehensive legal services including trademark registration, patent filing, and copyright protection.',
    color: 'purple',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  }
];

// ==========================================================
// TESTIMONIALS WITH AVATARS
// ==========================================================

const testimonials = [
  {
    name: 'Rajesh Sharma',
    company: 'TechSolutions Pvt Ltd',
    role: 'CEO',
    content: 'CFI V2.0 has been instrumental in our business growth. Their expert guidance and professional services are unmatched.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
  },
  {
    name: 'Priya Patel',
    company: 'GreenLeaf Industries',
    role: 'Founder',
    content: 'The team at CFI V2.0 helped us navigate complex regulatory requirements with ease. Highly recommended!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
  },
  {
    name: 'Amit Kumar',
    company: 'InnovateHub',
    role: 'Director',
    content: 'From company registration to tax compliance, CFI V2.0 has been our trusted partner throughout our journey.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
  }
];

// ==========================================================
// PARTNERS / CLIENTS LOGOS
// ==========================================================

const partners = [
  { name: 'Google', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
  { name: 'Microsoft', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoft/microsoft-original.svg' },
  { name: 'Amazon', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
  { name: 'Apple', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg' },
  { name: 'Facebook', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg' },
  { name: 'Twitter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg' }
];

// ==========================================================
// STATS COUNTER COMPONENT
// ==========================================================

const AnimatedCounter = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = Math.floor(progress * target);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };
    requestAnimationFrame(updateCount);
  }, [target, duration]);

  return <span>{count}{suffix}</span>;
};

// ==========================================================
// VIDEO MODAL COMPONENT
// ==========================================================

const VideoModal = ({ isOpen, onClose, videoUrl }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl aspect-video">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
        >
          <FiX className="w-8 h-8" />
        </button>
        <iframe
          src={`${videoUrl}?autoplay=1`}
          className="w-full h-full rounded-xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

// ==========================================================
// ROTATING TEXT COMPONENT - FIXED ALIGNMENT
// ==========================================================

const RotatingText = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="inline-block relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={`inline-block bg-gradient-to-r ${ROTATING_WORDS[currentIndex].color} bg-clip-text text-transparent whitespace-nowrap`}
        >
          {ROTATING_WORDS[currentIndex].text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// ==========================================================
// HOME COMPONENT
// ==========================================================

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen">
      
      {/* ==========================================================
          HERO SECTION - 100vh WITH ROTATING TEXT
      ========================================================== */}
      <section 
        ref={heroRef}
        className="relative h-screen w-full overflow-hidden"
      >
        {/* Full Screen Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
          }}
        />
        
        {/* Dark Overlay Layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-950/85 to-indigo-950/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/10 rounded-full"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight 
              }}
              animate={{ 
                y: [null, -100, 100, -50, 50],
                x: [null, 50, -50, 30, -30]
              }}
              transition={{ 
                duration: 15 + Math.random() * 25,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl mx-auto text-center"
          >
            {/* Premium Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <BsLightningFill className="text-amber-400 text-xs animate-pulse" />
              <span className="text-xs font-medium text-white/80">Trusted by 15,000+ Businesses</span>
            </motion.div>
            
            {/* Main Heading - FIXED SINGLE LINE */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6 flex flex-wrap items-center justify-center gap-2">
              <span>Your Trusted Partner for</span>
              <span className="inline-block">
                <RotatingText />
              </span>
            </h1>
            
            <p className="text-base md:text-lg text-blue-100/80 max-w-2xl mx-auto leading-relaxed mb-8">
              We provide comprehensive business solutions including registration, compliance, 
              tax filing, and legal services to help your business thrive.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 group"
                >
                  Get Started
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="#services"
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <FiEye className="text-sm" />
                  Explore Services
                </Link>
              </motion.div>
            </div>

            {/* Trust Badges */}
            <motion.div 
              className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div 
                    key={i} 
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 border-2 border-white/50 flex items-center justify-center text-white text-xs font-bold shadow-lg"
                    whileHover={{ scale: 1.1, zIndex: 10 }}
                  >
                    {String.fromCharCode(64 + i)}
                  </motion.div>
                ))}
              </div>
              <div className="text-xs sm:text-sm text-blue-200/80">
                <span className="font-semibold text-white">1,000+</span> businesses trust us
              </div>
              <div className="hidden sm:block w-px h-6 bg-white/10" />
              <div className="flex items-center gap-2 text-blue-200/60 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>4.9/5 Rating</span>
              </div>
            </motion.div>

            {/* Quick Stats Row */}
            <motion.div 
              className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={idx} 
                    className="bg-white/5 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/10 text-center hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="flex items-center justify-center gap-1 sm:gap-2 mb-1">
                      <Icon className="text-blue-400 text-xs sm:text-sm" />
                      <span className="text-base sm:text-xl font-bold text-white">
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </span>
                    </div>
                    <p className="text-[10px] sm:text-xs text-blue-200/70">{stat.label}</p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 sm:gap-2 text-white/30"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[10px] sm:text-xs font-medium tracking-widest uppercase">Scroll</span>
          <FiChevronDown className="w-4 h-4 sm:w-5 sm:h-5" />
        </motion.div>
      </section>

      {/* Rest of the sections remain the same... */}
      {/* ==========================================================
          FEATURES SECTION WITH IMAGES
      ========================================================== */}
      <section className="py-20 bg-white" id="services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Why Choose Us</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              Built for Modern Businesses
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              We combine expertise with technology to deliver exceptional business solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const colors = {
                blue: 'bg-blue-50 text-blue-600',
                emerald: 'bg-emerald-50 text-emerald-600',
                purple: 'bg-purple-50 text-purple-600',
                orange: 'bg-orange-50 text-orange-600'
              };

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
                  </div>
                  
                  <div className="relative p-6 bg-white group-hover:bg-transparent transition-colors duration-500 z-10">
                    <div className={`w-12 h-12 rounded-xl ${colors[feature.color]} flex items-center justify-center mb-4 group-hover:bg-white/20 group-hover:text-white transition-all duration-300`}>
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-white transition-colors duration-300">{feature.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-300">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================================
          SERVICES PREVIEW WITH VIDEO
      ========================================================== */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center max-w-2xl mx-auto mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Our Services</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              Comprehensive Business Solutions
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              From registration to compliance, we've got you covered.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicesPreview.map((service, idx) => {
              const Icon = service.icon;
              const colors = {
                blue: 'bg-blue-50 text-blue-600 border-blue-200',
                green: 'bg-emerald-50 text-emerald-600 border-emerald-200',
                purple: 'bg-purple-50 text-purple-600 border-purple-200'
              };

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                    <button
                      onClick={() => setSelectedVideo(service.video)}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                        <FiPlay className="text-white text-2xl ml-1" />
                      </div>
                    </button>
                    <div className="absolute bottom-3 left-3">
                      <span className="px-2 py-1 bg-black/50 text-white text-xs rounded-full backdrop-blur-sm">
                        Watch Demo
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${colors[service.color]} flex items-center justify-center mb-4`}>
                      <Icon className="text-xl" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{service.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1 mt-4 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors group-hover:gap-2"
                    >
                      Learn More
                      <FiArrowRight className="text-xs" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 hover:shadow-lg"
            >
              View All Services
              <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================================
          PARTNERS / CLIENTS
      ========================================================== */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.p 
            className="text-center text-sm font-medium text-slate-400 uppercase tracking-wider mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Trusted by leading companies worldwide
          </motion.p>
          <motion.div 
            className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {partners.map((partner, idx) => (
              <div key={idx} className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="h-10 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==========================================================
          TESTIMONIALS WITH CAROUSEL
      ========================================================== */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Testimonials</span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              What Our Clients Say
            </h2>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 shadow-xl border border-slate-200"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img 
                    src={testimonials[currentTestimonial].avatar} 
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-500"
                  />
                  <div>
                    <h4 className="font-semibold text-slate-900">{testimonials[currentTestimonial].name}</h4>
                    <p className="text-sm text-slate-500">{testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].company}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                        <FiStar key={i} className="text-yellow-400 fill-current text-sm" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed">"{testimonials[currentTestimonial].content}"</p>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-8 p-3 bg-white rounded-full shadow-lg border border-slate-200 hover:bg-slate-50 transition-all duration-200"
            >
              <FiChevronLeft className="text-slate-600" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-8 p-3 bg-white rounded-full shadow-lg border border-slate-200 hover:bg-slate-50 transition-all duration-200"
            >
              <FiChevronRight className="text-slate-600" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentTestimonial === idx 
                      ? 'w-8 bg-blue-600' 
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================
          CTA SECTION WITH VIDEO BACKGROUND
      ========================================================== */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-blue-900/90" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <BsLightningFill className="text-amber-400 text-xs" />
              <span className="text-xs font-medium text-white/80">Start Your Journey Today</span>
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Ready to Take Your Business to the <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Next Level</span>?
            </h2>
            <p className="mt-4 text-lg text-blue-200/80 max-w-2xl mx-auto">
              Join thousands of satisfied businesses and experience professional service delivery.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:shadow-lg hover:shadow-white/20 transition-all duration-300"
                >
                  Get Started Now
                  <FiArrowRight />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </motion.div>
            </div>
            <p className="mt-4 text-sm text-blue-200/60">
              No credit card required • Free consultation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal 
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoUrl={selectedVideo}
      />
    </div>
  );
};

export default Home;