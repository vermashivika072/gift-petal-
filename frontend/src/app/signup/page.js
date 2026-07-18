'use client';

import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { registerUser } from '@/lib/auth';

export default function SignupPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();
  const password = watch('password', '');

  const onSubmit = async (data) => {
    try {
      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      toast.success('Account created. You are now signed in.');
      router.push('/');
    } catch (error) {
      toast.error(error.message || 'Unable to create your account right now.');
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden isolate">
      <div className="absolute inset-0 -z-10 h-full w-full">
        <img
          src="/images/gifting-bg.png"
          alt="Background"
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center' }}
          onError={(event) => {
            event.target.src = 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070';
          }}
        />
        <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px]"></div>
      </div>

      <div className="container mx-auto px-6 py-12 lg:px-8 relative z-10 flex justify-center">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          style={{ backgroundColor: '#edd7ba' }}
          className="mx-auto w-full max-w-xl rounded-[2rem] p-10 shadow-2xl md:p-12 backdrop-blur-md border border-white/20"
        >
          <h1 className="text-4xl font-semibold text-slate-900">Create account</h1>
          <p className="mt-3 text-slate-800">Start building your wishlist, browsing gifts, and saving favorite moments.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid gap-5">
            <label className="grid gap-2 text-sm text-slate-900 font-medium">
              Name
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                className="rounded-3xl border border-white/30 bg-[#f5f5dc] px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#A68966]"
              />
              {errors.name && <span className="text-sm text-red-600 font-bold">{errors.name.message}</span>}
            </label>

            <label className="grid gap-2 text-sm text-slate-900 font-medium">
              Email
              <input
                type="email"
                {...register('email', { required: 'Email is required' })}
                className="rounded-3xl border border-white/30 bg-[#f5f5dc] px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#A68966]"
              />
              {errors.email && <span className="text-sm text-red-600 font-bold">{errors.email.message}</span>}
            </label>

            <label className="grid gap-2 text-sm text-slate-900 font-medium">
              Password
              <input
                type="password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Minimum 6 characters' },
                })}
                className="rounded-3xl border border-white/30 bg-[#f5f5dc] px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#A68966]"
              />
              {errors.password && <span className="text-sm text-red-600 font-bold">{errors.password.message}</span>}
            </label>

            <label className="grid gap-2 text-sm text-slate-900 font-medium">
              Confirm Password
              <input
                type="password"
                {...register('confirmPassword', {
                  required: 'Confirm your password',
                  validate: (value) => value === password || 'Passwords do not match',
                })}
                className="rounded-3xl border border-white/30 bg-[#f5f5dc] px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#A68966]"
              />
              {errors.confirmPassword && <span className="text-sm text-red-600 font-bold">{errors.confirmPassword.message}</span>}
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#A68966] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#8e7456] shadow-md disabled:opacity-70"
            >
              {isSubmitting ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-900 font-medium">
            Already registered? <Link href="/login" className="font-bold underline">Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
