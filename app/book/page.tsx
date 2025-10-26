'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';

const Navbar = dynamic(() => import('@/components/Navbar'), {
  ssr: false,
  loading: () => <div className="h-16 bg-white shadow-sm" />
});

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
      
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-lekx-dark mb-4">
              Book Your Trip
            </h1>
            <p className="text-lg text-lekx-dark/70 max-w-2xl mx-auto">
              Complete your booking in just a few simple steps
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Trip Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-lekx-dark mb-6 flex items-center">
                <span className="mr-2">🚢</span>
                Trip Details
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-lekx-dark">Route:</span>
                    <span className="text-lekx-dark/70 font-medium">{trip.route}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-lekx-dark">From:</span>
                    <span className="text-lekx-dark/70 font-medium">{trip.departure}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-lekx-dark">To:</span>
                    <span className="text-lekx-dark/70 font-medium">{trip.destination}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lekx-dark">Date & Time:</span>
                    <span className="text-lekx-dark/70 font-medium">
                      {formatDate(trip.date)} at {trip.time}
                    </span>
                  </div>
                </div>
                
                <div className="bg-lekx-gold/10 p-4 rounded-xl border border-lekx-gold/20">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lekx-dark">Selected Class:</span>
                    <span className="text-lg font-bold text-lekx-gold capitalize">
                      {formData.travelClass.toLowerCase()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-lekx-dark">Price per Seat:</span>
                    <span className="text-2xl font-bold text-lekx-gold">
                      {formatPrice(getPricePerSeat())}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-lekx-dark">Available Seats:</span>
                    <span className="text-lekx-dark/70 font-medium">
                      {getAvailableSeats()} remaining
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-lekx-dark mb-6 flex items-center">
                <span className="mr-2">👤</span>
                Passenger Information
              </h2>
              
              {/* Class Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-lekx-dark mb-4">Choose Your Class</h3>
                <div className="grid grid-cols-1 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, travelClass: 'FIRST' })}
                    className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                      formData.travelClass === 'FIRST'
                        ? 'border-lekx-gold bg-gradient-to-r from-yellow-50 to-orange-50 shadow-md'
                        : 'border-gray-200 hover:border-lekx-gold/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-3">👑</span>
                          <div>
                            <div className="font-bold text-lekx-dark text-lg">Gold Class</div>
                            <div className="text-sm text-lekx-dark/70">Most comfortable seats</div>
                          </div>
                        </div>
                        <div className="text-xs text-lekx-dark/60">
                          {trip.availableSeatsFirst} seats available
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-lekx-gold">
                          {formatPrice(trip.firstClassPrice)}
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, travelClass: 'SECOND' })}
                    className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                      formData.travelClass === 'SECOND'
                        ? 'border-lekx-gold bg-gradient-to-r from-gray-50 to-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-lekx-gold/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-3">🥈</span>
                          <div>
                            <div className="font-bold text-lekx-dark text-lg">Silver Class</div>
                            <div className="text-sm text-lekx-dark/70">Good comfort & value</div>
                          </div>
                        </div>
                        <div className="text-xs text-lekx-dark/60">
                          {trip.availableSeatsSecond} seats available
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-lekx-gold">
                          {formatPrice(trip.secondClassPrice)}
                        </div>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, travelClass: 'THIRD' })}
                    className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                      formData.travelClass === 'THIRD'
                        ? 'border-lekx-gold bg-gradient-to-r from-green-50 to-emerald-50 shadow-md'
                        : 'border-gray-200 hover:border-lekx-gold/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="flex items-center mb-2">
                          <span className="text-2xl mr-3">💚</span>
                          <div>
                            <div className="font-bold text-lekx-dark text-lg">Economy Class</div>
                            <div className="text-sm text-lekx-dark/70">Budget-friendly option</div>
                          </div>
                        </div>
                        <div className="text-xs text-lekx-dark/60">
                          {trip.availableSeatsThird} seats available
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-lekx-gold">
                          {formatPrice(trip.thirdClassPrice)}
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-lekx-dark mb-4 flex items-center">
                  <span className="mr-2">📝</span>
                  Enter Your Details
                </h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-lekx-dark mb-3">
                      👤 Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.customerName}
                      onChange={(e) =>
                        setFormData({ ...formData, customerName: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-lekx-dark mb-3">
                      📧 Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.customerEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, customerEmail: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-lekx-dark mb-3">
                      📱 Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.customerPhone}
                      onChange={(e) =>
                        setFormData({ ...formData, customerPhone: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base"
                      placeholder="+243 XXX XXX XXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-lekx-dark mb-3">
                      🪑 Number of Seats *
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        required
                        min="1"
                        max={getAvailableSeats()}
                        value={formData.seats}
                        onChange={(e) =>
                          setFormData({ ...formData, seats: parseInt(e.target.value) })
                        }
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-lekx-gold focus:border-lekx-gold transition-all duration-200 text-base pr-16"
                      />
                      <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-sm text-lekx-dark/60 font-medium">
                        seats
                      </span>
                    </div>
                    <p className="text-sm text-lekx-dark/60 mt-2">
                      Maximum {getAvailableSeats()} seats available for this class
                    </p>
                  </div>

                  {/* Price Summary */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mt-6">
                    <h4 className="font-bold text-lekx-dark mb-4 flex items-center">
                      <span className="mr-2">💳</span>
                      Booking Summary
                    </h4>
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-lekx-dark/70">Price per seat:</span>
                        <span className="text-lekx-dark font-semibold text-lg">
                          {formatPrice(getPricePerSeat())}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-lekx-dark/70">Number of seats:</span>
                        <span className="text-lekx-dark font-semibold text-lg">
                          {formData.seats}
                        </span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-gray-300">
                        <span className="text-lekx-dark font-bold text-xl">Total Amount:</span>
                        <span className="text-3xl font-bold text-lekx-gold">
                          {formatPrice(totalAmount)}
                        </span>
                      </div>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={submitting || getAvailableSeats() < formData.seats}
                      className="w-full bg-lekx-gold text-white py-4 rounded-xl font-bold text-lg hover:bg-lekx-orange transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:shadow-xl min-h-[56px] flex items-center justify-center"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          💳 Proceed to Payment
                        </>
                      )}
                    </button>
                    
                    {getAvailableSeats() < formData.seats && (
                      <p className="text-red-600 text-sm mt-3 text-center">
                        ⚠️ Not enough seats available for your selection
                      </p>
                    )}
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

