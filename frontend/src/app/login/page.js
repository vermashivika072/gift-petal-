'use client';

import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/animations/animations';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { loginUser } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const redirectParam = searchParams.get('redirect') || '/';
  const redirectTo = redirectParam.startsWith('/') ? redirectParam : `/${redirectParam}`;

  const onSubmit = async (data) => {
    try {
      const user = await loginUser({
        email: data.email,
        password: data.password,
      });

      toast.success(`Welcome back, ${user.name || user.email.split('@')[0]}!`);
      router.push(redirectTo);
    } catch (error) {
      toast.error(error.message || 'Unable to sign in right now.');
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
          className="w-full max-w-xl rounded-[2rem] p-10 shadow-2xl md:p-12 backdrop-blur-md border border-white/20"
        >
          <h1 className="text-4xl font-semibold text-slate-900">Login</h1>
          <p className="mt-3 text-slate-800">Access your gift list, cart, and saved favorites with a fast sign-in.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid gap-5">
            <label className="grid gap-2 text-sm text-slate-900 font-medium">
              Email
              <input
                type="email"
                {...register('email', { required: 'Email is required' })}
                className="rounded-3xl border border-white/30 bg-[#f5f5dc] px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#A68966]"
              />
              {errors.email && <span className="text-xs text-red-600 font-bold px-2">{errors.email.message}</span>}
            </label>

            <label className="grid gap-2 text-sm text-slate-900 font-medium">
              Password
              <input
                type="password"
                {...register('password', { required: 'Password is required' })}
                className="rounded-3xl border border-white/30 bg-[#f5f5dc] px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#A68966]"
              />
              {errors.password && <span className="text-xs text-red-600 font-bold px-2">{errors.password.message}</span>}
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-full bg-[#A68966] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#8e7456] shadow-md disabled:opacity-50"
            >
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-900/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#edd7ba] px-4 text-slate-600 font-bold tracking-wider">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              toast.error('Google sign-in is not connected yet. Use email and password for now.');
            }}
            className="w-full flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-50 border border-white/50 shadow-sm"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="h-5 w-5"
            />
            Sign in with Google
          </button>

          <div className="mt-5 pt-5 border-t border-white/20 text-center">
            <p className="text-sm text-slate-800 font-medium">
              Are you a gift partner?{' '}
              <Link
                href="/vendor/login"
                className="font-bold text-slate-900 hover:text-[#A68966] transition-colors inline-flex items-center gap-1 group"
              >
                Login as Vendor
                <span className="group-hover:translate-x-1 transition-transform">-&gt;</span>
              </Link>
            </p>
          </div>

          <p className="mt-4 text-center text-sm text-slate-900">
            Need an account? <Link href="/signup" className="font-bold underline">Sign up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
