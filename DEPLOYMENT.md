# Deployment Guide - Portfolio Web App

This guide covers deploying your portfolio application to production using Vercel and optional backend services.

## Prerequisites

1. GitHub account with your repository
2. Vercel account (free tier available at [vercel.com](https://vercel.com))
3. Supabase project (already setup)
4. Environment variables configured

## Part 1: Deploy Next.js Frontend to Vercel

### Step 1: Push Code to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial portfolio app commit"

# Add your GitHub repository
git remote add origin https://github.com/yourusername/portfolio-app.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Click "Import Git Repository"
4. Select your GitHub repository
5. Click "Import"

### Step 3: Add Environment Variables

1. In Vercel project settings, go to "Environment Variables"
2. Add the following variables:

```
NEXT_PUBLIC_SUPABASE_URL = your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
```

3. Make sure these are set for all environments (Development, Preview, Production)
4. Click "Save"

### Step 4: Deploy

1. Click "Deploy"
2. Wait for deployment to complete (usually 2-3 minutes)
3. You'll get a URL like `https://portfolio-app.vercel.app`

### Verify Deployment

1. Visit your Vercel URL
2. Check that:
   - Profile loads correctly
   - Images display (if added)
   - Skills section shows all items
   - Guestbook form works
   - Can submit and see entries

## Part 2: Custom Domain (Optional)

### Add Custom Domain to Vercel

1. In Vercel project → Settings → Domains
2. Click "Add Domain"
3. Enter your custom domain (e.g., `portfolio.com`)
4. Choose domain registration option:
   - **Buy new domain** - Vercel handles everything
   - **Use existing domain** - Update DNS records yourself

### Configure DNS (If Using Existing Domain)

If you have a domain registered elsewhere:

1. Vercel will show you DNS records to add
2. Go to your domain registrar (GoDaddy, Namecheap, etc.)
3. Add the CNAME/A records Vercel provides
4. DNS propagation takes 24-48 hours
5. Vercel will automatically provision SSL certificate

## Part 3: Deploy Flask Backend (Optional)

### Option A: Deploy Flask on Render

1. Go to [render.com](https://render.com) and sign up
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Select the `backend/flask` directory

Configuration:
```
Build Command: pip install -r requirements.txt
Start Command: gunicorn -w 4 -b 0.0.0.0:$PORT app:app
```

5. Add environment variables:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`

6. Click "Create Web Service"
7. Wait for deployment (5-10 minutes)
8. Get your Flask API URL

### Option B: Deploy Flask on Railway

1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Configure root directory as `/backend/flask`
5. Add environment variables
6. Click "Deploy"

### Option C: Deploy Flask on Vercel (Advanced)

1. Create `vercel.json` in `backend/flask`:

```json
{
  "buildCommand": "pip install -r requirements.txt",
  "outputDirectory": ".",
  "functions": {
    "app.py": {
      "memory": 1024,
      "maxDuration": 30
    }
  }
}
```

2. Deploy using Vercel CLI:

```bash
vercel --prod
```

## Part 4: Deploy Nest.js Backend (Optional)

### Setup Nest.js Project

Before deploying, ensure your Nest.js project is properly configured:

```bash
# In backend/nestjs directory
npm install
npm run build
```

### Option A: Deploy on Heroku (Free Alternative)

1. Install Heroku CLI
2. Create `Procfile` in `backend/nestjs`:

```
web: npm run start:prod
```

3. Deploy:

```bash
heroku login
heroku create your-app-name
git push heroku main
heroku config:set SUPABASE_URL=...
heroku config:set SUPABASE_ANON_KEY=...
```

### Option B: Deploy on Railway

1. Similar to Flask deployment
2. Select `backend/nestjs` directory
3. Railway auto-detects Node.js
4. Deploy automatically

### Option C: Deploy on Render

1. Create Web Service on Render
2. Build Command: `npm install && npm run build`
3. Start Command: `npm run start:prod`

## Part 5: Update API Calls (If Using Separate Backends)

If you deploy Flask or Nest.js separately, update your Next.js API routes to call them:

### Example: Update `/app/api/profile/route.ts`

```typescript
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000'

export async function GET(request: NextRequest) {
  try {
    // Call external backend instead of Supabase directly
    const response = await fetch(`${BACKEND_URL}/api/profiles`)
    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
```

Then add `BACKEND_URL` environment variable in Vercel.

## Part 6: Database Backups

### Supabase Automatic Backups

1. Go to Supabase dashboard → Project Settings
2. Under "Backups", enable automatic backups
3. Default: daily backups, 7-day retention

### Manual Backup

Export your database:

```bash
# Using Supabase CLI
supabase db dump --db-url=your_connection_string > backup.sql
```

## Part 7: Monitoring & Logging

### Vercel Monitoring

1. Go to Vercel dashboard → your project → "Monitoring"
2. View:
   - Deployment history
   - Build logs
   - Runtime errors
   - Analytics

### View Logs

Click any deployment to see:
- Build logs
- Runtime logs
- Error messages

### Enable Analytics

1. Settings → "Analytics"
2. Enable to see:
   - Page views
   - User metrics
   - Performance data

## Part 8: Continuous Deployment

By default, Vercel automatically deploys on every push to `main`:

1. Make changes locally
2. Commit and push to GitHub
3. Vercel automatically deploys
4. Check deployment status in Vercel dashboard

To skip deployment, include `[skip ci]` in commit message:

```bash
git commit -m "Minor docs update [skip ci]"
```

## Part 9: Performance Optimization

### Image Optimization

Already included with Next.js Image component. Images are:
- Automatically resized
- Served in modern formats (WebP)
- Lazy-loaded

### Edge Caching

Vercel automatically:
- Caches static assets (CSS, JS, images)
- CDN distributed globally
- Automatic cache invalidation on deploy

### Database Optimization

In `SETUP.md`, we already created:
- Database indexes on frequently queried fields
- Proper relationships and foreign keys

Monitor query performance in Supabase dashboard → Database → Queries.

## Part 10: Troubleshooting

### Deployment Fails

1. Check build logs in Vercel dashboard
2. Common issues:
   - Missing environment variables
   - Syntax errors in code
   - Missing dependencies

Fix:
```bash
# Locally test build
npm run build

# Check environment variables
cat .env.local

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables Not Working

1. Verify in Vercel project → Settings → Environment Variables
2. Re-deploy after adding variables:
   - Click "Deployments" → "Redeploy"
   - Select main deployment
   - Click "Redeploy"

### Database Connection Issues

1. Check Supabase URL and keys are correct
2. Test connection:

```bash
npm run dev
# Try to load profile in browser console
```

3. Check Supabase dashboard → Project Settings → API for correct URLs

### Guestbook Not Working

1. Verify database tables exist in Supabase
2. Check profiles table has data
3. Test API manually:

```bash
curl "https://your-app.vercel.app/api/guestbook?profileId=your-profile-id"
```

### Images Not Loading

1. Check image URLs are publicly accessible
2. If using Supabase Storage, enable public access
3. Verify CORS settings (if external images)

## Part 11: Security Best Practices

### Never Commit Secrets

Use `.env.local` and `.gitignore`:

```
.env.local
.env.*.local
node_modules/
```

### Vercel Secrets Management

1. Use Vercel environment variables for all secrets
2. Never commit API keys
3. Rotate keys regularly

### CORS Configuration

Supabase allows CORS by default. If needed, restrict in Supabase:

Settings → API → CORS configuration

### Rate Limiting

For public APIs (guestbook), consider adding rate limiting:

```typescript
// In Next.js API route
import { Ratelimit } from '@upstash/ratelimit'

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '1 h'),
})

const { success } = await ratelimit.limit(request.ip)
if (!success) return new Response('Rate limited', { status: 429 })
```

## Part 12: Post-Deployment Checklist

- [ ] Next.js frontend deployed and accessible
- [ ] All environment variables configured
- [ ] Profile page loads correctly
- [ ] Images display properly
- [ ] Guestbook form works
- [ ] Can view guestbook entries
- [ ] Skills section displays all skills
- [ ] Mobile responsive design working
- [ ] Analytics enabled in Vercel
- [ ] Database backups configured
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active (green lock in browser)
- [ ] Error pages handled properly
- [ ] Email notifications enabled for deployments

## Part 13: Regular Maintenance

### Weekly
- Check Vercel analytics for issues
- Monitor database query performance

### Monthly
- Review deployment history
- Check security updates for dependencies
- Test critical functionality

### Quarterly
- Update Node.js/Next.js version
- Review and update dependencies
- Analyze performance metrics

## Contact & Support

- **Vercel Help**: [vercel.com/help](https://vercel.com/help)
- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Render Docs**: [render.com/docs](https://render.com/docs)

---

Your portfolio app is now live! Celebrate, then start adding more features and content.
