'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-lekx-gold">
                LEKX
              </span>
              <span className="ml-2 text-sm text-lekx-dark">
                Water Transport
              </span>
            </Link>
          </div>

          <div className="flex items-center space-x-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'text-lekx-gold border-b-2 border-lekx-gold'
                  : 'text-lekx-dark hover:text-lekx-gold'
              }`}
            >
              Home
            </Link>
            <Link
              href="/trips"
              className={`text-sm font-medium transition-colors ${
                isActive('/trips')
                  ? 'text-lekx-gold border-b-2 border-lekx-gold'
                  : 'text-lekx-dark hover:text-lekx-gold'
              }`}
            >
              View Trips
            </Link>
            <Link
              href="/admin/login"
              className={`text-sm font-medium transition-colors ${
                isActive('/admin/login')
                  ? 'text-lekx-gold border-b-2 border-lekx-gold'
                  : 'text-lekx-dark hover:text-lekx-gold'
              }`}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

