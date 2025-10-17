'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { toast } from 'react-toastify';

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('bookingId');
  const paymentUrl = searchParams.get('paymentUrl');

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
      toast.error('Failed to load booking details');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = () => {
    if (paymentUrl) {
      window.location.href = paymentUrl;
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

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-lekx-light flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-lekx-gold"></div>
            <p className="mt-4 text-lekx-dark/70">Loading payment details...</p>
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
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-lekx-dark mb-6 text-center">
              Complete Your Payment
            </h1>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Booking ID:</span>
                <span className="font-mono text-sm">{booking.id}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Passenger:</span>
                <span className="font-semibold">{booking.customerName}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Route:</span>
                <span>{booking.trip.route}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Departure:</span>
                <span>{booking.trip.departure}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Destination:</span>
                <span>{booking.trip.destination}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Date:</span>
                <span>{new Date(booking.trip.date).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Time:</span>
                <span>{booking.trip.time}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Travel Class:</span>
                <span className="font-semibold text-lekx-gold capitalize">
                  {booking.travelClass?.toLowerCase() || 'Third'} Class
                </span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Seats:</span>
                <span>{booking.seats}</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-lekx-dark">Price per Seat:</span>
                <span>{formatPrice(booking.pricePerSeat || 0)}</span>
              </div>
              <div className="flex justify-between py-4 border-t-2 border-lekx-gold">
                <span className="text-xl font-bold text-lekx-dark">Total Amount:</span>
                <span className="text-2xl font-bold text-lekx-gold">
                  {formatPrice(booking.totalAmount)}
                </span>
              </div>
            </div>

            <div className="bg-lekx-light p-4 rounded-lg mb-6">
              <p className="text-sm text-lekx-dark/70 text-center">
                You will be redirected to Flutterwave's secure payment page to complete your transaction.
              </p>
            </div>

            <button
              onClick={handlePayment}
              className="w-full bg-lekx-gold text-white py-4 rounded-lg font-semibold text-lg hover:bg-lekx-orange transition-colors"
            >
              Pay with Flutterwave
            </button>

            <p className="text-center text-sm text-lekx-dark/60 mt-4">
              Secure payment powered by Flutterwave
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

