# Environment Setup Guide

## ⚠️ IMPORTANT: Create .env File

The app is not running because the `.env` file is missing. Follow these steps:

### Step 1: Create .env File

Create a file named `.env` in the root directory (`C:\Users\pc\Desktop\LEKX ONLINE TICKETS\.env`)

### Step 2: Add Environment Variables

Copy and paste this content into your `.env` file:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/lekx_tickets?schema=public"

# JWT Secret for authentication
JWT_SECRET="lekx-super-secret-jwt-key-change-this-in-production-2025"

# Flutterwave API Keys (Test Mode)
FLUTTERWAVE_PUBLIC_KEY="FLWPUBK_TEST-xxxxxxxxxxxxx"
FLUTTERWAVE_SECRET_KEY="FLWSECK_TEST-xxxxxxxxxxxxx"
FLUTTERWAVE_ENCRYPTION_KEY="xxxxxxxxxxxxx"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="lekx-nextauth-secret-key-change-this-2025"

# App Configuration
APP_URL="http://localhost:3000"
```

### Step 3: Update Database URL

**If you have a PostgreSQL database:**

Replace the DATABASE_URL with your actual database connection string:
```env
DATABASE_URL="postgresql://username:password@host:5432/database_name?schema=public"
```

**If you don't have a database yet:**

You can use a free PostgreSQL database from:
- **Supabase** (recommended): https://supabase.com
- **Railway**: https://railway.app
- **Neon**: https://neon.tech
- **ElephantSQL**: https://www.elephantsql.com

After creating a database, copy the connection string and paste it in the `.env` file.

### Step 4: Get Flutterwave Keys (Optional for Testing)

1. Go to https://dashboard.flutterwave.com
2. Sign up or log in
3. Go to Settings → API Keys
4. Copy your Public Key, Secret Key, and Encryption Key
5. Replace the placeholder values in `.env`

**Note:** For testing without payment, you can leave the Flutterwave keys as placeholders.

### Step 5: Start the App

After creating the `.env` file:

```bash
# Stop the current server (if running)
# Press Ctrl+C in the terminal

# Start the development server
npm run dev
```

### Step 6: Set Up the Database

Once the app is running:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed the database with sample data
npm run db:seed
```

## Quick Start (Without Database)

If you just want to see the UI without a database:

1. Create `.env` file with the content above
2. Use a dummy DATABASE_URL (it won't work, but you can see the UI)
3. Run `npm run dev`
4. Open http://localhost:3000

## Troubleshooting

### Error: "Cannot connect to database"
- Check your DATABASE_URL is correct
- Ensure your database is running
- Check if your IP is whitelisted (for cloud databases)

### Error: "Prisma Client not generated"
- Run: `npm run db:generate`

### Error: "Module not found"
- Run: `npm install`

### App won't start
- Check if port 3000 is available
- Try: `npm run dev -- -p 3001`

## Admin Login

After seeding the database, use these credentials:

- **Email:** admin@lekx.com
- **Password:** admin123

## Need Help?

If you encounter any issues:
1. Check the browser console for errors
2. Check the terminal for error messages
3. Verify all environment variables are set
4. Ensure the database is accessible

---

**Status:** ⚠️ Waiting for .env file to be created
**Next Step:** Create `.env` file in the project root

