'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ScanSearch, ShieldCheck } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import GiftFinder from '@/components/GiftFinder';
import { fadeInUp, staggerContainer, scaleIn } from '@/animations/animations';
import { API_URL, getCurrentUser } from '@/lib/auth';

const ARViewer = dynamic(() => import('@/components/ARViewer'), {
  ssr: false,
  loading: () => <div className="h-[420px] flex items-center justify-center bg-slate-50 animate-pulse rounded-2xl">Loading 3D Experience...</div>,
});

const categoryOptions = [
  { value: 'All', label: 'All' },
  { value: 'flowers', label: 'Flowers' },
  { value: 'hampers', label: 'Gift Hampers' },
  { value: 'chocolates', label: 'Chocolates' },
  { value: 'candles', label: 'Candles' },
  { value: 'soft_toys', label: 'Soft Toys' },
  { value: 'personalized', label: 'Personalized' },
  { value: 'trophies', label: 'Trophies' },
  { value: 'other', label: 'Other' },
];

function normalizeCategory(category = '') {
  return category.toLowerCase().trim().replace(/[\s-]+/g, '_');
}

function getProductImage(product) {
  return product.image || product.imgSrc || product.imageUrl || '/images/gifting-bg.png';
}

function getIosSource(product = {}) {
  return product.iosSrc || product.iosModel || product.usdzUrl || product.usdz || '';
}

export default function ShopPage() {
  const router = useRouter();
  const [dbProducts, setDbProducts] = useState([]);
  const [giftFinderState, setGiftFinderState] = useState(null);
  const [finderOpen, setFinderOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(5000);
  const [activeARModel, setActiveARModel] = useState(null);
  const [checkingArAccess, setCheckingArAccess] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load products');
        return res.json();
      })
      .then((data) => setDbProducts(Array.isArray(data) ? data : []))
      .catch((err) => console.error(err));
  }, []);

  const displayedProducts = giftFinderState?.results || dbProducts;

  const filteredProducts = useMemo(() => {
    return displayedProducts.filter((product) => {
      const name = product.name || '';
      const description = product.description || product.desc || '';
      const matchSearch = `${name} ${description}`.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || normalizeCategory(product.category) === category;
      const matchPrice = Number(product.price) <= Number(priceRange);
      return matchSearch && matchCat && matchPrice;
    });
  }, [displayedProducts, search, category, priceRange]);

  const launchArExperience = async (product) => {
    setCheckingArAccess(true);

    try {
      const user = await getCurrentUser();
      if (!user) {
        toast.error('Please sign in before opening the AR preview.');
        router.push('/login?redirect=/shop');
        return;
      }

      setActiveARModel(product);
    } catch (error) {
      toast.error('We could not verify your session for AR preview.');
      router.push('/login?redirect=/shop');
    } finally {
      setCheckingArAccess(false);
    }
  };

  const clearFinderResults = () => {
    setGiftFinderState(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2D241E]">
      <div className="container mx-auto px-6 py-10">
        <header className="mb-12 text-center">
          <motion.div variants={fadeInUp} initial="hidden" animate="show">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100 mb-4">
              <Sparkles size={14} className="text-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Curated for You</span>
            </div>
            <h1 className="text-5xl font-serif font-medium mb-4">The Gift Vault</h1>
            <p className="text-slate-500 max-w-lg mx-auto">Handpicked treasures for life&apos;s most beautiful moments.</p>
          </motion.div>
        </header>

        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="lg:w-64 space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-50">Collections</h3>
              <div className="space-y-2">
                {categoryOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setCategory(option.value)}
                    className={`block w-full text-left px-4 py-2 rounded-xl text-sm transition-all ${
                      category === option.value ? 'bg-[#16253E] text-white' : 'hover:bg-white'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-[2.5rem] bg-[#F3EEE7] border border-[#E8E1D7] shadow-sm">
              <span className="text-[10px] font-black text-[#8C7355] uppercase tracking-[0.2em] mb-2 block">
                Gift Assistant
              </span>
              <h4 className="font-serif text-xl text-[#3D2C1E] leading-tight mb-4">
                Need a <span className="italic">Suggestion?</span>
              </h4>
              <GiftFinder
                products={dbProducts}
                onOpenChange={setFinderOpen}
                onFind={(nextState) => setGiftFinderState(nextState)}
              />

              {giftFinderState && (
                <button
                  onClick={clearFinderResults}
                  className="mt-4 text-[10px] font-bold uppercase text-[#8C7355] hover:underline"
                >
                  View All Products
                </button>
              )}
            </div>

            <div className="pt-8 border-t border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4 opacity-50">Price Filter</h3>
              <input
                type="range"
                min="100"
                max="5000"
                value={priceRange}
                onChange={(event) => setPriceRange(Number(event.target.value))}
                className="w-full accent-[#16253E]"
              />
              <div className="flex justify-between mt-2 text-[10px] font-bold">
                <span>Rs. 100</span>
                <span>Rs. {Number(priceRange).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="mb-8">
              <SearchBar value={search} onChange={setSearch} placeholder="Search the collection..." />
            </div>

            <AnimatePresence>
              {giftFinderState && (
                <motion.div
                  key="finder-summary"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="mb-6 rounded-[2rem] border border-[#e7dbc8] bg-[linear-gradient(135deg,#fff8ef_0%,#f7efe4_42%,#f4eadf_100%)] p-6 shadow-sm"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#8b6b40]">
                        <Sparkles size={13} />
                        Sorted Gift Matches
                      </div>
                      <h3 className="mt-3 text-2xl font-serif text-[#2d241e]">
                        Results for &quot;{giftFinderState.query}&quot;
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm text-slate-600">
                        {giftFinderState.analysis.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={clearFinderResults}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d9c8af] bg-white px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#6d5331]"
                    >
                      <X size={14} />
                      View All Products
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-300 ${finderOpen ? 'opacity-40 blur-[1px]' : 'opacity-100'}`}
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={giftFinderState ? `sorted-${product.id}` : product.id}
                    product={product}
                    onARClick={launchArExperience}
                  />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-slate-400 font-serif italic text-lg">
                  {giftFinderState ? 'No close gift matches found for that request.' : 'No treasures found matching your filters.'}
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {activeARModel && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="bg-white w-full max-w-3xl rounded-[2.5rem] p-6 shadow-2xl relative"
            >
              <button
                onClick={() => setActiveARModel(null)}
                className="absolute top-6 right-6 z-10 bg-white/80 p-2 rounded-full hover:bg-white shadow-md"
              >
                <X size={20} />
              </button>

              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-serif text-2xl">{activeARModel.name}</h3>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Authenticated WebXR Preview</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#edf5ef] px-4 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#2f6c43]">
                  <ShieldCheck size={14} />
                  JWT Session Verified
                </div>
              </div>

              <ARViewer
                product={{
                  ...activeARModel,
                  iosSrc: getIosSource(activeARModel),
                }}
                posterUrl={getProductImage(activeARModel)}
                altText={activeARModel.name}
              />

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-xl text-xs text-slate-500">
                  Use the AR button to place this gift at life size. For the best result, point your camera at the floor and walk around the placement area slowly.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e5d9c6] bg-[#fbf6ef] px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-[#6d5331]">
                  <ScanSearch size={14} />
                  1:1 Floor Placement Ready
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {checkingArAccess && (
        <div className="fixed bottom-6 right-6 z-[160] rounded-full bg-[#16253E] px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-white shadow-xl">
          Checking secure AR access...
        </div>
      )}
    </div>
  );
}
