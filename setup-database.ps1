# Quick PostgreSQL setup script for Windows

Write-Host "Setting up PostgreSQL for LEKX Online Tickets..." -ForegroundColor Green

# Check if PostgreSQL is already installed
$pgService = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue

if ($pgService) {
    Write-Host "PostgreSQL service found. Starting it..." -ForegroundColor Yellow
    Start-Service $pgService.Name
    Write-Host "PostgreSQL service started!" -ForegroundColor Green
} else {
    Write-Host "PostgreSQL not found. Please install it manually:" -ForegroundColor Red
    Write-Host "1. Download from: https://www.postgresql.org/download/windows/" -ForegroundColor Cyan
    Write-Host "2. Install with default settings" -ForegroundColor Cyan
    Write-Host "3. Remember the password you set for 'postgres' user" -ForegroundColor Cyan
    Write-Host "4. Run this script again" -ForegroundColor Cyan
}

# Try to run database setup
try {
    Write-Host "Setting up database..." -ForegroundColor Yellow
    npx prisma db push
    npx prisma db seed
    Write-Host "Database setup completed!" -ForegroundColor Green
} catch {
    Write-Host "Database setup failed. Please check your connection." -ForegroundColor Red
}
