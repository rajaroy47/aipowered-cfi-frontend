// src/components/payment/PaymentSuccess.jsx

import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';

export const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { serviceName, plan } = location.state || {};

  useEffect(() => {
    // Redirect to services after 10 seconds
    const timer = setTimeout(() => {
      navigate('/services');
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <FiCheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful! 🎉</h1>
        <p className="text-slate-500 mb-6">
          Your payment for <strong>{serviceName || 'Service'}</strong> has been completed successfully.
        </p>

        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-green-700">
            Plan: <strong className="capitalize">{plan || 'Standard'}</strong>
          </p>
          <p className="text-sm text-green-700 mt-1">
            Status: <strong>Active</strong>
          </p>
        </div>

        <button
          onClick={() => navigate('/services')}
          className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
        >
          View Services
          <FiArrowRight />
        </button>

        <p className="text-xs text-slate-400 mt-4">
          You will be redirected automatically in 10 seconds
        </p>
      </div>
    </div>
  );
};

export default PaymentSuccess;