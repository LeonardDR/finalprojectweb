# Portfolio Web App - Complete Setup Guide

This is a modern portfolio web application built with Next.js, React, Vue.js, Supabase, and optional Nest.js & Flask backends.

## Tech Stack

**Frontend:**
- Next.js 16 (React 19.2)
- React Components
- Vue.js 3 (Skills Section)
- Tailwind CSS
- Shadcn/UI
- TypeScript

**Database:**
- Supabase (PostgreSQL)
- Real-time updates

**Optional Backends:**
- Nest.js (Advanced Node.js backend)
- Flask (Python microservice)

**Deployment:**
- Vercel (Frontend)

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo>
cd portfolio-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Copy your project URL and API keys
4. Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. Setup Database Tables

1. Go to Supabase dashboard → SQL Editor
2. Run the SQL script from `scripts/01-create-tables.sql`
3. This creates:
   - `profiles` table (your profile data)
   - `guestbook_entries` table (visitor messages)

### 5. Update Your Profile

Edit the default profile in the database:
- Go to Supabase → Table Editor → profiles
- Update the default profile with your information:
  - name, title, bio
  - email, location
  - profile_image_url, banner_image_url
  - social links (github_url, linkedin_url, etc.)

### 6. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       ├── profile/          # Profile API routes
│       └── guestbook/        # Guestbook API routes
├── components/
│   ├── ProfileHeader.tsx      # Profile header component
│   ├── ProfileDashboard.tsx   # Main dashboard
│   ├── SkillsSection.tsx      # Skills (with Vue.js integration)
│   ├── GuestbookForm.tsx      # Guestbook form
│   └── GuestbookList.tsx      # Guestbook list
├── lib/
│   ├── supabase.ts           # Supabase client & types
│   └── utils.ts              # Utility functions
├── scripts/
│   └── 01-create-tables.sql  # Database setup
├── backend/
│   ├── nestjs/               # Optional Nest.js backend
│   └── flask/                # Optional Flask backend
└── public/                   # Static assets
```

## Features

### 1. Personal Profile Dashboard
- Profile header with banner and profile picture
- Bio, title, and location
- Social media links (GitHub, LinkedIn, Twitter, Portfolio)
- Responsive design

### 2. Skills Section
- Frontend skills (React, Vue.js, Next.js, etc.)
- Backend skills (Node.js, Flask, Nest.js, etc.)
- Tools & platforms
- Organized by category

### 3. Experience & Education
- Rich text sections for career history
- Education details
- Editable via database

### 4. Public Guestbook
- Visitors can sign the guestbook without authentication
- Name, email (optional), and message
- Real-time updates
- Chronologically sorted entries

### 5. Responsive Design
- Mobile-first approach
- Works on all screen sizes
- Modern dark theme (customizable)

## Customization

### Change Theme Colors

Edit `app/globals.css`:

```css
:root {
  --background: #0f1419;      /* Dark navy */
  --foreground: #e8eef5;      /* Light gray */
  --accent: #00d4ff;          /* Cyan */
  /* ... other colors ... */
}
```

### Add Profile Picture

1. Upload image to a hosting service (Vercel Blob, Supabase Storage, or external URL)
2. Update profile in Supabase:
   - `profile_image_url`: Link to profile picture
   - `banner_image_url`: Link to banner image

### Update Experience/Education

In Supabase, the `experience` and `education` fields support HTML:

```html
<div>
  <h4>Senior Developer</h4>
  <p>Company Name | 2020 - Present</p>
  <p>Description of role and achievements</p>
</div>
```

### Add More Projects

Modify the `profile.tsx` to add a projects section, or create a new "Projects" page.

## Optional: Setup Nest.js Backend

For advanced features like real-time updates or complex business logic:

1. Navigate to `backend/nestjs/`
2. Follow the README.md in that directory
3. Deploy separately or on the same Vercel project

## Optional: Setup Flask Backend

For Python-specific needs (ML models, data analysis, etc.):

1. Navigate to `backend/flask/`
2. Follow the README.md in that directory
3. Deploy on a separate service (Vercel, Render, Railway, etc.)

## Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial portfolio app"
git push origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click "Deploy"

### 3. Custom Domain (Optional)

1. In Vercel project settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## Database Setup Details

### Profiles Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | VARCHAR | Full name |
| title | VARCHAR | Job title/role |
| bio | TEXT | Short biography |
| email | VARCHAR | Email address |
| location | VARCHAR | City/location |
| profile_image_url | VARCHAR | URL to profile image |
| banner_image_url | VARCHAR | URL to banner image |
| github_url | VARCHAR | GitHub profile URL |
| linkedin_url | VARCHAR | LinkedIn profile URL |
| twitter_url | VARCHAR | Twitter profile URL |
| portfolio_url | VARCHAR | Portfolio website URL |
| skills | TEXT[] | Array of skills |
| experience | TEXT | HTML/text for experience |
| education | TEXT | HTML/text for education |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

### Guestbook Entries Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| profile_id | UUID | Foreign key to profiles |
| visitor_name | VARCHAR | Name of visitor |
| visitor_email | VARCHAR | Email of visitor (optional) |
| message | TEXT | Guestbook message |
| created_at | TIMESTAMP | When entry was created |
| updated_at | TIMESTAMP | Last update timestamp |

## Troubleshooting

### "Missing Supabase environment variables"
- Check that `.env.local` file exists
- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set correctly

### Guestbook not showing entries
- Verify the profiles table has data
- Check that you're using the correct profile ID
- Check browser console for API errors

### Images not loading
- Verify image URLs are correct and publicly accessible
- Check CORS settings if using external image hosting

### Database connection errors
- Verify Supabase project is active
- Check API keys haven't been revoked
- Ensure database tables were created successfully

## API Reference

### GET /api/profile
Get profile data

```javascript
const response = await fetch('/api/profile?id=profile-id');
const { profile } = await response.json();
```

### PUT /api/profile
Update profile data

```javascript
const response = await fetch('/api/profile', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    id: 'profile-id',
    name: 'New Name',
    bio: 'New bio',
    // ... other fields
  })
});
```

### GET /api/guestbook
Get guestbook entries

```javascript
const response = await fetch('/api/guestbook?profileId=profile-id');
const { entries } = await response.json();
```

### POST /api/guestbook
Add guestbook entry

```javascript
const response = await fetch('/api/guestbook', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    profileId: 'profile-id',
    visitorName: 'Name',
    visitorEmail: 'email@example.com',
    message: 'Hello!',
  })
});
```

## Next Steps

1. ✅ Setup Supabase
2. ✅ Create database tables
3. ✅ Update your profile information
4. ✅ Add profile and banner images
5. ✅ Test the application locally
6. ✅ Deploy to Vercel
7. Optional: Setup Nest.js or Flask backends
8. Optional: Add custom domain

## Support

- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## License

MIT - Feel free to use this template for your portfolio!

---

Built with ❤️ using Next.js, React, Vue.js, and Supabase
