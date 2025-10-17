import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyFlutterwaveSignature } from '@/lib/flutterwave';
import { generateQRCode } from '@/lib/qrcode';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const signature = request.headers.get('verif-hash');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing signature' },
        { status: 401 }
      );
    }

    // Verify webhook signature
    const isValid = verifyFlutterwaveSignature(body, signature);

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    // Extract booking ID from transaction reference
    const bookingId = body.data.tx_ref;

    // Find booking
    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { trip: true },
    });

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Check if payment was successful
    if (body.data.status === 'successful') {
      // Update booking status
      await prisma.booking.update({
        where: { id: bookingId },
        data: {
          status: 'PAID',
          paymentRef: body.data.flw_ref,
        },
      });

      // Update available seats based on travel class
      const updateData: any = {
        availableSeats: {
          decrement: booking.seats,
        },
      };

      switch (booking.travelClass) {
        case 'FIRST':
          updateData.availableSeatsFirst = { decrement: booking.seats };
          break;
        case 'SECOND':
          updateData.availableSeatsSecond = { decrement: booking.seats };
          break;
        case 'THIRD':
          updateData.availableSeatsThird = { decrement: booking.seats };
          break;
      }

      await prisma.trip.update({
        where: { id: booking.tripId },
        data: updateData,
      });

      // Generate QR code data
      const qrData = {
        bookingId: booking.id,
        tripId: booking.tripId,
        customerName: booking.customerName,
        seats: booking.seats,
        travelClass: booking.travelClass,
        timestamp: Date.now(),
      };

      const qrCodeImage = await generateQRCode(qrData);

      // Create ticket
      const ticket = await prisma.ticket.create({
        data: {
          bookingId: booking.id,
          qrCode: qrCodeImage,
          qrData: JSON.stringify(qrData),
          status: 'VALID',
        },
      });

      // Update booking with QR code
      await prisma.booking.update({
        where: { id: bookingId },
        data: {
          qrCode: qrCodeImage,
          qrCodeData: JSON.stringify(qrData),
        },
      });

      return NextResponse.json({
        success: true,
        message: 'Payment verified and ticket generated',
        ticketId: ticket.id,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Webhook received',
    });
  } catch (error) {
    console.error('Error processing webhook:', error);
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    );
  }
}

