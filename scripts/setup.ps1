# LEKX Online Tickets - Setup Script (PowerShell)
# This script helps you set up the project quickly

Write-Host "🚀 LEKX Online Tickets - Setup Script" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed. Please install Node.js 18+ first." -ForegroundColor Red
    exit 1
}

# Check if PostgreSQL is installed
try {
    psql --version | Out-Null
    Write-Host "✅ PostgreSQL is installed" -ForegroundColor Green
} catch {
    Write-Host "⚠️  PostgreSQL is not installed. You'll need to set up a database manually." -ForegroundColor Yellow
    Write-Host "   Consider using Supabase (https://supabase.com) for a free cloud database." -ForegroundColor Yellow
}

# Install dependencies
Write-Host ""
Write-Host "📦 Installing dependencies..." -ForegroundColor Cyan
npm install

# Check if .env file exists
if (-not (Test-Path .env)) {
    Write-Host ""
    Write-Host "⚠️  .env file not found. Creating from .env.example..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "✅ .env file created. Please update it with your credentials." -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Required environment variables:" -ForegroundColor Cyan
    Write-Host "   - DATABASE_URL: PostgreSQL connection string"
    Write-Host "   - JWT_SECRET: Random secret for JWT tokens"
    Write-Host "   - FLUTTERWAVE_PUBLIC_KEY: Flutterwave public key"
    Write-Host "   - FLUTTERWAVE_SECRET_KEY: Flutterwave secret key"
    Write-Host "   - FLUTTERWAVE_ENCRYPTION_KEY: Flutterwave encryption key"
    Write-Host ""
    Write-Host "💡 Get Flutterwave keys from: https://dashboard.flutterwave.com" -ForegroundColor Cyan
} else {
    Write-Host "✅ .env file exists" -ForegroundColor Green
}

# Generate Prisma client
Write-Host ""
Write-Host "🔧 Generating Prisma client..." -ForegroundColor Cyan
npm run db:generate

# Check if database is accessible
Write-Host ""
Write-Host "🔍 Checking database connection..." -ForegroundColor Cyan
try {
    npm run db:push -- --skip-generate 2>$null
    Write-Host "✅ Database connection successful" -ForegroundColor Green
    
    # Seed database
    Write-Host ""
    Write-Host "🌱 Seeding database with sample data..." -ForegroundColor Cyan
    npm run db:seed
    
    Write-Host ""
    Write-Host "✅ Setup complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Next steps:" -ForegroundColor Cyan
    Write-Host "   1. Update .env file with your Flutterwave API keys"
    Write-Host "   2. Run 'npm run dev' to start the development server"
    Write-Host "   3. Visit http://localhost:3000"
    Write-Host ""
    Write-Host "🔐 Admin login credentials:" -ForegroundColor Cyan
    Write-Host "   Email: admin@lekx.com"
    Write-Host "   Password: admin123"
} catch {
    Write-Host "❌ Database connection failed" -ForegroundColor Red
    Write-Host ""
    Write-Host "📝 Please:" -ForegroundColor Yellow
    Write-Host "   1. Update DATABASE_URL in .env file"
    Write-Host "   2. Ensure PostgreSQL is running"
    Write-Host "   3. Run 'npm run db:push' manually"
    Write-Host "   4. Run 'npm run db:seed' to add sample data"
}

Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "   - README.md: Full documentation"
Write-Host "   - SETUP_GUIDE.md: Detailed setup instructions"
Write-Host "   - DEPLOYMENT.md: Deployment guide"
Write-Host ""
Write-Host "🎉 Happy coding!" -ForegroundColor Green

