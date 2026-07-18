'use client';

import { HelpCircle, X } from 'lucide-react';

export default function HelpModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6">
      <div className="w-full max-w-lg rounded-[2rem] bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xl font-semibold text-slate-900">
            <HelpCircle size={24} />
            Help Center
          </div>
          <button onClick={onClose} className="rounded-full bg-brand-light px-4 py-2 text-sm text-slate-700 transition hover:bg-brand-soft">Close</button>
        </div>

        <div className="mt-6 space-y-5 text-slate-600">
          <p>Welcome to Gift Petals help center. Use these tips to find the best gifts faster.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-brand-light p-5">
              <h3 className="font-semibold text-slate-900">Browse categories</h3>
              <p className="mt-2 text-sm">Explore curated collections for birthdays, anniversaries, and celebrations.</p>
            </div>
            <div className="rounded-3xl bg-brand-light p-5">
              <h3 className="font-semibold text-slate-900">Use search</h3>
              <p className="mt-2 text-sm">Search for items by name, category, or occasion to narrow results quickly.</p>
            </div>
            <div className="rounded-3xl bg-brand-light p-5">
              <h3 className="font-semibold text-slate-900">Save favorites</h3>
              <p className="mt-2 text-sm">Add gifts to your wishlist to compare and purchase later.</p>
            </div>
            <div className="rounded-3xl bg-brand-light p-5">
              <h3 className="font-semibold text-slate-900">Manage cart</h3>
              <p className="mt-2 text-sm">Update quantities or remove items directly from the cart page.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
