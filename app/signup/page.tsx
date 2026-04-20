'use client';

import { useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  async function handleSignup() {
    if (!email || !password) { setError('Please fill in all fields'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    setError('');
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) { setError(error.message); } else { setSuccess('Account created! Check your email to confirm.'); }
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
            Start being<br /><span className="text-[#f5c842]">productive.</span>
          </h1>
          <p className="text-gray-400 text-lg">Join TaskFlow and take control of your day.</p>
        </div>
        <p className="text-gray-600 text-xs">© 2026 TaskFlow</p>
      </div>

      {/* Right Side */}
      <div className="w-1/2 flex flex-col items-center justify-center px-12">
        <div className="w-full max-w-sm">
          <h2 className="text-3xl font-black text-[#1a1a1a] mb-2">Create Account</h2>
          <p className="text-gray-500 mb-8">It's free and takes less than a minute.</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-500 px-4 py-3 rounded-xl text-sm mb-6">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-xl text-sm mb-6">
              {success}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                placeholder="Min. 6 characters"
                className="w-full bg-white border-2 border-black/5 focus:border-[#f5c842] rounded-xl px-4 py-3 text-sm focus:outline-none transition"
              />
            </div>
            <button
              onClick={handleSignup}
              disabled={loading}
              className="w-full py-4 bg-[#1a1a1a] hover:bg-black text-white rounded-2xl font-bold transition shadow-lg hover:-translate-y-0.5 disabled:opacity-50 mt-2"
            >
              {loading ? 'Creating...' : 'Create Account →'}
            </button>
          </div>

          <p className="text-center text-gray-400 mt-6 text-sm">
            Already have an account?{' '}
            <Link href="/login" className="text-[#1a1a1a] font-bold hover:underline">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}