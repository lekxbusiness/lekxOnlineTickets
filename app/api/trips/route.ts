import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const departure = searchParams.get('departure');
    const destination = searchParams.get('destination');
    const date = searchParams.get('date');

    const where: any = {
      status: 'ACTIVE',
    };

    if (departure) {
      where.departure = departure;
    }

    if (destination) {
      where.destination = destination;
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      where.date = {
        gte: startDate,
        lte: endDate,
      };
    }

    const trips = await prisma.trip.findMany({
      where,
      orderBy: [
        { date: 'asc' },
        { time: 'asc' },
      ],
    });

    return NextResponse.json({ trips });
  } catch (error) {
    console.error('Error fetching trips:', error);
    return NextResponse.json(
      { error: 'Failed to fetch trips' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const { verifyToken } = await import('@/lib/auth');
    const payload = verifyToken(token);

    if (!payload || payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      route,
      departure,
      destination,
      date,
      time,
      availableSeats,
      totalSeats,
      price,
      firstClassPrice,
      secondClassPrice,
      thirdClassPrice,
      totalSeatsFirst,
      totalSeatsSecond,
      totalSeatsThird,
    } = body;

    const trip = await prisma.trip.create({
      data: {
        route,
        departure,
        destination,
        date: new Date(date),
        time,
        availableSeats: availableSeats || totalSeats,
        totalSeats,
        price,
        firstClassPrice: firstClassPrice || 35.00,
        secondClassPrice: secondClassPrice || 30.00,
        thirdClassPrice: thirdClassPrice || 20.00,
        availableSeatsFirst: totalSeatsFirst || 120,
        availableSeatsSecond: totalSeatsSecond || 120,
        availableSeatsThird: totalSeatsThird || 120,
        totalSeatsFirst: totalSeatsFirst || 120,
        totalSeatsSecond: totalSeatsSecond || 120,
        totalSeatsThird: totalSeatsThird || 120,
        status: 'ACTIVE',
      },
    });

    return NextResponse.json({ trip }, { status: 201 });
  } catch (error) {
    console.error('Error creating trip:', error);
    return NextResponse.json(
      { error: 'Failed to create trip' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.replace('Bearer ', '');
    const { verifyToken } = await import('@/lib/auth');
    const payload = verifyToken(token);

    if (!payload || payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, ...updateData } = body;

    const trip = await prisma.trip.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ trip });
  } catch (error) {
    console.error('Error updating trip:', error);
    return NextResponse.json(
      { error: 'Failed to update trip' },
      { status: 500 }
    );
  }
}

