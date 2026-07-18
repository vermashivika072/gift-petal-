'use client';

import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';

export default function AboutPage() {
  return (
    // Isolate aur relative use kiya hai background layer manage karne ke liye
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden isolate">
      
      {/* --- BACKGROUND IMAGE LAYER --- */}
      <div className="absolute inset-0 -z-10 h-full w-full">
        <img 
          src="/images/login-bg.jpeg" 
          alt="About Us Background"
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center' }}
          onError={(e) => {
             e.target.src = "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070";
          }}
        />
        {/* Subtle overlay taaki background zyada "white" na lage */}
        <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px]"></div>
      </div>

      <div className="container mx-auto px-6 py-12 lg:px-8 relative z-10">
        <motion.div 
          variants={fadeInUp} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, amount: 0.25 }} 
          // Transparent glass effect box
          className="mx-auto w-full max-w-7xl rounded-[2rem] bg-white/80 p-8 shadow-2xl md:p-12 backdrop-blur-md border border-white/20"
        >
          <span className="inline-flex rounded-full bg-[#f5f5dc] px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#A68966] font-bold">
            About Gift Petals
          </span>
          
          <h1 className="mt-6 text-4xl font-semibold text-slate-900 md:text-5xl leading-tight">
            A modern gift destination for <span className="text-[#A68966]">meaningful moments.</span>
          </h1>
          
          <p className="mt-6 max-w-3xl text-slate-700 leading-8 text-lg">
            Gift Petals blends premium design with intuitive online shopping. We bring together bouquets, gift boxes, candles, keepsakes, and elegant surprises that are perfect for birthdays, anniversaries, weddings, and thoughtful everyday celebrations.
          </p>

          {/* FEATURES GRID - Updated to 4 columns for AI feature */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'AI Selection', description: 'Our AI assistant helps find the perfect gift for your loved ones.', icon: '🤖' },
              { title: 'Curated style', description: 'Each collection is crafted for joyous gifting moments.', icon: '✨' },
              { title: 'Fast delivery', description: 'Reliable shipping tailored for special occasions.', icon: '🚚' },
              { title: 'Easy returns', description: 'Flexible support for every purchase.', icon: '🔄' }
            ].map((item) => (
              <div 
                key={item.title} 
                className="rounded-3xl bg-[#fdfaf4] p-8 border border-[#edd7ba] transition-all hover:shadow-lg hover:-translate-y-1 group"
              >
                <div className="text-2xl mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                {/* Title ko Brown shade diya hai jo brand theme hai */}
                <h2 className="text-xl font-bold text-[#A68966]">{item.title}</h2>
                <p className="mt-3 text-slate-600 leading-relaxed text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}