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
      
      <main className="min-h-screen bg-lekx-light py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-lekx-dark mb-8">
            Available Trips
          </h1>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-lekx-dark mb-4">
              Filter Trips
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-lekx-dark mb-2">
                  Departure
                </label>
                <select
                  value={filters.departure}
                  onChange={(e) => setFilters({ ...filters, departure: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                >
                  <option value="">All Departures</option>
                  <option value="Uvira">Uvira</option>
                  <option value="Bukavu">Bukavu</option>
                  <option value="Kalemie">Kalemie</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-lekx-dark mb-2">
                  Destination
                </label>
                <select
                  value={filters.destination}
                  onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                >
                  <option value="">All Destinations</option>
                  <option value="Uvira">Uvira</option>
                  <option value="Bukavu">Bukavu</option>
                  <option value="Kalemie">Kalemie</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-lekx-dark mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={filters.date}
                  onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Trips List */}
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-lekx-gold"></div>
              <p className="mt-4 text-lekx-dark/70">Loading trips...</p>
            </div>
          ) : trips.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-xl text-lekx-dark/70">
                No trips available for the selected filters
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h2 className="text-2xl font-bold text-lekx-dark">
                          {trip.route}
                        </h2>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          trip.availableSeats > 10
                            ? 'bg-green-100 text-green-800'
                            : trip.availableSeats > 0
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {trip.availableSeats} seats left
                        </span>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4 text-lekx-dark/70 mb-4">
                        <div>
                          <span className="font-semibold">Departure:</span>{' '}
                          {trip.departure}
                        </div>
                        <div>
                          <span className="font-semibold">Destination:</span>{' '}
                          {trip.destination}
                        </div>
                        <div>
                          <span className="font-semibold">Date & Time:</span>{' '}
                          {formatDate(trip.date)} at {trip.time}
                        </div>
                      </div>
                      {/* Class Pricing */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-lekx-light p-3 rounded-lg text-center">
                          <div className="text-xs text-lekx-dark/70 mb-1">1st Class</div>
                          <div className="text-lg font-bold text-lekx-gold">
                            {formatPrice(trip.firstClassPrice)}
                          </div>
                          <div className="text-xs text-lekx-dark/60">
                            {trip.availableSeatsFirst} seats
                          </div>
                        </div>
                        <div className="bg-lekx-light p-3 rounded-lg text-center">
                          <div className="text-xs text-lekx-dark/70 mb-1">2nd Class</div>
                          <div className="text-lg font-bold text-lekx-gold">
                            {formatPrice(trip.secondClassPrice)}
                          </div>
                          <div className="text-xs text-lekx-dark/60">
                            {trip.availableSeatsSecond} seats
                          </div>
                        </div>
                        <div className="bg-lekx-light p-3 rounded-lg text-center">
                          <div className="text-xs text-lekx-dark/70 mb-1">3rd Class</div>
                          <div className="text-lg font-bold text-lekx-gold">
                            {formatPrice(trip.thirdClassPrice)}
                          </div>
                          <div className="text-xs text-lekx-dark/60">
                            {trip.availableSeatsThird} seats
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 md:mt-0 md:ml-6 text-center">
                      <Link
                        href={`/book?tripId=${trip.id}`}
                        className={`inline-block px-6 py-3 rounded-lg font-semibold transition-colors ${
                          trip.availableSeats > 0
                            ? 'bg-lekx-gold text-white hover:bg-lekx-orange'
                            : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                        }`}
                        onClick={(e) => {
                          if (trip.availableSeats === 0) {
                            e.preventDefault();
                          }
                        }}
                      >
                        {trip.availableSeats > 0 ? 'Book Now' : 'Sold Out'}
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

