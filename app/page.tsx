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
        <section className="relative bg-gradient-to-br from-lekx-gold via-lekx-orange to-lekx-gold py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Safe & Reliable
              <br />
              <span className="text-3xl md:text-4xl lg:text-5xl">Water Transport</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Travel between Uvira, Bukavu, and Kalemie with comfort and safety
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Link
                href="/trips"
                className="bg-white text-lekx-dark px-8 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all duration-200 shadow-xl text-lg min-h-[56px] flex items-center justify-center"
              >
                🚢 Book Your Trip
              </Link>
              <Link
                href="/scan"
                className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/30 transition-all duration-200 border border-white/30 text-lg min-h-[56px] flex items-center justify-center"
              >
                📱 Scan Ticket
              </Link>
            </div>
          </div>
        </section>

        {/* Routes Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-lekx-dark mb-4">
                Choose Your Route
              </h2>
              <p className="text-lg text-lekx-dark/70 max-w-2xl mx-auto">
                Two convenient routes connecting you to your destination safely and comfortably
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4">⛵</div>
                  <h3 className="text-2xl font-bold text-lekx-dark mb-2">
                    Uvira ↔ Bukavu
                  </h3>
                  <p className="text-lekx-dark/60 text-sm">
                    Daily service • ~2 hours • Comfortable journey
                  </p>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm font-medium text-lekx-dark">Gold Class</span>
                    <span className="text-lg font-bold text-lekx-gold">$35</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm font-medium text-lekx-dark">Silver Class</span>
                    <span className="text-lg font-bold text-lekx-gold">$30</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm font-medium text-lekx-dark">Economy Class</span>
                    <span className="text-lg font-bold text-lekx-gold">$20</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4">🚢</div>
                  <h3 className="text-2xl font-bold text-lekx-dark mb-2">
                    Bukavu ↔ Kalemie
                  </h3>
                  <p className="text-lekx-dark/60 text-sm">
                    Regular service • ~4 hours • Spacious boats
                  </p>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm font-medium text-lekx-dark">Gold Class</span>
                    <span className="text-lg font-bold text-lekx-gold">$35</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm font-medium text-lekx-dark">Silver Class</span>
                    <span className="text-lg font-bold text-lekx-gold">$30</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-sm font-medium text-lekx-dark">Economy Class</span>
                    <span className="text-lg font-bold text-lekx-gold">$20</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-lekx-dark mb-4">
                Why Choose LEKX?
              </h2>
              <p className="text-lg text-lekx-dark/70 max-w-2xl mx-auto">
                Trusted by thousands of travelers for safe, reliable, and convenient water transport
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-lekx-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎫</span>
                </div>
                <h3 className="text-xl font-bold text-lekx-dark mb-3">
                  Digital Tickets
                </h3>
                <p className="text-lekx-dark/70 leading-relaxed">
                  Get instant digital tickets with QR codes. No need to print - just show your phone
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-lekx-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💳</span>
                </div>
                <h3 className="text-xl font-bold text-lekx-dark mb-3">
                  Secure Payment
                </h3>
                <p className="text-lekx-dark/70 leading-relaxed">
                  Pay safely online with your card or mobile money. Your payment is protected
                </p>
              </div>
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-lekx-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🚢</span>
                </div>
                <h3 className="text-xl font-bold text-lekx-dark mb-3">
                  Safe Travel
                </h3>
                <p className="text-lekx-dark/70 leading-relaxed">
                  Modern, well-maintained boats with experienced captains for your safety
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-lekx-gold mb-2">
                    {stats.totalTrips}+
                  </div>
                  <div className="text-lekx-dark/70 font-medium">Daily Trips</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-lekx-gold mb-2">
                    {stats.activeRoutes}
                  </div>
                  <div className="text-lekx-dark/70 font-medium">Active Routes</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-lekx-gold mb-2">
                    {stats.customersServed}+
                  </div>
                  <div className="text-lekx-dark/70 font-medium">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-lekx-gold via-lekx-orange to-lekx-gold">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Book your trip today and experience safe, comfortable water transport
            </p>
            <Link
              href="/trips"
              className="inline-block bg-white text-lekx-dark px-10 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all duration-200 shadow-xl text-lg min-h-[56px] flex items-center justify-center mx-auto w-fit"
            >
              🚢 Book Now - View Available Trips
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-lekx-dark text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-lekx-gold font-bold text-2xl mb-4">LEKX</div>
            <p className="text-white/70 text-lg mb-4">
              Safe • Reliable • Convenient Water Transport
            </p>
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} LEKX Water Transport. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

