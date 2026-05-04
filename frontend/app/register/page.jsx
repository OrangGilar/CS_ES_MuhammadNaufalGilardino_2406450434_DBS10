'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/api';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = { ...form };
      if (!payload.phone) delete payload.phone;
      await api.post('/user/register', payload);
      setSuccess(true);
      setTimeout(() => router.push('/login'), 1500);
    } catch (err) {
      if (!err.response) {
        setError('Cannot reach the server. Make sure the backend is running on port 3000.');
      } else {
        const msg =
          err.response.data?.errors?.[0]?.msg ||
          err.response.data?.message ||
          'Registration failed. Please try again.';
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    'w-full px-3 py-2 bg-off-white border border-frost-border rounded-input text-[16px] leading-[1.6] text-midnight-ink placeholder-subtle-ash focus:outline-none focus:border-ocean-blue focus:ring-1 focus:ring-ocean-blue transition-colors duration-150';
  const labelClass =
    'block text-[13px] font-semibold leading-[1.4] text-midnight-ink mb-2';

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12">
      <div className="w-full max-w-[440px]">

        <h1 className="text-[36px] font-extrabold leading-[1.2] text-midnight-ink">
          Create account
        </h1>
        <p className="mt-3 text-[16px] leading-[1.6] text-charcoal-text">
          Join Dinosaurus to start shopping.
        </p>

        {error && (
          <p className="mt-6 text-[14px] leading-[1.4] text-[#c0392b]">
            {error}
          </p>
        )}
        {success && (
          <p className="mt-6 text-[14px] leading-[1.4] text-[#27ae60]">
            Account created. Redirecting to sign in…
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Full name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Alice"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                required
                placeholder="alice123"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Email</label>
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
            <label className={labelClass}>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••••"
              className={inputClass}
            />
            <p className="mt-2 text-[13px] leading-[1.4] text-subtle-ash">
              10+ characters, with uppercase, number, and special character.
            </p>
          </div>

          <div>
            <label className={labelClass}>
              Phone{' '}
              <span className="font-normal text-subtle-ash">— optional</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+628123456789"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="mt-1 w-full py-[7px] px-[17px] bg-action-blue hover:bg-ocean-blue focus:outline-none focus:ring-2 focus:ring-ocean-blue focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed text-off-white text-[15px] font-semibold leading-[1.3] rounded-input transition-colors duration-150"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </button>

        </form>

        <p className="mt-8 text-[14px] leading-[1.4] text-storm-gray">
          Already have an account?{' '}
          <Link
            href="/login"
            className="text-ocean-blue hover:text-sky-blue font-semibold transition-colors duration-150"
          >
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}
