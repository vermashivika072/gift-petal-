"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/animations/animations";
import { useState, useEffect } from "react";
import { useParams } from 'next/navigation';
import ProductDetailClient from '@/components/ProductDetailClient';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

export default function ProductPage() {
  const params = useParams(); // Get the ID from the URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchProductDetails() {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        if (!response.ok) throw new Error('Failed to load products');

        const allProducts = await response.json();
        
        // Find the specific product that matches the URL ID
        const foundProduct = allProducts.find((item) => item.id === params.id);

        if (foundProduct) {
          setProduct(foundProduct);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    if (params.id) {
      fetchProductDetails();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg animate-pulse text-[#A68B6A]">Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <p className="text-slate-500 mt-2">The gift you are looking for doesn't exist in our database.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12 lg:px-8">
      <motion.div 
        variants={fadeInUp} 
        initial="hidden" 
        animate="show" // Changed to animate for immediate load
      >
        {/* This component will now receive the REAL database product */}
        <ProductDetailClient product={product} />
      </motion.div>
    </div>
  );
}
