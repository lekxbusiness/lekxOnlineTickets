# LEKX Online Tickets - Quick Reference

## Common Commands

### Development
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Database
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Open Prisma Studio (GUI)
npm run db:studio

# Seed database with sample data
npm run db:seed
```

### Setup Scripts
```bash
# Unix/Linux/Mac
bash scripts/setup.sh

# Windows PowerShell
powershell -ExecutionPolicy Bypass -File scripts/setup.ps1
```

## URLs

### Local Development
- Homepage: http://localhost:3000
- Trips: http://localhost:3000/trips
- Admin Login: http://localhost:3000/admin/login
- Admin Dashboard: http://localhost:3000/admin/dashboard
- Scanner: http://localhost:3000/scan

## Demo Credentials

### Admin
- **Email**: admin@lekx.com
- **Password**: admin123

### Flutterwave Test Cards
- **Success**: 5531 8866 5214 2950
- **Decline**: 5561 8866 5214 2951
- **Insufficient**: 5060 6666 6666 6666 6666
- **CVV**: Any 3 digits
- **Expiry**: Any future date
- **PIN**: 3310
- **OTP**: 123456

## Environment Variables

```env
# Required
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
FLUTTERWAVE_PUBLIC_KEY="FLWPUBK_..."
FLUTTERWAVE_SECRET_KEY="FLWSECK_..."
FLUTTERWAVE_ENCRYPTION_KEY="..."
APP_URL="http://localhost:3000"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret"
```

## API Endpoints Quick Reference

### Public
```
GET    /api/trips
GET    /api/trips/:id
POST   /api/bookings
GET    /api/bookings/:id
POST   /api/ticket/verify
```

### Admin (Requires JWT)
```
POST   /api/auth/login
POST   /api/trips
PATCH  /api/trips
DELETE /api/trips/:id
GET    /api/bookings
```

### Webhook
```
POST   /api/webhook/flutterwave
```

## Database Models

### User
- id, email, password, name, role, createdAt, updatedAt

### Trip
- id, route, departure, destination, date, time, availableSeats, totalSeats, price, status

### Booking
- id, tripId, customerName, customerEmail, customerPhone, seats, totalAmount, status, paymentRef, qrCode, qrCodeData

### Ticket
- id, bookingId, qrCode, qrData, status, scannedAt, scannedBy

## Color Palette

```css
/* LEKX Brand Colors */
--lekx-gold: #FFB800;
--lekx-orange: #FF6B35;
--lekx-dark: #2D2D2D;
--lekx-light: #F5F5F5;
```

## Common Issues & Solutions

### Database Connection Failed
```bash
# Check PostgreSQL is running
# Verify DATABASE_URL in .env
# Run: npm run db:push
```

### Port Already in Use
```bash
# Kill process on port 3000
# Windows: netstat -ano | findstr :3000
# Mac/Linux: lsof -ti:3000 | xargs kill -9
```

### Prisma Client Error
```bash
npm run db:generate
```

### Camera Not Working (Scanner)
- Ensure HTTPS (required for camera)
- Check browser permissions
- Try Chrome or Firefox

### Payment Not Processing
- Verify Flutterwave API keys
- Check webhook configuration
- Ensure APP_URL is correct

## File Locations

### Key Files
- **Database Schema**: `prisma/schema.prisma`
- **API Routes**: `app/api/`
- **Pages**: `app/`
- **Components**: `components/`
- **Utilities**: `lib/`
- **Styles**: `app/globals.css`
- **Config**: `tailwind.config.ts`, `next.config.js`

### Documentation
- **README**: `README.md`
- **Setup Guide**: `SETUP_GUIDE.md`
- **Deployment**: `DEPLOYMENT.md`
- **Contributing**: `CONTRIBUTING.md`
- **Changelog**: `CHANGELOG.md`

## Development Tips

### Hot Reload
- Next.js auto-reloads on file changes
- No need to restart server

### Database Changes
```bash
# After changing schema.prisma:
npm run db:generate
npm run db:push
```

### Testing Payments
- Use Flutterwave test mode
- Use test cards provided above
- Check webhook logs in Flutterwave dashboard

### Testing QR Scanner
- Use HTTPS (required for camera)
- Test on mobile devices
- Check browser console for errors

## Git Commands

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit"

# Development workflow
git checkout -b feature/your-feature
# Make changes
git add .
git commit -m "Add: feature description"
git push origin feature/your-feature
```

## Deployment Checklist

- [ ] Update environment variables
- [ ] Use production database
- [ ] Use production Flutterwave keys
- [ ] Enable HTTPS
- [ ] Configure webhook URL
- [ ] Test all flows
- [ ] Check mobile responsiveness
- [ ] Verify QR scanning works
- [ ] Set up monitoring

## Support Resources

- **Documentation**: README.md, SETUP_GUIDE.md
- **Issues**: GitHub Issues
- **Flutterwave Docs**: https://developer.flutterwave.com
- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs

## Quick Links

- [Flutterwave Dashboard](https://dashboard.flutterwave.com)
- [Supabase](https://supabase.com)
- [Vercel](https://vercel.com)
- [Railway](https://railway.app)

---

**Need help?** Check the documentation or open an issue!

