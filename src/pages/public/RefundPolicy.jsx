// src/pages/RefundPolicy.jsx

import { motion } from 'framer-motion';
import { FiRefreshCw, FiCheckCircle, FiClock, FiAlertCircle, FiInfo, FiMail } from 'react-icons/fi';

const RefundPolicy = () => {
  const sections = [
    {
      icon: FiRefreshCw,
      title: 'Refund Eligibility',
      content: `Refunds are available under the following circumstances:
        • Service was not delivered as described
        • Technical errors prevented service delivery
        • Duplicate payments were made
        • Service was cancelled within the specified timeframe`
    },
    {
      icon: FiClock,
      title: 'Refund Process',
      content: `To request a refund:
        1. Contact our support team within 7 days of service purchase
        2. Provide your order details and reason for refund
        3. Our team will review your request within 3-5 business days
        4. If approved, refund will be processed within 7-10 business days`
    },
    {
      icon: FiCheckCircle,
      title: 'Non-Refundable Services',
      content: `The following services are non-refundable:
        • Services that have been completed
        • Services where work has been initiated
        • Third-party fees and government charges
        • Consultation and advisory services`
    },
    {
      icon: FiAlertCircle,
      title: 'Important Notes',
      content: `• Refunds are processed through the original payment method
        • Processing times may vary based on your payment provider
        • We reserve the right to refuse refunds in cases of abuse
        • You will be notified of the refund decision via email`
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
            <FiRefreshCw className="w-16 h-16 mx-auto text-blue-400 mb-4" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white">Refund Policy</h1>
            <p className="mt-4 text-lg text-blue-100/80 max-w-2xl mx-auto">
              Our refund policy is designed to be fair and transparent.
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
                <strong>Refund Policy Overview:</strong> We strive to ensure your satisfaction with our services. 
                If you're not satisfied, we're here to help. Please review our refund policy carefully.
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
              <h3 className="font-bold text-slate-900 mb-2">Contact Us for Refund</h3>
              <p className="text-slate-600">
                To request a refund or for any questions, please contact our support team at{' '}
                <a href="mailto:refund@cfi.com" className="text-blue-600 hover:underline">refund@cfi.com</a>
              </p>
              <div className="mt-4 flex items-start gap-3 text-sm text-amber-600 bg-amber-50 p-3 rounded-xl border border-amber-200">
                <FiInfo className="text-lg mt-0.5" />
                <p>Please include your order ID and reason for refund in your request.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RefundPolicy;