'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, X } from 'lucide-react';

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleGiftIdeas = () => {
    router.push('/shop');
    setOpen(false);
  };

  const handleBestsellers = () => {
    router.push('/shop');
    setOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[320px] rounded-[2rem] bg-[#f8efe3] p-5 shadow-soft ring-1 ring-[#7b3f00]/20">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7b3f00] text-sm font-bold text-white shadow-md">N</div>
              <div>
                <p className="font-semibold text-[#4b2b12]">Niaa • Gift Assistant</p>
                <p className="text-xs text-[#7b3f00]">Quick gift help and recommendations.</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-full p-2 text-[#7b3f00] transition hover:bg-[#f1e2d0]">
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 rounded-[1.75rem] bg-[#f4e3d2] p-4 text-sm text-[#5d3a1f]">
            <p>Hi! I’m Niaa, your gift assistant. Ask me for product suggestions, gift categories, or shopping help.</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={handleGiftIdeas} className="rounded-full bg-[#7b3f00] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#8b4513]">Gift ideas</button>
            <button onClick={handleBestsellers} className="rounded-full bg-[#e7d3c2] px-4 py-2 text-sm text-[#5d3a1f] transition hover:bg-[#f4e3d2]">Shop bestsellers</button>
          </div>
        </div>
      )}

      <button onClick={() => setOpen(!open)} className="inline-flex items-center gap-3 rounded-full bg-[#7b3f00] px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-[#8b4513]">
        <MessageCircle size={18} />
        {open ? 'Close assistant' : 'AI Gift Helper'}
      </button>
    </div>
  );
}
