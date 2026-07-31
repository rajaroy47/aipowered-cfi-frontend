// src/hooks/usePayment.js

import { useState } from 'react';
import { paymentApi } from '../api/paymentApi';
import toast from 'react-hot-toast';

export const usePayment = () => {
  const [loading, setLoading] = useState(false);

  const initiatePayment = async (serviceId, plan, user) => {
    try {
      setLoading(true);
      
      console.log('💳 Initiating payment with:', { serviceId, plan, user });
      
      // Validate inputs
      if (!serviceId) {
        throw new Error('Service ID is required');
      }
      if (!plan) {
        throw new Error('Plan is required');
      }

      // ✅ Check if Razorpay is loaded
      if (typeof window.Razorpay === 'undefined') {
        throw new Error('Razorpay SDK is not loaded. Please refresh the page.');
      }

      // 1. Get Razorpay key
      const keyResponse = await paymentApi.getRazorpayKey();
      const razorpayKey = keyResponse.data.data.key;
      console.log('🔑 Razorpay Key:', razorpayKey);

      // 2. Process payment on backend
      const orderResponse = await paymentApi.processPayment({
        serviceId,
        plan,
      });
      console.log('📦 Order Response:', orderResponse.data);

      const { orderId, amount, dbOrderId } = orderResponse.data.data;
      console.log('📝 Order Details:', { orderId, amount, dbOrderId });

      // 3. Initialize Razorpay
      return new Promise((resolve, reject) => {
        const options = {
          key: razorpayKey,
          amount: amount,
          currency: "INR",
          order_id: orderId,
          name: "CFI Services",
          description: `${plan.toUpperCase()} Plan`,
          prefill: {
            name: user.fullName || user.name || 'User',
            email: user.email,
            contact: user.phone || '9876543210',
          },
          theme: {
            color: "#2563eb",
          },
          handler: async (response) => {
            try {
              console.log('✅ Payment response:', response);
              // Verify payment
              const verifyResponse = await paymentApi.verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              });
              console.log('✅ Payment verified:', verifyResponse.data);
              toast.success('Payment successful!');
              resolve(verifyResponse.data);
            } catch (error) {
              console.error('❌ Payment verification failed:', error);
              toast.error('Payment verification failed');
              reject(error);
            }
          },
          modal: {
            ondismiss: () => {
              console.log('❌ Payment cancelled by user');
              reject(new Error('Payment cancelled'));
            },
          },
        };

        console.log('🪙 Opening Razorpay with options:', options);
        
        // ✅ Create Razorpay instance
        const razorpayInstance = new window.Razorpay(options);
        razorpayInstance.open();
      });

    } catch (error) {
      console.error('❌ Payment initiation failed:', error);
      
      // Handle specific errors
      if (error.message === 'Payment cancelled') {
        toast.error('Payment cancelled');
      } else if (error.message === 'Razorpay SDK is not loaded') {
        toast.error('Please refresh the page and try again');
      } else {
        toast.error(error.response?.data?.message || error.message || 'Payment initiation failed');
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Get my orders
  const getMyOrders = async () => {
    try {
      setLoading(true);
      const response = await paymentApi.getMyOrders();
      return response.data.data || [];
    } catch (error) {
      toast.error('Failed to fetch orders');
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Get my payments
  const getMyPayments = async () => {
    try {
      setLoading(true);
      const response = await paymentApi.getMyPayments();
      return response.data.data || [];
    } catch (error) {
      toast.error('Failed to fetch payments');
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Check service status
  const checkServiceStatus = async (serviceId) => {
    try {
      const response = await paymentApi.checkServiceStatus(serviceId);
      return response.data.data || { hasActive: false };
    } catch (error) {
      return { hasActive: false };
    }
  };

  return {
    loading,
    initiatePayment,
    getMyOrders,
    getMyPayments,
    checkServiceStatus,
  };
};