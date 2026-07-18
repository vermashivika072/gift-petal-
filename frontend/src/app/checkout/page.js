'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import { CreditCard, ArrowLeft, MapPin, Loader2 } from 'lucide-react';
import Link from 'next/link';
import Script from 'next/script';
import toast from 'react-hot-toast';
import { authFetch, getCurrentUser, logout } from '@/lib/auth';

export default function CheckoutPage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);

  const [address, setAddress] = useState({
    fullName: '', phone: '', street: '', city: '', pincode: '',
  });

  useEffect(() => {
    let cancelled = false;

    const verifyCheckoutAccess = async () => {
      const savedAmount = localStorage.getItem('cartTotal');

      if (!savedAmount || parseInt(savedAmount, 10) === 0) {
        toast.error('No items found in your selection');
        router.replace('/');
        return;
      }

      try {
        const user = await getCurrentUser();

        if (!user) {
          toast.error('Please login to checkout');
          router.replace('/login?redirect=/checkout');
          return;
        }

        if (!cancelled) {
          setTotalAmount(parseInt(savedAmount, 10));
          setIsChecking(false);
        }
      } catch (error) {
        console.error('Checkout auth check failed:', error);
        toast.error('Please login to checkout');
        router.replace('/login?redirect=/checkout');
      }
    };

    verifyCheckoutAccess();

    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleInputChange = (event) => {
    setAddress({ ...address, [event.target.name]: event.target.value });
  };

  const handlePayment = async () => {
    if (!address.fullName || !address.phone || !address.street) {
      toast.error('Please complete the delivery address');
      return;
    }

    setIsProcessing(true);

    try {
      const res = await authFetch('/api/payment/create-order', {
        method: 'POST',
        body: JSON.stringify({ amount: totalAmount }),
      });

      const orderData = await res.json().catch(() => ({}));

      if (res.status === 401) {
        toast.error('Your session expired. Please login again.');
        logout('/login?redirect=/checkout');
        return;
      }

      if (!res.ok) {
        throw new Error(orderData.error || 'Could not connect to payment server');
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Gift Petals',
        description: 'Secure Gift Purchase',
        order_id: orderData.id,
        handler: async function (paymentResponse) {
          const verify = await authFetch('/api/payment/verify', {
            method: 'POST',
            body: JSON.stringify({
              ...paymentResponse,
              orderData: {
                address,
                amount: totalAmount,
                items: JSON.parse(localStorage.getItem('cartItems') || '["Gift Item"]'),
              },
            }),
          });

          const result = await verify.json().catch(() => ({}));

          if (verify.status === 401) {
            toast.error('Your session expired. Please login again.');
            logout('/login?redirect=/checkout');
            return;
          }

          if (result.success) {
            toast.success('Payment successful!');
            localStorage.removeItem('cartTotal');
            localStorage.removeItem('cartItems');
            router.push('/checkout/success');
          } else {
            toast.error(result.error || 'Verification failed');
          }
        },
        prefill: { name: address.fullName, contact: address.phone },
        theme: { color: '#A68966' },
      };

      if (window.Razorpay) {
        new window.Razorpay(options).open();
      } else {
        toast.error('Razorpay is still loading... please wait.');
      }
    } catch (error) {
      console.error('Payment Error:', error);
      toast.error(error.message || 'Payment initiation failed. Check your connection.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (isChecking) return null;

  return (
    <div className="min-h-screen bg-[#fdfaf4] py-12 px-6">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="container mx-auto max-w-6xl">
        <Link href="/" className="flex items-center gap-2 text-sm font-bold text-slate-500 mb-8 hover:text-[#A68966]">
          <ArrowLeft size={16} /> Continue Shopping
        </Link>

        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <motion.div variants={fadeInUp} initial="hidden" animate="show" className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#f5f5dc] p-3 rounded-2xl text-[#A68966]"><MapPin size={24} /></div>
                <h2 className="text-xl font-bold text-slate-900">Delivery Details</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="fullName" onChange={handleInputChange} type="text" placeholder="Full Name" className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:ring-2 focus:ring-[#A68966]/20" />
                <input name="phone" onChange={handleInputChange} type="text" placeholder="Phone Number" className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:ring-2 focus:ring-[#A68966]/20" />
                <input name="street" onChange={handleInputChange} type="text" placeholder="Street Address" className="sm:col-span-2 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:ring-2 focus:ring-[#A68966]/20" />
                <input name="city" onChange={handleInputChange} type="text" placeholder="City" className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:ring-2 focus:ring-[#A68966]/20" />
                <input name="pincode" onChange={handleInputChange} type="text" placeholder="Pincode" className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:ring-2 focus:ring-[#A68966]/20" />
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} initial="hidden" animate="show" className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-[#f5f5dc] p-3 rounded-2xl text-[#A68966]"><CreditCard size={24} /></div>
                <h2 className="text-xl font-bold text-slate-900">Payment</h2>
              </div>
              <div className="p-4 rounded-2xl border-2 border-[#A68966] bg-[#fdfaf4] flex items-center gap-3">
                <div className="w-4 h-4 rounded-full border-4 border-[#A68966]"></div>
                <span className="font-bold text-slate-900">Secure Online Checkout (Razorpay)</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 sticky top-8 text-slate-900">
              <h3 className="text-lg font-bold mb-6">Order Summary</h3>
              <div className="flex justify-between mb-4"><span>Subtotal</span><span className="font-bold">Rs.{totalAmount}</span></div>
              <div className="flex justify-between mb-6"><span>Delivery</span><span className="text-green-600 font-bold">FREE</span></div>
              <div className="pt-4 border-t flex justify-between items-center mb-8">
                <span className="text-xl font-bold">Total</span><span className="text-2xl font-bold text-[#A68966]">Rs.{totalAmount}</span>
              </div>
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-[#A68966] text-white py-5 rounded-2xl font-bold text-lg hover:opacity-90 disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : 'Pay Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
