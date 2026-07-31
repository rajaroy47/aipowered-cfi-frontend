// src/pages/public/About.jsx

import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';
import { 
  FiUsers, 
  FiAward, 
  FiTarget, 
  FiGlobe,
  FiHeart,
  FiTrendingUp,
  FiShield,
  FiHeadphones,
  FiClock,
  FiBriefcase,
  FiCheckCircle,
  FiArrowRight,
  FiStar,
  FiZap,
  FiBookOpen,
  FiMessageCircle,
  FiThumbsUp,
  FiBarChart2,
  FiPlay,
  FiEye,
  FiMail,
  FiPhone,
  FiMapPin,
  FiLinkedin,
  FiTwitter,
  FiGithub,
  FiInstagram
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck, BsBuilding, BsGraphUp } from 'react-icons/bs';
import { LuCrown } from 'react-icons/lu';
import { FaLinkedin, FaTwitter, FaGithub, FaInstagram } from 'react-icons/fa';

// ==========================================================
// TEAM MEMBERS DATA
// ==========================================================

const teamMembers = [
  {
    name: 'Rajesh Sharma',
    role: 'CEO & Founder',
    bio: '15+ years of experience in business consulting and corporate law.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    linkedin: '#',
    twitter: '#',
    expertise: ['Business Strategy', 'Corporate Law', 'Leadership']
  },
  {
    name: 'Priya Patel',
    role: 'Head of Operations',
    bio: 'Expert in streamlining business processes and operational excellence.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    linkedin: '#',
    twitter: '#',
    expertise: ['Operations', 'Process Optimization', 'Team Management']
  },
  {
    name: 'Amit Kumar',
    role: 'Chief Technology Officer',
    bio: 'Passionate about leveraging technology to solve complex business challenges.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    linkedin: '#',
    twitter: '#',
    expertise: ['Technology', 'Innovation', 'Product Development']
  },
  {
    name: 'Sneha Reddy',
    role: 'Head of Legal & Compliance',
    bio: 'Specialized in regulatory compliance and corporate legal frameworks.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    linkedin: '#',
    twitter: '#',
    expertise: ['Legal Compliance', 'Regulatory Affairs', 'Risk Management']
  }
];

// ==========================================================
// MILESTONES DATA
// ==========================================================

const milestones = [
  { year: '2019', title: 'Founded', description: 'Started our journey with a vision to simplify business services.' },
  { year: '2020', title: 'First 1000 Clients', description: 'Reached the milestone of serving 1000+ businesses.' },
  { year: '2021', title: 'Expanded Services', description: 'Launched new services including tax filing and compliance.' },
  { year: '2022', title: 'Technology Integration', description: 'Built our proprietary platform for service delivery.' },
  { year: '2023', title: 'Global Expansion', description: 'Expanded our reach to serve businesses across India.' },
  { year: '2024', title: 'CFI V2.0', description: 'Launched the next-generation platform with AI-powered solutions.' }
];

// ==========================================================
// STATS WITH ICONS
// ==========================================================

const stats = [
  { value: '15K+', label: 'Happy Clients', icon: FiUsers, color: 'blue' },
  { value: '98%', label: 'Success Rate', icon: FiThumbsUp, color: 'emerald' },
  { value: '4.9', label: 'Average Rating', icon: FiStar, color: 'amber' },
  { value: '24/7', label: 'Expert Support', icon: FiHeadphones, color: 'purple' },
  { value: '50+', label: 'Expert Team', icon: FiUsers, color: 'indigo' },
  { value: '10+', label: 'Years Experience', icon: FiClock, color: 'orange' }
];

// ==========================================================
// VALUES DATA
// ==========================================================

const values = [
  {
    icon: FiHeart,
    title: 'Customer First',
    description: 'We prioritize our clients\' success above everything else. Every decision we make is driven by what\'s best for our customers.',
    color: 'red'
  },
  {
    icon: FiAward,
    title: 'Excellence',
    description: 'We strive for excellence in every service we deliver. Our commitment to quality ensures the best outcomes for our clients.',
    color: 'amber'
  },
  {
    icon: FiShield,
    title: 'Integrity',
    description: 'We operate with complete transparency and honesty. Trust is the foundation of every relationship we build.',
    color: 'blue'
  },
  {
    icon: FiGlobe,
    title: 'Innovation',
    description: 'We embrace technology to deliver better solutions. Continuous improvement is at the heart of everything we do.',
    color: 'purple'
  }
];

// ==========================================================
// ABOUT COMPONENT
// ==========================================================

