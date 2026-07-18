'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/Hero';
import CategoryCard from '@/components/CategoryCard';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';
import { categories } from '@/data/products'; // Keep categories for the UI
import { fadeInUp, staggerContainer } from '@/animations/animations';
import { API_URL } from '@/lib/auth';

export default function HomePage() {
  const [dbProducts, setDbProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from your Node.js backend
  useEffect(() => {
    async function fetchLiveProducts() {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const data = await response.json();
        setDbProducts(data);
      } catch (error) {
        console.error("Connection to backend failed:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchLiveProducts();
  }, []);

  // Show the latest 6 products added by the vendor
  const featured = dbProducts.slice(0, 6);

  return (
    <div className="container mx-auto px-6 py-8 lg:px-8">
      <Hero onFindGifts={(results) => console.log("AI Recommendations:", results)} />

      <section className="mt-16">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-sm uppercase tracking-[0.3em] text-brand-DEFAULT">Explore Gifts</span>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">Shop gift collections.</h2>
          </div>
        </div>

        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>
      </section>

      <section className="mt-20">
        <h3 className="text-2xl font-semibold text-slate-900">Live Collection (Added by Vendors)</h3>
        
        {loading ? (
          <div className="mt-8 text-center p-10 border-2 border-dashed rounded-3xl">
            <p className="animate-pulse">Fetching premium gifts from database...</p>
          </div>
        ) : (
          <motion.div variants={fadeInUp} initial="hidden" whileInView="show" className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </section>
      
      {/* ... Rest of your static sections (Why Gift Petals, etc.) */}
    </div>
  );
}
