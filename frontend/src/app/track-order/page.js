'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/animations/animations';
// FIXED: Gift icon ko import list mein add kiya gaya hai
import { Package, Truck, CheckCircle2, Box, MapPin, Calendar, Search, Gift } from 'lucide-react';
import Image from 'next/image';

export default function TrackOrder() {
  const [orderId, setOrderId] = useState('');
  const [isTracked, setIsTracked] = useState(false);

  const orderStatus = [
    { id: 1, label: 'Order Placed', date: '29 April, 04:30 PM', icon: Box, completed: true },
    { id: 2, label: 'Processing', date: '29 April, 06:15 PM', icon: Package, completed: true },
    { id: 3, label: 'Shipped', date: 'Expected by 30 April', icon: Truck, completed: false },
    { id: 4, label: 'Delivered', date: 'Expected by 2 May', icon: CheckCircle2, completed: false },
  ];

  const handleTrack = (e) => {
    e.preventDefault();
    if(orderId) setIsTracked(true);
  };

  return (
    <div className="min-h-screen bg-[#fdfaf4] py-16 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* --- SEARCH SECTION --- */}
        <motion.div variants={fadeInUp} initial="hidden" animate="show" className="text-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Track Your Petals</h1>
          <p className="text-slate-500 font-medium mb-8">Enter your order ID to see the magic in transit.</p>
          
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-3 max-w-xl mx-auto bg-white p-2 rounded-[2rem] shadow-soft border border-slate-100">
            <div className="flex flex-grow items-center px-4 gap-3">
              <Search size={18} className="text-slate-300" />
              <input 
                type="text" 
                placeholder="Order ID (e.g. GP-9921)" 
                className="w-full bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-900 placeholder:text-slate-300"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
              />
            </div>
            <button className="bg-[#A68966] text-white px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-[#8e7456] transition-all shadow-lg shadow-[#A68966]/20">
              Track Now
            </button>
          </form>
        </motion.div>

        {isTracked && (
          <motion.div variants={staggerContainer} initial="hidden" animate="show" className="space-y-8">
            
            {/* --- ORDER INFO CARD --- */}
            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm grid md:grid-cols-3 gap-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                    <span className="bg-green-100 text-green-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Active</span>
                </div>
                
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tracking ID</p>
                  <p className="text-lg font-bold text-slate-900">#GP-9982716</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Est. Delivery</p>
                  <p className="text-lg font-bold text-[#A68966]">02 May, 2026</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Destination</p>
                  <p className="text-lg font-bold text-slate-900">Bhopal, MP</p>
                </div>
            </div>

            {/* --- VISUAL TRACKER --- */}
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm overflow-x-auto">
              <div className="relative min-w-[700px] md:min-w-0">
                
                <div className="grid grid-cols-4 relative z-10">
                  {orderStatus.map((s, index) => {
                    const prevStepComplete = index > 0 && orderStatus[index-1].completed;
                    
                    return (
                      <div key={s.id} className="relative flex flex-col items-center gap-4 text-center group">
                        {index > 0 && (
                          <div className={`absolute left-0 top-6 h-[2px] w-full -translate-x-1/2 -z-10 transition-all ${
                            prevStepComplete ? 'bg-[#A68966]' : 'bg-slate-100'
                          }`} />
                        )}

                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all border-4 border-white ${
                          s.completed ? 'bg-[#A68966] text-white shadow-lg shadow-[#A68966]/20' : 'bg-slate-50 text-slate-300'
                        }`}>
                          <s.icon size={20} />
                        </div>

                        <div className="min-h-[40px] flex flex-col justify-center">
                          <h3 className={`font-bold text-xs uppercase tracking-tighter ${s.completed ? 'text-slate-900' : 'text-slate-300'}`}>{s.label}</h3>
                          <p className={`text-[10px] font-medium mt-1 ${s.completed ? 'text-slate-400' : 'text-slate-300'}`}>{s.date}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* --- LIVE LOCATION & DELIVERY PARTNER --- */}
            <div className="grid md:grid-cols-2 gap-6">
               <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden isolate">
                  <div className="absolute top-0 right-0 -z-10 opacity-20"><MapPin size={100}/></div>
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
                    Live Location
                  </h4>
                  <div className="h-32 bg-slate-800 rounded-2xl border border-slate-700 flex items-center justify-center italic text-slate-500 text-xs">
                    [ Map Interaction Area ]
                  </div>
               </div>

               <div className="bg-[#A68966] rounded-[2rem] p-8 text-white relative overflow-hidden isolate">
                  {/* FIXED: Gift component ab error nahi dega */}
                  <div className="absolute top-0 right-0 -z-10 opacity-20"><Gift size={100}/></div>
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#f5f5dc] mb-6 flex items-center gap-2">
                    Delivery Partner
                  </h4>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md" />
                    <div>
                        <p className="font-bold text-lg">BlueDart Express</p>
                        <p className="text-xs text-[#f5f5dc] opacity-80">Courier Tracking ID: GP-BD99281</p>
                    </div>
                  </div>
               </div>
            </div>

          </motion.div>
        )}
      </div>
    </div>
  );
}