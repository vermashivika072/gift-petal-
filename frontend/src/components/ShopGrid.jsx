'use client';

import { motion } from 'framer-motion';
import GiftFinder from './GiftFinder';
import { fadeInUp, staggerContainer } from '@/animations/animations';

export default function ShopGrid({ products, onFindGifts }) {
  return (
    <section className="px-6 py-12">
      <motion.div 
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
      >
        {/* THE SPECIAL SHOP OPTION BOX */}
        <motion.div 
          variants={fadeInUp}
          className="lg:col-span-1 bg-[#F3EEE7] rounded-[2.5rem] p-10 flex flex-col justify-between items-start relative overflow-hidden min-h-[400px] shadow-sm"
        >
          <div className="z-10">
            <span className="text-[#8C7355] font-black uppercase tracking-[0.3em] text-[10px]">
              Personalized for you
            </span>
            <h2 className="text-4xl font-serif text-[#3D2C1E] mt-4 leading-tight">
              Can't decide? <br />
              <span className="italic">Let AI help.</span>
            </h2>
            <p className="text-[#8C7355] mt-4 text-sm font-medium max-w-[200px]">
              Answer 3 quick questions to find the perfect match.
            </p>
          </div>

          <div className="z-10 mt-8">
            <GiftFinder onFind={onFindGifts} />
          </div>

          {/* Decorative background circle */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#E8E1D7] rounded-full blur-2xl opacity-50" />
        </motion.div>

        {/* REGULAR PRODUCT CARDS */}
        {products.map((product) => (
          <motion.div 
            key={product.id}
            variants={fadeInUp}
            className="group cursor-pointer"
          >
            <div className="aspect-square bg-slate-100 rounded-[2.5rem] overflow-hidden mb-4 relative">
               {/* Replace with your product image component */}
               <img 
                 src={product.image} 
                 alt={product.name}
                 className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
               />
            </div>
            <h3 className="font-serif text-xl text-[#3D2C1E]">{product.name}</h3>
            <p className="text-[#8C7355] font-bold mt-1">₹{product.price}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}