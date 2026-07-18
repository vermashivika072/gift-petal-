"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/animations/animations";
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Store, ArrowLeft, Lock, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { loginUser } from '@/lib/auth';

export default function VendorLoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isClient, setIsClient] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectParam = searchParams.get('redirect') || '/vendor';
  const redirectTo = redirectParam.startsWith('/') ? redirectParam : `/${redirectParam}`;

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const user = await loginUser({
        email,
        password,
        expectedRole: 'vendor',
      });

      toast.success(`Welcome back, ${user.name || 'partner'}!`);
      router.push(redirectTo);
    } catch (error) {
      toast.error(error.message || 'Vendor login failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isClient) return null;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden isolate">
      <div className="absolute inset-0 -z-10 h-full w-full">
        <img
          src="/images/gifting-bg.png"
          alt="Background"
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center' }}
          onError={(event) => {
            event.target.src = 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070';
          }}
        />
        <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-6 py-12 lg:px-8 relative z-10 flex justify-center">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl border border-white/20 overflow-hidden flex flex-col md:flex-row"
        >
          <div className="bg-[#A68966] p-10 md:w-1/3 flex flex-col items-center justify-center text-white text-center">
            <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md mb-4">
              <Store size={40} />
            </div>
            <h2 className="font-bold text-xl">Vendor Hub</h2>
            <p className="text-[10px] uppercase tracking-widest mt-2 opacity-80 font-bold">Gift Petals Partner</p>
          </div>

          <div className="p-10 md:w-2/3 bg-[#fdfaf4]/90 backdrop-blur-sm">
            <Link href="/login" className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-[#A68966] transition-colors mb-6">
              <ArrowLeft size={14} /> Back to User Login
            </Link>

            <h1 className="text-3xl font-bold text-slate-900">Partner Login</h1>
            <p className="text-sm text-slate-600 mt-2 font-medium">Manage your products and orders with your vendor-approved account.</p>

            <form onSubmit={handleLogin} className="mt-8 space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase ml-1">Vendor Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="partner@giftpetals.com"
                    className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#A68966]/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="********"
                    className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#A68966]/20 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#A68966] text-white py-4 rounded-2xl font-bold hover:bg-[#8e7456] shadow-lg shadow-[#A68966]/20 transition-all mt-4 disabled:opacity-60"
              >
                {isSubmitting ? 'Signing in...' : 'Enter Dashboard'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-xs text-slate-500 font-medium">
                Vendor access is enabled only for partner accounts stored with the <span className="font-bold">vendor</span> role.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
