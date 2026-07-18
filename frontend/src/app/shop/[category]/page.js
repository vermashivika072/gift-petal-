'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import { ShoppingBag, Star } from 'lucide-react';

export default function CategoryPage() {
  const params = useParams();
  const categoryName = params.category; // URL se category ka naam nikalega

  return (
    <div className="min-h-screen bg-[#fdfaf4] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <motion.div variants={fadeInUp} initial="hidden" animate="show" className="mb-12">
          <h1 className="text-5xl font-black text-slate-900 capitalize tracking-tighter">
            {categoryName} <span className="text-[#A68966]">Collection</span>
          </h1>
          <p className="text-slate-500 mt-2 font-medium">
            Explore our finest selection of {categoryName} for your loved ones.
          </p>
        </motion.div>

        {/* Product Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Yahan aap apne products ka map function chala sakte hain */}
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm text-center">
             <p className="text-slate-400 italic">Products for {categoryName} will appear here.</p>
           </div>
        </div>

      </div>
    </div>
  );
}