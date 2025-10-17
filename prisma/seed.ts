import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@lekx.com' },
    update: {},
    create: {
      email: 'admin@lekx.com',
      password: hashedPassword,
      name: 'LEKX Admin',
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create sample trips
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 2);

  const trips = [
    {
      route: 'Uvira ↔ Bukavu',
      departure: 'Uvira',
      destination: 'Bukavu',
      date: tomorrow,
      time: '08:00',
      availableSeats: 45,
      totalSeats: 50,
      price: 15000,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      availableSeatsFirst: 115,
      availableSeatsSecond: 118,
      availableSeatsThird: 120,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
      status: 'ACTIVE' as const,
    },
    {
      route: 'Uvira ↔ Bukavu',
      departure: 'Uvira',
      destination: 'Bukavu',
      date: tomorrow,
      time: '14:00',
      availableSeats: 50,
      totalSeats: 50,
      price: 15000,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      availableSeatsFirst: 120,
      availableSeatsSecond: 120,
      availableSeatsThird: 120,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
      status: 'ACTIVE' as const,
    },
    {
      route: 'Bukavu ↔ Kalemie',
      departure: 'Bukavu',
      destination: 'Kalemie',
      date: tomorrow,
      time: '09:00',
      availableSeats: 40,
      totalSeats: 50,
      price: 20000,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      availableSeatsFirst: 110,
      availableSeatsSecond: 115,
      availableSeatsThird: 120,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
      status: 'ACTIVE' as const,
    },
    {
      route: 'Bukavu ↔ Kalemie',
      departure: 'Bukavu',
      destination: 'Kalemie',
      date: tomorrow,
      time: '15:00',
      availableSeats: 50,
      totalSeats: 50,
      price: 20000,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      availableSeatsFirst: 120,
      availableSeatsSecond: 120,
      availableSeatsThird: 120,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
      status: 'ACTIVE' as const,
    },
    {
      route: 'Uvira ↔ Bukavu',
      departure: 'Uvira',
      destination: 'Bukavu',
      date: dayAfter,
      time: '08:00',
      availableSeats: 50,
      totalSeats: 50,
      price: 15000,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      availableSeatsFirst: 120,
      availableSeatsSecond: 120,
      availableSeatsThird: 120,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
      status: 'ACTIVE' as const,
    },
    {
      route: 'Bukavu ↔ Kalemie',
      departure: 'Bukavu',
      destination: 'Kalemie',
      date: dayAfter,
      time: '09:00',
      availableSeats: 50,
      totalSeats: 50,
      price: 20000,
      firstClassPrice: 35.00,
      secondClassPrice: 30.00,
      thirdClassPrice: 20.00,
      availableSeatsFirst: 120,
      availableSeatsSecond: 120,
      availableSeatsThird: 120,
      totalSeatsFirst: 120,
      totalSeatsSecond: 120,
      totalSeatsThird: 120,
      status: 'ACTIVE' as const,
    },
  ];

  for (const trip of trips) {
    const created = await prisma.trip.create({
      data: trip,
    });
    console.log(`✅ Trip created: ${created.route} - ${created.date.toDateString()} ${created.time}`);
  }

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

