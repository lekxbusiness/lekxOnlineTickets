'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import Image from 'next/image';

const Navbar = dynamic(() => import('@/components/Navbar'), {
  ssr: false,
  loading: () => <div className="h-16 bg-white shadow-sm" />
});

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('bookingId');

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  const fetchBooking = async () => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}`);
      const data = await response.json();
      setBooking(data.booking);
    } catch (error) {
      console.error('Error fetching booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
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

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-lekx-light flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-lekx-gold"></div>
            <p className="mt-4 text-lekx-dark/70">Loading your ticket...</p>
          </div>
        </div>
      </>
    );
  }

  if (!booking) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-lekx-light flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-lekx-dark/70">Booking not found</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-lekx-light py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6 text-center">
            <div className="text-5xl mb-2">✅</div>
            <h1 className="text-2xl font-bold text-green-800 mb-2">
              Payment Successful!
            </h1>
            <p className="text-green-700">
              Your ticket has been confirmed. Please present this QR code at the boat entrance.
            </p>
          </div>

          {/* Ticket */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-lekx-dark mb-2">LEKX</h2>
              <p className="text-lekx-dark/70">Water Transport Ticket</p>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Booking ID:</span>
                <span className="font-mono text-sm">{booking.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Passenger:</span>
                <span>{booking.customerName}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Route:</span>
                <span>{booking.trip.route}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Departure:</span>
                <span>{booking.trip.departure}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Destination:</span>
                <span>{booking.trip.destination}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Date:</span>
                <span>{formatDate(booking.trip.date)}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Time:</span>
                <span>{booking.trip.time}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Travel Class:</span>
                <span className="font-bold text-lekx-gold capitalize">
                  {booking.travelClass?.toLowerCase() || 'Third'} Class
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Seats:</span>
                <span>{booking.seats}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Price per Seat:</span>
                <span>{formatPrice(booking.pricePerSeat || 0)}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark font-semibold">Total Amount:</span>
                <span className="font-bold text-lekx-gold">
                  {formatPrice(booking.totalAmount)}
                </span>
              </div>
            </div>

            {/* QR Code */}
            {booking.qrCode && (
              <div className="text-center pt-6 border-t">
                <p className="text-sm text-lekx-dark/70 mb-4">
                  Show this QR code at the boat entrance
                </p>
                <div className="flex justify-center">
                  <img
                    src={booking.qrCode}
                    alt="QR Code"
                    className="w-64 h-64 border-4 border-lekx-gold rounded-lg"
                  />
                </div>
                <p className="text-xs text-lekx-dark/60 mt-4">
                  Ticket Status: <span className="font-semibold text-green-600">VALID</span>
                </p>
              </div>
            )}

            <div className="mt-8 pt-6 border-t text-center">
              <p className="text-sm text-lekx-dark/60">
                Please arrive at least 30 minutes before departure time
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 text-center">
            <button
              onClick={() => window.print()}
              className="bg-lekx-dark text-white px-6 py-3 rounded-lg font-semibold hover:bg-lekx-dark/90 transition-colors mr-4"
            >
              Print Ticket
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="bg-lekx-gold text-white px-6 py-3 rounded-lg font-semibold hover:bg-lekx-orange transition-colors"
            >
              Book Another Trip
            </button>
          </div>
        </div>
      </main>
    </>
  );
}

