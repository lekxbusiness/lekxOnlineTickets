import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { hashPassword } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    console.log('Checking admin user...');
    
    // Test database connection with timeout
    try {
      await Promise.race([
        prisma.$connect(),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Database connection timeout')), 3000)
        )
      ]);
      console.log('Database connected for admin check');
    } catch (connectionError) {
      console.error('Database connection failed:', connectionError);
      return NextResponse.json(
        { 
          error: 'Database connection failed. Please check your environment setup.',
          success: false,
          adminExists: false
        },
        { status: 503 }
      );
    }

    // Check if admin user exists
    let admin;
    try {
      admin = await prisma.user.findUnique({
        where: { email: 'admin@lekx.com' },
      });
    } catch (dbError) {
      console.error('Database error while checking admin:', dbError);
      return NextResponse.json(
        { error: 'Database connection error' },
        { status: 500 }
      );
    }

    if (!admin) {
      console.log('Admin user not found, creating...');
      
      try {
        // Create admin user
        const hashedPassword = await hashPassword('admin123');
        admin = await prisma.user.create({
          data: {
            email: 'admin@lekx.com',
            password: hashedPassword,
            name: 'LEKX Admin',
            role: 'ADMIN',
          },
        });
        console.log('Admin user created:', admin.email);
      } catch (createError) {
        console.error('Error creating admin user:', createError);
        return NextResponse.json(
          { error: 'Failed to create admin user' },
          { status: 500 }
        );
      }
    } else {
      console.log('Admin user exists:', admin.email, 'Role:', admin.role);
    }

    return NextResponse.json({
      success: true,
      adminExists: true,
      email: admin.email,
      role: admin.role,
      message: admin ? 'Admin user verified' : 'Admin user created',
    });
  } catch (error) {
    console.error('Error checking admin user:', error);
    return NextResponse.json(
      { 
        error: 'Failed to check admin user', 
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  } finally {
    try {
      await prisma.$disconnect();
    } catch (disconnectError) {
      console.error('Error disconnecting in admin check:', disconnectError);
    }
  }
}
