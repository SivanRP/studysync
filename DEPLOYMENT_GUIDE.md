# 🚀 StudySync Deployment Guide

## 📋 Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Google OAuth credentials
- Domain name (for production)

## 🔧 Environment Setup

### 1. Database Setup

**Option A: Local PostgreSQL**
```bash
# Install PostgreSQL locally
brew install postgresql  # macOS
sudo apt-get install postgresql  # Ubuntu

# Create database
createdb studysync
```

**Option B: Cloud Database (Recommended for production)**
- [Supabase](https://supabase.com) (Free tier available)
- [Railway](https://railway.app) (Free tier available)
- [Neon](https://neon.tech) (Free tier available)

### 2. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - Development: `http://localhost:3000/api/auth/callback/google`
   - Production: `https://yourdomain.com/api/auth/callback/google`

### 3. Environment Variables

Create `.env.local` file:

```bash
# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# NextAuth
NEXTAUTH_URL="https://yourdomain.com"  # Production URL
NEXTAUTH_SECRET="your-super-secret-key-here"
NEXTAUTH_DEBUG="false"  # Set to false in production
NEXTAUTH_ALLOW_DEMO="0"  # Disable demo mode in production

# Google OAuth
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# AI Services (Optional)
COHERE_API_KEY="your-cohere-api-key"
OPENAI_API_KEY="your-openai-api-key"

# Email Service (Optional)
SENDGRID_API_KEY="your-sendgrid-api-key"

# Stripe (Optional)
STRIPE_SECRET_KEY="your-stripe-secret-key"
STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"

# Environment
NODE_ENV="production"
```

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel
   ```

2. **Configure Environment Variables**
   - Go to Vercel Dashboard → Project → Settings → Environment Variables
   - Add all variables from `.env.local`

3. **Database Setup**
   - Use Vercel Postgres or external database
   - Run migrations: `vercel env pull .env.local && npx prisma migrate deploy`

### Option 2: Railway

1. **Deploy to Railway**
   ```bash
   # Install Railway CLI
   npm install -g @railway/cli
   
   # Login and deploy
   railway login
   railway init
   railway up
   ```

2. **Add PostgreSQL Database**
   - Railway Dashboard → New → Database → PostgreSQL
   - Copy connection string to `DATABASE_URL`

### Option 3: DigitalOcean App Platform

1. **Create App**
   - Connect GitHub repository
   - Select Node.js buildpack
   - Set build command: `npm run build`
   - Set run command: `npm start`

2. **Add Database**
   - Create managed PostgreSQL database
   - Add connection string to environment variables

### Option 4: Docker Deployment

1. **Build Docker Image**
   ```bash
   docker build -t studysync .
   ```

2. **Run with Docker Compose**
   ```bash
   # Update docker-compose.yml with production settings
   docker-compose up -d
   ```

## 📊 Database Migration

After deployment, run database migrations:

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# Seed database (optional)
npx prisma db seed
```

## 🔒 Security Checklist

- [ ] Set `NEXTAUTH_SECRET` to a strong random string
- [ ] Set `NODE_ENV=production`
- [ ] Disable `NEXTAUTH_ALLOW_DEMO` in production
- [ ] Use HTTPS in production
- [ ] Set up proper CORS policies
- [ ] Enable rate limiting
- [ ] Set up monitoring and logging

## 🧪 Testing Deployment

1. **Health Check**
   ```bash
   curl https://yourdomain.com/api/health
   ```

2. **Test Authentication**
   - Try Google sign-in
   - Test demo login (if enabled)

3. **Test Features**
   - Create flashcards
   - Start focus session
   - Join/create groups
   - Test AI responses

## 📈 Monitoring & Analytics

### Recommended Tools

- **Vercel Analytics**: Built-in performance monitoring
- **Sentry**: Error tracking and performance monitoring
- **PostHog**: User analytics and feature flags
- **Uptime Robot**: Uptime monitoring

### Setup Sentry

```bash
npm install @sentry/nextjs

# Add to next.config.mjs
import { withSentryConfig } from '@sentry/nextjs';

const nextConfig = {
  // your existing config
};

export default withSentryConfig(nextConfig, {
  // Sentry config
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example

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
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm ci
      - run: npm run build
      - run: npm run test
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🚨 Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check `DATABASE_URL` format
   - Ensure database is accessible from deployment platform
   - Run migrations: `npx prisma migrate deploy`

2. **Google OAuth Errors**
   - Verify redirect URIs in Google Console
   - Check `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
   - Ensure `NEXTAUTH_URL` matches your domain

3. **Build Errors**
   - Check Node.js version compatibility
   - Ensure all dependencies are installed
   - Check for TypeScript errors

4. **Environment Variables**
   - Verify all required variables are set
   - Check variable names match exactly
   - Ensure no trailing spaces or quotes

### Debug Commands

```bash
# Check environment variables
vercel env ls

# View deployment logs
vercel logs

# Test database connection
npx prisma db push

# Check build locally
npm run build
```

## 📞 Support

If you encounter issues:

1. Check the [GitHub Issues](https://github.com/your-repo/issues)
2. Review deployment platform documentation
3. Check Next.js and Prisma documentation
4. Contact support with specific error messages

## 🎉 Success!

Once deployed, your StudySync app will be available at your domain with:
- ✅ Google OAuth authentication
- ✅ Real-time chat and video calling
- ✅ AI-powered study assistance
- ✅ Habit tracking and analytics
- ✅ Smart flashcards with spaced repetition
- ✅ Focus mode with Pomodoro timer
- ✅ Group collaboration features

Happy studying! 📚✨
