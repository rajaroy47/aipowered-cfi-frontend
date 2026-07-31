// src/pages/PrivacyPolicy.jsx

import { motion } from 'framer-motion';
import { FiShield, FiLock, FiEye, FiServer, FiMail, FiUser } from 'react-icons/fi';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: FiShield,
      title: 'Information We Collect',
      content: `We collect information that you provide directly to us, including:
        • Name, email address, phone number
        • Business details and registration information
        • Payment and transaction data
        • Communication preferences`
    },
    {
      icon: FiLock,
      title: 'How We Use Your Information',
      content: `We use your information to:
        • Provide, maintain, and improve our services
        • Process transactions and send related information
        • Communicate with you about our services
        • Send you technical notices and support messages`
    },
    {
      icon: FiEye,
      title: 'Information Sharing',
      content: `We do not share your personal information with third parties except:
        • With your consent
        • To comply with legal obligations
        • To protect the rights and safety of our users
        • With service providers who assist our operations`
    },
    {
      icon: FiServer,
      title: 'Data Security',
      content: `We implement appropriate technical and organizational measures to:
        • Protect your data against unauthorized access
        • Ensure the confidentiality and integrity of your information
        • Regularly monitor our systems for potential vulnerabilities`
    },
    {
      icon: FiMail,
      title: 'Marketing Communications',
      content: `You may opt-out of marketing communications at any time by:
        • Following the unsubscribe link in our emails
        • Contacting our support team directly
        • Updating your communication preferences in your account settings`
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-900 pt-20 pb-16">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>
        
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FiShield className="w-16 h-16 mx-auto text-blue-400 mb-4" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Privacy Policy</h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              Your privacy matters to us. Learn how we collect, use, and protect your information.
            </p>
            <p className="mt-2 text-sm text-blue-200/60">Last updated: January 2024</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200 mb-8">
              <p className="text-sm text-slate-600">
                <strong>Privacy Policy Overview:</strong> CFI V2.0 ("we," "our," or "us") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, and safeguard your personal information when you use our services.
              </p>
            </div>

            {sections.map((section, idx) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="mb-8 p-6 bg-white rounded-2xl border border-slate-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-xl" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 mb-2">{section.title}</h2>
                      <div className="text-slate-600 whitespace-pre-line leading-relaxed">
                        {section.content}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <div className="mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-2">Contact Us</h3>
              <p className="text-slate-600">
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:privacy@cfi.com" className="text-blue-600 hover:underline">privacy@cfi.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;