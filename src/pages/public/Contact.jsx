// src/pages/public/Contact.jsx

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMail, 
  FiPhone,
  FiShield,
  FiHelpCircle,
  FiMapPin,
  FiChevronDown,
  FiSend, 
  FiCheckCircle,
  FiClock,
  FiMessageSquare,
  FiHeadphones,
  FiArrowRight,
  FiUser,
  FiAtSign,
  FiSmartphone,
  FiFileText,
  FiAlertCircle,
  FiGlobe,
  FiTwitter,
  FiFacebook,
  FiLinkedin,
  FiInstagram,
  FiYoutube,
  FiGithub
} from 'react-icons/fi';
import { BsLightningFill, BsShieldCheck, BsChatDots } from 'react-icons/bs';
import { FaTwitter, FaFacebook, FaLinkedinIn, FaInstagram, FaYoutube, FaGithub } from 'react-icons/fa';
import toast from 'react-hot-toast';

// ==========================================================
// SOCIAL LINKS
// ==========================================================

const socialLinks = [
  { icon: FaTwitter, label: 'Twitter', url: '#', color: 'hover:bg-[#1da1f2]' },
  { icon: FaFacebook, label: 'Facebook', url: '#', color: 'hover:bg-[#1877f2]' },
  { icon: FaLinkedinIn, label: 'LinkedIn', url: '#', color: 'hover:bg-[#0a66c2]' },
  { icon: FaInstagram, label: 'Instagram', url: '#', color: 'hover:bg-[#e4405f]' },
  { icon: FaYoutube, label: 'YouTube', url: '#', color: 'hover:bg-[#ff0000]' },
  { icon: FaGithub, label: 'GitHub', url: '#', color: 'hover:bg-[#333]' }
];

// ==========================================================
// CONTACT INFO
// ==========================================================

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email Us',
    value: 'support@cfi.com',
    href: 'mailto:support@cfi.com',
    description: 'We respond within 24 hours'
  },
  {
    icon: FiPhone,
    label: 'Call Us',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    description: 'Available Mon-Sat, 9 AM - 6 PM'
  },
  {
    icon: FiMapPin,
    label: 'Visit Us',
    value: 'Mumbai, Maharashtra, India',
    href: null,
    description: 'Come meet our team'
  },
  {
    icon: FiClock,
    label: 'Working Hours',
    value: 'Mon-Sat, 9:00 AM - 6:00 PM',
    href: null,
    description: 'Sunday closed'
  }
];

// ==========================================================
// FAQ DATA
// ==========================================================

const faqs = [
  {
    question: 'How quickly will I get a response?',
    answer: 'We strive to respond to all inquiries within 24 hours during business days.'
  },
  {
    question: 'Do you offer free consultation?',
    answer: 'Yes, we offer a free 30-minute consultation to understand your requirements.'
  },
  {
    question: 'What services do you provide?',
    answer: 'We provide business registration, compliance, tax filing, and legal services.'
  },
  {
    question: 'Is my information secure?',
    answer: 'Yes, we use 256-bit SSL encryption and follow strict privacy policies.'
  }
];

