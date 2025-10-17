import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { initiateFlutterwavePayment } from '@/lib/flutterwave';

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const { verifyToken } = await import('@/lib/auth');
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const bookings = await prisma.booking.findMany({
      where: payload.role === 'ADMIN' ? {} : { customerEmail: payload.email },
      include: {
        trip: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tripId, customerName, customerEmail, customerPhone, seats } = body;

    // Validate input
    if (!tripId || !customerName || !customerEmail || !customerPhone || !seats) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if trip exists and has available seats
    const trip = await prisma.trip.findUnique({
      where: { id: tripId },
    });

    if (!trip) {
      return NextResponse.json({ error: 'Trip not found' }, { status: 404 });
    }

    if (trip.availableSeats < seats) {
      return NextResponse.json(
        { error: 'Not enough seats available' },
        { status: 400 }
      );
    }

    // Calculate total amount
    const totalAmount = trip.price * seats;

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        tripId,
        customerName,
        customerEmail,
        customerPhone,
        seats,
        totalAmount,
        status: 'PENDING',
      },
    });

    // Initiate Flutterwave payment
    const paymentData = {
      amount: totalAmount,
      currency: 'CDF',
      email: customerEmail,
      phone: customerPhone,
      name: customerName,
      tx_ref: booking.id,
      redirect_url: `${process.env.APP_URL || 'http://localhost:3000'}/payment?bookingId=${booking.id}`,
    };

    const paymentResponse = await initiateFlutterwavePayment(paymentData);

    return NextResponse.json({
      booking,
      paymentUrl: paymentResponse.data.link,
    });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

