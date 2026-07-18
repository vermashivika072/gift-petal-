'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Mic, MicOff, Search, Wand2, Languages, Loader2 } from 'lucide-react';
import { scaleIn } from '@/animations/animations';
import useVoiceSearch from '@/hooks/useVoiceSearch';

const querySuggestions = [
  'Birthday ke liye kuch special dikhao',
  'Best plants for terrace',
  'Anniversary gifts under 1500',
  'Corporate gifting for clients',
];

const categoryIntentMap = {
  flowers: ['flower', 'bouquet', 'rose', 'floral', 'phool', 'gajra'],
  hampers: ['hamper', 'basket', 'combo', 'gift box', 'curated box'],
  chocolates: ['chocolate', 'cocoa', 'sweet', 'truffle'],
  candles: ['candle', 'aroma', 'scent', 'fragrance'],
  soft_toys: ['soft toy', 'teddy', 'plush', 'stuffed'],
  personalized: ['personalized', 'custom', 'name', 'engraved', 'photo frame'],
  trophies: ['trophy', 'award', 'memento'],
  plants: ['plant', 'tree', 'terrace', 'garden', 'balcony', 'pot', 'lemon', 'bonsai'],
};

const occasionIntentMap = {
  birthday: ['birthday', 'bday', 'janamdin'],
  anniversary: ['anniversary', 'shaadi', 'wedding'],
  valentine: ['valentine', 'romantic', 'partner'],
  corporate: ['corporate', 'office', 'client', 'employee', 'team'],
  mothers_day: ['mother', 'mom', 'maa'],
  raksha_bandhan: ['rakhi', 'raksha bandhan', 'brother', 'sister'],
};

