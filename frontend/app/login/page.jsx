'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.payload.token);
      localStorage.setItem('user', JSON.stringify(res.data.payload.user));
      router.push('/items');
    } catch (err) {
      if (!err.response) {
        setError('Cannot reach the server. Make sure the backend is running on port 3000.');
      } else {
        setError(err.response.data?.message || 'Invalid email or password.');
      }
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full px-3 py-2 bg-off-white border border-frost-border rounded-input text-[16px] leading-[1.6] text-midnight-ink placeholder-subtle-ash focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue transition-colors duration-150';

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-[360px]">

        <h1 className="text-[36px] font-extrabold leading-[1.2] text-midnight-ink">
          Sign in
        </h1>
        <p className="mt-3 text-[16px] leading-[1.6] text-charcoal-text">
          Welcome back to Dinosaurus.
        </p>

        {error && (
          <p className="mt-6 text-[14px] leading-[1.4] text-[#c0392b]">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label className="block text-[13px] font-semibold leading-[1.4] text-midnight-ink mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold leading-[1.4] text-midnight-ink mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••••"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-1 w-full py-[7px] px-[17px] bg-action-blue hover:bg-ocean-blue focus:outline-none focus:ring-2 focus:ring-ocean-blue focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-off-white text-[15px] font-semibold leading-[1.3] rounded-input transition-colors duration-150"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-8 text-[14px] leading-[1.4] text-storm-gray">
          No account?{' '}
          <Link
            href="/register"
            className="text-ocean-blue hover:text-sky-blue font-semibold transition-colors duration-150"
          >
            Create one
          </Link>
        </p>

      </div>
    </div>
  );
}
