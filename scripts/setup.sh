#!/bin/bash

# LEKX Online Tickets - Setup Script
# This script helps you set up the project quickly

echo "🚀 LEKX Online Tickets - Setup Script"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null
then
    echo "⚠️  PostgreSQL is not installed. You'll need to set up a database manually."
    echo "   Consider using Supabase (https://supabase.com) for a free cloud database."
else
    echo "✅ PostgreSQL is installed"
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Check if .env file exists
if [ ! -f .env ]; then
    echo ""
    echo "⚠️  .env file not found. Creating from .env.example..."
    cp .env.example .env
    echo "✅ .env file created. Please update it with your credentials."
    echo ""
    echo "📝 Required environment variables:"
    echo "   - DATABASE_URL: PostgreSQL connection string"
    echo "   - JWT_SECRET: Random secret for JWT tokens"
    echo "   - FLUTTERWAVE_PUBLIC_KEY: Flutterwave public key"
    echo "   - FLUTTERWAVE_SECRET_KEY: Flutterwave secret key"
    echo "   - FLUTTERWAVE_ENCRYPTION_KEY: Flutterwave encryption key"
    echo ""
    echo "💡 Get Flutterwave keys from: https://dashboard.flutterwave.com"
else
    echo "✅ .env file exists"
fi

# Generate Prisma client
echo ""
echo "🔧 Generating Prisma client..."
npm run db:generate

# Check if database is accessible
echo ""
echo "🔍 Checking database connection..."
if npm run db:push -- --skip-generate 2>/dev/null; then
    echo "✅ Database connection successful"
    
    # Seed database
    echo ""
    echo "🌱 Seeding database with sample data..."
    npm run db:seed
    
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "📋 Next steps:"
    echo "   1. Update .env file with your Flutterwave API keys"
    echo "   2. Run 'npm run dev' to start the development server"
    echo "   3. Visit http://localhost:3000"
    echo ""
    echo "🔐 Admin login credentials:"
    echo "   Email: admin@lekx.com"
    echo "   Password: admin123"
else
    echo "❌ Database connection failed"
    echo ""
    echo "📝 Please:"
    echo "   1. Update DATABASE_URL in .env file"
    echo "   2. Ensure PostgreSQL is running"
    echo "   3. Run 'npm run db:push' manually"
    echo "   4. Run 'npm run db:seed' to add sample data"
fi

echo ""
echo "📚 Documentation:"
echo "   - README.md: Full documentation"
echo "   - SETUP_GUIDE.md: Detailed setup instructions"
echo "   - DEPLOYMENT.md: Deployment guide"
echo ""
echo "🎉 Happy coding!"

