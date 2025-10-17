'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { toast } from 'react-toastify';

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
  firstClassPrice: number;
  secondClassPrice: number;
  thirdClassPrice: number;
  availableSeatsFirst: number;
  availableSeatsSecond: number;
  availableSeatsThird: number;
}

export default function BookPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tripId = searchParams.get('tripId');

  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    seats: 1,
    travelClass: 'THIRD' as 'FIRST' | 'SECOND' | 'THIRD',
  });

  useEffect(() => {
    if (tripId) {
      fetchTrip();
    }
  }, [tripId]);

  const fetchTrip = async () => {
    try {
      const response = await fetch(`/api/trips/${tripId}`);
      const data = await response.json();
      setTrip(data.trip);
    } catch (error) {
      console.error('Error fetching trip:', error);
      toast.error('Failed to load trip details');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!trip) {
      toast.error('Trip not found');
      return;
    }

    // Check seat availability based on selected class
    let availableSeats = 0;
    switch (formData.travelClass) {
      case 'FIRST':
        availableSeats = trip.availableSeatsFirst;
        break;
      case 'SECOND':
        availableSeats = trip.availableSeatsSecond;
        break;
      case 'THIRD':
        availableSeats = trip.availableSeatsThird;
        break;
    }

    if (availableSeats < formData.seats) {
      toast.error(`Not enough ${formData.travelClass.toLowerCase()} class seats available. Only ${availableSeats} seats remaining.`);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tripId,
          ...formData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create booking');
      }

      // Redirect to payment page
      router.push(`/payment?bookingId=${data.booking.id}&paymentUrl=${encodeURIComponent(data.paymentUrl)}`);
    } catch (error: any) {
      console.error('Error creating booking:', error);
      toast.error(error.message || 'Failed to create booking');
    } finally {
      setSubmitting(false);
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

  const getPricePerSeat = () => {
    if (!trip) return 0;
    switch (formData.travelClass) {
      case 'FIRST':
        return trip.firstClassPrice;
      case 'SECOND':
        return trip.secondClassPrice;
      case 'THIRD':
        return trip.thirdClassPrice;
      default:
        return 0;
    }
  };

  const getAvailableSeats = () => {
    if (!trip) return 0;
    switch (formData.travelClass) {
      case 'FIRST':
        return trip.availableSeatsFirst;
      case 'SECOND':
        return trip.availableSeatsSecond;
      case 'THIRD':
        return trip.availableSeatsThird;
      default:
        return 0;
    }
  };

  const totalAmount = getPricePerSeat() * formData.seats;

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-lekx-light flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-lekx-gold"></div>
            <p className="mt-4 text-lekx-dark/70">Loading trip details...</p>
          </div>
        </div>
      </>
    );
  }

  if (!trip) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-lekx-light flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-lekx-dark/70">Trip not found</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-lekx-light py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-lekx-dark mb-8">
            Book Your Trip
          </h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Trip Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-lekx-dark mb-4">
                Trip Details
              </h2>
              <div className="space-y-3">
                <div>
                  <span className="font-semibold text-lekx-dark">Route:</span>{' '}
                  <span className="text-lekx-dark/70">{trip.route}</span>
                </div>
                <div>
                  <span className="font-semibold text-lekx-dark">Departure:</span>{' '}
                  <span className="text-lekx-dark/70">{trip.departure}</span>
                </div>
                <div>
                  <span className="font-semibold text-lekx-dark">Destination:</span>{' '}
                  <span className="text-lekx-dark/70">{trip.destination}</span>
                </div>
                <div>
                  <span className="font-semibold text-lekx-dark">Date:</span>{' '}
                  <span className="text-lekx-dark/70">{formatDate(trip.date)}</span>
                </div>
                <div>
                  <span className="font-semibold text-lekx-dark">Time:</span>{' '}
                  <span className="text-lekx-dark/70">{trip.time}</span>
                </div>
                <div className="pt-4 border-t">
                  <span className="font-semibold text-lekx-dark">Selected Class:</span>{' '}
                  <span className="text-lg font-bold text-lekx-gold capitalize">
                    {formData.travelClass.toLowerCase()}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-lekx-dark">Price per Seat:</span>{' '}
                  <span className="text-2xl font-bold text-lekx-gold">
                    {formatPrice(getPricePerSeat())}
                  </span>
                </div>
                <div>
                  <span className="font-semibold text-lekx-dark">Available Seats:</span>{' '}
                  <span className="text-lekx-dark/70">{getAvailableSeats()} remaining</span>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-lekx-dark mb-4">
                Select Travel Class
              </h2>
              
              {/* Class Selection */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, travelClass: 'FIRST' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.travelClass === 'FIRST'
                      ? 'border-lekx-gold bg-lekx-gold/10'
                      : 'border-gray-200 hover:border-lekx-gold/50'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-sm font-semibold text-lekx-dark">1st Class</div>
                    <div className="text-lg font-bold text-lekx-gold mt-1">
                      {formatPrice(trip.firstClassPrice)}
                    </div>
                    <div className="text-xs text-lekx-dark/70 mt-1">
                      {trip.availableSeatsFirst} seats
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, travelClass: 'SECOND' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.travelClass === 'SECOND'
                      ? 'border-lekx-gold bg-lekx-gold/10'
                      : 'border-gray-200 hover:border-lekx-gold/50'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-sm font-semibold text-lekx-dark">2nd Class</div>
                    <div className="text-lg font-bold text-lekx-gold mt-1">
                      {formatPrice(trip.secondClassPrice)}
                    </div>
                    <div className="text-xs text-lekx-dark/70 mt-1">
                      {trip.availableSeatsSecond} seats
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, travelClass: 'THIRD' })}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    formData.travelClass === 'THIRD'
                      ? 'border-lekx-gold bg-lekx-gold/10'
                      : 'border-gray-200 hover:border-lekx-gold/50'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-sm font-semibold text-lekx-dark">3rd Class</div>
                    <div className="text-lg font-bold text-lekx-gold mt-1">
                      {formatPrice(trip.thirdClassPrice)}
                    </div>
                    <div className="text-xs text-lekx-dark/70 mt-1">
                      {trip.availableSeatsThird} seats
                    </div>
                  </div>
                </button>
              </div>

              <h3 className="text-lg font-semibold text-lekx-dark mb-4">
                Passenger Information
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) =>
                      setFormData({ ...formData, customerName: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.customerEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, customerEmail: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.customerPhone}
                    onChange={(e) =>
                      setFormData({ ...formData, customerPhone: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                    placeholder="+243 XXX XXX XXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-lekx-dark mb-2">
                    Number of Seats *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    max={getAvailableSeats()}
                    value={formData.seats}
                    onChange={(e) =>
                      setFormData({ ...formData, seats: parseInt(e.target.value) })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lekx-gold focus:border-transparent"
                  />
                  <p className="text-xs text-lekx-dark/60 mt-1">
                    Maximum {getAvailableSeats()} seats available
                  </p>
                </div>

                <div className="pt-4 border-t">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-lekx-dark/70">Price per seat:</span>
                      <span className="text-lekx-dark font-semibold">
                        {formatPrice(getPricePerSeat())}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-lekx-dark/70">Number of seats:</span>
                      <span className="text-lekx-dark font-semibold">
                        {formData.seats}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-lekx-dark font-semibold text-lg">Total Amount:</span>
                      <span className="text-2xl font-bold text-lekx-gold">
                        {formatPrice(totalAmount)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting || getAvailableSeats() < formData.seats}
                    className="w-full bg-lekx-gold text-white py-3 rounded-lg font-semibold hover:bg-lekx-orange transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Processing...' : 'Proceed to Payment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

