// src/components/payment/PaymentFailed.jsx

import { useNavigate } from 'react-router-dom';
import { FiXCircle, FiArrowLeft, FiRefreshCw } from 'react-icons/fi';

export const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-white px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
            <FiXCircle className="w-12 h-12 text-red-500" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">Payment Failed ❌</h1>
        <p className="text-slate-500 mb-6">
          Something went wrong with your payment. Please try again.
        </p>

        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-red-700">
            Your payment could not be processed. Please check your payment details and try again.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => navigate(-1)}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <FiRefreshCw />
            Try Again
          </button>

          <button
            onClick={() => navigate('/services')}
            className="w-full py-3 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <FiArrowLeft />
            Back to Services
          </button>
        </div>

        <p className="text-xs text-slate-400 mt-4">
          If the problem persists, please contact support.
        </p>
      </div>
    </div>
  );
};

export default PaymentFailed;