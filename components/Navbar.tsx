'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="text-2xl">⛵</div>
            <div>
              <div className="text-xl font-bold text-lekx-gold">LEKX</div>
              <div className="text-xs text-lekx-dark/70 hidden sm:block">Water Transport</div>
            </div>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              href="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/')
                  ? 'bg-lekx-gold text-white shadow-md'
                  : 'text-lekx-dark hover:bg-gray-100 hover:text-lekx-gold'
              }`}
            >
              🏠 Home
            </Link>
            <Link
              href="/trips"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/trips')
                  ? 'bg-lekx-gold text-white shadow-md'
                  : 'text-lekx-dark hover:bg-gray-100 hover:text-lekx-gold'
              }`}
            >
              🚢 Find Trips
            </Link>
            <Link
              href="/scan"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/scan')
                  ? 'bg-lekx-gold text-white shadow-md'
                  : 'text-lekx-dark hover:bg-gray-100 hover:text-lekx-gold'
              }`}
            >
              📱 Scan Ticket
            </Link>
            <Link
              href="/admin/login"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/admin/login')
                  ? 'bg-lekx-gold text-white shadow-md'
                  : 'text-lekx-dark/60 hover:bg-gray-100 hover:text-lekx-dark text-xs'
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

