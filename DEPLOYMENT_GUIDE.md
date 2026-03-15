# InsightBoard - Complete Deployment Guide

> Last Updated: March 15, 2026
> Project: InsightBoard Analytics Dashboard (Next.js 16)

---

## 📋 Pre-Deployment Checklist

### ✅ Build Status
- [x] Production build succeeds: `npm run build` ✅
- [x] All 13 routes compile without errors ✅
- [x] TypeScript checks pass ✅
- [x] Sentry example test files removed ✅

### ⚠️ Configuration Required (CRITICAL)
- [ ] Production PostgreSQL database created
- [ ] Clerk production API keys obtained
- [ ] Environment variables configured for production
- [ ] Database schema synced with production database

---

## 🚀 Deployment Options

### **Option 1: Vercel (RECOMMENDED - Easiest)**

Vercel is purpose-built for Next.js and includes:
- ✅ Automatic deployments from git
- ✅ Environment variables management
- ✅ Built-in analytics & monitoring
- ✅ Free tier available
- ✅ Serverless databases supported

#### Steps:

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub account

2. **Connect Repository**
   - Click "New Project"
   - Import your GitHub repository
   - Select "Next.js" framework (auto-detected)

3. **Configure Environment Variables**
   - In Vercel dashboard → Settings → Environment Variables
   - Add all variables from `.env.example`:
     ```
     NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
     CLERK_SECRET_KEY=sk_live_...
     DATABASE_URL=postgresql://...
     NEXT_PUBLIC_APP_URL=https://yourdomain.com
     NEXT_PUBLIC_SENTRY_ORG=your-org
     NEXT_PUBLIC_SENTRY_PROJECT=your-project
     NEXT_PUBLIC_SENTRY_AUTH_TOKEN=sntrys_...
     ```

4. **Deploy**
   - Click "Deploy"
   - Wait ~3-5 minutes for build
   - Your app is live on `yourapp.vercel.app`

5. **Custom Domain**
   - Settings → Domains
   - Add your domain
   - Follow DNS instructions

---

### **Option 2: AWS/DigitalOcean App Platform**

For more control and self-hosted options.

#### AWS Amplify Hosting:

1. **Connect Repository**
   - AWS Amplify → New App
   - Connect GitHub repository

2. **Set Build Settings**
   - Framework: Next.js
   - Build command: `npm run build`
   - Start command: `npm start`

3. **Environment Variables**
   - Add environment variables in App settings

4. **Deploy**
   - Click Deploy

#### DigitalOcean App Platform:

1. **Connect Repository**
   - DigitalOcean App Platform → Create App
   - Connect GitHub

2. **Configure App**
   - Framework: Node.js (Next.js will be auto-detected)
   - Add environment variables

3. **Deploy**
   - Click Deploy

---

### **Option 3: Docker + VPS (DigitalOcean/Linode/AWS EC2)**

For maximum control.

#### Create Dockerfile:

```dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build Next.js app
RUN npm run build

# Expose port
EXPOSE 3000

# Start app
CMD ["npm", "start"]
```

#### Deploy to VPS:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push
   ```

2. **SSH into VPS**
   ```bash
   ssh root@your-vps-ip
   ```

3. **Clone & Setup**
   ```bash
   git clone your-repo-url
   cd InsightBoard

   # Create .env file with production values
   nano .env.local
   ```

4. **Use Docker Compose**

   Create `docker-compose.yml`:
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - NODE_ENV=production
         - DATABASE_URL=postgresql://...
         - NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
         - CLERK_SECRET_KEY=...
         - NEXT_PUBLIC_APP_URL=https://yourdomain.com
       restart: always

     postgres:
       image: postgres:16
       volumes:
         - postgres_data:/var/lib/postgresql/data
       environment:
         POSTGRES_PASSWORD: your-secure-password
         POSTGRES_DB: insightboard
       restart: always

   volumes:
     postgres_data:
   ```

   Run:
   ```bash
   docker-compose up -d
   ```

---

## 🗄️ Database Setup

### Step 1: Create PostgreSQL Database

**Option A: Using Vercel Postgres** (Recommended for Vercel)
- When deploying to Vercel, use Vercel Postgres
- Get connection string from Vercel dashboard
- Add to environment variables

**Option B: Self-Hosted PostgreSQL**
- Install PostgreSQL on your server
- Create database:
  ```bash
  createdb insightboard
  ```

**Option C: Cloud Provider**
- AWS RDS PostgreSQL
- Google Cloud SQL
- DigitalOcean Managed Databases

### Step 2: Sync Prisma Schema

```bash
# SSH into your production environment or run locally

# Set production DATABASE_URL
export DATABASE_URL="postgresql://user:pass@host:5432/insightboard"

# Sync schema
npx prisma db push

# Verify schema
npx prisma db seed  # (optional if seed file exists)
```

---

## 🔐 Clerk Webhook Configuration

This is **CRITICAL** for user authentication to work.

1. **Get Your Production Webhook URL**
   - If using Vercel: `https://yourdomain.com/api/webhooks/clerk`
   - If self-hosted: `https://your-vps-domain.com/api/webhooks/clerk`

