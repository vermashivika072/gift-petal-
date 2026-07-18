'use client';

export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-6">
      <div className="w-full max-w-2xl rounded-[2rem] bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <button onClick={onClose} className="rounded-full bg-brand-light px-4 py-2 text-sm text-slate-700">Close</button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
