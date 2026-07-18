'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HelpCircle, Heart, Menu, Search, ShoppingBag, User, X, Mic, MicOff, Truck } from 'lucide-react'; // Truck icon add kiya
import { useCartContext } from '@/hooks/useCart';
import HelpModal from './HelpModal';
import { products } from '@/data/products';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const { cartCount, wishlistCount } = useCartContext();

  // Search & Voice States
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredResults, setFilteredResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const results = products.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredResults(results.slice(0, 5));
      setShowResults(true);
    } else {
      setFilteredResults([]);
      setShowResults(false);
    }
  }, [searchQuery]);

  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Browser voice search support nahi karta.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#9d825d]/20 bg-gradient-to-b from-[#b89968] to-[#7a6444] backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-6 py-0.5 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logo1.png" alt="Gift Petals" width={70} height={5} />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {/* ADDED: Track Order Link in Main Nav */}
            <Link href="/track-order" className="flex items-center gap-2 text-sm font-bold text-orange-50 bg-white/10 px-3 py-1.5 rounded-full hover:bg-white/20 transition-all border border-white/10">
              <Truck size={14} />
              <span>Track Order</span>
            </Link>

            {['Shop', 'About', 'Contact'].map((item) => (
              <Link key={item} href={`/${item.toLowerCase()}`} className="text-sm font-medium text-white transition hover:text-orange-100">
                {item}
              </Link>
            ))}
          </nav>

          {/* Search Box */}
          <div className="mx-8 hidden max-w-xs flex-1 lg:block relative">
            <div className="relative group">
              <input
                type="text"
                placeholder={isListening ? "Listening..." : "Search..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full rounded-full border border-white/30 bg-white/10 py-2 pl-10 pr-10 text-sm text-white placeholder:text-white/60 focus:bg-white/20 focus:outline-none transition-all ${isListening ? 'ring-2 ring-orange-400' : ''}`}
              />
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/70" />
              <button 
                onClick={handleVoiceSearch}
                className={`absolute right-3 top-1.5 p-1 rounded-full transition-colors ${isListening ? 'bg-orange-500 text-white animate-pulse' : 'text-white/70 hover:text-white'}`}
              >
                {isListening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
            </div>

            {showResults && (
              <div className="absolute mt-2 w-full rounded-2xl bg-white p-2 shadow-2xl border border-slate-100 overflow-hidden text-slate-900">
                {filteredResults.length > 0 ? (
                  filteredResults.map((product) => (
                    <Link key={product.id} href={`/product/${product.id}`} onClick={() => setShowResults(false)} className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50 transition">
                      <div className="h-10 w-10 relative flex-shrink-0">
                        <Image src={product.image} alt={product.name} fill className="rounded-lg object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold truncate">{product.name}</p>
                        <p className="text-[10px] text-slate-500">₹{product.price}</p>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="p-3 text-center text-xs text-slate-500">No products found.</p>
                )}
              </div>
            )}
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            {/* Help Button */}
            <button onClick={() => setHelpModalOpen(true)} className="rounded-full border border-white/30 bg-white/10 p-3 text-white transition hover:bg-white/20" title="Help">
              <HelpCircle size={16} />
            </button>
            
            <Link href="/login" className="rounded-full border border-white/30 bg-white/10 p-3 text-white transition hover:bg-white/20" title="Login">
              <User size={18} />
            </Link>

            {/* Wishlist Icon */}
            <Link href="/wishlist" className="relative rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20">
              <Heart size={18} />
              {wishlistCount > 0 && <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-semibold text-white">{wishlistCount}</span>}
            </Link>

            {/* Cart Icon */}
            <Link href="/cart" className="relative rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20">
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-orange-500 px-1.5 text-[10px] font-semibold text-white">{cartCount}</span>}
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 p-3 text-white transition hover:bg-white/20 lg:hidden">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t border-[#9d825d]/30 bg-gradient-to-b from-[#9d825d]/95 to-[#7a6444]/95 px-6 py-5 lg:hidden">
            <nav className="space-y-4">
              {/* ADDED: Track Order in Mobile Menu */}
              <Link href="/track-order" onClick={() => setIsOpen(false)} className="flex items-center gap-3 rounded-3xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600">
                <Truck size={18} /> Track Your Order
              </Link>

              {['Shop', 'About', 'Contact', 'Login', 'Signup'].map((item) => (
                <Link key={item} href={`/${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="block rounded-3xl bg-white/10 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/20">
                  {item}
                </Link>
              ))}
            </nav>
            <div className="mt-5 flex items-center justify-between">
              <button onClick={() => setHelpModalOpen(true)} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-3 text-sm text-white transition hover:bg-white/20">
                <HelpCircle size={16} /> Help
              </button>
            </div>
          </div>
        )}
      </header>
      <HelpModal open={helpModalOpen} onClose={() => setHelpModalOpen(false)} />
    </>
  );
}