2. **Configure in Clerk Dashboard**
   - Log in to https://dashboard.clerk.com
   - Development → Webhooks
   - Click "Add Endpoint"
   - Paste your webhook URL
   - Select Events:
     - ✅ user.created
     - ✅ user.updated
     - ✅ user.deleted
   - Click "Create"

3. **Update Clerk Redirect URLs**
   - In Clerk Dashboard → Settings → URLs
   - Add your production domain:
     ```
     Sign in URL: https://yourdomain.com/sign-in
     Sign up URL: https://yourdomain.com/sign-up
     After sign in: https://yourdomain.com/dashboard
     After sign up: https://yourdomain.com/dashboard
     ```

---

## 🔧 Production Environment Variables

### **Required Variables**

```bash
# Clerk (Get from Clerk Dashboard - Production)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_xxxxx  # NOT pk_test_
CLERK_SECRET_KEY=sk_live_xxxxx                    # NOT sk_test_

# Database (Must be production database)
DATABASE_URL=postgresql://user:password@host:5432/insightboard

# App URL
NEXT_PUBLIC_APP_URL=https://yourdomain.com        # Must be https in production
```

### **Optional Variables**

```bash
# Sentry Error Tracking
NEXT_PUBLIC_SENTRY_ORG=your-org-name
NEXT_PUBLIC_SENTRY_PROJECT=your-project-name
NEXT_PUBLIC_SENTRY_AUTH_TOKEN=sntrys_xxxxx
```

---

## 🚨 Security Checklist

- [ ] **Never commit `.env.local`** (already in `.gitignore` ✅)
- [ ] **Use production Clerk keys** NOT test keys (pk_test_, sk_test_)
- [ ] **Use strong database password** (min 16 characters, mix of types)
- [ ] **Enable HTTPS** (automatic on Vercel, configure on VPS)
- [ ] **Set NEXT_PUBLIC_APP_URL** to production domain
- [ ] **Configure Clerk webhook** with production URL
- [ ] **Update CORS origins** if using external APIs
- [ ] **Run `npm run build`** locally before deploying
- [ ] **Test Clerk auth flow** on production before going live

---

## ✅ Post-Deployment Testing

### Test These Critical Flows:

1. **Authentication**
   - [ ] Sign up works
   - [ ] Sign in works
   - [ ] Clerk webhook creates user in database
   - [ ] Sign out works

2. **Dashboard**
   - [ ] Can access `/dashboard` when signed in
   - [ ] Analytics page loads
   - [ ] Users page loads
   - [ ] Settings page loads

3. **Database**
   - [ ] User data persists in PostgreSQL
   - [ ] API routes work (`/api/users`, `/api/metrics`)

4. **Error Tracking**
   - [ ] Errors logged to Sentry (if configured)
   - [ ] Source maps available in Sentry

### Manual Testing Commands:

```bash
# Test webhook locally
curl -X POST http://localhost:3000/api/webhooks/clerk \
  -H "Content-Type: application/json" \
  -d '{"type":"user.created","data":{"id":"test_user"}}'

# Check logs
# Vercel: vercel logs
# Docker: docker-compose logs app
```

---

## 📊 Monitoring & Logs

### **Vercel**
- Dashboard automatically shows deployment logs
- Analytics tab shows performance metrics
- Visit: https://vercel.com/dashboard

### **Docker**
```bash
# View logs
docker-compose logs -f app

# Check app status
docker-compose ps
```

### **Sentry** (if configured)
- Visit https://sentry.io
- Errors automatically reported
- Track performance issues

---

## 🔄 Continuous Deployment

### **GitHub Actions** (Optional but Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Run linter
        run: npm run lint

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: vercel/action@main
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 🆘 Troubleshooting

### **Build Fails**
```bash
# Clear cache and retry
rm -rf .next
npm run build
```

### **Database Connection Error**
```bash
# Test connection
npx prisma db execute --stdin
# Paste: SELECT NOW();
```

### **Clerk Auth Not Working**
- Check Clerk keys are production keys (pk_live_, sk_live_)
- Verify redirect URLs in Clerk dashboard
- Check webhook is configured correctly

### **404 on Routes**
- Ensure build completed successfully
- Check route paths in Next.js app

---

## 📞 Quick Reference

| Service | Link | Setup |
|---------|------|-------|
| Vercel | https://vercel.com | ~5 mins |
| Clerk Dashboard | https://dashboard.clerk.com | 2 mins setup |
| Sentry | https://sentry.io | Optional |
| PostgreSQL | Community docs | Depends |

---

## 🎯 Next Steps

1. ✅ **Review Pre-Deployment Checklist** above
2. ✅ **Choose deployment platform** (recommended: Vercel)
3. ✅ **Set up database** (PostgreSQL)
4. ✅ **Get production API keys** (Clerk)
5. ✅ **Configure environment variables**
6. ✅ **Deploy application**
7. ✅ **Configure Clerk webhook**
8. ✅ **Run post-deployment tests**
9. ✅ **Monitor errors** (Sentry/Vercel logs)

---

**You're ready to deploy! 🚀**

If you have any issues, check the troubleshooting section or contact support for your hosting platform.
