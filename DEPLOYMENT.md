# Deployment Guide - LEKX Online Tickets

## Recommended Hosting Platforms

### Frontend + Backend
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Railway**

### Database
- **Supabase** (Free tier available)
- **Railway** (PostgreSQL)
- **AWS RDS**
- **DigitalOcean Managed Databases**

## Deployment to Vercel

### 1. Prepare Your Code

```bash
# Ensure all changes are committed
git add .
git commit -m "Ready for deployment"
git push
```

### 2. Deploy to Vercel

#### Option A: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts
```

#### Option B: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Configure project settings

### 3. Configure Environment Variables

In Vercel Dashboard → Settings → Environment Variables:

```env
DATABASE_URL=postgresql://user:password@host:5432/dbname
JWT_SECRET=your-production-secret
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_PROD-xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_PROD-xxxxx
FLUTTERWAVE_ENCRYPTION_KEY=xxxxx
APP_URL=https://yourdomain.com
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-nextauth-secret
```

### 4. Set Up Database

#### Using Supabase (Recommended)
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get connection string from Settings → Database
4. Run migrations:

```bash
# Update DATABASE_URL in .env
npm run db:push
npm run db:seed
```

### 5. Configure Flutterwave Webhook

1. Go to Flutterwave Dashboard
2. Settings → Webhooks
3. Add webhook: `https://yourdomain.com/api/webhook/flutterwave`
4. Select event: `charge.completed`

### 6. Update APP_URL

After deployment, update APP_URL to your production domain:
- Vercel provides a URL like: `https://lekx-tickets.vercel.app`

## Deployment to Railway

### 1. Create Railway Account
Go to [railway.app](https://railway.app)

### 2. Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Connect your repository

### 3. Add PostgreSQL Database
1. Click "+ New"
2. Select "Database" → "Add PostgreSQL"
3. Railway will provide DATABASE_URL automatically

### 4. Configure Environment Variables
In Railway Dashboard → Variables:

```env
JWT_SECRET=your-production-secret
FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_PROD-xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_PROD-xxxxx
FLUTTERWAVE_ENCRYPTION_KEY=xxxxx
APP_URL=https://yourdomain.com
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-nextauth-secret
```

### 5. Deploy
Railway will automatically deploy on push to main branch.

## Database Migrations

### Production Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push schema to production database
DATABASE_URL="production-url" npm run db:push

# Seed with initial data (optional)
DATABASE_URL="production-url" npm run db:seed
```

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. SSL certificate is automatic

### Railway
1. Go to Settings → Domains
2. Add custom domain
3. Configure DNS records
4. Railway provides SSL automatically

## SSL/HTTPS Configuration

Both Vercel and Railway provide automatic SSL certificates. Ensure:
- Your domain is properly configured
- DNS records are set correctly
- Wait for SSL certificate to provision (can take a few minutes)

## Monitoring and Logs

### Vercel
- View logs in Dashboard → Deployments → Logs
- Set up monitoring alerts

### Railway
- View logs in Dashboard → Deployments
- Set up log retention

## Performance Optimization

### 1. Enable Caching
```javascript
// In next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
        ],
      },
    ];
  },
};
```

### 2. Database Connection Pooling
Consider using connection pooling services:
- **PgBouncer**
- **Supabase Connection Pooler**
- **Railway's built-in pooling**

### 3. CDN Configuration
- Vercel provides automatic CDN
- Configure custom CDN if needed

## Security Checklist

- [ ] Use strong JWT_SECRET (32+ random characters)
- [ ] Use production Flutterwave API keys
- [ ] Enable HTTPS/SSL
- [ ] Set secure cookie settings
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable database backups
- [ ] Use environment variables for all secrets
- [ ] Regular security updates

## Backup Strategy

### Database Backups
1. **Supabase**: Automatic daily backups
2. **Railway**: Manual backups via dashboard
3. **AWS RDS**: Automated backups enabled

### Manual Backup
```bash
# Export database
pg_dump DATABASE_URL > backup.sql

# Restore
psql DATABASE_URL < backup.sql
```

## Scaling Considerations

### Horizontal Scaling
- Vercel: Automatic
- Railway: Automatic with multiple instances

### Database Scaling
- Use read replicas for heavy read operations
- Implement connection pooling
- Monitor query performance

### Caching Strategy
- Implement Redis for session storage
- Cache frequently accessed data
- Use Next.js ISR for static pages

## Troubleshooting Production Issues

### Check Logs
```bash
# Vercel
vercel logs

# Railway
# View in dashboard
```

### Common Issues

1. **Database Connection Timeout**
   - Check connection pool settings
   - Verify DATABASE_URL
   - Check firewall rules

2. **Payment Webhook Not Working**
   - Verify webhook URL is accessible
   - Check Flutterwave webhook logs
   - Ensure HTTPS is enabled

3. **Build Failures**
   - Check build logs
   - Verify all environment variables
   - Ensure dependencies are correct

## Post-Deployment Testing

1. Test all payment flows
2. Verify QR code scanning works
3. Test admin login and dashboard
4. Check mobile responsiveness
5. Verify all API endpoints
6. Test webhook delivery
7. Monitor error rates

## Maintenance

### Regular Updates
```bash
# Update dependencies
npm update

# Update Prisma
npm update @prisma/client prisma

# Test locally before deploying
npm run build
npm start
```

### Monitoring
- Set up error tracking (Sentry, LogRocket)
- Monitor performance (Vercel Analytics)
- Track payment success rates
- Monitor database performance

## Support Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Prisma Deployment](https://www.prisma.io/docs/guides/deployment)

## Cost Estimation

### Small Scale (100-1000 users/month)
- **Vercel**: Free tier sufficient
- **Supabase**: Free tier sufficient
- **Flutterwave**: 1.4% + ₦2 per transaction
- **Total**: ~$0-20/month

### Medium Scale (1000-10000 users/month)
- **Vercel**: Hobby plan ($20/month)
- **Supabase**: Pro plan ($25/month)
- **Total**: ~$45-100/month

### Large Scale (10000+ users/month)
- **Vercel**: Pro plan ($20/user/month)
- **Supabase**: Team plan (custom pricing)
- **Total**: Custom pricing

---

**Ready to deploy?** Follow the steps above and your LEKX Online Tickets system will be live in minutes! 🚀

