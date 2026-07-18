'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { fadeInUp, staggerContainer } from '@/animations/animations';

export default function Hero() {
  return (
    <section className="grid gap-10 rounded-[2rem] bg-[#9d825d] px-6 py-12 shadow-soft sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-12">
      <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="space-y-8">
        <motion.span variants={fadeInUp} className="inline-flex rounded-full bg-brand-soft px-4 py-1 text-xs uppercase tracking-[0.3em] text-black">Fresh gift ideas</motion.span>
        <motion.h1 variants={fadeInUp} className="text-5xl font-semibold leading-tight text-white md:text-6xl">Beautiful gifts, delivered with love.</motion.h1>
        <motion.p variants={fadeInUp} className="max-w-2xl text-lg text-white/90">Explore premium bouquets, curated gift boxes, and seasonal collections designed to delight every recipient.</motion.p>

        <motion.div variants={fadeInUp} className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link href="/shop" className="inline-flex items-center justify-center rounded-full bg-brand-DEFAULT px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#d2b48c]">Shop now</Link>
          <Link href="/about" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-8 py-4 text-sm font-semibold text-slate-900 transition hover:border-brand-DEFAULT">Learn more</Link>
        </motion.div>
      </motion.div>

      <motion.div variants={fadeInUp} className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-soft">
        <div className="absolute top-5 left-5 h-16 w-16 rounded-full bg-[#9d825d]/30 blur-3xl" />
        <div className="absolute bottom-5 right-5 h-20 w-20 rounded-full bg-[#d2b48c]/20 blur-3xl" />
        <div className="relative grid gap-5">
          <div className="rounded-[2rem] bg-brand-light p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-DEFAULT">Best seller</p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-900">Rose Blossom Gift Set</h2>
            <p className="mt-3 text-sm text-slate-600">Includes premium rose bouquet, artisanal chocolates, and a handcrafted candle.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {['Bouquets', 'Candles', 'Gift Boxes', 'Plants'].map((tag) => (
              <div key={tag} className="rounded-3xl bg-white p-4 text-sm font-semibold text-slate-900 shadow-soft">{tag}</div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
