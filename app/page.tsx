'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  const [stats, setStats] = useState({
    totalTrips: 0,
    activeRoutes: 0,
    customersServed: 0,
  });

  useEffect(() => {
    // Fetch stats (mock data for now)
    setStats({
      totalTrips: 12,
      activeRoutes: 2,
      customersServed: 1500,
    });
  }, []);

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-lekx-gold via-lekx-orange to-lekx-gold py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Welcome to LEKX
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
              Your trusted water transport service connecting Uvira, Bukavu, and Kalemie
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/trips"
                className="bg-white text-lekx-dark px-8 py-4 rounded-lg font-semibold hover:bg-lekx-light transition-colors shadow-lg"
              >
                Book Your Trip
              </Link>
              <Link
                href="/scan"
                className="bg-lekx-dark text-white px-8 py-4 rounded-lg font-semibold hover:bg-lekx-dark/90 transition-colors shadow-lg"
              >
                Scan Ticket
              </Link>
            </div>
          </div>
        </section>

        {/* Routes Section */}
        <section className="py-16 bg-lekx-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-lekx-dark mb-12">
              Our Routes
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-lekx-dark">
                    Uvira ↔ Bukavu
                  </h3>
                  <span className="text-lekx-gold text-4xl">⛵</span>
                </div>
                <p className="text-lekx-dark/70 mb-4">
                  Daily departures connecting two major cities on Lake Tanganyika
                </p>
                <div className="mb-4">
                  <div className="text-sm text-lekx-dark/60 mb-2">Duration: ~2 hours</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-lekx-light p-2 rounded text-center">
                      <div className="font-semibold text-lekx-dark">1st Class</div>
                      <div className="text-lekx-gold font-bold">$35</div>
                    </div>
                    <div className="bg-lekx-light p-2 rounded text-center">
                      <div className="font-semibold text-lekx-dark">2nd Class</div>
                      <div className="text-lekx-gold font-bold">$30</div>
                    </div>
                    <div className="bg-lekx-light p-2 rounded text-center">
                      <div className="font-semibold text-lekx-dark">3rd Class</div>
                      <div className="text-lekx-gold font-bold">$20</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-lekx-dark">
                    Bukavu ↔ Kalemie
                  </h3>
                  <span className="text-lekx-gold text-4xl">⛵</span>
                </div>
                <p className="text-lekx-dark/70 mb-4">
                  Regular service to Kalemie with comfortable boats
                </p>
                <div className="mb-4">
                  <div className="text-sm text-lekx-dark/60 mb-2">Duration: ~4 hours</div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-lekx-light p-2 rounded text-center">
                      <div className="font-semibold text-lekx-dark">1st Class</div>
                      <div className="text-lekx-gold font-bold">$35</div>
                    </div>
                    <div className="bg-lekx-light p-2 rounded text-center">
                      <div className="font-semibold text-lekx-dark">2nd Class</div>
                      <div className="text-lekx-gold font-bold">$30</div>
                    </div>
                    <div className="bg-lekx-light p-2 rounded text-center">
                      <div className="font-semibold text-lekx-dark">3rd Class</div>
                      <div className="text-lekx-gold font-bold">$20</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-lekx-gold mb-2">
                  {stats.totalTrips}+
                </div>
                <div className="text-lekx-dark/70">Daily Trips</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-lekx-gold mb-2">
                  {stats.activeRoutes}
                </div>
                <div className="text-lekx-dark/70">Active Routes</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-lekx-gold mb-2">
                  {stats.customersServed}+
                </div>
                <div className="text-lekx-dark/70">Happy Customers</div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-lekx-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-lekx-dark mb-12">
              Why Choose LEKX?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🎫</div>
                <h3 className="text-xl font-semibold text-lekx-dark mb-2">
                  Digital Tickets
                </h3>
                <p className="text-lekx-dark/70">
                  Get instant digital tickets with QR codes for easy boarding
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">💳</div>
                <h3 className="text-xl font-semibold text-lekx-dark mb-2">
                  Secure Payment
                </h3>
                <p className="text-lekx-dark/70">
                  Pay securely online with Flutterwave payment gateway
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⏰</div>
                <h3 className="text-xl font-semibold text-lekx-dark mb-2">
                  Real-time Updates
                </h3>
                <p className="text-lekx-dark/70">
                  Get instant updates on seat availability and trip status
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-lekx-gold to-lekx-orange">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Book Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Browse available trips and reserve your seat today
            </p>
            <Link
              href="/trips"
              className="inline-block bg-white text-lekx-dark px-8 py-4 rounded-lg font-semibold hover:bg-lekx-light transition-colors shadow-lg"
            >
              View Available Trips
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-lekx-dark text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lekx-gold font-bold text-xl mb-2">LEKX</p>
          <p className="text-white/70">
            © {new Date().getFullYear()} LEKX Water Transport. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

