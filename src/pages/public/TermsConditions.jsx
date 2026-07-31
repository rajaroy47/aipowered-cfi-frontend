// src/pages/TermsConditions.jsx

import { motion } from 'framer-motion';
import { FiBookOpen, FiCheckCircle, FiAlertCircle, FiInfo, FiShield } from 'react-icons/fi';

const TermsConditions = () => {
  const sections = [
    {
      icon: FiBookOpen,
      title: 'Acceptance of Terms',
      content: `By using our services, you agree to be bound by these Terms & Conditions. 
      If you do not agree to these terms, please do not use our services.`
    },
    {
      icon: FiCheckCircle,
      title: 'Our Services',
      content: `We provide business registration, compliance, tax filing, and legal services. 
      All services are delivered in accordance with applicable laws and regulations.`
    },
    {
      icon: FiAlertCircle,
      title: 'User Obligations',
      content: `You agree to:
        • Provide accurate and complete information
        • Maintain the confidentiality of your account
        • Notify us of any unauthorized use of your account
        • Comply with all applicable laws and regulations`
    },
    {
      icon: FiShield,
      title: 'Payment Terms',
      content: `All payments are processed securely through our payment partners. 
      Service fees are non-refundable once the service has been initiated.`
    },
    {
      icon: FiInfo,
      title: 'Disclaimer of Warranties',
      content: `Our services are provided "as is" without any warranties. While we strive to provide 
      accurate information, we make no representations about the completeness or reliability of our services.`
    }
  ];

  return (
    <div className="min-h-screen">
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
            <FiBookOpen className="w-16 h-16 mx-auto text-blue-400 mb-4" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Terms & Conditions</h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              Please read these terms carefully before using our services.
            </p>
            <p className="mt-2 text-sm text-blue-200/60">Last updated: January 2024</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">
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
                If you have any questions about these Terms & Conditions, please contact us at{' '}
                <a href="mailto:legal@cfi.com" className="text-blue-600 hover:underline">legal@cfi.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;