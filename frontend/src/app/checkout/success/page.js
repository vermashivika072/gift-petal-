'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Truck, ArrowRight, Heart, Gift } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/animations/animations';

export default function OrderSuccess() {
  const orderNumber = `GP-${Math.floor(1000000 + Math.random() * 9000000)}`;
  
  return (
    <div className="min-h-screen bg-[#fdfaf4] flex items-center justify-center py-20 px-6">
      <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-2xl w-full text-center">
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-100/50"
        >
          <CheckCircle size={48} strokeWidth={2.5} />
        </motion.div>

        <motion.div variants={fadeInUp} className="space-y-4 mb-10 text-slate-900">
          <h1 className="text-5xl font-black tracking-tighter">Yay! Order Placed.</h1>
          <p className="text-slate-500 font-medium text-lg">Your gift is being prepared with love and will bloom soon.</p>
        </motion.div>

        <motion.div variants={fadeInUp} className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm mb-10 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10"><Gift size={120} className="text-[#A68966]" /></div>
          <div className="grid grid-cols-2 gap-6 relative z-10 text-slate-900">
            <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Order Number</p><p className="font-bold">{orderNumber}</p></div>
            <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p><p className="font-bold text-green-600">Payment Confirmed</p></div>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/track-order" className="bg-[#A68966] text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#8e7456] shadow-xl shadow-[#A68966]/20">
            <Truck size={18} /> Track My Order
          </Link>
          <Link href="/shop" className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-100 flex items-center justify-center gap-3 hover:bg-slate-50">
            Continue Shopping <ArrowRight size={18} />
          </Link>
        </motion.div>

        <motion.p variants={fadeInUp} className="mt-12 text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] flex items-center justify-center gap-2">
          Thank you for choosing <span className="text-[#A68966]">Gift Petals</span> <Heart size={10} className="fill-current" />
        </motion.p>
      </motion.div>
    </div>
  );
}