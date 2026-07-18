"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCartContext } from '@/hooks/useCart';
import { 
  Truck, ShieldCheck, Clock, Gift, 
  MessageSquareHeart, Box, Palette, Flame, Heart, ArrowLeft
} from 'lucide-react';

const DEFAULT_IMAGE = '/images/gifting-bg.png';

function getProductImage(product) {
  return product?.image || product?.imgSrc || product?.imageUrl || DEFAULT_IMAGE;
}

export default function ProductDetailClient({ product }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist } = useCartContext();
  
  // State for image gallery and countdown
  const [selectedMainImage, setSelectedMainImage] = useState(getProductImage(product));
  const [timeLeft, setTimeLeft] = useState("02h 45m");
  
  // Check if product is in wishlist using Firestore ID
  const isWishlisted = wishlist.some((item) => item.id === product?.id);

  // Sync selected image if product changes
  useEffect(() => {
    setSelectedMainImage(getProductImage(product));
  }, [product]);

  const handleBuyNow = () => {
    if (!product) return;
    addToCart({ ...product, selectedImage: selectedMainImage });
    router.push('/checkout');
  };

  // Fallback for gallery if additional images aren't in DB yet
  const productImages = (product?.images?.length ? product.images : [getProductImage(product)])
    .filter(Boolean);

  if (!product) return null;

  return (
    <div className="min-h-screen bg-[#fdfaf4] py-12 px-6 lg:px-8 relative isolate">
      {/* Background Decor */}
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#A68966] to-[#edd7ba] opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>

      <div className="container mx-auto max-w-[1400px]">
        <Link href="/shop" className="flex items-center gap-2 text-sm font-semibold text-[#A68966] hover:text-[#8e7456] transition-colors mb-8 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to collection
        </Link>

        {/* --- MAIN PRODUCT LAYOUT --- */}
        <div className="grid gap-12 md:grid-cols-[1.4fr_1.6fr] bg-white rounded-[2.5rem] p-8 shadow-soft border border-slate-100 overflow-hidden isolate">
          
          {/* GALLERY SECTION */}
          <div className="w-full flex flex-col md:flex-row gap-4">
            <div className="flex md:flex-col flex-row order-2 md:order-1 gap-3 overflow-x-auto md:overflow-visible scrollbar-hide">
              {productImages.map((img, index) => (
                <button 
                  key={index}
                  onClick={() => setSelectedMainImage(img)}
                  className={`relative h-20 w-20 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all duration-300 ${selectedMainImage === img ? 'border-[#A68966] shadow-md scale-105' : 'border-slate-50 hover:border-slate-200'}`}
                >
                  <img src={img} alt={`Thumb ${index + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <div className="flex-grow order-1 md:order-2 relative h-[400px] md:h-[600px] rounded-[1.75rem] bg-[#fcf9f2] border border-slate-50 p-2 flex items-center justify-center overflow-hidden z-10 shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMainImage}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 h-full w-full"
                >
                  <img src={selectedMainImage} alt={product.name} className="h-full w-full object-cover rounded-[1.5rem]" />
                </motion.div>
              </AnimatePresence>
              
              <button 
                onClick={() => toggleWishlist(product)} 
                className={`absolute top-5 right-5 p-3.5 rounded-2xl transition-all z-20 shadow-lg ${isWishlisted ? 'bg-pink-100 text-pink-600' : 'bg-white/90 backdrop-blur-sm text-slate-400 hover:text-pink-500'}`}
              >
                <Heart size={22} fill={isWishlisted ? "currentColor" : "none"} />
              </button>

              <div className="absolute bottom-6 right-6 z-30">
                 <button className="bg-white/95 backdrop-blur-xl px-5 py-3 rounded-2xl shadow-lg border border-white/50 flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-900 transition-transform active:scale-95">
                    <Box size={18} className="text-[#A68966]" /> View in AR
                 </button>
              </div>
            </div>
          </div>

          {/* CONTENT SECTION */}
          <div className="w-full space-y-7 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <span className="rounded-full bg-[#A68966]/10 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#A68966]">
                  {product.category || 'Curated Gift'}
                </span>
                <span className="rounded-full bg-slate-50 px-3 py-1.5 text-xs text-slate-600 font-bold">4.9 ★ (Local Favorite)</span>
              </div>
              <div className="flex items-center gap-1 text-orange-600 font-black text-[10px] uppercase tracking-tighter">
                <Flame size={14} className="animate-bounce" /> High Demand
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight leading-tight">{product.name}</h1>
            
            <div className="space-y-4">
              <p className="max-w-lg text-lg text-slate-500 leading-relaxed font-medium">
                {product.description || product.desc || "A beautifully crafted gift item perfect for making memories. Hand-selected for quality and style."}
              </p>
              <div className="flex flex-wrap gap-2">
                {['Premium Packaging', 'Hand-Checked', 'Luxury Finish', 'Gift Ready'].map((item) => (
                  <span key={item} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-500">
                    + {item}
                  </span>
                ))}
              </div>
            </div>
            
            {/* PRICE & STOCK */}
            <div className="flex flex-col gap-5 border-b border-slate-100 pb-8">
              <div className="flex items-baseline gap-6">
                <span className="text-5xl font-black text-slate-900 tracking-tighter">₹{product.price}</span>
                <span className="text-base text-slate-400 line-through font-medium">
                  ₹{(Number(product.price) * 1.25).toFixed(0)}
                </span>
                <span className="text-sm font-black text-green-600 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-lg border border-green-100">Ready to Ship</span>
              </div>
              
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '70%' }} className="bg-orange-500 h-full" />
              </div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Limited slots available for today's delivery</p>
            </div>

            {/* CUSTOMIZATION */}
            <div className="space-y-6">
               <h4 className="text-sm font-black uppercase tracking-widest text-slate-900 flex items-center gap-2"><Palette size={18} className="text-[#A68966]" /> Personalization</h4>
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Ribbon Color</label>
                    <div className="flex gap-2">
                       {['#A68966', '#C41E3A', '#2E5A31'].map(c => (
                         <button key={c} className="h-8 w-8 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-100" style={{backgroundColor: c}} />
                       ))}
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase">Package Style</label>
                    <select className="w-full bg-slate-50 border-none rounded-xl px-4 py-2.5 text-xs font-bold ring-1 ring-slate-100 outline-none focus:ring-[#A68966]">
                      <option>Signature Box</option>
                      <option>Eco-Friendly</option>
                    </select>
                 </div>
               </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <button 
                onClick={() => addToCart(product)} 
                className="rounded-2xl border-2 border-slate-200 py-5 text-sm font-black text-slate-900 hover:bg-slate-50 transition-all uppercase tracking-widest active:scale-95"
              >
                Add to cart
              </button>
              <button 
                onClick={handleBuyNow} 
                className="rounded-2xl bg-[#A68966] py-5 text-sm font-black text-white shadow-xl shadow-[#A68966]/20 hover:bg-[#8e7456] transition-all uppercase tracking-widest active:scale-95"
              >
                Buy Now →
              </button>
            </div>

            {/* GIFT NOTE BOX */}
            <div className="rounded-3xl bg-[#fdfaf4] p-6 border border-[#A68966]/20 shadow-sm">
              <h4 className="flex items-center gap-3 text-sm font-bold text-slate-900 mb-4">
                <MessageSquareHeart size={20} className="text-[#A68966]" /> Handwritten Gift Message
              </h4>
              <textarea 
                placeholder="Share your message (Optional - printed on a luxury card)..." 
                className="w-full rounded-2xl border-none bg-white p-5 text-sm text-slate-800 outline-none ring-1 ring-slate-100 focus:ring-2 focus:ring-[#A68966]/20" 
                rows="3" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- SERVICE SECTION --- */}
      <motion.section variants={fadeInUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="container mx-auto max-w-[1400px] mt-24 pb-12">
        <div className="bg-[#f9f7f2] rounded-[3rem] p-8 md:p-12 border border-white shadow-soft relative overflow-hidden">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-10">
              <div className="flex items-center gap-5">
                <div className="bg-[#A68966] p-4 rounded-2xl text-white shadow-xl"><Gift size={32} /></div>
                <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Gift Service Details</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { title: "Premium Wrap", desc: "Satin ribbons & silk paper", icon: Gift },
                  { title: "Safe Arrival", desc: "Tested protective packaging", icon: ShieldCheck },
                  { title: "Instant Help", desc: "24/7 dedicated support", icon: Clock },
                  { title: "Fast Delivery", desc: "Optimized logistics network", icon: Truck }
                ].map((item, i) => (
                  <motion.div whileHover={{ y: -5 }} key={i} className="p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm transition-all group">
                    <item.icon className="text-[#A68966] mb-4 group-hover:scale-110 transition-transform" size={28} />
                    <h5 className="text-base font-black uppercase tracking-tight text-slate-900">{item.title}</h5>
                    <p className="text-xs text-slate-400 font-bold mt-2">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* ESTIMATED DELIVERY CARD */}
            <div className="rounded-[2.5rem] bg-white p-10 shadow-2xl border border-slate-50 flex flex-col items-center text-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#A68966] text-white px-5 py-2 text-[10px] font-black uppercase tracking-tighter rounded-bl-2xl">Priority</div>
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mb-6 border border-slate-100 shadow-inner">
                 <Clock className="text-[#A68966]" size={36} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Estimated Arrival</h3>
              <p className="mt-4 text-slate-500 leading-relaxed font-medium text-base">
                Order within <span className="text-orange-600 font-black">{timeLeft}</span> for <br/> 
                <span className="text-slate-900 font-bold underline decoration-[#A68966] decoration-4 underline-offset-4">Express Dispatch</span>
              </p>
              <div className="mt-10 pt-8 border-t border-slate-100 flex justify-center gap-10 w-full">
                 <div className="flex flex-col items-center gap-2">
                   <ShieldCheck size={24} className="text-green-600" />
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Secure</span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                   <Truck size={24} className="text-blue-600" />
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tracked</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
