# Deployment Guide
## Charanvadi Temple Fundraiser

---

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the recommended platform as it's created by the Next.js team and offers the best support.

#### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Razorpay account with API keys
- PostgreSQL database (Vercel Postgres, Supabase, or Neon)

#### Steps

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the repository

3. **Configure Environment Variables**
   Add the following in Vercel Dashboard → Settings → Environment Variables:

   | Variable | Value |
   |----------|-------|
   | `DATABASE_URL` | Your PostgreSQL connection string |
   | `RAZORPAY_KEY_ID` | Your Razorpay key ID |
   | `RAZORPAY_KEY_SECRET` | Your Razorpay secret |
   | `RAZORPAY_WEBHOOK_SECRET` | Your webhook secret |
   | `NEXTAUTH_SECRET` | Generated secret (run `openssl rand -base64 32`) |
   | `NEXTAUTH_URL` | Your production URL |
   | `RESEND_API_KEY` | Your Resend API key |

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your site is live!

5. **Setup Database**
   ```bash
   # Run migrations on production
   npx prisma db push

   # Seed initial data
   npm run db:seed
   ```

6. **Configure Razorpay Webhook**
   - Go to Razorpay Dashboard → Webhooks
   - Add webhook URL: `https://your-domain.com/api/webhook/razorpay`
   - Select events: `payment.captured`, `payment.failed`, `refund.processed`
   - Copy webhook secret to Vercel environment variables

---

### Option 2: Self-Hosted

#### Prerequisites
- Node.js 18+ server
- PostgreSQL database
- Nginx or similar reverse proxy
- SSL certificate (Let's Encrypt)

#### Steps

1. **Clone and install**
   ```bash
   git clone <repo-url>
   cd charanvadi-temple-fundraiser
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

3. **Build application**
   ```bash
   npm run build
   ```

4. **Setup database**
   ```bash
   npx prisma db push
   npm run db:seed
   ```

5. **Start server**
   ```bash
   npm start
   # Or with PM2:
   pm2 start npm --name "charanvadi" -- start
   ```

6. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       return 301 https://$server_name$request_uri;
   }

   server {
       listen 443 ssl;
       server_name your-domain.com;

       ssl_certificate /path/to/cert.pem;
       ssl_certificate_key /path/to/key.pem;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## Pre-Deployment Checklist

### Environment Variables
- [ ] `DATABASE_URL` - Production database connection
- [ ] `RAZORPAY_KEY_ID` - **Live** API key (not test)
- [ ] `RAZORPAY_KEY_SECRET` - **Live** secret
- [ ] `RAZORPAY_WEBHOOK_SECRET` - Webhook verification
- [ ] `NEXTAUTH_SECRET` - Strong random secret
- [ ] `NEXTAUTH_URL` - Production URL
- [ ] `RESEND_API_KEY` - Email service key

### Razorpay Configuration
- [ ] KYC completed and approved
- [ ] Live mode enabled
- [ ] Webhook configured with production URL
- [ ] Webhook events selected correctly

### Database
- [ ] Production database created
- [ ] Migrations applied
- [ ] Seed data created (campaign, admin user)
- [ ] Backup strategy configured

### Domain & SSL
- [ ] Domain pointing to server
- [ ] SSL certificate installed
- [ ] HTTPS enforced

### Testing
- [ ] Test donation flow end-to-end
- [ ] Verify email notifications
- [ ] Test on mobile devices
- [ ] Check all languages work

---

## Post-Deployment Verification

### Functional Checks
1. Visit homepage - loads correctly
2. Switch languages - all work
3. Make test donation - completes successfully
4. Check admin dashboard - accessible
5. Verify donor wall updates

### Performance Checks
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s

### Security Checks
- [ ] HTTPS active
- [ ] No exposed secrets in logs
- [ ] Rate limiting configured

---

## Monitoring

### Recommended Tools
- **Vercel Analytics** - Built-in performance monitoring
- **Sentry** - Error tracking (optional)
- **UptimeRobot** - Uptime monitoring (free)

### Key Metrics to Monitor
- Page load time
- API response time
- Payment success rate
- Error rate

---

## Rollback Procedure

If issues occur after deployment:

### Vercel
1. Go to Vercel Dashboard → Deployments
2. Find last working deployment
3. Click "..." → "Promote to Production"

### Self-Hosted
```bash
# Rollback to previous release
git checkout <previous-commit>
npm install
npm run build
pm2 restart charanvadi
```

---

## Updating

### Regular Updates
```bash
git pull origin main
npm install
npm run build
# Vercel auto-deploys on push
```

### Database Migrations
```bash
# Review migration
npx prisma migrate diff

# Apply migration
npx prisma db push
```

---

## Support

For deployment issues:
- Check Vercel documentation: https://vercel.com/docs
- Review Next.js deployment: https://nextjs.org/docs/deployment
- Razorpay integration: https://razorpay.com/docs

---

*Deployment guide completed: 2026-01-29*
