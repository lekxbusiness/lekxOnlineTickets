# Quick Setup Guide - LEKX Online Tickets

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up PostgreSQL Database

#### Option A: Local PostgreSQL
1. Install PostgreSQL on your machine
2. Create a new database:
   ```sql
   CREATE DATABASE lekx_tickets;
   ```

#### Option B: Use Supabase (Free Cloud PostgreSQL)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy the connection string from Settings → Database

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/lekx_tickets?schema=public"

# JWT Secret (generate a random string)
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Flutterwave API Keys (get from dashboard.flutterwave.com)
FLUTTERWAVE_PUBLIC_KEY="FLWPUBK_TEST-xxxxxxxxxxxxx"
FLUTTERWAVE_SECRET_KEY="FLWSECK_TEST-xxxxxxxxxxxxx"
FLUTTERWAVE_ENCRYPTION_KEY="xxxxxxxxxxxxx"

# App Configuration
APP_URL="http://localhost:3000"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-key-change-this"
```

### 4. Set Up the Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Access the Application

- **Homepage**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
  - Email: `admin@lekx.com`
  - Password: `admin123`

## Testing the Application

### 1. View Trips
- Go to http://localhost:3000/trips
- You should see sample trips for Uvira ↔ Bukavu and Bukavu ↔ Kalemie

### 2. Book a Ticket (Test Mode)
- Click "Book Now" on any trip
- Fill in passenger details
- Click "Proceed to Payment"
- You'll be redirected to Flutterwave's test payment page

### 3. Test Payment
Use Flutterwave's test cards:
- **Success**: `5531 8866 5214 2950`
- **Decline**: `5561 8866 5214 2951`
- **Insufficient Funds**: `5060 6666 6666 6666 6666`

CVV: Any 3 digits
Expiry: Any future date
PIN: 3310
OTP: 123456

### 4. Admin Dashboard
- Login at http://localhost:3000/admin/login
- Add, edit, or delete trips
- View all bookings

### 5. Scan Tickets
- Go to http://localhost:3000/scan
- Click "Start Scanner"
- Allow camera access
- Scan the QR code from a successful booking

## Flutterwave Setup

### 1. Create Account
1. Go to [dashboard.flutterwave.com](https://dashboard.flutterwave.com)
2. Sign up for a free account
3. Complete verification

### 2. Get API Keys
1. Go to Settings → API Keys
2. Copy your:
   - Public Key
   - Secret Key
   - Encryption Key (if available)

### 3. Configure Webhook (Production)
1. Go to Settings → Webhooks
2. Add webhook URL: `https://yourdomain.com/api/webhook/flutterwave`
3. Select event: `charge.completed`
4. Save

### 4. Test Mode
- Use test API keys for development
- Test payments won't charge real money
- Switch to live keys for production

## Common Issues

### Database Connection Error
```bash
# Check if PostgreSQL is running
# Windows: Check Services
# Mac/Linux: sudo service postgresql status

# Verify DATABASE_URL in .env
```

### Port Already in Use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

### Prisma Client Error
```bash
# Regenerate Prisma client
npm run db:generate
```

### Camera Not Working (Scanner)
- Ensure you're using HTTPS (required for camera access)
- Check browser permissions
- Try Chrome or Firefox

## Next Steps

1. **Customize Branding**: Update colors in `tailwind.config.ts`
2. **Add Routes**: Create more trips in the admin dashboard
3. **Configure Email**: Add email service for ticket delivery
4. **Deploy**: Push to Vercel, Netlify, or your preferred hosting

## Production Checklist

- [ ] Change JWT_SECRET to a strong random string
- [ ] Use production Flutterwave API keys
- [ ] Enable HTTPS
- [ ] Set up production database
- [ ] Configure webhook URL
- [ ] Update APP_URL to production domain
- [ ] Test all payment flows
- [ ] Test QR code scanning
- [ ] Set up monitoring and logging

## Support

For issues or questions:
1. Check the main README.md
2. Review error logs in console
3. Verify all environment variables are set
4. Ensure database is accessible

Happy coding! 🚀

