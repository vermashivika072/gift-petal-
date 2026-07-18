import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="flex items-center gap-3 text-xl font-semibold text-slate-900">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-3xl bg-brand-DEFAULT text-white">G</span>
              Gift Petals
            </div>
            <p className="mt-4 max-w-xl text-slate-600">A modern gift shop interface designed for memorable celebrations, thoughtful gifting, and joyful experiences.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-slate-500">Shop</h3>
              <div className="mt-4 space-y-3 text-slate-700">
                <Link href="/shop" className="block hover:text-slate-900">All products</Link>
                <Link href="/cart" className="block hover:text-slate-900">Cart</Link>
                <Link href="/wishlist" className="block hover:text-slate-900">Wishlist</Link>
              </div>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-slate-500">Support</h3>
              <div className="mt-4 space-y-3 text-slate-700">
                <Link href="/about" className="block hover:text-slate-900">About us</Link>
                <Link href="/contact" className="block hover:text-slate-900">Contact</Link>
                <Link href="/login" className="block hover:text-slate-900">Login</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">Made with <Heart className="inline-block h-4 w-4 text-brand-DEFAULT" /> for thoughtful gifting.</div>
      </div>
    </footer>
  );
}
