'use client';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';

export default function ContactPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = (data) => {
    toast.success('Message sent successfully');
    console.log('Contact form submission:', data);
  };

  return (
    <div className="container mx-auto px-6 py-12 lg:px-8">
      <motion.div variants={fadeInUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }} className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] bg-white p-10 shadow-soft border border-slate-100">
          <span className="inline-flex rounded-full bg-brand-soft px-4 py-1 text-xs uppercase tracking-[0.2em] text-slate-800">Get in touch</span>
          <h1 className="mt-6 text-4xl font-semibold text-slate-900">Send a message to our gift experts.</h1>
          <p className="mt-4 max-w-2xl text-slate-600">Have a custom order request or question about gift delivery? Fill out the form and we’ll respond quickly.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid gap-6">
            <label className="grid gap-2 text-sm text-slate-700">
              Name
              <input type="text" {...register('name', { required: 'Please enter your name' })} className="rounded-3xl border border-slate-200 bg-brand-light px-4 py-3 text-slate-900 outline-none transition focus:border-[#A68966]" />
              {errors.name && <span className="text-sm text-red-500">{errors.name.message}</span>}
            </label>

            <label className="grid gap-2 text-sm text-slate-700">
              Email
              <input type="email" {...register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' } })} className="rounded-3xl border border-slate-200 bg-brand-light px-4 py-3 text-slate-900 outline-none transition focus:border-[#A68966]" />
              {errors.email && <span className="text-sm text-red-500">{errors.email.message}</span>}
            </label>

            <label className="grid gap-2 text-sm text-slate-700">
              Message
              <textarea rows="5" {...register('message', { required: 'Please enter a message' })} className="rounded-3xl border border-slate-200 bg-brand-light px-4 py-3 text-slate-900 outline-none transition focus:border-[#A68966]" />
              {errors.message && <span className="text-sm text-red-500">{errors.message.message}</span>}
            </label>

            {/* BUTTON UPDATED TO BRAND BROWN COLOR */}
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="inline-flex items-center justify-center rounded-full bg-[#A68966] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#8e7456] shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="rounded-[2rem] bg-gradient-to-br from-brand-soft via-white to-brand-gold p-10 shadow-soft">
          <div className="rounded-[1.75rem] bg-white p-8">
            <h2 className="text-2xl font-semibold text-slate-900">Contact details</h2>
            <p className="mt-4 text-slate-600">Our team is happy to help with gift suggestions, delivery windows, or order updates.</p>
            <div className="mt-8 space-y-5 text-slate-700">
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p>support@giftpetals.com</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p>+1 555 012 345</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Address</p>
                <p>123 Blossom Avenue, Floral City</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}