function normalizeText(value = '') {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getBudgetRange(query) {
  const normalized = normalizeText(query);
  const numbers = normalized.match(/\d+/g)?.map(Number) || [];

  if (normalized.includes('under') || normalized.includes('below') || normalized.includes('kam')) {
    return { min: 0, max: numbers[0] || 1000, label: `Under Rs. ${numbers[0] || 1000}` };
  }

  if (normalized.includes('premium') || normalized.includes('luxury') || normalized.includes('high end')) {
    return { min: 1500, max: Infinity, label: 'Premium' };
  }

  if (numbers.length >= 2) {
    return { min: Math.min(...numbers), max: Math.max(...numbers), label: `Rs. ${Math.min(...numbers)} - Rs. ${Math.max(...numbers)}` };
  }

  if (numbers.length === 1) {
    const amount = numbers[0];
    if (amount <= 700) return { min: 0, max: amount, label: `Under Rs. ${amount}` };
    return { min: Math.max(amount - 500, 0), max: amount + 500, label: `Around Rs. ${amount}` };
  }

  return { min: 0, max: Infinity, label: 'Any budget' };
}

function detectIntents(query) {
  const normalized = normalizeText(query);
  const tokens = normalized.split(' ').filter(Boolean);

  const categories = Object.entries(categoryIntentMap)
    .filter(([, keywords]) => keywords.some((keyword) => normalized.includes(keyword)))
    .map(([category]) => category);

  const occasions = Object.entries(occasionIntentMap)
    .filter(([, keywords]) => keywords.some((keyword) => normalized.includes(keyword)))
    .map(([occasion]) => occasion);

  const tone = normalized.includes('special') || normalized.includes('premium') || normalized.includes('amazing')
    ? 'premium'
    : normalized.includes('simple') || normalized.includes('budget')
      ? 'budget'
      : 'balanced';

  return {
    normalized,
    tokens,
    categories,
    occasions,
    budget: getBudgetRange(normalized),
    tone,
  };
}

function productSearchText(product) {
  return normalizeText([
    product.name,
    product.description,
    product.desc,
    product.category,
    product.occasion,
    product.care,
    ...(Array.isArray(product.tags) ? product.tags : []),
  ].filter(Boolean).join(' '));
}

function scoreProduct(product, intents) {
  const searchText = productSearchText(product);
  const price = Number(product.price) || 0;
  let score = 0;

  if (intents.categories.some((category) => searchText.includes(category.replace(/_/g, ' ')))) {
    score += 40;
  }

  if (intents.occasions.some((occasion) => searchText.includes(occasion.replace(/_/g, ' ')))) {
    score += 30;
  }

  intents.tokens.forEach((token) => {
    if (token.length > 2 && searchText.includes(token)) {
      score += 6;
    }
  });

  if (price >= intents.budget.min && price <= intents.budget.max) {
    score += 24;
  } else if (Number.isFinite(intents.budget.max)) {
    const gap = Math.min(Math.abs(price - intents.budget.max), 800);
    score += Math.max(0, 12 - Math.round(gap / 100));
  }

  if (intents.tone === 'premium' && price >= 1200) score += 10;
  if (intents.tone === 'budget' && price <= 800) score += 10;

  return score;
}

function getMinimumScore(intents) {
  if (intents.categories.length || intents.occasions.length) {
    return 24;
  }

  if (intents.tokens.length >= 3) {
    return 18;
  }

  return 12;
}

function buildSummary(intents) {
  const categoryText = intents.categories.length
    ? intents.categories.map((item) => item.replace(/_/g, ' ')).join(', ')
    : 'open category';

  const occasionText = intents.occasions.length
    ? intents.occasions.map((item) => item.replace(/_/g, ' ')).join(', ')
    : 'all occasions';

  return `Mapped to ${categoryText}, ${occasionText}, ${intents.budget.label.toLowerCase()}, ${intents.tone} mood.`;
}

export default function GiftFinder({ products = [], onFind, onOpenChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const voiceSearch = useVoiceSearch({
    onResult: (nextTranscript, meta) => {
      setQuery(nextTranscript);

      if (meta.isFinal && nextTranscript.trim()) {
        void handleAnalyze(nextTranscript);
      }
    },
  });

  const quickInsights = useMemo(() => {
    if (!analysis) return [];

    return [
      analysis.intents.categories.length ? `Categories: ${analysis.intents.categories.join(', ')}` : 'Category: adaptive',
      analysis.intents.occasions.length ? `Occasions: ${analysis.intents.occasions.join(', ')}` : 'Occasions: flexible',
      `Budget: ${analysis.intents.budget.label}`,
      `Mood: ${analysis.intents.tone}`,
    ];
  }, [analysis]);

  const toggleOpen = (nextState) => {
    setIsOpen(nextState);
    onOpenChange?.(nextState);
  };

  const runSearch = (rawQuery) => {
    const intents = detectIntents(rawQuery);
    const minimumScore = getMinimumScore(intents);
    const scoredProducts = products
      .map((product) => ({ product, score: scoreProduct(product, intents) }))
      .filter(({ score }) => score >= minimumScore)
      .sort((left, right) => right.score - left.score);

    const rankedResults = scoredProducts.length > 0
      ? scoredProducts.slice(0, 8).map(({ product }) => product)
      : [];

    return {
      intents,
      results: rankedResults,
      summary: buildSummary(intents),
    };
  };

  const handleAnalyze = async (input = query) => {
    const trimmedQuery = input.trim();
    if (!trimmedQuery) return;

    setIsAnalyzing(true);

    await new Promise((resolve) => setTimeout(resolve, 650));

    const nextAnalysis = runSearch(trimmedQuery);
    setAnalysis(nextAnalysis);
    onFind?.({
      query: trimmedQuery,
      results: nextAnalysis.results,
      analysis: nextAnalysis,
    });

    setIsAnalyzing(false);
    toggleOpen(false);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => toggleOpen(true)}
        className="w-full flex items-center justify-center gap-3 bg-[#16253E] text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg mb-4"
      >
        <Sparkles size={16} className="text-amber-400" />
        Find the Perfect Gift
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="show"
              exit="hidden"
              className="bg-white w-full max-w-2xl rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden"
            >
              {!isAnalyzing && (
                <button onClick={() => toggleOpen(false)} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900">
                  <X size={20} />
                </button>
              )}

              {isAnalyzing ? (
                <div className="py-12 text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
                    className="w-16 h-16 bg-[#FAF9F6] rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-100"
                  >
                    <Loader2 size={32} className="text-[#16253E]" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-900">Understanding your gifting intent...</h3>
                  <p className="text-slate-500 mt-2 text-sm">Matching bilingual voice cues, budget hints, and gifting context.</p>
                </div>
              ) : (
                <div>
                  <div className="mb-7">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#f5efe5] px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#8b6b40]">
                      <Languages size={14} />
                      Hindi + Hinglish Voice Finder
                    </div>
                    <h2 className="mt-4 text-3xl font-bold text-slate-900">Tell me the vibe, not just the filter.</h2>
                    <p className="mt-2 text-sm text-slate-500">
                      Try phrases like &quot;Birthday ke liye kuch special dikhao&quot; or &quot;Best plants for terrace&quot;.
                    </p>
                  </div>

                  <div className="rounded-[2rem] border border-[#eadfcd] bg-[#fcfaf6] p-4">
                    <div className="flex flex-col gap-3 md:flex-row">
                      <div className="relative flex-1">
                        <Search className="absolute left-4 top-4 text-slate-400" size={18} />
                        <textarea
                          rows={3}
                          value={query}
                          onChange={(event) => setQuery(event.target.value)}
                          placeholder="Describe the gift moment in your own words..."
                          className="min-h-[110px] w-full rounded-[1.5rem] border border-white bg-white pl-11 pr-4 pt-3.5 pb-3 text-sm text-slate-700 outline-none focus:border-[#dcc6a2] focus:ring-2 focus:ring-[#dcc6a2]/40 resize-none"
                        />
                      </div>

                      <div className="flex flex-col gap-3 md:w-[180px]">
                        <button
                          type="button"
                          onClick={() => voiceSearch.startListening(voiceSearch.language === 'en-IN' ? 'hi-IN' : 'en-IN')}
                          disabled={!voiceSearch.isSupported}
                          className="flex h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#16253E] px-4 text-xs font-black uppercase tracking-[0.16em] text-white disabled:opacity-50"
                        >
                          {voiceSearch.isListening ? <MicOff size={16} /> : <Mic size={16} />}
                          {voiceSearch.isListening ? 'Listening' : 'Voice Search'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAnalyze()}
                          className="flex h-[52px] items-center justify-center gap-2 rounded-2xl border border-[#dcc6a2] bg-[#f9f2e8] px-4 text-xs font-black uppercase tracking-[0.16em] text-[#6d5331]"
                        >
                          <Wand2 size={16} />
                          Analyze Query
                        </button>
                        <div className="rounded-2xl bg-white px-4 py-3 text-[11px] text-slate-500 border border-[#f0e6d8]">
                          Active mic: <span className="font-bold text-slate-700">{voiceSearch.language === 'hi-IN' ? 'Hindi' : 'Indian English'}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {querySuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => {
                            setQuery(suggestion);
                            void handleAnalyze(suggestion);
                          }}
                          className="rounded-full border border-[#eadfcd] bg-white px-3 py-2 text-[11px] font-semibold text-slate-600 transition hover:border-[#16253E] hover:text-[#16253E]"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>

                  {analysis && (
                    <div className="mt-6 rounded-[2rem] bg-[#16253E] px-5 py-4 text-white">
                      <p className="text-sm font-semibold">{analysis.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {quickInsights.map((item) => (
                          <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-white/80">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
