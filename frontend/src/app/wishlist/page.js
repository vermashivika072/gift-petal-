'use client';

import Image from 'next/image';
import { useCartContext } from '@/hooks/useCart';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import Link from 'next/link';
import { Trash2, ShoppingCart, Share2, Clock, X, MessageCircle, Send, Instagram, Ghost, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useCartContext();
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const aiSuggestions = [
    { 
      id: 101, 
      name: "Golden Glow Hamper", 
      price: "1,299", 
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=500", 
      category: "AI Recommended" 
    },
    { 
      id: 102, 
      name: "Velvet Rose Box", 
      price: "899", 
      image: "https://images.unsplash.com/photo-1562619425-c307bb83bc42?q=80&w=500", 
      category: "Trending" 
    },
    { 
        id: 103, 
        name: "Premium Watch Set", 
        price: "2,499", 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500", 
        category: "AI Pick" 
    },
    { 
        id: 104, 
        name: "Customized Photo Frame", 
        price: "599", 
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=500", 
        category: "Bestseller" 
    },
  ];

  const getDeliveryText = (index) => {
    const dates = ["Tomorrow, 11 AM", "In 2 days, by 6 PM", "Friday, Oct 24", "In 3-4 business days"];
    return dates[index % dates.length];
  };

  const handleShare = (platform) => {
    if (!selectedItem) return;
    const shareUrl = `${window.location.origin}/product/${selectedItem.id}`;
    const message = encodeURIComponent(`Check out this beautiful ${selectedItem.name} I found on Gift Petals! 🌸\n\nLink: ${shareUrl}`);
    const platformLinks = {
      whatsapp: `https://wa.me/?text=${message}`,
      telegram: `https://t.me/share/url?url=${shareUrl}&text=${encodeURIComponent(selectedItem.name)}`,
      instagram: `https://www.instagram.com/`, 
      snapchat: `https://www.snapchat.com/scan?attachmentUrl=${shareUrl}`
    };
    window.open(platformLinks[platform], '_blank');
    setIsModalOpen(false);
  };

  if (!isClient) return null;

  return (
    <div className="container mx-auto px-6 py-12 lg:px-8">
      <motion.div 
        variants={fadeInUp} 
        initial="hidden" 
        whileInView="show" 
        viewport={{ once: true, amount: 0.25 }} 
        className="rounded-[2rem] bg-white p-8 shadow-soft md:p-12 border border-slate-100"
      >
        {/* HEADER */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-8">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-[#A68966] font-bold">Wishlist</span>
            <h1 className="mt-3 text-4xl font-semibold text-slate-900">Your Saved Collections</h1>
          </div>
          <div className="flex gap-3">
             <Link href="/shop" className="rounded-full bg-[#f5f5dc] px-6 py-3 text-sm font-bold text-[#A68966] transition hover:bg-[#edd7ba]">
               Continue Shopping
             </Link>
          </div>
        </div>

        {wishlist.length === 0 ? (
          <div className="mt-10">
            <div className="rounded-[2rem] border border-dashed border-slate-200 p-14 text-center bg-white shadow-sm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#fdfaf4] shadow-sm">
                <Sparkles className="text-[#A68966]" size={30} />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Your wishlist is empty</h2>
              <p className="mt-2 text-slate-600 max-w-sm mx-auto">
                Don't know what to pick? Our AI assistant can help you find the perfect gift.
              </p>
              <Link href="/shop" className="mt-6 inline-block rounded-full bg-[#A68966] px-8 py-3 text-sm font-bold text-white shadow-md hover:bg-[#8e7456]">
                Explore AI Recommendations
              </Link>
            </div>

            <div className="mt-12">
              <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Sparkles size={20} className="text-[#A68966]" /> Trending right now
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {aiSuggestions.map((item) => (
                  /* --- FIX: Wrapped in Link for dynamic navigation --- */
                  <Link 
                    key={item.id} 
                    href={`/product/${item.id}`} 
                    className="group relative rounded-[1.5rem] bg-white border border-slate-100 p-3 shadow-sm transition-all hover:shadow-md block cursor-pointer"
                  >
                    <div className="relative h-40 w-full overflow-hidden rounded-[1rem]">
                      <Image 
                        src={item.image} 
                        alt={item.name} 
                        fill 
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500" 
                      />
                    </div>
                    <div className="mt-3 px-1">
                      <p className="text-[9px] font-bold text-[#A68966] uppercase tracking-tighter">{item.category}</p>
                      <h4 className="font-semibold text-slate-900 truncate">{item.name}</h4>
                      <p className="text-xs text-slate-500 font-bold">₹{item.price}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* --- WISHLIST ITEMS GRID --- */
          <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {wishlist.map((item, index) => (
              <div key={item.id} className="relative rounded-[2.5rem] border border-slate-100 bg-white p-4 transition-all hover:shadow-lg group">
                <div className="relative h-72 w-full overflow-hidden rounded-[2rem]">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    priority={index < 3} 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <button onClick={(e) => { e.preventDefault(); toggleWishlist(item); }} className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-lg opacity-0 group-hover:opacity-100 z-10">
                    <Trash2 size={20} />
                  </button>
                </div>
                <div className="mt-6 px-2">
                  <div className="flex justify-between items-start">
                    <div>
                        <p className="text-[10px] font-bold text-[#A68966] uppercase tracking-widest">{item.category}</p>
                        <h2 className="text-xl font-bold text-slate-900 mt-1">{item.name}</h2>
                    </div>
                    <div className="text-right">
                        <span className="text-2xl font-bold text-slate-900">₹{item.price}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-slate-500 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <Clock size={14} className="text-[#A68966]" />
                    <span>Expected: <span className="font-bold text-slate-700">{getDeliveryText(index)}</span></span>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <button onClick={() => addToCart(item)} className="flex-1 flex items-center justify-center gap-3 rounded-2xl bg-[#A68966] py-4 text-sm font-bold text-white transition hover:bg-[#8e7456] shadow-md z-10">
                      <ShoppingCart size={18} /> Move to Bag
                    </button>
                    <button onClick={() => { setSelectedItem(item); setIsModalOpen(true); }} className="flex items-center justify-center w-14 rounded-2xl bg-white border border-slate-200 text-slate-400 hover:text-[#A68966] transition shadow-sm z-10">
                        <Share2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* SHARE MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }} className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] bg-white p-8 shadow-2xl border border-slate-100">
              <button onClick={() => setIsModalOpen(false)} className="absolute right-6 top-6 text-slate-400 hover:text-slate-900 transition-colors">
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Share this gift</h3>
              <p className="text-sm text-slate-500 mb-8 font-medium">Spread the joy with your friends & family</p>
              
              <div className="grid grid-cols-2 gap-4">
                <button onClick={() => handleShare('whatsapp')} className="flex flex-col items-center gap-3 rounded-3xl bg-[#f0fdf4] p-5 text-[#16a34a] hover:bg-[#dcfce7] transition-all group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:scale-110 transition-transform"><MessageCircle size={28} /></div>
                  <span className="text-xs font-bold uppercase tracking-wider">WhatsApp</span>
                </button>
                <button onClick={() => handleShare('telegram')} className="flex flex-col items-center gap-3 rounded-3xl bg-[#f0f9ff] p-5 text-[#0284c7] hover:bg-[#e0f2fe] transition-all group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:scale-110 transition-transform"><Send size={28} /></div>
                  <span className="text-xs font-bold uppercase tracking-wider">Telegram</span>
                </button>
                <button onClick={() => handleShare('instagram')} className="flex flex-col items-center gap-3 rounded-3xl bg-[#fdf2f8] p-5 text-[#db2777] hover:bg-[#fce7f3] transition-all group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:scale-110 transition-transform"><Instagram size={28} /></div>
                  <span className="text-xs font-bold uppercase tracking-wider">Instagram</span>
                </button>
                <button onClick={() => handleShare('snapchat')} className="flex flex-col items-center gap-3 rounded-3xl bg-[#fffbeb] p-5 text-[#d97706] hover:bg-[#fef3c7] transition-all group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm group-hover:scale-110 transition-transform"><Ghost size={28} /></div>
                  <span className="text-xs font-bold uppercase tracking-wider">Snapchat</span>
                </button>
              </div>

              <div className="mt-8 flex items-center gap-3 bg-slate-50 p-2 rounded-2xl border border-slate-100">
                <div className="flex-1 truncate text-[10px] text-slate-400 font-mono px-2">
                  {`${window.location.origin}/product/${selectedItem?.id}`}
                </div>
                <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/product/${selectedItem?.id}`); alert('Link Copied!'); }} className="bg-slate-900 text-white text-[10px] font-bold px-4 py-2 rounded-xl hover:bg-slate-800 transition">
                  COPY
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}