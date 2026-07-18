"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, ScanSearch } from 'lucide-react';
import { useCartContext } from '@/hooks/useCart';

const DEFAULT_IMAGE = '/images/gifting-bg.png';

function getProductImage(product) {
  return product.image || product.imgSrc || product.imageUrl || DEFAULT_IMAGE;
}

function getCategoryLabel(category = '') {
  return category.replace(/_/g, ' ') || 'Curated';
}

function hasArAsset(product) {
  return Boolean(
    product?.model3d ||
    product?.modelUrl ||
    product?.glbUrl ||
    product?.iosSrc ||
    product?.iosModel ||
    product?.usdzUrl
  );
}

export default function ProductCard({ product, onARClick }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, wishlist } = useCartContext();

  const price = typeof product.price === 'number' ? product.price : parseFloat(product.price) || 0;
  const productImage = getProductImage(product);
  const description = product.description || product.desc || 'Premium handcrafted gift';
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const canLaunchAr = hasArAsset(product) && typeof onARClick === 'function';

  const handlePurchase = () => {
    localStorage.setItem('cartTotal', price.toString());
    localStorage.setItem('cartItems', JSON.stringify([product.name]));
    router.push(`/product/${product.id}`);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-[2rem] overflow-hidden shadow-[0_12px_35px_rgba(36,24,12,0.06)] hover:shadow-[0_20px_45px_rgba(36,24,12,0.12)] transition-all duration-500 border border-[#f2eadf] flex flex-col h-full relative cursor-pointer"
      onClick={handlePurchase}
    >
      <div className="relative aspect-[5/6] overflow-hidden bg-[#f6f1ea]">
        <img
          src={productImage}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="p-4 xl:p-4 flex flex-col flex-grow">
        <div className="mb-2">
          <span className="inline-flex bg-[#f0ede6] text-[#8b6b40] text-[9px] px-2.5 py-1 rounded-full font-black uppercase tracking-[0.18em]">
            {getCategoryLabel(product.category)}
          </span>
        </div>

        <h5 className="text-[15px] xl:text-base font-bold text-slate-800 leading-snug mb-1.5 group-hover:text-[#A68966] transition-colors line-clamp-2 min-h-[2.75rem]">
          {product.name}
        </h5>

        <p className="text-[11px] text-slate-400 font-medium line-clamp-2 mb-3 min-h-[2rem]">
          {description}
        </p>

        <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-end gap-3">
          <div className="flex flex-col">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.16em]">Price</span>
            <span className="text-lg xl:text-[1.1rem] font-black text-slate-900 tracking-tight">
              Rs. {price.toLocaleString('en-IN')}
            </span>
          </div>

          {canLaunchAr && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onARClick(product);
              }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#d6c0a1] bg-[#fbf6ef] px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-[#6d5331] hover:bg-[#16253E] hover:text-white hover:border-[#16253E] transition-colors"
            >
              <ScanSearch size={14} />
              View AR
            </button>
          )}
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <button
          onClick={(event) => {
            event.stopPropagation();
            addToCart(product);
            localStorage.setItem('cartTotal', price.toString());
            localStorage.setItem('cartItems', JSON.stringify([product.name]));
          }}
          className="pointer-events-auto absolute bottom-[104px] right-3 bg-white p-3 rounded-2xl shadow-lg text-slate-900 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#A68966] hover:text-white active:scale-90 z-30"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={18} strokeWidth={2.4} />
        </button>

        <button
          onClick={(event) => {
            event.stopPropagation();
            toggleWishlist(product);
          }}
          className={`pointer-events-auto absolute top-3 right-3 p-2.5 rounded-full transition-all duration-300 z-30 ${
            isWishlisted ? 'bg-pink-50 text-pink-500' : 'bg-white/90 backdrop-blur-sm text-slate-400 hover:text-pink-500 shadow-sm'
          }`}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={2.5} />
        </button>
      </div>
    </motion.article>
  );
}
