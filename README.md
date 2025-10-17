# LEKX Online Tickets - Water Transport Booking System

A minimalist and professional MVP website for LEKX Company, a water transport business operating boat routes between Uvira ↔ Bukavu and Bukavu ↔ Kalemie.

## Features

### Customer Features
- 🎫 **View Available Trips**: Browse boat routes with real-time seat availability
- 📅 **Book Tickets**: Select trips, choose seats, and complete booking
- 💳 **Secure Payment**: Pay online via Flutterwave payment gateway
- 📱 **Digital Tickets**: Receive QR code tickets instantly after payment
- 🖨️ **Print Tickets**: Download and print tickets for offline access

### Admin Features
- 🔐 **Secure Login**: JWT-based authentication for admin access
- ➕ **Manage Trips**: Add, edit, and delete boat trips
- 📊 **Real-time Dashboard**: View all trips and seat availability
- 🔄 **Update Availability**: Mark offline sales to keep online availability accurate
- 💰 **Price Management**: Update trip prices and seat counts

### Agent Features
- 📷 **QR Code Scanner**: Scan tickets using device camera
- ✅ **Instant Verification**: Verify ticket validity in real-time
- 🔒 **Secure Validation**: JWT-signed QR codes prevent fraud
- 📝 **Usage Tracking**: Automatically mark tickets as used

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Payment**: Flutterwave API
- **Authentication**: JWT (jsonwebtoken)
- **QR Codes**: qrcode + html5-qrcode
- **Password Hashing**: bcryptjs

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database
- Flutterwave account (for payment processing)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "LEKX ONLINE TICKETS"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/lekx_tickets?schema=public"

# JWT Secret for authentication
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Flutterwave API Keys
FLUTTERWAVE_PUBLIC_KEY="FLWPUBK_TEST-xxxxxxxxxxxxx"
FLUTTERWAVE_SECRET_KEY="FLWSECK_TEST-xxxxxxxxxxxxx"
FLUTTERWAVE_ENCRYPTION_KEY="xxxxxxxxxxxxx"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-change-this"

# App Configuration
APP_URL="http://localhost:3000"
```

### 4. Set Up the Database

Generate Prisma client:

```bash
npm run db:generate
```

Push the schema to your database:

```bash
npm run db:push
```

Seed the database with sample data:

```bash
npm run db:seed
```

This will create:
- Admin user (email: `admin@lekx.com`, password: `admin123`)
- Sample trips for the next few days

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
LEKX ONLINE TICKETS/
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin pages
│   │   ├── login/               # Admin login page
│   │   └── dashboard/           # Admin dashboard
│   ├── api/                      # API routes
│   │   ├── auth/                # Authentication endpoints
│   │   ├── trips/               # Trip management endpoints
│   │   ├── bookings/            # Booking endpoints
│   │   ├── ticket/              # Ticket verification
│   │   └── webhook/             # Flutterwave webhook
│   ├── book/                    # Booking page
│   ├── payment/                 # Payment page
│   ├── success/                 # Success page with QR ticket
│   ├── scan/                    # QR code scanner page
│   ├── trips/                   # View trips page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/                   # React components
│   └── Navbar.tsx               # Navigation bar
├── lib/                          # Utility libraries
│   ├── prisma.ts                # Prisma client
│   ├── auth.ts                  # JWT authentication
│   ├── qrcode.ts                # QR code generation
│   └── flutterwave.ts           # Flutterwave integration
├── prisma/                       # Database schema
│   ├── schema.prisma            # Prisma schema
│   └── seed.ts                  # Database seed file
├── public/                       # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## API Endpoints

### Public Endpoints

- `GET /api/trips` - Get all available trips
- `GET /api/trips/:id` - Get trip details
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get booking details
- `POST /api/ticket/verify` - Verify a QR code ticket

### Protected Endpoints (Admin)

- `POST /api/auth/login` - Admin login
- `POST /api/trips` - Create a new trip
- `PATCH /api/trips` - Update a trip
- `DELETE /api/trips/:id` - Delete a trip
- `GET /api/bookings` - Get all bookings

### Webhook

- `POST /api/webhook/flutterwave` - Flutterwave payment webhook

## Pages

### Customer Pages
- `/` - Home page with company info and routes
- `/trips` - View and filter available trips
- `/book` - Book a trip (requires tripId query param)
- `/payment` - Payment page (redirects to Flutterwave)
- `/success` - Success page with QR ticket (requires bookingId query param)

### Admin Pages
- `/admin/login` - Admin login
- `/admin/dashboard` - Admin dashboard to manage trips

### Agent Pages
- `/scan` - QR code scanner for ticket verification

## Flutterwave Integration

### Getting Flutterwave Keys

1. Sign up at [Flutterwave](https://dashboard.flutterwave.com)
2. Go to Settings → API Keys
3. Copy your Public Key, Secret Key, and Encryption Key
4. Add them to your `.env` file

### Webhook Configuration

1. In Flutterwave dashboard, go to Settings → Webhooks
2. Add webhook URL: `https://yourdomain.com/api/webhook/flutterwave`
3. Select events: `charge.completed`
4. Save the webhook

## Database Schema

### Models

- **User**: Admin users with email, password, and role
- **Trip**: Boat trips with route, date, time, seats, and price
- **Booking**: Customer bookings with passenger info and payment status
- **Ticket**: QR code tickets with verification status

## Security Features

- ✅ JWT-based authentication for admin area
- ✅ Hashed passwords using bcrypt
- ✅ Signed QR codes with JWT tokens
- ✅ Webhook signature verification
- ✅ Input validation on all endpoints
- ✅ HTTPS recommended for production

## Production Deployment

### Environment Variables

Update your production environment variables:

```env
DATABASE_URL="postgresql://user:password@host:5432/lekx_tickets?schema=public"
JWT_SECRET="strong-random-secret-key"
FLUTTERWAVE_PUBLIC_KEY="FLWPUBK_PROD-xxxxxxxxxxxxx"
FLUTTERWAVE_SECRET_KEY="FLWSECK_PROD-xxxxxxxxxxxxx"
FLUTTERWAVE_ENCRYPTION_KEY="xxxxxxxxxxxxx"
APP_URL="https://yourdomain.com"
NEXTAUTH_URL="https://yourdomain.com"
```

### Build for Production

```bash
npm run build
npm start
```

### Recommended Hosting

- **Frontend/Backend**: Vercel, Netlify, or AWS
- **Database**: PostgreSQL on AWS RDS, Supabase, or Railway
- **Domain**: Use HTTPS for secure payment processing

## Demo Credentials

### Admin Login
- Email: `admin@lekx.com`
- Password: `admin123`

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL in .env file
- Verify database credentials

### Payment Not Processing
- Verify Flutterwave API keys
- Check webhook configuration
- Ensure APP_URL is correct

### QR Code Scanner Not Working
- Ensure HTTPS is enabled (required for camera access)
- Check browser permissions for camera
- Try a different browser

## Support

For issues or questions, please contact the development team.

## License

© 2024 LEKX Water Transport. All rights reserved.

