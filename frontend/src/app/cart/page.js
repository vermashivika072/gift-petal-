'use client';

import Image from 'next/image';
import { useCartContext } from '@/hooks/useCart';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import { Truck, Gift, ShoppingBag, ArrowRight, Zap, Ticket, PackageCheck, Sparkle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCartContext();
  const router = useRouter();

  // Hackathon Logic: Free Shipping Tracker
  const FREE_SHIPPING_THRESHOLD = 500;
  const shippingProgress = Math.min((cartTotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remainingForFreeShipping = Math.max(FREE_SHIPPING_THRESHOLD - cartTotal, 0);

  return (
    <div className="container mx-auto px-6 py-12 lg:px-8">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="rounded-[2.5rem] bg-white p-8 shadow-soft md:p-12 border border-slate-100">
        
        {/* 1. HEADER SECTION */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-8">
          <div>
            <span className="text-xs font-black uppercase tracking-[0.4em] text-[#A68966]">Your selection</span>
            <h1 className="mt-3 text-4xl font-bold text-slate-900 tracking-tight">Shopping Bag</h1>
          </div>
          <button onClick={clearCart} className="rounded-full bg-slate-50 border border-slate-200 px-6 py-3 text-xs font-bold text-slate-500 transition hover:bg-red-50 hover:text-red-600 hover:border-red-100">Clear cart</button>
        </div>

        {cart.length === 0 ? (
          <div className="mt-12 rounded-[3rem] border-2 border-dashed border-slate-100 p-20 text-center">
            <div className="mx-auto w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
               <ShoppingBag className="text-slate-300" size={32} />
            </div>
            <p className="text-slate-500 font-medium">Your cart is empty. Add a product to start shopping.</p>
            <button onClick={() => router.push('/shop')} className="mt-6 text-[#A68966] font-bold text-sm underline underline-offset-4">Browse Collection</button>
          </div>
        ) : (
          <div className="mt-10 grid gap-8">
            
            {/* 2. PROGRESSIVE REWARDS: FREE SHIPPING TRACKER */}
            <div className="bg-[#fdfaf4] rounded-3xl p-6 border border-[#A68966]/10">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-slate-700 flex items-center gap-2">
                  <Truck size={16} className="text-[#A68966]" /> 
                  {remainingForFreeShipping > 0 
                    ? `Add ₹${remainingForFreeShipping.toFixed(0)} more for FREE shipping!` 
                    : "Yay! You've unlocked FREE shipping!"}
                </p>
                <span className="text-[10px] font-black text-[#A68966] uppercase">{Math.round(shippingProgress)}%</span>
              </div>
              <div className="w-full bg-white h-2 rounded-full overflow-hidden shadow-inner">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: `${shippingProgress}%` }} 
                  className="h-full bg-[#A68966]" 
                />
              </div>
            </div>

            {/* 3. CART ITEMS LIST */}
            <div className="space-y-4">
              {cart.map((item) => (
                <motion.div 
                  layout
                  key={item.id} 
                  className="grid gap-6 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow md:grid-cols-[auto_1fr_auto] md:items-center"
                >
                  <div className="relative h-28 w-28 overflow-hidden rounded-[1.5rem] bg-slate-50 shadow-inner">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{item.name}</h2>
                    <p className="mt-1 text-xs font-black uppercase tracking-widest text-[#A68966]">{item.category}</p>
                    <div className="mt-3 flex items-center gap-4">
                      <div className="flex items-center rounded-xl bg-slate-50 p-1 border border-slate-100">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-lg px-3 py-1 text-slate-600 hover:bg-white transition-colors">−</button>
                        <span className="min-w-[2.5rem] text-center font-bold text-slate-900 text-sm">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-lg px-3 py-1 text-slate-600 hover:bg-white transition-colors">+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-[10px] font-black uppercase text-pink-600 tracking-tighter hover:underline">Remove Item</button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-black text-slate-900 tracking-tighter">₹{(item.price * item.quantity).toFixed(2)}</p>
                    <p className="text-[10px] font-bold text-slate-400">₹{item.price.toFixed(2)} / unit</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* NEW: GIFT WRAPPING OPTION (Hackathon Point) */}
            <div className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-2xl shadow-sm text-[#A68966]"><PackageCheck size={24}/></div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Add Premium Gift Wrap</h4>
                    <p className="text-xs text-slate-500">Luxury paper and a silk ribbon for just ₹99</p>
                  </div>
               </div>
               <button className="px-6 py-2 bg-white border border-slate-200 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#A68966] hover:text-white transition-all shadow-sm">Add</button>
            </div>

            {/* 4. UPSELL RECOMMENDATIONS (Hackathon Special) */}
            <div className="py-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                <Gift size={14} /> Frequently gifted together
              </h3>
              <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {[
                  { name: 'Greeting Card', price: 49, img: '/card.jpg' },
                  { name: 'Silk Ribbon', price: 29, img: '/ribbon.jpg' },
                  { name: 'Extra Sparkle', price: 99, img: '/glitter.jpg' }
                ].map((addon, i) => (
                  <div key={i} className="flex flex-shrink-0 items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 min-w-[200px]">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm overflow-hidden relative">
                       <Sparkle className="absolute top-1 right-1 text-[#A68966]/30" size={8} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-800">{addon.name}</p>
                      <p className="text-[10px] font-black text-[#A68966]">₹{addon.price}</p>
                    </div>
                    <button className="ml-auto text-[#A68966] font-black hover:scale-125 transition-transform">+</button>
                  </div>
                ))}
              </div>
            </div>

            {/* NEW: PROMO CODE SECTION */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-2 bg-slate-50 rounded-[2rem] border border-slate-100">
                <div className="flex items-center gap-3 ml-4">
                   <Ticket size={18} className="text-slate-400" />
                   <input type="text" placeholder="Enter Promo Code" className="bg-transparent border-none text-sm font-bold placeholder:text-slate-300 focus:ring-0 w-32 md:w-auto" />
                </div>
                <button className="w-full md:w-auto px-8 py-3 bg-white rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-md transition-shadow">Apply Coupon</button>
            </div>

            {/* 5. SUMMARY SECTION */}
            <div className="rounded-[2.5rem] bg-slate-900 p-10 text-white relative overflow-hidden isolate shadow-2xl">
              <div className="absolute top-0 right-0 -z-10 opacity-20">
                 <Zap size={200} className="text-white transform translate-x-20 -translate-y-20" />
              </div>
              
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Final Order Total</p>
                    <div className="flex items-baseline gap-3">
                      <p className="text-5xl font-black tracking-tighter">₹{cartTotal.toFixed(2)}</p>
                      <span className="text-green-400 text-[10px] font-black uppercase bg-green-400/10 px-2 py-1 rounded border border-green-400/20">Secure Payment</span>
                    </div>
                  </div>
                  {/* Added a small breakdown */}
                  <div className="flex gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                     <span>Subtotal: ₹{cartTotal}</span>
                     <span>Shipping: FREE</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => router.push('/checkout')}
                  className="group relative inline-flex items-center justify-center gap-3 rounded-2xl bg-[#A68966] px-10 py-5 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-[#8e7456] hover:shadow-[0_0_30px_rgba(166,137,102,0.4)]"
                >
                  Proceed to checkout
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

          </div>
        )}
      </motion.div>
    </div>
  );
}