const About = () => {
  const [activeMilestone, setActiveMilestone] = useState(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <div className="min-h-screen">
      
      {/* ==========================================================
          HERO SECTION
      ========================================================== */}
      <section className="relative overflow-hidden min-h-[60vh] flex items-center">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950" />
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v2H24v-2h12zM36 24v2H24v-2h12z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')`,
            backgroundSize: '30px 30px'
          }} />
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-6">
              <BsLightningFill className="text-amber-400 text-xs animate-pulse" />
              <span className="text-xs font-medium text-white/80">About CFI V2.0</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Transforming Business
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Services for Tomorrow
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed">
              We're on a mission to simplify business services and help entrepreneurs succeed 
              with expert guidance and innovative solutions.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-600/30 transition-all duration-300 group"
              >
                Get Started
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <FiEye className="text-sm" />
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==========================================================
          STATS SECTION
      ========================================================== */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              const colors = {
                blue: 'bg-blue-50 text-blue-600 border-blue-200',
                emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
                amber: 'bg-amber-50 text-amber-600 border-amber-200',
                purple: 'bg-purple-50 text-purple-600 border-purple-200',
                indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
                orange: 'bg-orange-50 text-orange-600 border-orange-200'
              };

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className={`${colors[stat.color]} border rounded-2xl p-4 text-center transition-all hover:shadow-md`}
                >
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Icon className="w-4 h-4" />
                    <span className="text-xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ==========================================================
          MISSION & VISION SECTION
      ========================================================== */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                <BsLightningFill className="text-blue-500 text-[10px]" />
                Our Mission
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
                Empowering Businesses to <span className="text-blue-600">Thrive</span>
              </h2>
              <p className="mt-4 text-slate-500 leading-relaxed text-lg">
                At CFI V2.0, we believe that every business deserves access to professional 
                services that help them grow. Our mission is to simplify complex business 
                processes and provide expert guidance that drives success.
              </p>
              <p className="mt-4 text-slate-500 leading-relaxed">
                We combine deep industry expertise with modern technology to deliver 
                efficient, reliable, and affordable business solutions.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                  <FiCheckCircle className="text-emerald-500 flex-shrink-0" />
                  <span>Expert Guidance</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                  <FiCheckCircle className="text-emerald-500 flex-shrink-0" />
                  <span>Technology Driven</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                  <FiCheckCircle className="text-emerald-500 flex-shrink-0" />
                  <span>Client Focused</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
                  <FiCheckCircle className="text-emerald-500 flex-shrink-0" />
                  <span>Innovation First</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl p-8 shadow-2xl">
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-amber-400 rounded-full blur-2xl opacity-30" />
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-400 rounded-full blur-2xl opacity-30" />
                
                <div className="relative">
                  <div className="text-white mb-6">
                    <LuCrown className="text-3xl text-amber-400 mb-3" />
                    <h3 className="text-2xl font-bold">Our Vision</h3>
                    <p className="text-blue-100/80 mt-2">
                      To be the most trusted business services partner, empowering 
                      entrepreneurs and businesses to achieve their full potential.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                      <p className="text-2xl font-bold text-white">15K+</p>
                      <p className="text-xs text-blue-200/70">Businesses Served</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                      <p className="text-2xl font-bold text-white">98%</p>
                      <p className="text-xs text-blue-200/70">Client Satisfaction</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                      <p className="text-2xl font-bold text-white">50+</p>
                      <p className="text-xs text-blue-200/70">Expert Team</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                      <p className="text-2xl font-bold text-white">10+</p>
                      <p className="text-xs text-blue-200/70">Years Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==========================================================
          VALUES SECTION
      ========================================================== */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              <FiHeart className="text-blue-500 text-[10px]" />
              Our Values
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              What Drives Us
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Our core values guide everything we do and every decision we make.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              const colors = {
                red: 'bg-red-50 text-red-600 border-red-200 group-hover:bg-red-600',
                amber: 'bg-amber-50 text-amber-600 border-amber-200 group-hover:bg-amber-600',
                blue: 'bg-blue-50 text-blue-600 border-blue-200 group-hover:bg-blue-600',
                purple: 'bg-purple-50 text-purple-600 border-purple-200 group-hover:bg-purple-600'
              };

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group p-6 bg-white rounded-2xl border border-slate-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className={`w-14 h-14 rounded-2xl ${colors[value.color].split(' ').slice(0, 3).join(' ')} flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300`}>
                    <Icon className={`text-2xl ${colors[value.color].split(' ')[2]} group-hover:text-white transition-colors duration-300`} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mt-2">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==========================================================
          TEAM SECTION
      ========================================================== */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              <FiUsers className="text-blue-500 text-[10px]" />
              Meet Our Team
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              Our Expert <span className="text-blue-600">Team</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Passionate professionals dedicated to your business success.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex gap-2">
                      <a href={member.linkedin} className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all">
                        <FaLinkedin className="text-white text-sm" />
                      </a>
                      <a href={member.twitter} className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all">
                        <FaTwitter className="text-white text-sm" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                  <p className="text-sm text-blue-600 font-medium">{member.role}</p>
                  <p className="text-sm text-slate-500 mt-2 leading-relaxed">{member.bio}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {member.expertise.map((skill, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-medium rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================================
          MILESTONES SECTION
      ========================================================== */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              <FiClock className="text-blue-500 text-[10px]" />
              Our Journey
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              Our <span className="text-blue-600">Milestones</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 to-indigo-500" />
            
            <div className="space-y-12">
              {milestones.map((milestone, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-all duration-300">
                      <span className="text-2xl font-bold text-blue-600">{milestone.year}</span>
                      <h3 className="text-lg font-semibold text-slate-900 mt-1">{milestone.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                      <span className="text-white font-bold text-sm">{idx + 1}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================================
          CTA SECTION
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
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-6">
              <BsLightningFill className="text-amber-400 text-xs" />
              <span className="text-xs font-medium text-white/80">Ready to Grow?</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Ready to Take Your Business to the <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Next Level</span>?
            </h2>
            <p className="mt-4 text-lg text-blue-200/80 max-w-2xl mx-auto">
              Let's help you build and grow your business with our expert services.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:shadow-lg hover:shadow-white/20 transition-all duration-300 group"
              >
                Get Started Now
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;