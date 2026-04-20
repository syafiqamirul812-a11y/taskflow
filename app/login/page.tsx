'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleLogin() {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); } else { router.push('/dashboard'); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#f5f4f0] flex">

      {/* Left Side */}
      <div className="w-1/2 bg-[#1a1a1a] text-white flex flex-col justify-between p-12 min-h-screen">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#f5c842] rounded-lg flex items-center justify-center text-black font-black text-sm">T</div>
          <span className="font-black text-lg tracking-tight">TaskFlow</span>
        </Link>
        <div>
          <h1 className="text-5xl font-black leading-tight mb-6">
            Welcome<br /><span className="text-[#f5c842]">back.</span>
          </h1>
          <p className="text-gray-400 text-lg">Your tasks are waiting for you.</p>
        </div>
        <p className="text-gray-600 text-xs">© 2026 TaskFlow</p>
      </div>

      {/* Right Side */}
      <div className="w-1/2 flex flex-col items-center justify-center px-12">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-2">Log In</h2>
          <p className="text-gray-500 mb-8">Enter your credentials to continue.</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-500 px-4 py-3 rounded-xl text-sm mb-6">
              {error}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="you@example.com"
                className="w-full bg-white border-2 border-black/5 focus:border-[#f5c842] rounded-xl px-4 py-3 text-sm focus:outline-none transition"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Your password"
                className="w-full bg-white border-2 border-black/5 focus:border-[#f5c842] rounded-xl px-4 py-3 text-sm focus:outline-none transition"
              />
            </div>
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-4 bg-[#1a1a1a] hover:bg-black text-white rounded-2xl font-bold transition shadow-lg hover:-translate-y-0.5 disabled:opacity-50 mt-2"
            >
              {loading ? 'Logging in...' : 'Log In →'}
            </button>
          </div>

          <p className="text-center text-gray-400 mt-6 text-sm">
            Don't have an account?{' '}
            <Link href="/signup" className="text-[#1a1a1a] font-bold hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}