// ==========================================================
// MAIN CONTACT COMPONENT
// ==========================================================

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [focusedField, setFocusedField] = useState(null);
  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    if (formData.phone && !/^[0-9+\-\s()]{10,15}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fix the errors before submitting');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      setIsSubmitted(true);
      toast.success('Message sent successfully!');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      
      {/* ==========================================================
          HERO SECTION
      ========================================================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 pt-20 pb-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500 rounded-full blur-3xl" />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-6">
              <BsLightningFill className="text-amber-400 text-xs animate-pulse" />
              <span className="text-xs font-medium text-white/80">We're Here to Help</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Get in <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto leading-relaxed">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ==========================================================
          MAIN CONTENT
      ========================================================== */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: 'Happy Clients', value: '15K+', icon: FiUser },
              { label: 'Response Time', value: '24hrs', icon: FiClock },
              { label: 'Success Rate', value: '98%', icon: FiCheckCircle },
              { label: 'Support Team', value: '24/7', icon: FiHeadphones }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-xl p-4 text-center border border-slate-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 mx-auto rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                  <stat.icon className="text-lg" />
                </div>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* ==========================================================
                CONTACT FORM
            ========================================================== */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8"
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-6">
                    <FiCheckCircle className="text-5xl text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Message Sent! 🎉</h3>
                  <p className="text-slate-500 mt-2 max-w-sm mx-auto">
                    Thank you for reaching out! We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                  >
                    Send Another Message
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} ref={formRef} className="space-y-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                      <FiMessageSquare className="text-blue-600 text-sm" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Send Us a Message</h2>
                  </div>
                  <p className="text-sm text-slate-500 mb-4">
                    Fill in the form below and we'll get back to you as soon as possible.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className={`relative transition-all duration-200 ${focusedField === 'name' ? 'scale-[1.02]' : ''}`}>
                        <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                            errors.name ? 'border-red-300 focus:ring-red-500' : 'border-slate-200'
                          }`}
                          placeholder="John Doe"
                        />
                      </div>
                      {errors.name && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 mt-1">
                          {errors.name}
                        </motion.p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className={`relative transition-all duration-200 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
                        <FiAtSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                            errors.email ? 'border-red-300 focus:ring-red-500' : 'border-slate-200'
                          }`}
                          placeholder="john@example.com"
                        />
                      </div>
                      {errors.email && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 mt-1">
                          {errors.email}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Phone Number
                    </label>
                    <div className={`relative transition-all duration-200 ${focusedField === 'phone' ? 'scale-[1.02]' : ''}`}>
                      <FiSmartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                          errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-slate-200'
                        }`}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    {errors.phone && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 mt-1">
                        {errors.phone}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <div className={`relative transition-all duration-200 ${focusedField === 'subject' ? 'scale-[1.02]' : ''}`}>
                      <FiFileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('subject')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-10 pr-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                          errors.subject ? 'border-red-300 focus:ring-red-500' : 'border-slate-200'
                        }`}
                        placeholder="How can we help?"
                      />
                    </div>
                    {errors.subject && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 mt-1">
                        {errors.subject}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${
                        errors.message ? 'border-red-300 focus:ring-red-500' : 'border-slate-200'
                      }`}
                      placeholder="Tell us about your requirements..."
                    />
                    {errors.message && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 mt-1">
                        {errors.message}
                      </motion.p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <FiShield className="text-emerald-500" />
                    <span>Your information is secure and encrypted</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-600/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <FiSend className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* ==========================================================
                CONTACT INFO & SOCIAL
            ========================================================== */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Contact Info Cards */}
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                    <FiHeadphones className="text-blue-600 text-sm" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Get in Touch</h2>
                </div>
                <p className="text-sm text-slate-500 mb-6">
                  We're here to help. Reach out to us through any of the channels below.
                </p>
                
                <div className="space-y-3">
                  {contactInfo.map((info, idx) => {
                    const Icon = info.icon;
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="group flex items-center gap-4 p-3 bg-slate-50 rounded-xl hover:bg-blue-50/50 transition-all duration-200 cursor-pointer border border-transparent hover:border-blue-200"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white text-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
                          <Icon className="text-lg" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400">{info.label}</p>
                          {info.href ? (
                            <a href={info.href} className="text-slate-800 font-medium hover:text-blue-600 transition-colors">
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-slate-800 font-medium">{info.value}</p>
                          )}
                          <p className="text-xs text-slate-400">{info.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
                <h3 className="font-semibold text-slate-800 mb-4">Connect With Us</h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={idx}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-3 bg-slate-100 rounded-xl text-slate-600 hover:text-white transition-all duration-300 ${social.color}`}
                      >
                        <Icon className="w-5 h-5" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              {/* 24/7 Support Badge */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-blue-600/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <BsChatDots className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">24/7 Support Available</h3>
                    <p className="text-blue-100/80 text-sm mt-1">
                      Our support team is always here to help you with any queries.
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-sm">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Online
                      </span>
                      <span className="text-blue-200/60">•</span>
                      <span>Response within 24 hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ==========================================================
              FAQ SECTION
          ========================================================== */}
          <div className="mt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-full mb-4">
                <FiHelpCircle className="text-blue-600 text-xs" />
                <span className="text-xs font-medium text-blue-600">FAQ</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-500 mt-2">
                Find quick answers to common questions
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-3">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className={`font-medium ${activeFaq === idx ? 'text-blue-600' : 'text-slate-800'}`}>
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: activeFaq === idx ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        activeFaq === idx ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <FiChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {activeFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 border-t border-slate-100">
                          <p className="text-slate-600 text-sm leading-relaxed">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;