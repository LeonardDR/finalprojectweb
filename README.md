# Portfolio Web App - Modern Full-Stack Portfolio with Guestbook (working right now)

A beautiful, modern portfolio website built with Next.js, React, Supabase, and Tailwind CSS. Features a public guestbook, skills showcase, and responsive design. Ready for production deployment.

## 🚀 Quick Start

Get your portfolio live in **5 minutes**:

```bash
# 1. Install dependencies
npm install

# 2. Setup Supabase (see QUICKSTART.md for details)
# Copy NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local

# 3. Create database tables
# Run SQL from scripts/01-create-tables.sql in Supabase

# 4. Start dev server
npm run dev

# 5. Open http://localhost:3000
```

**Full guide**: See `QUICKSTART.md` for detailed 5-minute setup.

## ✨ Features

### Personal Profile Dashboard
- Profile header with banner and profile picture
- Bio, title, location, and social links
- Responsive modern design with dark theme
- Cyan accent color for visual appeal

### Skills Showcase
- Categorized skills (Frontend, Backend, Tools)
- Interactive badge display
- Easy to customize
- Optional Vue.js component available

### Public Guestbook
- No authentication required
- Visitors can sign and leave messages
- Real-time updates
- Form validation
- Chronologically sorted entries

### Professional Design
- Modern dark theme (#0f1419 background)
- Cyan accent color (#00d4ff)
- Mobile-first responsive design
- Optimized for all devices
- Fast page loads with CDN

## 📋 Tech Stack

- **Frontend**: Next.js 16, React 19.2, TypeScript
- **UI Framework**: Shadcn/UI with Radix UI
- **Styling**: Tailwind CSS 4.1
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Optional**: Nest.js, Flask, Vue.js

## 📁 Project Structure

```
app/                    # Next.js pages and API routes
├── page.tsx           # Home page
├── layout.tsx         # Root layout
├── globals.css        # Global styles
└── api/              # REST API endpoints
    ├── profile/      # Profile endpoints
    └── guestbook/    # Guestbook endpoints

components/            # Reusable React components
├── ProfileHeader.tsx   # Profile display
├── ProfileDashboard.tsx # Main dashboard
├── SkillsSection.tsx   # Skills showcase
├── GuestbookForm.tsx   # Guestbook form
├── GuestbookList.tsx   # Guestbook display
└── vue/              # Vue.js components (optional)

lib/
├── supabase.ts       # Database client
└── utils.ts          # Utilities

scripts/
└── 01-create-tables.sql # Database schema

backend/
├── nestjs/           # Nest.js backend (optional)
└── flask/            # Flask backend (optional)
```

## 🔧 Installation

### Prerequisites
- Node.js 18+
- npm or pnpm
- Free Supabase account
- (Optional) GitHub for deployment

### Setup Steps

1. **Clone and Install**
   ```bash
   npm install
   cp .env.example .env.local
   ```

2. **Setup Supabase**
   - Create project at [supabase.com](https://supabase.com)
   - Copy `Project URL` and `Anon Key`
   - Add to `.env.local`:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
     ```

3. **Create Database**
   - Go to Supabase SQL Editor
   - Run `scripts/01-create-tables.sql`
   - Verify tables created in Table Editor

4. **Update Profile**
   - In Supabase → Table Editor → profiles
   - Edit the default row with your info:
     - name, title, bio
     - email, location
     - image URLs
     - social links

5. **Run Locally**
   ```bash
   npm run dev
   # Open http://localhost:3000
   ```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click Deploy

**More details**: See `DEPLOYMENT.md`

### Optional: Deploy Backends

- **Flask**: Render, Railway, or Vercel Serverless
- **Nest.js**: Render, Railway, or Heroku

See `backend/flask/README.md` and `backend/nestjs/README.md` for details.

## 📖 Documentation

- **`QUICKSTART.md`** - 5-minute setup guide
- **`SETUP.md`** - Detailed installation and configuration
- **`DEPLOYMENT.md`** - Production deployment guide
- **`PROJECT_SUMMARY.md`** - Complete project overview

## 🎨 Customization

### Change Colors
Edit `app/globals.css`:
```css
:root {
  --background: #0f1419;    /* Dark navy */
  --foreground: #e8eef5;    /* Light gray */
  --accent: #00d4ff;        /* Cyan */
  /* ... */
}
```

### Update Profile
Edit in Supabase Table Editor → profiles table (no code needed!)

### Add Images
- Upload to image hosting service
- Copy public URL
- Add to profiles table

### Add Skills
Modify `components/SkillsSection.tsx` and update skills arrays.

## 📊 API Endpoints

### Profile
- `GET /api/profile?id=xxx` - Get profile
- `PUT /api/profile` - Update profile

### Guestbook
- `GET /api/guestbook?profileId=xxx` - Get entries
- `POST /api/guestbook` - Add entry

All endpoints return JSON with proper error handling.

## 🛡️ Security

- ✅ Supabase Row Level Security ready
- ✅ Environment variables for secrets
- ✅ CORS configured
- ✅ Input validation
- ✅ No hardcoded sensitive data

## ⚡ Performance

- Automatic image optimization (Next.js)
- Global CDN (Vercel)
- Database indexes pre-configured
- Static generation where possible
- ~90+ Lighthouse score

## 🔐 Cost

**Completely free to run:**
- Vercel: Free tier for Next.js
- Supabase: Free tier (500MB database)
- Domain: Free `.vercel.app` subdomain

Optional paid services:
- Custom domain: ~$12/year
- Pro tier Vercel: $20/month (rarely needed)
- Pro tier Supabase: $25/month (when scaling)

## 📱 Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile: All modern browsers

## 🐛 Troubleshooting

### Environment Variables Not Working
1. Check `.env.local` file exists
2. Verify URLs and keys are correct
3. Restart dev server

### Database Connection Error
1. Verify Supabase project is active
2. Check API keys in Supabase dashboard
3. Ensure tables were created

### Guestbook Not Showing
1. Check profiles table has data
2. Verify profileId matches
3. Check browser console for errors

### Images Not Loading
1. Verify image URLs are public
2. Check CORS settings
3. Try different image hosting

**More help**: See `DEPLOYMENT.md` troubleshooting section

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/UI Components](https://ui.shadcn.com)
- [React Documentation](https://react.dev)

## 🎯 Future Enhancements

Short term:
- [ ] Add blog section
- [ ] Add project gallery
- [ ] Add contact form
- [ ] Dark/light mode toggle

Medium term:
- [ ] Admin dashboard
- [ ] Guestbook moderation
- [ ] Blog comments
- [ ] Email notifications

Long term:
- [ ] Real-time chat (WebSockets)
- [ ] Advanced analytics
- [ ] Community features
- [ ] Mobile app

## 🤝 Contributing

Feel free to:
- Fork and modify for your portfolio
- Share improvements
- Report issues
- Suggest features

## 📄 License

MIT - Use freely for personal and commercial projects.

## ⭐ Show Your Support

If you find this useful:
- Star the repository
- Share with others
- Use in your portfolio
- Send feedback

## 💬 Questions?

Check these in order:
1. `QUICKSTART.md` for quick setup
2. `SETUP.md` for detailed configuration
3. `DEPLOYMENT.md` for production issues
4. Component README files for specific features
5. External docs linked in this file

## 🎉 Next Steps

1. **Clone/Install** → `npm install`
2. **Setup Supabase** → 2 minutes
3. **Create Tables** → `scripts/01-create-tables.sql`
4. **Update Profile** → Edit Supabase table
5. **Run Locally** → `npm run dev`
6. **Deploy** → Push to GitHub + Vercel

**You'll be live in less than 30 minutes!**

---

**Built with**: Next.js + React + Supabase + Tailwind CSS  
**Deployed on**: Vercel  
**Updated**: February 2026  
**Status**: Production Ready ✅

Happy building! Your portfolio awaits! 🚀
