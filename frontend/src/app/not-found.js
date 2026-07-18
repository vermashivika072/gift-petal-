import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="text-7xl font-extrabold text-brand-DEFAULT">404</span>
      <h1 className="mt-4 text-3xl font-semibold text-slate-900">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you are looking for doesn’t exist or has been moved. Let’s take you back to the gift shop.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-brand-DEFAULT px-6 py-3 text-white shadow-soft transition hover:bg-pink-600">Return home</Link>
    </div>
  );
}
