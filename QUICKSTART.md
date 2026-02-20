# Quick Start Guide

Get your portfolio app running in 5 minutes!

## Step 1: Clone & Install (2 minutes)

```bash
# Install dependencies
npm install

# Copy example environment file
cp .env.example .env.local
```

## Step 2: Setup Supabase (2 minutes)

### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) → Sign up → Create project
2. Wait for project to initialize (2-3 minutes)
3. Copy these from **Project Settings → API**:
   - `Project URL` → paste as `NEXT_PUBLIC_SUPABASE_URL`
   - `Anon public key` → paste as `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Update `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### Create Database Tables

1. In Supabase → SQL Editor
2. Copy all SQL from `scripts/01-create-tables.sql`
3. Paste and run
4. ✅ Tables created!

## Step 3: Update Your Profile (1 minute)

### Add Your Information

In Supabase → Table Editor → `profiles` table:

1. Click the default row to edit
2. Update:
   - `name` - Your full name
   - `title` - Your job title
   - `bio` - Short bio (2-3 sentences)
   - `email` - Your contact email
   - `location` - Your city/location

### Optional: Add Images

Upload profile photo to any hosting (or use public image URL):

- `profile_image_url` - Square profile picture
- `banner_image_url` - Wide banner header

Keep URLs starting with `https://`

## Step 4: Run Locally

```bash
# Start dev server
npm run dev

# Open in browser
# Navigate to http://localhost:3000
```

✅ You should see your profile with guestbook!

## Testing Locally

1. **Profile Section**
   - See your name, title, bio, image
   - Social links clickable (if added)

2. **Skills Section**
   - Shows frontend, backend, and tools skills

3. **Guestbook**
   - Click "Sign the Guestbook"
   - Fill form (name, optional email, message)
   - Click "Submit"
   - Entry appears in the list

4. **Mobile**
   - Shrink browser window
   - Check responsive design works

## Customization (Optional)

### Change Theme Colors

Edit `app/globals.css`, update color variables:

```css
:root {
  --background: #0f1419;    /* Dark navy */
  --foreground: #e8eef5;    /* Light gray */
  --accent: #00d4ff;        /* Cyan */
  /* ... */
}
```

### Add More Sections

Copy `components/GuestbookList.tsx` pattern to create new sections.

### Add Projects

Modify `SkillsSection.tsx` or create new component with project data.

## Deploy in 2 Minutes

### Push to GitHub

```bash
git add .
git commit -m "My awesome portfolio"
git push
```

### Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import your GitHub repository
3. Add environment variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
4. Click "Deploy"
5. ✅ Live in 2-3 minutes!

## Next Steps

- [ ] Verify deployment works
- [ ] Add profile picture
- [ ] Add social media links
- [ ] Test guestbook functionality
- [ ] Setup custom domain (optional)
- [ ] Setup Flask backend (optional)
- [ ] Setup Nest.js backend (optional)

## Getting Help

- **Setup Issues?** → Read `SETUP.md`
- **Deployment Issues?** → Read `DEPLOYMENT.md`
- **Component Issues?** → Check component README files

## Frontend Architecture

```
React Components (in components/)
    ↓
Shadcn/UI Components (pre-installed)
    ↓
Tailwind CSS (styling)
    ↓
Next.js API Routes (in app/api/)
    ↓
Supabase (database)
```

## What's Included

✅ Modern React components  
✅ Responsive design (mobile-first)  
✅ Dark theme with cyan accents  
✅ Supabase integration  
✅ REST API endpoints  
✅ Guestbook functionality  
✅ Profile management  
✅ Skills showcase  
✅ Ready for deployment  
✅ Optional: Nest.js & Flask backends  

## Quick Command Reference

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm start               # Run production build

# Database
# SQL scripts in: scripts/01-create-tables.sql

# Deployment
# Instructions in: DEPLOYMENT.md
```

---

You're all set! Your portfolio is running. Now make it awesome! 🚀

Questions? Check the detailed guides:
- [SETUP.md](./SETUP.md) - Detailed setup
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy to production
