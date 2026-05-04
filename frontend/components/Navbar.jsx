'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, [pathname]);

  function handleLogout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  }

  return (
    <nav className="bg-off-white border-b border-frost-border sticky top-0 z-50">
      <div className="max-w-page mx-auto px-6 h-12 flex items-center justify-between">

        <Link
          href="/items"
          className="text-[15px] font-bold text-midnight-ink tracking-tight"
        >
          Dinosaurus
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/items"
            className={`text-[15px] font-semibold leading-[1.3] transition-colors duration-150 ${
              pathname === '/items'
                ? 'text-ocean-blue'
                : 'text-storm-gray hover:text-midnight-ink'
            }`}
          >
            Shop
          </Link>

          {user ? (
            <>
              <span className="text-[15px] text-charcoal-text">
                {user.name ?? user.username}
              </span>
              <button
                onClick={handleLogout}
                className="text-[15px] font-semibold text-storm-gray hover:text-midnight-ink transition-colors duration-150"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`text-[15px] font-semibold leading-[1.3] transition-colors duration-150 ${
                  pathname === '/login'
                    ? 'text-ocean-blue'
                    : 'text-storm-gray hover:text-midnight-ink'
                }`}
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="text-[15px] font-semibold text-off-white bg-action-blue hover:bg-ocean-blue transition-colors duration-150 rounded-input px-[17px] py-[7px] leading-[1.3]"
              >
                Register
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  );
}
