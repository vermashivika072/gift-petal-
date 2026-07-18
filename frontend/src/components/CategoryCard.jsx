'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import Link from 'next/link'; // 1. Link import kiya

export default function CategoryCard({ category }) {
  return (
    // 2. Link se wrap kiya aur href diya
    <Link href={`/shop?category=${category.label.toLowerCase()}`} className="block h-full">
      <motion.div 
        variants={fadeInUp} 
        className="h-full rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:border-brand-DEFAULT cursor-pointer"
      >
        <span className="inline-flex rounded-full bg-brand-soft px-4 py-1 text-xs uppercase tracking-[0.3em] text-black">
          {category.label}
        </span>
        <h3 className="mt-6 text-2xl font-semibold text-black">{category.title}</h3>
        <p className="mt-4 text-slate-800">{category.description}</p>
      </motion.div>
    </Link>
  );
}