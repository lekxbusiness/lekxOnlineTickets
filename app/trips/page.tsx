'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

interface Trip {
  id: string;
  route: string;
  departure: string;
  destination: string;
  date: string;
  time: string;
  availableSeats: number;
  totalSeats: number;
  price: number;
  status: string;
  firstClassPrice: number;
  secondClassPrice: number;
  thirdClassPrice: number;
  availableSeatsFirst: number;
  availableSeatsSecond: number;
  availableSeatsThird: number;
}

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    departure: '',
    destination: '',
    date: '',
  });

  useEffect(() => {
    fetchTrips();
  }, [filters]);

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.departure) params.append('departure', filters.departure);
      if (filters.destination) params.append('destination', filters.destination);
      if (filters.date) params.append('date', filters.date);

      const response = await fetch(`/api/trips?${params.toString()}`);
      const data = await response.json();
      setTrips(data.trips || []);
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-lekx-dark mb-4">
              Find Your Trip
            </h1>
            <p className="text-lg text-lekx-dark/70 max-w-2xl mx-auto">
              Choose from available boat trips and book your seat in just a few clicks
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
            <h2 className="text-xl font-bold text-lekx-dark mb-6 flex items-center">
              <span className="mr-2">🔍</span>
              Search for your trip
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-lekx-dark mb-3">
                  From (Departure)
                </label>
                <select
                  value={filters.departure}
                  onChange={(e) => setFilters({ ...filters, departure: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
                >
                  <option value="">📍 Select departure city</option>
                  <option value="Uvira">Uvira</option>
                  <option value="Bukavu">Bukavu</option>
                  <option value="Kalemie">Kalemie</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-lekx-dark mb-3">
                  To (Destination)
                </label>
                <select
                  value={filters.destination}
                  onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
                >
                  <option value="">📍 Select destination city</option>
                  <option value="Uvira">Uvira</option>
                  <option value="Bukavu">Bukavu</option>
                  <option value="Kalemie">Kalemie</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-lekx-dark mb-3">
                  Trip Date
                </label>
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
                />
              </div>
            </div>
          </div>

          {/* Trips List */}
          {loading ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-lekx-gold mb-4"></div>
              <p className="text-lg text-lekx-dark/70">Loading available trips...</p>
            </div>
          ) : trips.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-lekx-dark mb-2">No trips found</h3>
              <p className="text-lekx-dark/70 mb-6">
                Try adjusting your search filters or check back later for new trips
              </p>
              <button
                onClick={() => setFilters({ departure: '', destination: '', date: '' })}
                className="bg-lekx-gold text-white px-6 py-3 rounded-xl font-semibold hover:bg-lekx-orange transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="text-4xl">🚢</div>
                        <div>
                          <h2 className="text-2xl font-bold text-lekx-dark mb-1">
                            {trip.route}
                          </h2>
                          <div className="flex items-center gap-4 text-sm text-lekx-dark/70">
                            <span>📍 {trip.departure} → {trip.destination}</span>
                            <span>🕒 {formatDate(trip.date)} at {trip.time}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Class Pricing */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-4 rounded-xl border border-yellow-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-lekx-dark mb-2 flex items-center justify-center">
                              👑 Gold Class
                            </div>
                            <div className="text-2xl font-bold text-lekx-gold mb-1">
                              {formatPrice(trip.firstClassPrice)}
                            </div>
                            <div className="text-xs text-lekx-dark/60">
                              {trip.availableSeatsFirst} seats available
                            </div>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-4 rounded-xl border border-gray-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-lekx-dark mb-2 flex items-center justify-center">
                              🥈 Silver Class
                            </div>
                            <div className="text-2xl font-bold text-lekx-gold mb-1">
                              {formatPrice(trip.secondClassPrice)}
                            </div>
                            <div className="text-xs text-lekx-dark/60">
                              {trip.availableSeatsSecond} seats available
                            </div>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                          <div className="text-center">
                            <div className="text-sm font-bold text-lekx-dark mb-2 flex items-center justify-center">
                              💚 Economy Class
                            </div>
                            <div className="text-2xl font-bold text-lekx-gold mb-1">
                              {formatPrice(trip.thirdClassPrice)}
                            </div>
                            <div className="text-xs text-lekx-dark/60">
                              {trip.availableSeatsThird} seats available
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Available Status */}
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          trip.availableSeats > 10
                            ? 'bg-green-100 text-green-800'
                            : trip.availableSeats > 0
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {trip.availableSeats > 0 ? `✅ ${trip.availableSeats} seats available` : '❌ Trip full'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="lg:ml-6 flex-shrink-0">
                      <Link
                        href={`/book?tripId=${trip.id}`}
                        className={`inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold transition-all duration-200 text-lg min-h-[56px] ${
                          trip.availableSeats > 0
                            ? 'bg-lekx-gold text-white hover:bg-lekx-orange shadow-lg hover:shadow-xl'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                        onClick={(e) => {
                          if (trip.availableSeats === 0) {
                            e.preventDefault();
                          }
                        }}
                      >
                        {trip.availableSeats > 0 ? '🎫 Book This Trip' : '🚫 Sold Out'}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

