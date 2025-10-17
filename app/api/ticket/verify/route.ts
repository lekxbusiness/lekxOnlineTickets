import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyQRToken } from '@/lib/qrcode';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { qrToken } = body;

    if (!qrToken) {
      return NextResponse.json(
        { error: 'QR token is required' },
        { status: 400 }
      );
    }

    // Verify QR token
    const qrData = verifyQRToken(qrToken);

    if (!qrData) {
      return NextResponse.json(
        { error: 'Invalid or expired QR code' },
        { status: 401 }
      );
    }

    // Find ticket
    const ticket = await prisma.ticket.findUnique({
      where: { bookingId: qrData.bookingId },
      include: {
        booking: {
          include: {
            trip: true,
          },
        },
      },
    });

    if (!ticket) {
      return NextResponse.json(
        { error: 'Ticket not found' },
        { status: 404 }
      );
    }

    // Check if ticket is already used
    if (ticket.status === 'USED') {
      return NextResponse.json(
        {
          error: 'Ticket already used',
          ticket: {
            bookingId: ticket.bookingId,
            status: ticket.status,
            scannedAt: ticket.scannedAt,
            customerName: ticket.booking.customerName,
            seats: ticket.booking.seats,
            travelClass: ticket.booking.travelClass,
          },
        },
        { status: 400 }
      );
    }

    // Mark ticket as used
    await prisma.ticket.update({
      where: { id: ticket.id },
      data: {
        status: 'USED',
        scannedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Ticket verified successfully',
      ticket: {
        bookingId: ticket.bookingId,
        customerName: ticket.booking.customerName,
        seats: ticket.booking.seats,
        travelClass: ticket.booking.travelClass,
        trip: {
          route: ticket.booking.trip.route,
          departure: ticket.booking.trip.departure,
          destination: ticket.booking.trip.destination,
          date: ticket.booking.trip.date,
          time: ticket.booking.trip.time,
        },
      },
    });
  } catch (error) {
    console.error('Error verifying ticket:', error);
    return NextResponse.json(
      { error: 'Failed to verify ticket' },
      { status: 500 }
    );
  }
}

