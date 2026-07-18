'use client';

export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className="w-full rounded-3xl border border-slate-200 bg-brand-light px-5 py-4 text-slate-900 outline-none transition focus:border-brand-DEFAULT"
    />
  );
}
