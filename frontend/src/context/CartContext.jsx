'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { products as availableProducts } from '@/data/products';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [theme, setTheme] = useState('light');
  
  // Hydration error se bachne ke liye naya state
  const [mounted, setMounted] = useState(false);

  // Sirf pehli baar load hone par localStorage se data uthayenge
  useEffect(() => {
    const savedCart = localStorage.getItem('gift-petals-cart');
    const savedWishlist = localStorage.getItem('gift-petals-wishlist');
    const savedTheme = localStorage.getItem('gift-petals-theme');

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedTheme) setTheme(savedTheme);
    
    setMounted(true); // Component ab browser mein mount ho chuka hai
  }, []);

  // Data save karne ka logic
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('gift-petals-cart', JSON.stringify(cart));
      localStorage.setItem('gift-petals-wishlist', JSON.stringify(wishlist));
      localStorage.setItem('gift-petals-theme', theme);
      document.documentElement.classList.toggle('dark', theme === 'dark');
    }
  }, [cart, wishlist, theme, mounted]);

  // --- BAAKI FUNCTIONS SAME RAHENGE ---
  const addToCart = (product) => {
    setCart((items) => {
      const exists = items.find((item) => item.id === product.id);
      if (exists) return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...items, { ...product, quantity: 1 }];
    });
    toast.success(`${product.name} added to cart`);
  };

  const toggleWishlist = (product) => {
    setWishlist((items) => {
      const exists = items.some((item) => item.id === product.id);
      if (exists) {
        toast('Removed from wishlist', { icon: '💔' });
        return items.filter((item) => item.id !== product.id);
      }
      toast.success('Saved to wishlist');
      return [...items, product];
    });
  };

  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id));
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((items) => items.map((item) => item.id === id ? { ...item, quantity } : item));
  };
  const clearCart = () => setCart([]);
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const wishlistCount = wishlist.length;
  const categories = useMemo(() => Array.from(new Set(availableProducts.map((product) => product.category))), []);
  const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

  // Jab tak component mount na ho, kuch render mat karo ya loading dikhao
  // Isse hydration error kabhi nahi aayega
  if (!mounted) return null;

  return (
    <CartContext.Provider value={{ cart, wishlist, theme, addToCart, removeFromCart, updateQuantity, toggleWishlist, clearCart, cartTotal, cartCount, wishlistCount, categories, toggleTheme }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCartContext must be used within CartProvider');
  return context;
}