'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { toast } from 'react-toastify';

const Navbar = dynamic(() => import('@/components/Navbar'), {
  ssr: false,
  loading: () => <div className="h-16 bg-white shadow-sm" />
});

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
      
      <main className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-lekx-dark mb-4">
              Complete Your Payment
            </h1>
            <p className="text-lg text-lekx-dark/70 max-w-2xl mx-auto">
              Review your booking details and proceed to secure payment
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">💳</div>
              <h2 className="text-2xl font-bold text-lekx-dark mb-2">Payment Summary</h2>
              <p className="text-lekx-dark/70">Review your booking before payment</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">👤 Passenger:</span>
                    <span className="font-bold text-lekx-dark">{booking.customerName}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">📍 Route:</span>
                    <span className="text-lekx-dark font-medium">{booking.trip.route}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">🚢 From:</span>
                    <span className="text-lekx-dark font-medium">{booking.trip.departure}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">🎯 To:</span>
                    <span className="text-lekx-dark font-medium">{booking.trip.destination}</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="font-semibold text-lekx-dark">🕒 Date & Time:</span>
                    <span className="text-lekx-dark font-medium">
                      {new Date(booking.trip.date).toLocaleDateString()} at {booking.trip.time}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">🪑 Class:</span>
                    <span className="font-bold text-lekx-gold capitalize">
                      {booking.travelClass?.toLowerCase() || 'Third'} Class
                    </span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">🪑 Seats:</span>
                    <span className="text-lekx-dark font-medium">{booking.seats}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">💰 Price per Seat:</span>
                    <span className="text-lekx-dark font-medium">{formatPrice(booking.pricePerSeat || 0)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-semibold text-lekx-dark">📋 Booking ID:</span>
                    <span className="font-mono text-xs text-lekx-dark/70">{booking.id}</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-lekx-gold/10 border-2 border-lekx-gold/20 rounded-xl p-6 mt-6">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-lekx-dark">Total Amount:</span>
                  <span className="text-4xl font-bold text-lekx-gold">
                    {formatPrice(booking.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="text-2xl">🔒</div>
                <div>
                  <h3 className="font-bold text-lekx-dark mb-2">Secure Payment</h3>
                  <p className="text-lekx-dark/70 text-sm">
                    You will be redirected to Flutterwave's secure payment page to complete your transaction safely. 
                    Your payment information is encrypted and protected.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handlePayment}
              className="w-full bg-lekx-gold text-white py-5 rounded-xl font-bold text-xl hover:bg-lekx-orange transition-all duration-200 shadow-lg hover:shadow-xl min-h-[64px] flex items-center justify-center"
            >
              💳 Pay Now - {formatPrice(booking.totalAmount)}
            </button>

            <div className="text-center mt-6">
              <p className="text-sm text-lekx-dark/60 flex items-center justify-center gap-2">
                <span>🔐</span>
                Secure payment powered by Flutterwave
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

